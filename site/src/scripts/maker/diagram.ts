import { MAX_SOURCE } from "../../../../core/link.js";
import { parse } from "../../../../core/parse/index.js";
import { isWholeDiagram } from "../../../../core/parse/source.js";
import { planOf } from "../../../../core/plan.js";
import type { OwnDrawing, Planned } from "../../../../core/types";
import { templates, textOf } from "../../templates";
import { isEnglish, language } from "../language";
import { isInMaker, updateAddress } from "../router";
import { count } from "../visits";
import { type Drawing, remember } from "./history";
import { readDiagram, readDraft, readOlder, saveDiagram, saveOlder, toKeep } from "./saved";
import { changed, isMine, pictureChanged, state } from "./state";

const PHONE_PAGE = 380;
const uprightPhone = matchMedia("(max-width: 640px) and (orientation: portrait)");
export const onPhoneTurned = (run: () => void) => uprightPhone.addEventListener("change", run);

export const exampleText = () => (isEnglish()
  ? "Customer orders -> In stock?\nIn stock? -> Ship it: yes\nIn stock? -> Tell the customer: no"
  : "客戶下單 -> 有庫存？\n有庫存？ -> 出貨：有\n有庫存？ -> 通知客戶：沒有");
export const titleOf = (): string => state.mine.title || state.mine.graph?.title || "";
export const hasWords = () => Boolean(state.mine.source.trim());

function orRefuse(source: string, run: () => Planned): Planned {
  try { return run(); } catch (problem) {
    console.error(problem);
    return { ok: false, error: { line: 1, code: "syntax", detail: source.trim().split("\n")[0].slice(0, 40) } };
  }
}
export const textNow = () => (state.mine.isSample ? exampleText() : state.mine.source);
export const readText = (source: string) => orRefuse(source, () => parse(source));

let idsBefore: string[] = [];
function renamedIn(ids: string[]) {
  const at = ids.length === idsBefore.length ? ids.findIndex((id, i) => id !== idsBefore[i]) : -1;
  const [old, now] = [idsBefore[at], ids[at]];
  idsBefore = ids;
  return <T,>(chosen: Record<string, T> | undefined) => {
    if (!chosen || at < 0 || ids.includes(old) || !Object.hasOwn(chosen, old)) return chosen;
    return Object.fromEntries(Object.entries(chosen).map(([id, value]) => [id === old ? now : id, value]));
  };
}
const idsIn = ({ nodes, clusters = [] }: { nodes: { id: string }[]; clusters?: { id: string }[] }) => [...nodes, ...clusters].map((one) => one.id);

export function draw({ source, title, focus, dir, paper, decorations: wanted, looks: chosen }: OwnDrawing, isOwn = state.mine.isOwn) {
  const isSample = !source.trim();
  const isPhone = uprightPhone.matches;
  const result = orRefuse(source, () => planOf(isSample ? exampleText() : source, { focus, dir, paper, decorations: wanted, looks: chosen || {}, prefer: isPhone ? "TD" : "", page: isPhone ? PHONE_PAGE : undefined }));
  const follow = result.ok ? renamedIn(idsIn(result.graph)) : <T,>(same: T) => same;
  const decorations = follow(wanted);
  const looks = follow(chosen);
  if (decorations && result.ok) result.plan.decorations = decorations;
  if (looks && result.ok) result.plan.looks = looks;
  const before = state.mine.isSample ? undefined : state.mine.plan;
  state.mine = {
    source, title, focus, dir, paper, decorations, looks, isOwn, isSample,
    ...(result.ok ? { graph: result.graph, plan: result.plan } : { plan: before, error: result.error }),
  };
}
export const drawAgain = () => draw(state.mine);
function drawOwn(drawing: OwnDrawing) {
  draw(drawing, true);
  saveDiagram(state.mine);
}

let isCounted = false;
export function countDrawn() {
  const { isOwn, isSample, error } = state.mine;
  if (isCounted || !isOwn || isSample || error) return;
  isCounted = true;
  count("draw");
}

function templateIn({ source, title, focus, dir, paper, decorations, looks }: OwnDrawing) {
  if (title || focus !== undefined || dir || paper || decorations || looks) return undefined;
  return templates.find(({ zh, en }) => [zh.text, en.text].some((text) => textOf(text) === source));
}
export const openTemplateId = () => (isMine() && !state.isBorrowed && !state.mine.isOwn ? templateIn(state.mine)?.id : undefined);

export const olderOnes = () => state.older.filter((one) => one.source !== state.mine.source);
export function setAside() {
  if (!state.mine.isOwn || !hasWords() || templateIn(state.mine)) return;
  state.older = saveOlder([...olderOnes(), toKeep(state.mine)]);
}
export function forgetOlder() {
  state.older = saveOlder([]);
}

export function claim() {
  if (state.isBorrowed) {
    state.isBorrowed = false;
    if (isMine() && !state.mine.isOwn && !state.mine.isSample) {
      state.mine.isOwn = true;
      saveDiagram(state.mine);
    }
  }
  if (isInMaker() && /^#(?:r|draw|template)\//.test(location.hash)) updateAddress("replace");
}

export function showBorrowed(drawing: OwnDrawing) {
  setAside();
  state.mine.isSample = true;
  draw(drawing, false);
}
export function useTemplate(id: string) {
  const template = templates.find((x) => x.id === id);
  if (!template) return false;
  remember("drawing");
  showBorrowed({ source: textOf(template[language()].text), title: "" });
  count(`template-${id}`);
  Object.assign(state, { kind: "mine", isBorrowed: false, isTextFromLink: false });
  changed();
  return true;
}

function bringBack(one: OwnDrawing) {
  state.isTextFromLink = false;
  drawOwn(one);
  claim();
  changed();
}
export function useOlder(one: OwnDrawing) {
  remember("drawing");
  setAside();
  state.older = saveOlder(state.older.filter((x) => x.source !== one.source));
  bringBack(one);
}
export function swapWithLast() {
  const rest = olderOnes();
  const last = rest.pop();
  if (!last) return;
  remember("drawing");
  if (state.isBorrowed) Object.assign(state, readDraft());
  state.isBorrowed = false;
  state.older = saveOlder(state.mine.isOwn && hasWords() ? [toKeep(state.mine), ...rest] : rest);
  bringBack(last);
}

const linesOf = (text: string) => new Set(text.split("\n").map((line) => line.trim()).filter(Boolean));
export function useText(source: string) {
  remember("drawing");
  setAside();
  const { title, focus, dir, paper, decorations, looks } = state.mine;
  const [old, now] = [linesOf(state.mine.source), linesOf(source)];
  const isEdited = [...now].filter((line) => old.has(line)).length * 2 > Math.max(old.size, now.size);
  drawOwn({ source, paper, ...(isEdited ? { title, focus, dir, decorations, looks } : { title: "" }) });
  countDrawn();
  Object.assign(state, { kind: "mine", isTextFromLink: false });
  claim();
  changed();
}
export function typed(source: string, title: string) {
  remember("drawing", "typing");
  Object.assign(state.mine, { source, title, isOwn: true });
  saveDiagram(state.mine);
  claim();
}
export function drawTyped() {
  drawAgain();
  if (state.mine.isOwn) saveDiagram(state.mine);
  countDrawn();
  pictureChanged(true);
}
export function changeDiagram(patch: Partial<OwnDrawing>, key = "") {
  remember("drawing", key);
  drawOwn({ ...state.mine, ...patch });
  countDrawn();
  claim();
  pictureChanged();
}
export function takeBack(drawing: OwnDrawing, isOwn: boolean, isSaved: boolean) {
  draw(drawing, isOwn);
  if (isSaved) saveDiagram(drawing);
  pictureChanged();
}

export function putBack({ isOwn, ...drawing }: Drawing) {
  draw(drawing, isOwn);
  if (isOwn || !drawing.source.trim()) saveDiagram(drawing);
}

export function readsAsDiagram(text: string) {
  if (!/\n|->|→|=>|```/.test(text.trim()) || text.length > MAX_SOURCE) return false;
  const result = readText(text);
  return result.ok ? result.graph.nodes.length > 1 : isWholeDiagram(text);
}

export function reloadOlder() {
  state.older = readOlder();
}
export function loadDiagrams() {
  reloadOlder();
  const saved = readDiagram();
  draw(saved ?? { source: "", title: "" }, Boolean(saved));
}
