import { PAPERS } from "../paper.js";
import { placeOnPath, tidyPath } from "./folds.js";
import { outline } from "./shape.js";
import { ARROW, MARGIN, PAD, TITLE_PAD } from "./spacing.js";

const MOST = 300;
const FAR = 4000;
const ROOM = ARROW + 4;
const EDGE = 14;
const OUT = 20;
const DIRECTIONS = /^(?:TD|LR|BT|RL)$/;
const FORWARD = { TD: "bottom", BT: "top", LR: "right", RL: "left" };
const OPPOSITE = { top: "bottom", bottom: "top", left: "right", right: "left" };
const ACROSS = { top: ["left", "right"], bottom: ["left", "right"], left: ["top", "bottom"], right: ["top", "bottom"] };
const SIGN = { top: -1, bottom: 1, left: -1, right: 1 };
const isUpright = (side) => side === "top" || side === "bottom";

const tidy = (v) => Math.round(v * 100) / 100;
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

/**
 * @param {unknown} raw
 * @returns {import("../types.d.ts").Moves | undefined}
 */
export function readMoves(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return undefined;
  const kept = Object.entries(raw).slice(0, MOST).flatMap(([id, at]) => {
    if (id.length > 1000 || !Array.isArray(at) || at.length !== 2 || !at.every(Number.isFinite)) return [];
    const [dx, dy] = at.map((v) => Math.round(clamp(v, -FAR, FAR)) || 0);
    return dx || dy ? [[id, [dx, dy]]] : [];
  });
  return kept.length ? Object.fromEntries(kept) : undefined;
}

/**
 * @param {unknown} raw
 * @returns {import("../types.d.ts").Layout | undefined}
 */
export function readLayout(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return undefined;
  const { dir, paper, nodes } = /** @type {Record<string, unknown>} */ (raw);
  const moves = readMoves(nodes);
  if (typeof dir !== "string" || !DIRECTIONS.test(dir) || !moves) return undefined;
  return { dir, ...(typeof paper === "string" && Object.hasOwn(PAPERS, paper) && { paper }), nodes: moves };
}

/**
 * @param {import("../types.d.ts").Layout | undefined} layout
 * @param {string} dir
 * @param {string} [paper]
 */
export const movesFor = (layout, dir, paper) => (layout && layout.dir === dir && (layout.paper || "") === (paper || "") ? layout.nodes : undefined);

const boxOf = ({ x, y, w, h, shape = "box" }) => ({ x, y, w, h, shape, l: x, r: x + w, t: y, b: y + h, cx: x + w / 2, cy: y + h / 2 });
const isSame = (a, b) => a.x === b.x && a.y === b.y && a.w === b.w && a.h === b.h;
const moveBy = (rect, [dx, dy]) => ({ ...rect, x: tidy(rect.x + dx), y: tidy(rect.y + dy) });

function sideOf([[x0, y0], [x1, y1]]) {
  if (Math.abs(y1 - y0) > Math.abs(x1 - x0)) return y1 > y0 ? "bottom" : "top";
  return x1 > x0 ? "right" : "left";
}
const roomOn = (box, side) => {
  const half = isUpright(side) ? box.w / 2 : box.h / 2;
  return box.shape === "diamond" ? half * 0.35 : Math.max(0, half - EDGE);
};
const middleOf = (box, side) => (isUpright(side) ? box.cx : box.cy);
function portOf(box, side, along) {
  const upright = isUpright(side);
  const off = along - middleOf(box, side);
  const item = upright ? { main: box.h, half: box.w / 2, node: { shape: box.shape } } : { main: box.w, half: box.h / 2, node: { shape: box.shape } };
  const reach = SIGN[side] * outline(item, off, !upright);
  return upright ? [along, box.cy + reach] : [box.cx + reach, along];
}
const lineOf = (box, side) => ({ top: box.t, bottom: box.b, left: box.l, right: box.r })[side];

function straightOrStepped(a, b, sa, sb, wants) {
  const gap = SIGN[sa] * (lineOf(b, sb) - lineOf(a, sa));
  if (gap < ROOM) return null;
  const [roomA, roomB] = [roomOn(a, sa), roomOn(b, sb)];
  const [midA, midB] = [middleOf(a, sa), middleOf(b, sb)];
  const lo = Math.max(midA - roomA, midB - roomB);
  const hi = Math.min(midA + roomA, midB + roomB);
  if (lo <= hi) {
    const along = clamp(wants.a ?? wants.b ?? (midA + midB) / 2, lo, hi);
    return [portOf(a, sa, along), portOf(b, sb, along)];
  }
  const [alongA, alongB] = [clamp(wants.a ?? midA, midA - roomA, midA + roomA), clamp(wants.b ?? midB, midB - roomB, midB + roomB)];
  const turn = (lineOf(a, sa) + lineOf(b, sb)) / 2;
  const bend = (along) => (isUpright(sa) ? [along, turn] : [turn, along]);
  return [portOf(a, sa, alongA), bend(alongA), bend(alongB), portOf(b, sb, alongB)];
}

function cornered(a, b, sa, sb, wants) {
  const midA = middleOf(a, sa);
  const midB = middleOf(b, sb);
  const alongA = clamp(wants.a ?? midA, midA - roomOn(a, sa), midA + roomOn(a, sa));
  const alongB = clamp(wants.b ?? midB, midB - roomOn(b, sb), midB + roomOn(b, sb));
  if (SIGN[sa] * (alongB - lineOf(a, sa)) < ROOM || SIGN[sb] * (alongA - lineOf(b, sb)) < ROOM) return null;
  const corner = isUpright(sa) ? [alongA, alongB] : [alongB, alongA];
  return [portOf(a, sa, alongA), corner, portOf(b, sb, alongB)];
}

function aroundBoth(a, b, side) {
  const far = SIGN[side] > 0 ? Math.max(lineOf(a, side), lineOf(b, side)) + OUT : Math.min(lineOf(a, side), lineOf(b, side)) - OUT;
  const [midA, midB] = [middleOf(a, side), middleOf(b, side)];
  const bend = (along) => (isUpright(side) ? [along, far] : [far, along]);
  return [portOf(a, side, midA), bend(midA), bend(midB), portOf(b, side, midB)];
}

export function route(a, b, forward, was) {
  const wantsFor = (sa, sb) => ({ a: was && was.from === sa ? was.fromAt : undefined, b: was && was.to === sb ? was.toAt : undefined });
  const back = OPPOSITE[forward];
  const sides = [forward, ...ACROSS[forward], back];
  const tries = [
    [forward, OPPOSITE[forward], straightOrStepped],
    ...ACROSS[forward].map((sb) => [forward, sb, cornered]),
    ...ACROSS[forward].map((sa) => [sa, OPPOSITE[sa], straightOrStepped]),
    [back, forward, straightOrStepped],
    ...sides.flatMap((sa) => ACROSS[sa].map((sb) => [sa, sb, cornered])),
  ];
  for (const [sa, sb, make] of tries) {
    const points = make(a, b, sa, sb, wantsFor(sa, sb));
    if (points) return tidyPath(points.map(([x, y]) => [tidy(x), tidy(y)]));
  }
  return tidyPath(aroundBoth(a, b, forward).map(([x, y]) => [tidy(x), tidy(y)]));
}

function endsOf(points, from, to) {
  const first = sideOf([points[0], points[1]]);
  const last = OPPOSITE[sideOf(points.slice(-2))];
  return {
    from: first, fromAt: isUpright(first) ? points[0][0] - from.cx : points[0][1] - from.cy,
    to: last, toAt: isUpright(last) ? points.at(-1)[0] - to.cx : points.at(-1)[1] - to.cy,
  };
}

function grownZones(clusters, graph, nodes, moved, dir) {
  const rectOf = new Map(clusters.map((c) => [c.id, c]));
  const info = new Map((graph.clusters || []).map((c) => [c.index, c]));
  const depth = (c) => (c.parent === null || c.parent === undefined ? 0 : 1 + depth(info.get(c.parent)));
  const pads = { top: dir === "TD" ? TITLE_PAD : PAD, bottom: dir === "BT" ? TITLE_PAD : PAD, side: PAD };
  const changed = new Set();
  for (const c of [...info.values()].sort((p, q) => depth(q) - depth(p))) {
    const rect = rectOf.get(c.id);
    if (!rect) continue;
    const inside = [
      ...graph.nodes.filter((n) => n.cluster === c.index && moved.has(n.id)).map((n) => nodes.find((o) => o.id === n.id)),
      ...[...info.values()].filter((o) => o.parent === c.index && changed.has(o.id)).map((o) => rectOf.get(o.id)),
    ].filter(Boolean);
    if (!inside.length) continue;
    const l = Math.min(rect.x, ...inside.map((o) => o.x - pads.side));
    const t = Math.min(rect.y, ...inside.map((o) => o.y - pads.top));
    const r = Math.max(rect.x + rect.w, ...inside.map((o) => o.x + o.w + pads.side));
    const b = Math.max(rect.y + rect.h, ...inside.map((o) => o.y + o.h + pads.bottom));
    const grown = { ...rect, x: tidy(l), y: tidy(t), w: tidy(r - l), h: tidy(b - t) };
    if (isSame(grown, rect)) continue;
    rectOf.set(c.id, grown);
    changed.add(c.id);
  }
  return clusters.map((c) => rectOf.get(c.id) || c);
}

function groupEnds(edges, graph) {
  const zoneId = (index) => (index === undefined ? undefined : (graph.clusters || []).find((c) => c.index === index)?.id);
  const left = graph.edges.filter((e) => e.kind !== "hidden");
  return edges.map((e) => {
    const at = left.findIndex((o) => o.from === e.from && o.to === e.to && (o.label || "") === (e.label ? e.label.text : ""));
    if (at < 0) return {};
    const [found] = left.splice(at, 1);
    return { from: zoneId(found.fromGroup), to: zoneId(found.toGroup) };
  });
}

export function shiftAll(plan, [dx, dy]) {
  if (!dx && !dy) return plan;
  const at = (rect) => (rect ? moveBy(rect, [dx, dy]) : rect);
  return {
    ...plan,
    nodes: plan.nodes.map(at),
    clusters: plan.clusters.map(at),
    edges: plan.edges.map((e) => ({ ...e, points: e.points.map(([x, y]) => [tidy(x + dx), tidy(y + dy)]), label: at(e.label) })),
  };
}

function bounds({ nodes, clusters, edges }) {
  const rects = [...nodes, ...clusters, ...edges.map((e) => e.label).filter(Boolean)];
  const xs = [...rects.flatMap((o) => [o.x, o.x + o.w]), ...edges.flatMap((e) => e.points.map(([x]) => x))];
  const ys = [...rects.flatMap((o) => [o.y, o.y + o.h]), ...edges.flatMap((e) => e.points.map(([, y]) => y))];
  return { l: Math.min(...xs), t: Math.min(...ys), r: Math.max(...xs), b: Math.max(...ys) };
}

/**
 * @param {any} plan
 * @param {any} graph
 * @param {import("../types.d.ts").Moves | undefined} moves
 * @param {{ fixed?: boolean }} [options]
 */
export function adjust(plan, graph, moves, { fixed = false } = {}) {
  if (!moves || plan.kind === "sequence") return plan;
  const moved = new Map(Object.entries(moves).filter(([id]) => plan.nodes.some((n) => n.id === id)));
  if (!moved.size) return plan;
  const dir = graph.direction in FORWARD ? graph.direction : "TD";
  const nodes = plan.nodes.map((n) => (moved.has(n.id) ? moveBy(n, moved.get(n.id)) : n));
  const clusters = grownZones(plan.clusters, graph, nodes, moved, dir);
  const groups = groupEnds(plan.edges, graph);
  const boxFor = (list, id, zone) => {
    const found = zone !== undefined ? list.zones.find((c) => c.id === zone) : list.nodes.find((n) => n.id === id);
    return found && boxOf(zone !== undefined ? { ...found, shape: "box" } : found);
  };
  const before = { nodes: plan.nodes, zones: plan.clusters };
  const after = { nodes, zones: clusters };

  const edges = plan.edges.map((e, i) => {
    const [a0, b0] = [boxFor(before, e.from, groups[i].from), boxFor(before, e.to, groups[i].to)];
    const [a, b] = [boxFor(after, e.from, groups[i].from), boxFor(after, e.to, groups[i].to)];
    if (!a || !b || (isSame(a, a0) && isSame(b, b0))) return e;
    const [dxa, dya, dxb, dyb] = [a.x - a0.x, a.y - a0.y, b.x - b0.x, b.y - b0.y];
    if (a.w === a0.w && a.h === a0.h && b.w === b0.w && b.h === b0.h && dxa === dxb && dya === dyb) {
      return { ...e, points: e.points.map(([x, y]) => [tidy(x + dxa), tidy(y + dya)]), label: e.label && moveBy(e.label, [dxa, dya]) };
    }
    const was = e.points.length > 1 ? endsOf(e.points, a0, b0) : undefined;
    const wants = was && {
      ...was,
      fromAt: was.fromAt + middleOf(a, was.from),
      toAt: was.toAt + middleOf(b, was.to),
    };
    return { ...e, points: route(a, b, FORWARD[dir], wants), relabel: Boolean(e.label) };
  });

  const placed = [];
  for (const e of edges) {
    if (!e.relabel) continue;
    const taken = [...nodes, ...edges.filter((o) => o !== e && !o.relabel).map((o) => o.label).filter(Boolean), ...placed];
    const walls = edges.filter((o) => o !== e).flatMap((o) => o.points.slice(1).map(([x, y], k) => {
      const [x0, y0] = o.points[k];
      return { x: Math.min(x0, x), y: Math.min(y0, y), w: Math.abs(x - x0), h: Math.abs(y - y0) };
    }));
    e.label = placeOnPath({ ...e.label, flat: Boolean(plan.horizontal) }, e.points, taken, walls);
    placed.push(e.label);
  }
  const made = { ...plan, nodes, clusters, edges: edges.map(({ relabel, ...e }) => e) };
  if (fixed) return made;
  const { l, t, r, b } = bounds(made);
  /** @type {[number, number]} */
  const shift = [MARGIN - Math.min(MARGIN, l), MARGIN - Math.min(MARGIN, t)];
  return {
    ...shiftAll(made, shift),
    width: tidy(Math.max(plan.width, r + MARGIN) + shift[0]),
    height: tidy(Math.max(plan.height, b + MARGIN) + shift[1]),
  };
}
