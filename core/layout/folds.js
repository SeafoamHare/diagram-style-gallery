import { outline, reach } from "./shape.js";
import { GAP, GUTTER, TRACK } from "./spacing.js";

const furthest = (list, sign) => (list.length ? list.reduce((p, q) => ((q.pos - p.pos) * sign > 0 ? q : p)) : null);

function spaceRow(wants) {
  const order = wants.slice().sort((p, q) => p.at - q.at || p.it.seq - q.it.seq);
  const fwd = [];
  const bwd = [];
  order.forEach(({ it, at }, i) => {
    const o = order[i - 1];
    fwd[i] = i ? Math.max(at, fwd[i - 1] + o.it.after + GAP.node + it.before) : at;
  });
  for (let i = order.length - 1; i >= 0; i--) {
    const { it, at } = order[i];
    const o = order[i + 1];
    bwd[i] = o ? Math.min(at, bwd[i + 1] - o.it.before - GAP.node - it.after) : at;
  }
  return new Map(order.map(({ it }, i) => [it, (fwd[i] + bwd[i]) / 2]));
}

function planCut(l, { items, segments }, across, { framesOf, horizontal }, keep) {
  const row = items.filter((it) => it.layer === l);
  const next = items.filter((it) => it.layer === l + 1);
  const shown = segments.filter((s) => s.e.src.kind !== "hidden");
  const into = (it) => segments.filter((s) => s.to === it);
  let kept = next.filter((it) => !it.dummy && !framesOf(it.cluster).length && !segments.some((s) => s.from === it)
    && into(it).length === 1 && shown.includes(into(it)[0]));
  if (!keep || kept.length === next.length) kept = [];

  const last = furthest(row, 1);
  const free = (it) => !it.dummy && it.after - it.half < 0.5;

  let crossing;
  let ports;
  let keptPos;
  const portOf = (s) => (ports.has(s) ? ports.get(s) : s.fromPort);
  for (;;) {
    crossing = across[l].filter((s) => !kept.includes(s.to));
    ports = new Map();
    if (crossing.some((s) => s.from === last) && free(last)) {
      const down = shown.filter((s) => s.from === last && !crossing.includes(s)).sort((p, q) => p.to.pos - q.to.pos || p.e.id - q.e.id);
      const room = horizontal ? 20 : 24;
      down.forEach((s, i) => ports.set(s, last.pos + (i - (down.length - 1) / 2) * room));
    }
    const wants = kept.map((it) => ({ it, at: portOf(into(it)[0]) }));
    keptPos = spaceRow(wants);
    const moved = (w) => Math.abs(keptPos.get(w.it) - w.at);
    const off = wants.filter((w) => moved(w) > 0.5);
    if (!off.length) break;
    const worst = off.reduce((p, q) => (moved(q) > moved(p) ? q : p)).it;
    kept = kept.filter((it) => it !== worst);
  }
  const keptSegs = shown.filter((s) => kept.includes(s.to));
  const labelled = (list) => list.filter((s) => s.last && s.e.labelW);

  const shapes = new Map();
  const shape = (bandFrom, bandTo) => {
    const key = `${bandFrom}/${bandTo}`;
    if (shapes.has(key)) return shapes.get(key);
    const before = new Map();
    const after = new Map();
    for (const s of crossing) {
      const at = s.e.chain.indexOf(s.from);
      s.e.chain.forEach((it, k) => { if (it.dummy) (k <= at ? before : after).set(it, s); });
    }
    const memos = { right: new Map(), left: new Map() };
    const once = (side, it, work) => {
      if (!memos[side].has(it)) memos[side].set(it, work());
      return memos[side].get(it);
    };
    const outermost = (it, sign, gone) => furthest(items.filter((o) => o.layer === it.layer && !gone(o)), sign) === it;
    const clearRight = (it) => once("right", it, () => free(it) && outermost(it, 1, (o) => before.has(o) && !!source(before.get(o))));
    const clearLeft = (it) => once("left", it, () => !it.dummy && outermost(it, -1, (o) => kept.includes(o) || (after.has(o) && !!sink(after.get(o)))));
    const source = (s) => {
      const it = s.e.chain[0];
      return it.layer >= bandFrom && clearRight(it) ? it : null;
    };
    const sink = (s) => {
      const it = s.e.chain.at(-1);
      return it.layer <= bandTo && clearLeft(it) ? it : null;
    };
    const bottom = crossing.filter((s) => !source(s)).sort((p, q) => p.fromPort - q.fromPort || p.e.id - q.e.id);
    const top = crossing.filter((s) => !sink(s)).sort((p, q) => q.toPort - p.toPort || p.e.id - q.e.id);
    const unused = new Set(crossing.flatMap((s) => {
      const chain = s.e.chain;
      const at = chain.indexOf(s.from);
      return chain.filter((it, k) => it.dummy && ((source(s) && k <= at) || (sink(s) && k > at)));
    }));
    const made = {
      source, sink, unused,
      bottomRow: new Map(bottom.map((s, i) => [s, bottom.length - 1 - i])),
      topRow: new Map(top.map((s, i) => [s, i])),
      rows: bottom.length,
      tops: top.length,
    };
    shapes.set(key, made);
    return made;
  };
  return {
    kept, keptSegs, keptPos,
    keptThick: Math.max(0, ...kept.map((it) => it.long)),
    keptZone: labelled(keptSegs).length ? (horizontal ? Math.max(...labelled(keptSegs).map((s) => s.e.labelW)) + 6 : 20) : 0,
    crossing, portOf, shape,
    gutter: Math.max(GUTTER, ...labelled(crossing).map((s) => (horizontal ? 9 : s.e.labelW / 2) + 6)),
  };
}

export const planCuts = (made, across, options) => Array.from({ length: Math.max(0, options.layerCount - 1) }, (_, l) => {
  const skip = planCut(l, made, across, options, false);
  const keep = planCut(l, made, across, options, true);
  return { skip, keep: keep.kept.length ? keep : skip };
});

function permutations(list) {
  if (list.length < 2) return [list];
  return list.flatMap((x, i) => permutations([...list.slice(0, i), ...list.slice(i + 1)]).map((rest) => [x, ...rest]));
}

function clashes(a, b) {
  let cost = 0;
  for (let i = 1; i < a.length; i++) for (let j = 1; j < b.length; j++) {
    const [p, q, r, s] = [a[i - 1], a[i], b[j - 1], b[j]];
    const flatA = Math.abs(p[0] - q[0]) < 0.5;
    const flatB = Math.abs(r[0] - s[0]) < 0.5;
    const span = (u, v, k) => [Math.min(u[k], v[k]), Math.max(u[k], v[k])];
    if (flatA === flatB) {
      const [k, along] = flatA ? [0, 1] : [1, 0];
      const [lo1, hi1] = span(p, q, along);
      const [lo2, hi2] = span(r, s, along);
      if (Math.abs(p[k] - r[k]) < 3 && Math.min(hi1, hi2) - Math.max(lo1, lo2) > 1) cost += 100;
      continue;
    }
    const [h1, h2, v1, v2] = flatA ? [p, q, r, s] : [r, s, p, q];
    const [clo, chi] = span(h1, h2, 1);
    const [mlo, mhi] = span(v1, v2, 0);
    if (v1[1] > clo + 0.5 && v1[1] < chi - 0.5 && h1[0] > mlo + 0.5 && h1[0] < mhi - 0.5) cost += 1;
  }
  return cost;
}

export function tidyPath(points) {
  const out = [];
  for (const q of points) {
    const p = out.at(-1);
    if (p && Math.abs(p[0] - q[0]) < 0.5 && Math.abs(p[1] - q[1]) < 0.5) continue;
    const o = out.at(-2);
    if (o && ((Math.abs(o[0] - p[0]) < 0.5 && Math.abs(p[0] - q[0]) < 0.5) || (Math.abs(o[1] - p[1]) < 0.5 && Math.abs(p[1] - q[1]) < 0.5))) out.pop();
    out.push(q);
  }
  return out;
}

function sideOffsets(list, it, key) {
  const step = list.length > 1 ? Math.min(12, Math.max(4, (it.main - 8) / (list.length - 1))) : 0;
  const sorted = list.slice().sort((p, q) => key(p) - key(q) || p.e.id - q.e.id);
  return new Map(sorted.map((s, i) => [s, (i - (sorted.length - 1) / 2) * step]));
}

export function routeCut(plan, { bandFrom, bandTo, edge, centerMain, across, trackBase, horizontal }) {
  const { crossing } = plan;
  const { source, sink, bottomRow, topRow } = plan.shape(bandFrom, bandTo);
  const topMain = (s) => 2 + topRow.get(s) * TRACK;
  const bottomMain = (s) => trackBase + bottomRow.get(s) * TRACK;
  const grouped = (pick) => [...new Set(crossing.map(pick).filter(Boolean))].map((it) => [it, crossing.filter((s) => pick(s) === it)]);
  const exitOff = new Map(grouped(source).flatMap(([it, list]) => [...sideOffsets(list, it, (s) => (sink(s) ? centerMain(sink(s)) : topMain(s)))]));
  const exitMain = (s) => (source(s) ? centerMain(source(s)) + exitOff.get(s) : bottomMain(s));
  const entryOff = new Map(grouped(sink).flatMap(([it, list]) => [...sideOffsets(list, it, exitMain)]));

  const build = (s, lane) => {
    const x = edge + plan.gutter + lane * TRACK;
    const pts = [];
    const from = source(s);
    if (from) {
      const m = exitMain(s);
      pts.push([m, across(from) + reach(from, exitOff.get(s), horizontal)], [m, x]);
    } else {
      const c = across(s.from, s.fromPort);
      if (!s.from.dummy) pts.push([centerMain(s.from) + outline(s.from, s.fromPort - s.from.pos, horizontal), c]);
      pts.push([bottomMain(s), c], [bottomMain(s), x]);
    }
    const to = sink(s);
    if (to) {
      const m = centerMain(to) + entryOff.get(s);
      pts.push([m, x], [m, across(to) - reach(to, entryOff.get(s), horizontal)]);
    } else {
      const c = across(s.to, s.toPort);
      pts.push([topMain(s), x], [topMain(s), c]);
      if (!s.to.dummy) pts.push([centerMain(s.to) - outline(s.to, s.toPort - s.to.pos, horizontal), c]);
    }
    return pts;
  };

  const base = crossing.slice().reverse();
  let best = null;
  for (const order of base.length <= 5 ? permutations(base) : [base]) {
    const paths = order.map((s, lane) => build(s, lane));
    let cost = 0;
    paths.forEach((a, i) => paths.slice(i + 1).forEach((b) => { cost += clashes(a, b); }));
    if (!best || cost < best.cost) best = { cost, routes: new Map(order.map((s, i) => [s, paths[i]])) };
  }
  return { routes: best ? best.routes : new Map(), source, sink };
}

export function placeOnPath(label, points, taken, walls) {
  const overlap = (a, o) => a.x < o.x + o.w && a.x + a.w > o.x && a.y < o.y + o.h && a.y + a.h > o.y;
  const near = (a, o) => overlap({ x: a.x - 4, y: a.y - 4, w: a.w + 8, h: a.h + 8 }, o);
  let best = null;
  points.slice(1).forEach(([x1, y1], i) => {
    const [x0, y0] = points[i];
    const flat = Math.abs(y0 - y1) < 0.5;
    const long = Math.abs(x1 - x0) + Math.abs(y1 - y0);
    const room = long - (flat ? label.w : label.h) - 8;
    for (const f of [0.5, 0.4, 0.6, 0.3, 0.7, 0.2, 0.8]) {
      const at = { ...label, x: x0 + (x1 - x0) * f - label.w / 2, y: y0 + (y1 - y0) * f - label.h / 2 };
      const bad = taken.filter((o) => overlap(at, o)).length * 1000 + walls.filter((o) => near(at, o)).length * 300
        + Math.max(0, -room) * 4 + Math.abs(f - 0.5) * 10 + (flat === label.flat ? 0 : 20);
      if (!best || bad < best.bad) best = { bad, at };
    }
  });
  const { flat, ...placed } = best ? best.at : label;
  return placed;
}
