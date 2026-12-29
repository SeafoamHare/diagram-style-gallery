import { CYL_RY, HEX_INSET } from "./shape.js";
import { ARROW, GUTTER, LOOP, MARGIN, TRACK } from "./spacing.js";

const tidy = (v) => Math.round(v * 100) / 100;

function backOnLine(label, points, taken) {
  const [cx, cy] = [label.x + label.w / 2, label.y + label.h / 2];
  const pairs = points.slice(1).map((q, i) => [points[i], q]);
  const on = ([[x0, y0], [x1, y1]]) => cx > Math.min(x0, x1) - 1 && cx < Math.max(x0, x1) + 1 && cy > Math.min(y0, y1) - 1 && cy < Math.max(y0, y1) + 1;
  if (pairs.some(on)) return label;
  const hits = (at) => taken.filter((o) => at.x < o.x + o.w && at.x + at.w > o.x && at.y < o.y + o.h && at.y + at.h > o.y).length;
  let best = null;
  for (const [[x0, y0], [x1, y1]] of pairs) {
    const long = Math.abs(x1 - x0) + Math.abs(y1 - y0);
    const room = long - (y0 === y1 ? label.w : label.h);
    for (const f of [0.5, 0.4, 0.6, 0.3, 0.7]) {
      const at = { ...label, x: x0 + (x1 - x0) * f - label.w / 2, y: y0 + (y1 - y0) * f - label.h / 2 };
      const bad = hits(at) * 1000 + Math.max(0, 16 - room) * 4 - Math.min(long, 200) / 10;
      if (!best || bad < best.bad) best = { bad, at };
    }
  }
  return best ? best.at : label;
}

function cutAtFrame(points, f) {
  const within = ([x, y]) => x > f.x - 0.5 && x < f.x + f.w + 0.5 && y > f.y - 0.5 && y < f.y + f.h + 0.5;
  let i = points.length - 1;
  while (i >= 0 && within(points[i])) i--;
  if (i < 0 || i === points.length - 1) return points;
  const [[x0, y0], [x1, y1]] = [points[i], points[i + 1]];
  const edge = Math.abs(y0 - y1) < Math.abs(x0 - x1) ? [x0 < x1 ? f.x : f.x + f.w, y0] : [x0, y0 < y1 ? f.y : f.y + f.h];
  return [...points.slice(0, i + 1), edge];
}

function outline(it, v, horizontal) {
  if (it.dummy) return 0;
  const half = it.main / 2;
  const off = Math.min(Math.abs(v - it.pos), it.half);
  if (it.node.shape === "diamond") return half * (1 - off / it.half);
  if (it.node.shape === "store" && !horizontal) return half - CYL_RY * (1 - Math.sqrt(1 - (off / it.half) ** 2));
  if (it.node.shape === "hex") {
    if (horizontal) return half - HEX_INSET * (off / it.half);
    return off > it.half - HEX_INSET ? half * ((it.half - off) / HEX_INSET) : half;
  }
  if (it.node.shape === "pill") {
    const r = Math.min(half, it.half);
    const into = off - (it.half - r);
    return into > 0 ? half - r + Math.sqrt(Math.max(0, r * r - into * into)) : half;
  }
  return half;
}

export function emit({ items, segments }, { flow, loops }, { thick, clusterBlocks, startPad, labelZone, across, fold, outerSize }, { horizontal, mirrored }, cuts = []) {
  const { layerStart, trackBase, bands, mainSize, crossSize } = fold(cuts);
  const bandOf = (l) => bands.find((b) => l <= b.to);
  const beside = (l, c) => c + bandOf(l).shift;
  const centerMain = (it) => layerStart[it.layer] + thick[it.layer] / 2;

  const point = (m, c) => {
    const mm = (mirrored ? mainSize - m : m) + MARGIN;
    const cc = c + MARGIN;
    return horizontal ? [tidy(mm), tidy(cc)] : [tidy(cc), tidy(mm)];
  };
  const rect = (m0, m1, c0, c1) => {
    const [x0, y0] = point(m0, c0);
    const [x1, y1] = point(m1, c1);
    return { x: Math.min(x0, x1), y: Math.min(y0, y1), w: tidy(Math.abs(x1 - x0)), h: tidy(Math.abs(y1 - y0)) };
  };

  const outNodes = items.filter((it) => !it.dummy).map((it) => {
    const m = centerMain(it);
    const c = beside(it.layer, it.pos);
    return {
      ...rect(m - it.main / 2, m + it.main / 2, c - it.half, c + it.half),
      id: it.node.id, shape: it.node.shape, role: it.node.role,
      titleLines: it.size.titleLines, subLines: it.size.subLines,
    };
  });
  const outClusters = clusterBlocks.map((b) => ({
    ...rect(
      layerStart[b.lo] - b.padLo,
      layerStart[b.hi] + thick[b.hi] + b.padHi,
      beside(b.lo, b.pos - b.before), beside(b.lo, b.pos + b.after),
    ),
    title: b.cluster.title,
    id: b.cluster.id,
  }));
  const frameRect = new Map(clusterBlocks.map((b, i) => [b.cluster.index, outClusters[i]]));

  const outEdges = [];
  for (const e of flow) {
    if (e.src.kind === "hidden") continue;
    const segs = segments.filter((s) => s.e === e);
    const pts = [];
    for (const s of segs) {
      const l = s.from.layer;
      const [from, to] = [beside(l, s.fromPort), beside(l + 1, s.toPort)];
      if (!s.from.dummy) pts.push([centerMain(s.from) + outline(s.from, s.fromPort, horizontal), from]);
      if (cuts.includes(l)) {
        const lane = (across[l].length - 1 - across[l].indexOf(s)) * TRACK;
        const aside = bandOf(l).edge + GUTTER + lane;
        pts.push([trackBase[l] + lane, from], [trackBase[l] + lane, aside], [2 + lane, aside], [2 + lane, to]);
      } else if (s.track !== undefined) {
        const t = trackBase[l] + s.track * TRACK;
        pts.push([t, from], [t, to]);
      }
      if (!s.to.dummy) pts.push([centerMain(s.to) - outline(s.to, s.toPort, horizontal), to]);
    }
    let label = null;
    if (e.labelW) {
      const lastSeg = segs[segs.length - 1];
      const l = lastSeg.to.layer;
      const zoneEnd = layerStart[l] - ARROW - startPad(l);
      const [cx, cy] = point(zoneEnd - labelZone[l] / 2, beside(l, lastSeg.toPort));
      label = { text: e.src.label, x: cx - e.labelW / 2, y: cy - 9, w: e.labelW, h: 18 };
    }
    let points = pts.map(([m, c]) => point(m, c));
    if (e.reversed) points.reverse();
    const uncut = points;
    if (e.src.toGroup !== undefined) points = cutAtFrame(points, frameRect.get(e.src.toGroup));
    if (e.src.fromGroup !== undefined) points = cutAtFrame(points.reverse(), frameRect.get(e.src.fromGroup)).reverse();
    if (label && points !== uncut) label = backOnLine(label, points, [...outNodes, ...outEdges.map((o) => o.label).filter(Boolean)]);
    outEdges.push({ points, kind: e.src.kind, head: e.src.head, tail: e.src.tail, label, from: e.src.from, to: e.src.to });
  }
  for (const e of loops) {
    if (e.src.kind === "hidden") continue;
    const labelled = loops.filter((o) => o.a === e.a && o.labelW);
    const it = items[e.a];
    const m = centerMain(it);
    const reach = Math.min(16, it.main / 4);
    const edge = beside(it.layer, it.pos + it.half);
    const from = edge + LOOP.label;
    const line = labelled.indexOf(e) * LOOP.line;
    const top = m - (labelled.length * LOOP.line) / 2 + line;
    const place = horizontal ? rect(m - e.labelW / 2, m + e.labelW / 2, from + line, from + line + LOOP.line) : rect(top, top + LOOP.line, from, from + e.labelW);
    outEdges.push({
      points: [[m - reach, edge], [m - reach, edge + LOOP.out], [m + reach, edge + LOOP.out], [m + reach, edge]].map(([a, b]) => point(a, b)),
      kind: e.src.kind, head: e.src.head, tail: e.src.tail, label: e.labelW ? { text: e.src.label, ...place } : null, from: e.src.from, to: e.src.to,
    });
  }

  return { ...outerSize({ mainSize, crossSize }), horizontal, nodes: outNodes, clusters: outClusters, edges: outEdges };
}
