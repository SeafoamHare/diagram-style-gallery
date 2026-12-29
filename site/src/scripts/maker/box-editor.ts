import { addAfter, rename } from "../../../../core/edit.js";
import { focusOf } from "../../../../core/plan.js";
import type { OwnDrawing } from "../../../../core/types";
import { byId, closest, isTouch } from "../dom";
import { t } from "../language";
import { decorateBox, isDecorating } from "./decoration-panel";
import { changeDiagram, takeBack, textNow } from "./diagram";
import { renderLook, startItemLook } from "./item-look";
import { boxOnStage, itemKey, itemsOnStage } from "./preview";
import { toKeep } from "./saved";
import { boxNamed, isMine, onChange, onPictureChange, state, zoneNamed } from "./state";
import { selectLine } from "./text-panel";

const WAIT = 140;
interface Editing { id: string; startId: string; before: OwnDrawing; wasOwn: boolean; wasSample: boolean; isZone: boolean }
let editing: Editing | null = null;
let timer = 0;

const popup = () => byId("boxEdit");
const field = () => byId<HTMLInputElement>("boxName");

function markBox() {
  for (const item of itemsOnStage()) item.classList.toggle("is-edited", itemKey(item) === editing?.id);
}
function renderEditor() {
  if (!editing) return;
  const node = editing.isZone ? zoneNamed(editing.id) : boxNamed(editing.id);
  if (!node) {
    close();
    return;
  }
  const button = byId("btnBoxFocus");
  button.ariaPressed = String(node.role === "core");
  button.classList.toggle("active", node.role === "core");
  renderLook(editing.id, editing.isZone);
  markBox();
}
function place() {
  const box = editing && boxOnStage(editing.id);
  if (!box) return;
  const el = popup();
  const [at, stage, frame] = [box, byId("composerStage"), el.offsetParent ?? document.body].map((x) => x.getBoundingClientRect());
  const isBelow = at.bottom + 10 + el.offsetHeight < innerHeight || at.top < el.offsetHeight + 20;
  const left = Math.min(Math.max(at.left + at.width / 2 - el.offsetWidth / 2, stage.left + 6), stage.right - el.offsetWidth - 6);
  el.style.left = `${left - frame.left}px`;
  el.style.top = `${(isBelow ? at.bottom + 10 : at.top - 10 - el.offsetHeight) - frame.top}px`;
}

function open(id: string, isTyping: boolean, isZone = false) {
  close();
  const node = isZone ? zoneNamed(id) : boxNamed(id);
  if (!node) return;
  const { isOwn, isSample } = state.mine;
  editing = { id, startId: id, before: { ...toKeep(state.mine), source: textNow() }, wasOwn: isOwn, wasSample: isSample, isZone };
  const name = isZone ? "" : (node.lines[0] ?? "").trim();
  field().value = name;
  field().hidden = !name;
  byId("boxTitle").hidden = !isZone;
  byId("boxTitle").textContent = isZone ? t("分區「{0}」", node.title || id) : "";
  byId("btnBoxFocus").hidden = isZone;
  byId("btnBoxNext").hidden = isZone || Boolean(state.mine.graph?.kind);
  popup().ariaLabel = isZone ? t("改這個分區") : t("改這個方塊");
  popup().hidden = false;
  renderEditor();
  place();
  if (!isTyping) return;
  (name ? field() : isZone ? byId("lookFill") : byId("btnBoxFocus")).focus({ preventScroll: true });
  if (name) field().select();
}
function close() {
  if (!editing) return;
  editing = null;
  popup().hidden = true;
  byId("boxNote").textContent = "";
  markBox();
}
function focusBox(id = "") {
  for (const item of itemsOnStage()) item.setAttribute("tabindex", itemKey(item) === id ? "0" : "-1");
  boxOnStage(id)?.focus({ preventScroll: true });
}

function sendToText() {
  if (!editing) return;
  const { startId, before } = editing;
  const line = before.source.split("\n").findIndex((text) => text.includes(startId)) + 1;
  close();
  selectLine(Math.max(1, line));
}
function renameBox() {
  if (!editing || editing.isZone) return;
  const wanted = field().value.trim();
  const { startId, before } = editing;
  const note = byId("boxNote");
  note.textContent = "";
  if (!wanted) return;
  const renamed = rename(before.source, startId, wanted);
  if (!renamed) {
    const goThere = Object.assign(document.createElement("button"), { type: "button", className: "as-text", textContent: t("帶我去"), onclick: sendToText });
    note.replaceChildren(t("這個字要在文字裡改。"), " ", goThere);
    return;
  }
  if (renamed.source === state.mine.source && renamed.id === editing.id) return;
  editing.id = renamed.id;
  changeDiagram({ source: renamed.source, focus: renamedIn(before.focus, startId, renamed.id) });
}
function settle() {
  clearTimeout(timer);
  renameBox();
}

function finish() {
  settle();
  if (!editing || byId("boxNote").textContent) return;
  const { id } = editing;
  close();
  focusBox(id);
}
function cancel() {
  if (!editing) return;
  clearTimeout(timer);
  const { startId, before, wasOwn, wasSample } = editing;
  const sameLooks = JSON.stringify(state.mine.looks ?? {}) === JSON.stringify(before.looks ?? {});
  const isUnchanged = (state.mine.source === before.source && sameLooks) || (wasSample && !state.mine.isOwn);
  if (!isUnchanged) takeBack(wasSample ? { source: "", title: "" } : before, wasOwn, wasOwn || wasSample);
  close();
  focusBox(startId);
}
const highlighted = (): string[] => (state.mine.graph?.nodes ?? []).filter((node: { role?: string }) => node.role === "core").map((node: { id: string }) => node.id);
const renamedIn = (focus: OwnDrawing["focus"], from: string, to: string) =>
  (Array.isArray(focus) ? focus.map((one) => (one === from ? to : one)) : focus === from ? to : focus);
function toggleFocus() {
  settle();
  if (!editing) return;
  const { id, startId } = editing;
  const others = highlighted().filter((one) => one !== id);
  const ids = boxNamed(id)?.role === "core" ? others : [...others, id];
  editing.before.focus = focusOf(ids.map((one) => (one === id ? startId : one)));
  changeDiagram({ source: textNow(), focus: focusOf(ids) });
}
function addNext() {
  settle();
  if (!editing) return;
  const added = addAfter(textNow(), editing.id, t("新步驟"));
  if (!added) {
    byId("boxNote").textContent = t("這張圖要在文字裡加步驟。");
    return;
  }
  close();
  changeDiagram({ source: added.source });
  open(added.id, true);
}

function moveOnStage(e: KeyboardEvent) {
  const box = closest(e, "[data-node], [data-zone]");
  if (!box) return;
  const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
  const ids = itemsOnStage().map(itemKey);
  if (step) focusBox(ids[(ids.indexOf(itemKey(box)) + step + ids.length) % ids.length]);
  else if (e.key === "Enter" || e.key === " ") box.dispatchEvent(new MouseEvent("click", { bubbles: true, detail: 0 }));
  else return;
  e.preventDefault();
}

export function startBoxEditor() {
  onChange(close);
  onPictureChange(renderEditor);
  field().addEventListener("input", () => {
    clearTimeout(timer);
    timer = window.setTimeout(renameBox, WAIT);
  });
  popup().addEventListener("submit", (e) => {
    e.preventDefault();
    finish();
  });
  popup().addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    e.preventDefault();
    e.stopPropagation();
    cancel();
  });
  byId("btnBoxFocus").onclick = toggleFocus;
  byId("btnBoxNext").onclick = addNext;
  startItemLook();
  byId("composerStage").addEventListener("keydown", moveOnStage);
  byId("composerStage").addEventListener("click", (e) => {
    const id = closest(e, "[data-node]")?.dataset.node;
    const zone = id === undefined ? closest(e, "[data-zone]")?.dataset.zone : undefined;
    if ((id === undefined && zone === undefined) || !isMine() || state.mine.error) return;
    if (zone !== undefined) {
      if (!isDecorating()) open(zone, e.detail === 0 || !isTouch(), true);
      return;
    }
    if (!id) return;
    if (!isDecorating()) open(id, e.detail === 0 || !isTouch());
    else {
      decorateBox(id);
      if (e.detail === 0) focusBox(id);
    }
  });
  document.addEventListener("pointerdown", (e) => {
    if (!editing || closest(e, "#boxEdit")) return;
    settle();
    close();
  });
  addEventListener("resize", () => { if (!isTouch()) place(); });
}
