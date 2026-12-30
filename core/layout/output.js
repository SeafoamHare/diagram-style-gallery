import { placeOnPath, routeCut, tidyPath } from "./folds.js";
import { outline } from "./shape.js";
import { ARROW, LOOP, MARGIN, TRACK } from "./spacing.js";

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

export function emit({ items, segments }, { flow, loops }, { thick, clusterBlocks, startPad, labelZone, fold, outerSize }, { horizontal, mirrored }, cuts = []) {
  const { layerStart, trackBase, keptStart, bands, chosen: plans, mainSize, crossSize } = fold(cuts);
  const bandOf = (l) => bands.find((b) => l <= b.to);
  const beside = (l, c) => c + bandOf(l).shift;
  const keptAt = new Map(cuts.flatMap((l) => plans[l].kept.map((it) => [it, l])));
  const posOf = (it) => (keptAt.has(it) ? plans[keptAt.get(it)].keptPos.get(it) : it.pos);
  const across = (it, c = posOf(it)) => beside(keptAt.has(it) ? keptAt.get(it) : it.layer, c);
  const centerMain = (it) => {
    const l = keptAt.get(it);
    return l === undefined ? layerStart[it.layer] + thick[it.layer] / 2 : keptStart[l] + plans[l].keptThick / 2;
  };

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
    const c = across(it);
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

  const routes = new Map();
  const absorbed = new Map();
  for (const l of cuts) {
    const band = bandOf(l);
    const geometry = { bandFrom: band.from, bandTo: bands[bands.indexOf(band) + 1].to, edge: band.edge, centerMain, across, trackBase: trackBase[l], horizontal };
    const { routes: made, source, sink } = routeCut(plans[l], geometry);
    for (const [s, pts] of made) {
      routes.set(s, pts);
      for (const o of segments.filter((o) => o.e === s.e)) {
        if ((source(s) && o.from.layer < l) || (sink(s) && o.from.layer > l)) absorbed.set(o, s);
      }
    }
  }
  const lines = [...routes].map(([s, pts]) => ({ s, at: tidyPath(pts.map(([m, c]) => point(m, c))) }));

  const moved = new Map();
  const left = (pick) => segments.filter((o) => pick(o) && o.e.src.kind !== "hidden" && !routes.has(o) && !absorbed.has(o));
  const fits = (it, v) => !it.dummy && it.node.shape !== "diamond" && Math.abs(v - posOf(it)) <= it.half - 14;
  for (const s of new Set(absorbed.values())) {
    const [first, last] = [s.e.chain[0], s.e.chain.at(-1)];
    const [out] = left((o) => o.from === first);
    if (absorbed.has(segments.find((o) => o.e === s.e && o.from === first)) && left((o) => o.from === first).length === 1 && !cuts.includes(first.layer)) {
      const solo = left((o) => o.to === out.to).length === 1;
      if (solo && fits(out.to, first.pos)) moved.set(out, [first.pos, first.pos]);
      else if (fits(first, out.toPort)) moved.set(out, [out.toPort, out.toPort]);
    }
    const into = left((o) => o.to === last);
    if (absorbed.has(segments.find((o) => o.e === s.e && o.to === last)) && into.length === 1 && !cuts.includes(into[0].from.layer) && fits(last, into[0].fromPort)) {
      moved.set(into[0], [into[0].fromPort, into[0].fromPort]);
    }
  }

  const outEdges = [];
  for (const e of flow) {
    if (e.src.kind === "hidden") continue;
    const segs = segments.filter((s) => s.e === e);
    const pts = [];
    for (const s of segs) {
      if (absorbed.has(s)) continue;
      if (routes.has(s)) { pts.push(...routes.get(s)); continue; }
      const l = s.from.layer;
      const plan = cuts.includes(l) ? plans[l] : null;
      const [fromPort, toPort] = moved.get(s) || (plan ? [plan.portOf(s), plan.keptPos.get(s.to)] : [s.fromPort, s.toPort]);
      const [from, to] = [across(s.from, fromPort), across(s.to, toPort)];
      if (!s.from.dummy) pts.push([centerMain(s.from) + outline(s.from, fromPort - s.from.pos, horizontal), from]);
      const track = moved.has(s) || plan ? undefined : s.track;
      if (track !== undefined) {
        const t = trackBase[l] + track * TRACK;
        pts.push([t, from], [t, to]);
      }
      if (!s.to.dummy) pts.push([centerMain(s.to) - outline(s.to, toPort - posOf(s.to), horizontal), to]);
    }
    const lastSeg = segs[segs.length - 1];
    const routed = absorbed.get(lastSeg) || lastSeg;
    const aside = routes.has(routed);
    let label = null;
    if (e.labelW && aside) {
      const walls = [...outClusters, ...lines.filter((o) => o.s.e !== e).flatMap(({ at }) => at.slice(1).map(([x, y], i) => {
        const [x0, y0] = at[i];
        return { x: Math.min(x0, x), y: Math.min(y0, y), w: Math.abs(x - x0), h: Math.abs(y - y0) };
      }))];
      const taken = [...outNodes, ...outEdges.map((o) => o.label).filter(Boolean)];
      const along = lines.find((o) => o.s === routed).at;
      label = placeOnPath({ text: e.src.label, x: 0, y: 0, w: e.labelW, h: 18, flat: horizontal }, along, taken, walls);
    } else if (e.labelW) {
      const l = keptAt.get(lastSeg.to);
      const zoneEnd = l === undefined ? layerStart[lastSeg.to.layer] - ARROW - startPad(lastSeg.to.layer) : keptStart[l] - ARROW;
      const zone = l === undefined ? labelZone[lastSeg.to.layer] : plans[l].keptZone;
      const toPort = moved.has(lastSeg) ? moved.get(lastSeg)[1] : l === undefined ? lastSeg.toPort : posOf(lastSeg.to);
      const [cx, cy] = point(zoneEnd - zone / 2, across(lastSeg.to, toPort));
      label = { text: e.src.label, x: cx - e.labelW / 2, y: cy - 9, w: e.labelW, h: 18 };
    }
    let points = pts.map(([m, c]) => point(m, c));
    if (segs.some((s) => routes.has(s))) points = tidyPath(points);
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
    const edge = across(it, posOf(it) + it.half);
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
