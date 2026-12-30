import { adjust, movesFor, shiftAll } from "../../../../core/layout/adjust.js";
import type { Moves } from "../../../../core/types";
import { byId, closest } from "../dom";
import { isDecorating } from "./decoration-panel";
import { changeDiagram, textNow, unmoved } from "./diagram";
import { boxOnStage, renderStage } from "./preview";
import { onChange, onPictureChange, state } from "./state";

const START = 4;
const SNAP = 6;
const STEP = 8;
const BEYOND = 160;
const KEYS: Record<string, [number, number]> = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] };

type Point = [number, number];
interface Rect { x: number; y: number; w: number; h: number; id?: string }
interface Held { id: string; pointer: number; start: Point; from: Point; client: Point; moving?: Moving; frame: number }
interface Moving { base: any; graph: any; shown: any; shift: Point; scale: number; seen: Rect; others: Rect[]; node: Rect }

let held: Held | null = null;

const stage = () => byId("composerStage");
const isMovable = () => Boolean(state.mine.plan && state.mine.graph && !state.mine.error && state.mine.graph.kind !== "sequence");
const centre = (r: Rect): Point => [r.x + r.w / 2, r.y + r.h / 2];

export function movesNow(): Moves {
  const { layout, graph, paper } = state.mine;
  return (graph && movesFor(layout, graph.direction, paper)) ?? {};
}
export function putMoves(nodes: Moves, key = "") {
  const { graph, paper } = state.mine;
  const kept = Object.fromEntries(Object.entries(nodes).map(([id, at]): [string, Point] => [id, [Math.round(at[0]), Math.round(at[1])]]).filter(([, [dx, dy]]) => dx || dy));
  const layout = graph && Object.keys(kept).length ? { dir: graph.direction, ...(paper && { paper }), nodes: kept } : undefined;
  changeDiagram({ source: textNow(), layout }, key);
}
export const isMoved = (id: string) => Object.hasOwn(movesNow(), id);
export function putBack(id: string, key = "") {
  const { [id]: _was, ...others } = movesNow();
  putMoves(others, key);
}

function begin(h: Held): Moving | null {
  const svg = stage().querySelector<SVGSVGElement>("svg");
  const inner = svg?.querySelector<SVGGElement>(":scope > g[transform^='translate']");
  const matrix = svg?.getScreenCTM();
  const made = unmoved();
  const shown = state.mine.plan;
  if (!svg || !inner || !matrix || !made.ok || !shown) return null;
  const node = made.plan.nodes.find((n: Rect) => n.id === h.id);
  const now = shown.nodes.find((n: Rect) => n.id === h.id);
  if (!node || !now) return null;
  const { width, height } = svg.viewBox.baseVal;
  const { e: tx, f: ty } = inner.transform.baseVal.consolidate()?.matrix ?? { e: 0, f: 0 };
  return {
    base: made.plan, graph: made.graph, shown, node,
    shift: [now.x - node.x - h.from[0], now.y - node.y - h.from[1]],
    scale: matrix.a || 1,
    seen: { x: -tx - BEYOND, y: -ty - BEYOND, w: width + BEYOND * 2, h: height + BEYOND * 2 },
    others: shown.nodes.filter((n: Rect) => n.id !== h.id),
  };
}

function wanted(h: Held, m: Moving): Point {
  const at: Point = [h.from[0] + (h.client[0] - h.start[0]) / m.scale, h.from[1] + (h.client[1] - h.start[1]) / m.scale];
  const reach = SNAP / m.scale;
  const [cx, cy] = centre({ ...m.node, x: m.node.x + at[0] + m.shift[0], y: m.node.y + at[1] + m.shift[1] });
  for (const axis of [0, 1] as const) {
    const mine = axis ? cy : cx;
    const marks = [...m.others.map((o) => centre(o)[axis]), mine - at[axis]];
    const near = marks.reduce<number | null>((best, mark) => (Math.abs(mark - mine) < reach && (best === null || Math.abs(mark - mine) < Math.abs(best - mine)) ? mark : best), null);
    if (near !== null) at[axis] += near - mine;
  }
  const lo: Point = [m.seen.x - m.node.x - m.shift[0], m.seen.y - m.node.y - m.shift[1]];
  const hi: Point = [lo[0] + m.seen.w - m.node.w, lo[1] + m.seen.h - m.node.h];
  return [Math.min(hi[0], Math.max(lo[0], at[0])), Math.min(hi[1], Math.max(lo[1], at[1]))];
}

function show() {
  if (!held?.moving) return;
  held.frame = 0;
  const m = held.moving;
  const made = adjust(m.base, m.graph, { ...movesNow(), [held.id]: wanted(held, m) }, { fixed: true });
  state.mine.plan = { ...shiftAll(made, m.shift), width: m.shown.width, height: m.shown.height };
  renderStage();
  boxOnStage(held.id)?.classList.add("is-dragged");
}

function swallowClick(isUp: boolean) {
  const stop = (e: Event) => { e.stopPropagation(); e.preventDefault(); };
  const stopSoon = () => setTimeout(() => removeEventListener("click", stop, { capture: true }), 0);
  addEventListener("click", stop, { capture: true, once: true });
  if (isUp) stopSoon();
  else addEventListener("pointerup", stopSoon, { capture: true, once: true });
}

function end(isKept: boolean, isUp = true) {
  const h = held;
  held = null;
  if (!h?.moving) return;
  cancelAnimationFrame(h.frame);
  stage().classList.remove("is-dragging");
  if (stage().hasPointerCapture(h.pointer)) stage().releasePointerCapture(h.pointer);
  swallowClick(isUp);
  if (isKept) putMoves({ ...movesNow(), [h.id]: wanted(h, h.moving) });
  else {
    state.mine.plan = h.moving.shown;
    renderStage();
  }
}

function press(e: PointerEvent) {
  if (e.button !== 0 || e.pointerType === "touch" || !isMovable() || isDecorating() || stage().classList.contains("is-linking")) return;
  const id = closest(e, "[data-node]")?.dataset.node;
  if (id === undefined || !state.mine.plan.nodes.some((n: Rect) => n.id === id)) return;
  const start: Point = [e.clientX, e.clientY];
  held = { id, pointer: e.pointerId, start, client: start, from: movesNow()[id] ?? [0, 0], frame: 0 };
}

function drag(e: PointerEvent) {
  if (!held || e.pointerId !== held.pointer) return;
  held.client = [e.clientX, e.clientY];
  if (!held.moving) {
    if (Math.hypot(held.client[0] - held.start[0], held.client[1] - held.start[1]) < START) return;
    const moving = begin(held);
    if (!moving) {
      held = null;
      return;
    }
    held.moving = moving;
    stage().setPointerCapture(held.pointer);
    stage().classList.add("is-dragging");
  }
  e.preventDefault();
  held.frame ||= requestAnimationFrame(show);
}

function nudge(e: KeyboardEvent) {
  const step = KEYS[e.key];
  const id = closest(e, "[data-node]")?.dataset.node;
  if (!step || !e.shiftKey || e.altKey || e.ctrlKey || e.metaKey || id === undefined || !isMovable() || held) return;
  e.preventDefault();
  const [x, y] = movesNow()[id] ?? [0, 0];
  putMoves({ ...movesNow(), [id]: [x + step[0] * STEP, y + step[1] * STEP] }, `nudge:${id}`);
  boxOnStage(id)?.focus({ preventScroll: true });
}

function showTidy() {
  byId("btnMineTidy").hidden = !isMovable() || !Object.keys(movesNow()).length;
}

export function startDragging() {
  stage().addEventListener("pointerdown", press);
  stage().addEventListener("pointermove", drag);
  stage().addEventListener("pointerup", (e) => { if (held?.pointer === e.pointerId) end(true); });
  stage().addEventListener("pointercancel", (e) => { if (held?.pointer === e.pointerId) end(false); });
  stage().addEventListener("lostpointercapture", (e) => { if (held?.moving && held.pointer === e.pointerId) end(true); });
  stage().addEventListener("keydown", nudge);
  addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || !held?.moving) return;
    e.preventDefault();
    e.stopPropagation();
    end(false, false);
  }, { capture: true });
  byId("btnMineTidy").onclick = () => putMoves({});
  onChange(showTidy);
  onPictureChange(showTidy);
}
