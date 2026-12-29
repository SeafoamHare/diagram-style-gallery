import { insertOn, relabel, unlink } from "../../../../core/edit.js";
import type { OwnDrawing } from "../../../../core/types";
import { byId, closest } from "../dom";
import { t } from "../language";
import { openBox, sessionKey } from "./box-editor";
import { isDecorating } from "./decoration-panel";
import { changeDiagram, takeBack, textNow } from "./diagram";
import { forgetSince, nextStep } from "./history";
import { keepInView, placeNear, sayInText } from "./popup";
import { toKeep } from "./saved";
import { boxNamed, isMine, onChange, onPictureChange, state } from "./state";

const WAIT = 140;
interface Line { from: string; to: string; label?: string; line?: number }
interface Editing { index: number; before: OwnDrawing; wasOwn: boolean; wasSample: boolean; mark: number }
let editing: Editing | null = null;
let timer = 0;

const popup = () => byId("lineEdit");
const field = () => byId<HTMLInputElement>("lineWords");
const note = () => byId("lineNote");
const lineAt = (index: number): Line | undefined => state.mine.graph?.edges[index];
const nameOf = (id: string) => boxNamed(id)?.lines[0] || id;

export function lineOnStage(index: number) {
  const line = lineAt(index);
  const drawn = state.mine.plan?.edges?.[index];
  return line && drawn && drawn.from === line.from && drawn.to === line.to ? line : undefined;
}
export const describeLine = (index: number) => {
  const line = lineAt(index);
  return line ? t("「{0}」到「{1}」的線", nameOf(line.from), nameOf(line.to)) : "";
};

function close() {
  if (!editing) return;
  editing = null;
  popup().hidden = true;
  note().textContent = "";
}
function open(index: number, at: DOMRect, isTyping: boolean) {
  close();
  const line = lineOnStage(index);
  if (!line) return;
  const { isOwn, isSample } = state.mine;
  editing = { index, before: { ...toKeep(state.mine), source: textNow() }, wasOwn: isOwn, wasSample: isSample, mark: nextStep() };
  byId("lineTitle").textContent = describeLine(index);
  field().value = line.label ?? "";
  popup().hidden = false;
  placeNear(popup(), at);
  keepInView(popup());
  if (isTyping) field().focus({ preventScroll: true });
}

function toText(said: string) {
  sayInText(note(), said, lineAt(editing?.index ?? -1)?.line ?? 1, close);
}
function write() {
  clearTimeout(timer);
  if (!editing) return;
  const line = lineAt(editing.index);
  const wanted = field().value.trim();
  note().textContent = "";
  if (!line || (line.label ?? "") === wanted) return;
  const done = relabel(textNow(), editing.index, wanted);
  if (!done) {
    toText(t("這條線的字要在文字裡改。"));
    return;
  }
  changeDiagram({ source: done.source }, sessionKey(editing.mark));
}
function finish() {
  write();
  if (!editing || note().textContent) return;
  close();
}
function cancel() {
  if (!editing) return;
  clearTimeout(timer);
  const { before, wasOwn, wasSample, mark } = editing;
  if (state.mine.source !== before.source && !(wasSample && !state.mine.isOwn)) takeBack(wasSample ? { source: "", title: "" } : before, wasOwn, wasOwn || wasSample);
  forgetSince(mark);
  close();
}
function remove() {
  clearTimeout(timer);
  if (!editing) return;
  const done = unlink(textNow(), editing.index);
  if (!done) {
    toText(t("這條線要在文字裡刪。"));
    return;
  }
  const key = sessionKey(editing.mark);
  close();
  changeDiagram({ source: done.source }, key);
}
function addBetween() {
  write();
  if (!editing || note().textContent) return;
  const line = lineAt(editing.index);
  const done = insertOn(textNow(), editing.index, t("新步驟"));
  if (!line || !done) {
    toText(t("這張圖要在文字裡加步驟。"));
    return;
  }
  const { before, wasOwn, wasSample, mark } = editing;
  close();
  changeDiagram({ source: done.source }, sessionKey(mark));
  openBox(done.id, { before, wasOwn, wasSample, mark, returnTo: line.from });
}

export function startLineEditor() {
  onChange(close);
  onPictureChange(() => {
    if (editing && !lineOnStage(editing.index)) close();
  });
  field().addEventListener("input", () => {
    clearTimeout(timer);
    timer = window.setTimeout(write, WAIT);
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
  byId("btnLineDelete").onclick = remove;
  byId("btnLineStep").onclick = addBetween;
  byId("composerStage").addEventListener("click", (e) => {
    const mark = closest<HTMLElement>(e, "[data-edge]");
    if (!mark || !isMine() || state.mine.error || isDecorating()) return;
    const at = e.detail === 0 ? mark.getBoundingClientRect() : new DOMRect(e.clientX - 4, e.clientY - 4, 8, 8);
    open(Number(mark.dataset.edge), at, true);
  });
  document.addEventListener("pointerdown", (e) => {
    if (!editing || closest(e, "#lineEdit")) return;
    write();
    close();
  });
}
