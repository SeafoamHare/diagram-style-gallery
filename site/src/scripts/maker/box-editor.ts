import { addAfter, connect, relabel, removeBox, rename } from "../../../../core/edit.js";
import { focusList, focusOf } from "../../../../core/plan.js";
import type { OwnDrawing } from "../../../../core/types";
import { byId, closest, isTouch } from "../dom";
import { t } from "../language";
import { decorateBox, isDecorating } from "./decoration-panel";
import { changeDiagram, takeBack, textNow } from "./diagram";
import { isMoved, putBack } from "./drag";
import { forgetSince, nextStep } from "./history";
import { followLook, showLook } from "./materials-panel";
import { hintSays, keepInView, placeNear, sayInText } from "./popup";
import { boxOnStage, itemKey, itemsOnStage } from "./preview";
import { toKeep } from "./saved";
import { boxNamed, onChange, onPictureChange, state, zoneNamed } from "./state";

const WAIT = 140;
interface Editing { id: string; startId: string; before: OwnDrawing; wasOwn: boolean; wasSample: boolean; returnTo: string; base: string; mark: number }
export type Start = Pick<Editing, "before" | "wasOwn" | "wasSample" | "returnTo" | "mark">;
let editing: Editing | null = null;
let linkingFrom = "";
let timer = 0;
let lineTimer = 0;

const popup = () => byId("boxEdit");
const field = () => byId<HTMLInputElement>("boxName");
const lineField = () => byId<HTMLInputElement>("boxLine");
const note = () => byId("boxNote");
const edges = () => state.mine.graph?.edges ?? [];
const isFlow = () => !state.mine.graph?.kind;
const isPlain = (id: string) => !/^__/.test(id);
function lineInto(id: string) {
  const into = edges().map((e: { from: string; to: string; label?: string }, index: number) => ({ ...e, index })).filter((e: { to: string }) => e.to === id);
  if (into.length !== 1) return null;
  const [edge] = into;
  return boxNamed(edge.from)?.shape === "diamond" || edge.label ? edge : null;
}

function markBox() {
  const marked = editing?.id ?? linkingFrom;
  for (const item of itemsOnStage()) item.classList.toggle("is-edited", Boolean(marked) && item.dataset.node === marked);
}
function renderEditor() {
  markBox();
  if (!editing) return;
  const { id } = editing;
  const node = boxNamed(id);
  if (!node) {
    close();
    return;
  }
  const graph = state.mine.graph;
  const button = byId("btnBoxFocus");
  button.textContent = t(node.role === "core" ? "取消重點" : "標成重點");
  button.classList.toggle("active", node.role === "core");
  const canChange = graph?.kind !== "sequence" && isPlain(id);
  byId("btnBoxNext").hidden = !isFlow();
  byId("btnBoxLink").hidden = !canChange || (graph?.nodes.length ?? 0) + (graph?.clusters?.length ?? 0) < 2;
  byId("btnBoxDelete").hidden = !canChange || (graph?.nodes.length ?? 0) < 2;
  byId("btnBoxPlace").hidden = !isMoved(id);
  const into = lineInto(id);
  byId("boxLineRow").hidden = !into;
  if (into && document.activeElement !== lineField()) lineField().value = into.label ?? "";
  if (into) byId("boxLineName").textContent = t("從「{0}」來的線", boxNamed(into.from)?.lines[0] ?? into.from);
  followLook(id, false);
}
const place = () => {
  const box = editing && boxOnStage(editing.id);
  if (box) placeNear(popup(), box.getBoundingClientRect());
};

function open(id: string, isTyping: boolean, start?: Start) {
  close();
  const node = boxNamed(id);
  if (!node) return;
  const { isOwn, isSample } = state.mine;
  editing = { id, startId: id, base: textNow(), ...(start ?? { before: { ...toKeep(state.mine), source: textNow() }, wasOwn: isOwn, wasSample: isSample, returnTo: id, mark: nextStep() }) };
  const name = (node.lines[0] ?? "").trim();
  field().value = name;
  field().hidden = !name;
  popup().hidden = false;
  renderEditor();
  place();
  keepInView(popup());
  if (!isTyping) return;
  (name ? field() : byId("btnBoxFocus")).focus({ preventScroll: true });
  if (name) field().select();
}
export const openBox = (id: string, start: Start) => open(id, true, start);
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

const lineOf = (id: string) => textNow().split("\n").findIndex((text) => text.includes(id)) + 1;
const toText = (said: string) => sayInText(note(), said, editing ? lineOf(editing.id) : 1, close);

export const sessionKey = (mark: number) => `edit:${mark}`;
const keyNow = () => (editing ? sessionKey(editing.mark) : "");
const renamedIn = (focus: OwnDrawing["focus"], from: string, to: string) =>
  (Array.isArray(focus) ? focus.map((one) => (one === from ? to : one)) : focus === from ? to : focus);
function renameBox(isFinal = false) {
  if (!editing) return;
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
      changeDiagram({ source: base, focus: renamedIn(state.mine.focus, editing.id, startId) }, keyNow());
      editing.id = startId;
    }
    note().textContent = t("已經有「{0}」。按「完成」會把兩個節點併成一個。", wanted);
    return;
  }
  if (renamed.source === state.mine.source && renamed.id === editing.id) return;
  const focus = renamedIn(state.mine.focus, editing.id, renamed.id);
  editing.id = renamed.id;
  changeDiagram({ source: renamed.source, focus }, keyNow());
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
  const isUnchanged = (state.mine.source === before.source && same(state.mine.looks ?? {}, before.looks ?? {}) && same(state.mine.layout ?? {}, before.layout ?? {}) && same(focusList(state.mine.focus), focusList(before.focus)))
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
  changeDiagram({ source: textNow(), focus: focusOf(ids) }, keyNow());
  (field().hidden ? popup().querySelector<HTMLElement>(".btn-accent") : field())?.focus({ preventScroll: true });
}
function addStep() {
  settle();
  if (!editing) return;
  const added = addAfter(textNow(), editing.id, t("新步驟"));
  if (!added) {
    toText(t("這張圖要在文字裡加步驟。"));
    return;
  }
  const { before, wasOwn, wasSample, returnTo, mark } = editing;
  const key = keyNow();
  close();
  changeDiagram({ source: added.source }, key);
  open(added.id, true, { before, wasOwn, wasSample, returnTo, mark });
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
  changeDiagram({ source: done.source }, keyNow());
  editing.base = textNow();
  editing.startId = editing.id;
}

function placeBack() {
  settle();
  if (!editing) return;
  putBack(editing.id, keyNow());
  place();
  (field().hidden ? popup().querySelector<HTMLElement>(".btn-accent") : field())?.focus({ preventScroll: true });
}

function startLinking() {
  settle();
  if (!editing || note().textContent) return;
  const { id } = editing;
  close();
  linkingFrom = id;
  byId("composerStage").classList.add("is-linking");
  hintSays("link", t("點要連到的節點或分區；點空白處取消。"));
  markBox();
  focusBox(id);
}
function stopLinking() {
  const from = linkingFrom;
  if (!from) return "";
  linkingFrom = "";
  byId("composerStage").classList.remove("is-linking");
  hintSays("link");
  markBox();
  return from;
}
function linkTo(target: string) {
  const from = stopLinking();
  if (!from || target === from) {
    focusBox(from);
    return;
  }
  const done = connect(textNow(), from, target);
  if (!done) {
    open(from, true);
    toText(t("這兩個節點要在文字裡連起來。"));
    return;
  }
  changeDiagram({ source: done.source });
  focusBox(from);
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
  if (deleteBox(editing.id, keyNow())) close();
  else toText(t("這個節點要在文字裡刪。"));
}

function moveOnStage(e: KeyboardEvent) {
  const box = closest(e, "[data-node], [data-zone]");
  if (!box) return;
  const step = e.shiftKey ? undefined : { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
  const ids = itemsOnStage().map(itemKey);
  if (step) focusBox(ids[(ids.indexOf(itemKey(box)) + step + ids.length) % ids.length]);
  else if (e.key === "Enter" || e.key === " ") box.dispatchEvent(new MouseEvent("click", { bubbles: true, detail: 0 }));
  else if (e.key === "Delete" && box.dataset.node !== undefined && !linkingFrom && !state.mine.error) {
    const { node } = box.dataset;
    if (!deleteBox(node)) {
      open(node, true);
      toText(t("這個節點要在文字裡刪。"));
    }
  }
  else return;
  e.preventDefault();
}
function clickOnStage(e: MouseEvent) {
  const id = closest(e, "[data-node]")?.dataset.node;
  const zone = id === undefined ? closest(e, "[data-zone]")?.dataset.zone : undefined;
  if (linkingFrom) {
    e.stopImmediatePropagation();
    const target = id || zone;
    if (target) linkTo(target);
    else focusBox(stopLinking());
    return;
  }
  if ((id === undefined && zone === undefined) || state.mine.error) return;
  if (zone !== undefined) {
    if (!isDecorating() && zoneNamed(zone)) showLook(zone, true, e.detail === 0 || !isTouch());
    return;
  }
  if (!id) return;
  if (!isDecorating()) open(id, e.detail === 0 || !isTouch());
  else {
    decorateBox(id);
    if (e.detail === 0) focusBox(id);
  }
}

export function startBoxEditor() {
  onChange(() => {
    close();
    stopLinking();
  });
  onPictureChange(() => {
    if (linkingFrom && !boxNamed(linkingFrom)) stopLinking();
    renderEditor();
  });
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
  byId("btnBoxNext").onclick = addStep;
  byId("btnBoxLink").onclick = startLinking;
  byId("btnBoxDelete").onclick = deleteThis;
  byId("btnBoxPlace").onclick = placeBack;
  byId("composerStage").addEventListener("keydown", moveOnStage);
  byId("composerStage").addEventListener("click", clickOnStage);
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || !linkingFrom) return;
    e.preventDefault();
    focusBox(stopLinking());
  });
  document.addEventListener("pointerdown", (e) => {
    if (linkingFrom && !closest(e, "#composerStage")) stopLinking();
    if (!editing || closest(e, "#boxEdit")) return;
    settle();
    close();
  });
  addEventListener("resize", () => { if (!isTouch()) place(); });
  matchMedia("(orientation: portrait)").addEventListener("change", () => requestAnimationFrame(place));
}
