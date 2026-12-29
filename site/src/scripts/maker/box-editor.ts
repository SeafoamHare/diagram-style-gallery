import { addAfter, connect, insertAfter, relabel, removeBox, rename } from "../../../../core/edit.js";
import { focusList, focusOf } from "../../../../core/plan.js";
import { escapeHtml } from "../../../../core/text.js";
import type { OwnDrawing } from "../../../../core/types";
import { byId, closest, isTouch } from "../dom";
import { t } from "../language";
import { decorateBox, isDecorating } from "./decoration-panel";
import { changeDiagram, takeBack, textNow } from "./diagram";
import { forgetSince, nextStep } from "./history";
import { lookKey, renderLook, startItemLook } from "./item-look";
import { keepInView, placeNear, sayInText } from "./popup";
import { boxOnStage, itemKey, itemsOnStage } from "./preview";
import { toKeep } from "./saved";
import { boxNamed, isMine, onChange, onPictureChange, state, zoneNamed } from "./state";
import { selectLine } from "./text-panel";

const WAIT = 140;
interface Editing { id: string; startId: string; before: OwnDrawing; wasOwn: boolean; wasSample: boolean; isZone: boolean; returnTo: string; base: string; mark: number }
type Start = Pick<Editing, "before" | "wasOwn" | "wasSample" | "returnTo" | "mark">;
let editing: Editing | null = null;
let timer = 0;
let lineTimer = 0;

const popup = () => byId("boxEdit");
const field = () => byId<HTMLInputElement>("boxName");
const lineField = () => byId<HTMLInputElement>("boxLine");
const note = () => byId("boxNote");
const edges = () => state.mine.graph?.edges ?? [];
const isFlow = () => !state.mine.graph?.kind;
const isPlain = (id: string) => !/^__/.test(id);
const outOf = (id: string) => edges().filter((e: { from: string }) => e.from === id).length;
function lineInto(id: string) {
  const into = edges().map((e: { from: string; to: string; label?: string }, index: number) => ({ ...e, index })).filter((e: { to: string }) => e.to === id);
  if (into.length !== 1) return null;
  const [edge] = into;
  return boxNamed(edge.from)?.shape === "diamond" || edge.label ? edge : null;
}

function markBox() {
  for (const item of itemsOnStage()) item.classList.toggle("is-edited", itemKey(item) === editing?.id);
}
function renderLinks(id: string) {
  const select = byId<HTMLSelectElement>("boxLink");
  const others = (state.mine.graph?.nodes ?? []).filter((n: { id: string }) => n.id !== id && isPlain(n.id));
  select.hidden = state.mine.graph?.kind === "sequence" || !others.length;
  select.innerHTML = [`<option value="">${t("連到…")}</option>`, ...others.map((n: { id: string; lines: string[] }) => `<option value="${escapeHtml(n.id)}">${escapeHtml((n.lines[0] || n.id).slice(0, 40))}</option>`)].join("");
}
function renderEditor() {
  if (!editing) return;
  const { id, isZone } = editing;
  const node = isZone ? zoneNamed(id) : boxNamed(id);
  if (!node) {
    close();
    return;
  }
  const button = byId("btnBoxFocus");
  button.textContent = t(node.role === "core" ? "取消重點" : "標成重點");
  button.classList.toggle("active", node.role === "core");
  const out = isZone ? 0 : outOf(id);
  byId("btnBoxNext").hidden = isZone || !isFlow() || out > 1;
  byId("btnBoxBranch").hidden = isZone || !isFlow() || out < 1;
  byId("btnBoxDelete").hidden = isZone || state.mine.graph?.kind === "sequence" || !isPlain(id) || (state.mine.graph?.nodes.length ?? 0) < 2;
  const into = isZone ? null : lineInto(id);
  byId("boxLineRow").hidden = !into;
  if (into && document.activeElement !== lineField()) lineField().value = into.label ?? "";
  if (into) byId("boxLineName").textContent = t("從「{0}」來的線", boxNamed(into.from)?.lines[0] ?? into.from);
  if (isZone) byId("boxLink").hidden = true;
  else renderLinks(id);
  renderLook(id, isZone);
  markBox();
}
const place = () => {
  const box = editing && boxOnStage(editing.id);
  if (box) placeNear(popup(), box.getBoundingClientRect());
};

function open(id: string, isTyping: boolean, isZone = false, start?: Start) {
  close();
  const node = isZone ? zoneNamed(id) : boxNamed(id);
  if (!node) return;
  const { isOwn, isSample } = state.mine;
  editing = { id, startId: id, isZone, base: textNow(), ...(start ?? { before: { ...toKeep(state.mine), source: textNow() }, wasOwn: isOwn, wasSample: isSample, returnTo: id, mark: nextStep() }) };
  const name = isZone ? "" : (node.lines[0] ?? "").trim();
  field().value = name;
  field().hidden = !name;
  byId("boxTitle").hidden = !isZone;
  byId("boxTitle").textContent = isZone ? t("分區「{0}」", node.title || id) : "";
  byId("btnBoxFocus").hidden = isZone;
  byId("btnBoxText").hidden = isZone;
  popup().ariaLabel = isZone ? t("改這個分區") : t("改這個方塊");
  popup().hidden = false;
  renderEditor();
  place();
  keepInView(popup());
  if (!isTyping) return;
  (name ? field() : isZone ? byId("lookFill") : byId("btnBoxFocus")).focus({ preventScroll: true });
  if (name) field().select();
}
function close() {
  if (!editing) return;
  editing = null;
  popup().hidden = true;
  note().textContent = "";
  markBox();
}
function focusBox(id = "") {
  for (const item of itemsOnStage()) item.setAttribute("tabindex", itemKey(item) === id ? "0" : "-1");
  boxOnStage(id)?.focus({ preventScroll: true });
}

function lineOf(id: string) {
  return textNow().split("\n").findIndex((text) => text.includes(id)) + 1;
}
function sendToText() {
  if (!editing) return;
  const line = lineOf(editing.id) || editing.base.split("\n").findIndex((text) => text.includes(editing?.startId ?? "")) + 1;
  close();
  selectLine(Math.max(1, line));
}
const toText = (said: string) => sayInText(note(), said, editing ? lineOf(editing.id) : 1, close);

const sessionKey = () => (editing ? `box:${editing.mark}` : "");
const renamedIn = (focus: OwnDrawing["focus"], from: string, to: string) =>
  (Array.isArray(focus) ? focus.map((one) => (one === from ? to : one)) : focus === from ? to : focus);
function renameBox(isFinal = false) {
  if (!editing || editing.isZone) return;
  const wanted = field().value.trim();
  const { startId, base } = editing;
  note().textContent = "";
  if (!wanted) return;
  const renamed = rename(base, startId, wanted);
  if (!renamed) {
    toText(t("這個字要在文字裡改。"));
    return;
  }
  if (renamed.merged && !isFinal) {
    if (editing.id !== startId) {
      changeDiagram({ source: base, focus: renamedIn(state.mine.focus, editing.id, startId) }, sessionKey());
      editing.id = startId;
    }
    note().textContent = t("已經有「{0}」。按「完成」會把兩個方塊併成一個。", wanted);
    return;
  }
  if (renamed.source === state.mine.source && renamed.id === editing.id) return;
  const focus = renamedIn(state.mine.focus, editing.id, renamed.id);
  editing.id = renamed.id;
  changeDiagram({ source: renamed.source, focus }, sessionKey());
}
function settle() {
  clearTimeout(timer);
  renameBox();
  settleLine();
}

function finish() {
  clearTimeout(timer);
  renameBox(true);
  settleLine();
  if (!editing || note().textContent) return;
  const { id } = editing;
  close();
  focusBox(id);
}
function cancel() {
  if (!editing) return;
  clearTimeout(timer);
  clearTimeout(lineTimer);
  const { returnTo, before, wasOwn, wasSample, mark } = editing;
  const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
  const isUnchanged = (state.mine.source === before.source && same(state.mine.looks ?? {}, before.looks ?? {}) && same(focusList(state.mine.focus), focusList(before.focus)))
    || (wasSample && !state.mine.isOwn);
  if (!isUnchanged) takeBack(wasSample ? { source: "", title: "" } : before, wasOwn, wasOwn || wasSample);
  forgetSince(mark);
  close();
  focusBox(returnTo);
}
const highlighted = (): string[] => (state.mine.graph?.nodes ?? []).filter((node: { role?: string }) => node.role === "core").map((node: { id: string }) => node.id);
function toggleFocus() {
  settle();
  if (!editing) return;
  const { id } = editing;
  const others = highlighted().filter((one) => one !== id);
  const ids = boxNamed(id)?.role === "core" ? others : [...others, id];
  changeDiagram({ source: textNow(), focus: focusOf(ids) }, sessionKey());
  (field().hidden ? popup().querySelector<HTMLElement>(".btn-accent") : field())?.focus({ preventScroll: true });
}
function addStep(isBranch: boolean) {
  settle();
  if (!editing) return;
  const added = isBranch ? addAfter(textNow(), editing.id, t("新步驟")) : insertAfter(textNow(), editing.id, t("新步驟"));
  if (!added) {
    toText(t("這張圖要在文字裡加步驟。"));
    return;
  }
  const { before, wasOwn, wasSample, returnTo, mark } = editing;
  const key = sessionKey();
  close();
  changeDiagram({ source: added.source }, key);
  open(added.id, true, false, { before, wasOwn, wasSample, returnTo, mark });
}

function rebase() {
  if (!editing) return;
  editing.base = textNow();
  editing.startId = editing.id;
}
function settleLine() {
  clearTimeout(lineTimer);
  if (!editing || byId("boxLineRow").hidden) return;
  const into = lineInto(editing.id);
  const wanted = lineField().value.trim();
  if (!into || (into.label ?? "") === wanted) return;
  const done = relabel(textNow(), into.index, wanted);
  if (!done) {
    toText(t("這條線的字要在文字裡改。"));
    return;
  }
  changeDiagram({ source: done.source }, sessionKey());
  rebase();
}
function linkTo(target: string) {
  settle();
  if (!editing || !target) return;
  const done = connect(textNow(), editing.id, target);
  byId<HTMLSelectElement>("boxLink").value = "";
  if (!done) {
    toText(t("這兩個方塊要在文字裡連起來。"));
    return;
  }
  changeDiagram({ source: done.source }, sessionKey());
  rebase();
}

function nextTo(id: string) {
  const ids = itemsOnStage().map(itemKey);
  const at = ids.indexOf(id);
  return ids[at + 1] ?? ids[at - 1] ?? "";
}
function deleteBox(id: string, key = "") {
  const done = removeBox(textNow(), id);
  if (!done) return false;
  const neighbour = nextTo(id);
  const others = highlighted().filter((one) => one !== id);
  changeDiagram({ source: done.source, focus: focusList(state.mine.focus).length ? focusOf(others) : state.mine.focus }, key);
  focusBox(boxOnStage(neighbour) ? neighbour : itemKey(itemsOnStage()[0] ?? { dataset: {} }));
  return true;
}
function deleteThis() {
  settle();
  if (!editing) return;
  if (deleteBox(editing.id, sessionKey())) close();
  else toText(t("這個方塊要在文字裡刪。"));
}

function moveOnStage(e: KeyboardEvent) {
  const box = closest(e, "[data-node], [data-zone]");
  if (!box) return;
  const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
  const ids = itemsOnStage().map(itemKey);
  if (step) focusBox(ids[(ids.indexOf(itemKey(box)) + step + ids.length) % ids.length]);
  else if (e.key === "Enter" || e.key === " ") box.dispatchEvent(new MouseEvent("click", { bubbles: true, detail: 0 }));
  else if (e.key === "Delete" && box.dataset.node !== undefined && isMine() && !state.mine.error) {
    const { node } = box.dataset;
    if (!deleteBox(node)) {
      open(node, true);
      toText(t("這個方塊要在文字裡刪。"));
    }
  }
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
  lineField().addEventListener("input", () => {
    clearTimeout(lineTimer);
    lineTimer = window.setTimeout(settleLine, WAIT);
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
  byId("btnBoxNext").onclick = () => addStep(false);
  byId("btnBoxBranch").onclick = () => addStep(true);
  byId("btnBoxDelete").onclick = deleteThis;
  byId("btnBoxText").onclick = sendToText;
  byId<HTMLSelectElement>("boxLink").onchange = (e) => linkTo((e.target as HTMLSelectElement).value);
  startItemLook();
  lookKey(sessionKey);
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
  matchMedia("(orientation: portrait)").addEventListener("change", () => requestAnimationFrame(place));
}
