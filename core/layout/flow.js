import { FONT, textWidth } from "../text.js";
import { assignLayers, breakCycles } from "./layers.js";
import { CYL_RY, HEX_INSET, measure } from "./shape.js";

const GAP = { node: 30, dummy: 16, cluster: 34 };
const PAD = 18;
const TITLE_PAD = 34;
const TRACK = 13;
const ARROW = 20;
const MARGIN = 36;
const tidy = (v) => Math.round(v * 100) / 100;
const GUTTER = 30;
const HOME = [1, 5];

function placeItems(items, gapOf) {
  const order = items.slice().sort((p, q) => p.want - q.want || p.pos - q.pos || p.seq - q.seq);
  const clash = (p, q) => p.lo <= q.hi && q.lo <= p.hi;
  const fwd = new Map();
  const bwd = new Map();
  for (let i = 0; i < order.length; i++) {
    const it = order[i];
    let x = it.want;
    for (let j = 0; j < i; j++) {
      const o = order[j];
      if (clash(it, o)) x = Math.max(x, fwd.get(o) + o.after + gapOf(it, o) + it.before);
    }
    fwd.set(it, x);
  }
  for (let i = order.length - 1; i >= 0; i--) {
    const it = order[i];
    let x = it.want;
    for (let j = order.length - 1; j > i; j--) {
      const o = order[j];
      if (clash(it, o)) x = Math.min(x, bwd.get(o) - o.before - gapOf(it, o) - it.after);
    }
    bwd.set(it, x);
  }
  for (const it of order) it.pos = (fwd.get(it) + bwd.get(it)) / 2;
}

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

export function arrange(graph) {
  const horizontal = graph.direction === "LR" || graph.direction === "RL";
  const mirrored = graph.direction === "RL" || graph.direction === "BT";
  const index = new Map(graph.nodes.map((n, i) => [n.id, i]));
  const n = graph.nodes.length;
  const parentOf = new Map(graph.clusters.map((c) => [c.index, c.parent]));
  const framesOf = (c) => (c === null || c === undefined ? [] : [c, ...framesOf(parentOf.get(c))]);
  const inside = new Map(graph.clusters.map((c) => [c.index, []]));
  graph.nodes.forEach((node, i) => framesOf(node.cluster).forEach((c) => inside.get(c).push(i)));

  const edges = graph.edges.map((e, i) => ({
    id: i, src: e, a: index.get(e.from), b: index.get(e.to), reversed: false,
    labelW: e.label && e.kind !== "hidden" ? textWidth(e.label, FONT.label, 0.6) + 12 : 0,
  }));
  const grouped = edges.filter((e) => e.src.fromGroup !== undefined || e.src.toGroup !== undefined);
  const ends = (e) => {
    const from = e.src.fromGroup === undefined ? [e.a] : inside.get(e.src.fromGroup);
    const to = e.src.toGroup === undefined ? [e.b] : inside.get(e.src.toGroup);
    return [from.filter((i) => e.src.toGroup !== undefined || !to.includes(i)), to.filter((i) => e.src.fromGroup !== undefined || !from.includes(i))];
  };
  const plainEdges = edges.filter((e) => !grouped.includes(e));
  const order = plainEdges.slice();
  for (const e of grouped) {
    const [from, to] = ends(e);
    const last = from.filter((i) => !plainEdges.some((o) => o.a === i && o.b !== i && from.includes(o.b)));
    const first = to.filter((i) => !plainEdges.some((o) => o.b === i && o.a !== i && to.includes(o.a)));
    for (const a of last.length ? last : from) for (const b of first.length ? first : to) if (a !== b) order.push({ a, b, reversed: false });
  }
  const loops = plainEdges.filter((e) => e.a === e.b);
  breakCycles(n, order);
  const layerOf = assignLayers(n, order);
  for (const e of grouped) {
    const [from, to] = ends(e);
    let best = null;
    for (const a of from) for (const b of to) {
      const span = layerOf[b] - layerOf[a];
      if (span && (!best || (span > 0) > (best.span > 0) || ((span > 0) === (best.span > 0) && Math.abs(span) < Math.abs(best.span)))) best = { a, b, span };
    }
    if (!best) { e.a = e.b = -1; continue; }
    e.reversed = best.span < 0;
    [e.a, e.b] = e.reversed ? [best.b, best.a] : [best.a, best.b];
  }
  const flow = edges.filter((e) => e.a !== e.b);
  const layerCount = Math.max(...layerOf) + 1;

  const items = graph.nodes.map((node, i) => {
    const incoming = flow.filter((e) => e.b === i);
    const size = measure(node, horizontal, incoming.map((e) => e.labelW), flow.filter((e) => e.a === i).length);
    const cross = horizontal ? size.h : size.w;
    const hasLoop = loops.some((e) => e.a === i);
    return {
      seq: i, node, size, dummy: false, cluster: node.cluster, layer: layerOf[i], lo: layerOf[i], hi: layerOf[i],
      before: cross / 2, after: cross / 2 + (hasLoop ? 30 : 0), half: cross / 2,
      main: horizontal ? size.w : size.h, links: [], pos: 0, want: 0,
    };
  });
  const segments = [];
  for (const e of flow) {
    const around = framesOf(items[e.a].cluster).find((c) => framesOf(items[e.b].cluster).includes(c) && c !== e.src.fromGroup && c !== e.src.toGroup);
    let prev = items[e.a];
    e.chain = [prev];
    for (let l = layerOf[e.a] + 1; l < layerOf[e.b]; l++) {
      const d = {
        seq: items.length, dummy: true, cluster: around === undefined ? null : around, layer: l, lo: l, hi: l,
        before: 4, after: 4, half: 4, main: 0, links: [], pos: 0, want: 0,
      };
      items.push(d);
      segments.push({ e, from: prev, to: d });
      e.chain.push(d);
      prev = d;
    }
    segments.push({ e, from: prev, to: items[e.b], last: true });
    e.chain.push(items[e.b]);
  }
  for (const s of segments) {
    const base = s.from.dummy && s.to.dummy ? 4 : s.from.dummy || s.to.dummy ? 2 : 1;
    const home = s.from.cluster !== null && s.from.cluster === s.to.cluster;
    s.from.links.push({ to: s.to, base, home, weight: base, down: true });
    s.to.links.push({ to: s.from, base, home, weight: base, down: false });
  }

  const makeBlock = (cluster, children, members) => {
    const b = {
      seq: members[0].seq, cluster, children, members, pos: 0, want: 0,
      lo: Math.min(...members.map((m) => m.layer)), hi: Math.max(...members.map((m) => m.layer)),
    };
    const own = new Set(members);
    b.links = members.flatMap((m) => m.links.filter((l) => !own.has(l.to)).map((l) => ({ m, ...l })));
    return b;
  };
  const buildLevel = (c) => [
    ...graph.clusters.filter((k) => k.parent === c).map((k) => {
      const children = buildLevel(k.index);
      return makeBlock(k, children, children.flatMap((b) => b.members));
    }),
    ...items.filter((it) => it.cluster === c && !it.dummy).map((it) => makeBlock(null, null, [it])),
    ...flow.map((e) => e.chain.filter((it) => it.dummy && it.cluster === c)).filter((run) => run.length).map((run) => makeBlock(null, null, run)),
  ];
  const blocks = buildLevel(null);
  const everyBlock = (list) => list.flatMap((b) => (b.children ? [...everyBlock(b.children), b] : [b]));
  const allBlocks = everyBlock(blocks);
  const blockGap = (p, q) => (p.cluster || q.cluster ? GAP.cluster : p.members[0].dummy || q.members[0].dummy ? GAP.dummy : GAP.node);
  const crossPadStart = horizontal ? TITLE_PAD : PAD;

  const refreshBlock = (b) => {
    if (!b.cluster) {
      const [first] = b.members;
      Object.assign(b, { pos: first.pos, before: first.before, after: first.after });
      for (const m of b.members) m.pos = first.pos;
      return;
    }
    b.children.forEach(refreshBlock);
    const lo = Math.min(...b.children.map((m) => m.pos - m.before));
    const hi = Math.max(...b.children.map((m) => m.pos + m.after));
    const titleW = horizontal ? 0 : textWidth(b.cluster.title, FONT.label, 0.68) + 24;
    const slack = Math.max(0, titleW - (hi - lo) - PAD * 2);
    b.pos = (lo + hi) / 2;
    b.before = (hi - lo) / 2 + crossPadStart + slack / 2;
    b.after = (hi - lo) / 2 + PAD + slack / 2;
  };
  const moveBlock = (b, by) => {
    if (!by) return;
    b.pos += by;
    if (b.children) for (const c of b.children) moveBlock(c, by);
    else for (const m of b.members) m.pos += by;
  };

  const average = (links, at, fallback) => {
    const total = links.reduce((sum, l) => sum + l.weight, 0);
    return total ? links.reduce((sum, l) => sum + at(l) * l.weight, 0) / total : fallback;
  };
  const settle = (pickLinks) => {
    const picked = (links) => { const some = links.filter(pickLinks); return some.length ? some : links; };
    for (const b of allBlocks) if (!b.cluster) b.want = average(picked(b.links), (l) => l.to.pos, b.members[0].pos);
    const arrange = (list) => {
      for (const b of list) {
        if (b.children) arrange(b.children);
        refreshBlock(b);
        if (b.children) b.want = b.pos;
      }
      const before = list.map((b) => b.pos);
      placeItems(list, blockGap);
      list.forEach((b, i) => {
        const { pos } = b;
        b.pos = before[i];
        moveBlock(b, pos - before[i]);
      });
    };
    arrange(blocks);
  };

  const cost = () => {
    let c = Math.max(...blocks.map((b) => b.pos + b.after)) - Math.min(...blocks.map((b) => b.pos - b.before));
    for (let i = 0; i < segments.length; i++) {
      const s = segments[i];
      c += Math.abs(s.from.pos - s.to.pos) * (s.from.dummy || s.to.dummy ? 0.6 : 0.4);
      for (let j = i + 1; j < segments.length; j++) {
        const t = segments[j];
        if (s.from.layer !== t.from.layer) continue;
        if ((s.from.pos - t.from.pos) * (s.to.pos - t.to.pos) < 0) c += 160;
      }
    }
    return c;
  };

  const slide = (piece, pulls, rivals, gapOf, lo, hi) => {
    if (!pulls.length) return 0;
    pulls.sort((p, q) => p.at - q.at);
    const half = pulls.reduce((sum, l) => sum + l.weight, 0) / 2;
    let sum = 0;
    let k = 0;
    while (sum + pulls[k].weight < half) sum += pulls[k++].weight;
    const want = sum + pulls[k].weight === half ? (pulls[k].at + pulls[k + 1].at) / 2 : pulls[k].at;
    for (const o of rivals) {
      if (o === piece || o.lo > piece.hi || piece.lo > o.hi) continue;
      if (o.pos < piece.pos) lo = Math.max(lo, o.pos + o.after + gapOf(o, piece) + piece.before);
      else hi = Math.min(hi, o.pos - o.before - gapOf(piece, o) - piece.after);
    }
    return lo > hi ? 0 : Math.max(lo, Math.min(hi, want)) - piece.pos;
  };
  const straightenLevel = (list, reverse, lo, hi) => {
    for (const b of list.slice().sort((p, q) => (reverse ? q.pos - p.pos : p.pos - q.pos) || p.seq - q.seq)) {
      moveBlock(b, slide(b, b.links.map((l) => ({ at: b.pos + l.to.pos - l.m.pos, weight: l.weight })), list, blockGap, lo + b.before, hi - b.after));
      if (!b.children) continue;
      const start = Math.min(...b.children.map((m) => m.pos - m.before));
      const stop = Math.max(...b.children.map((m) => m.pos + m.after));
      const { pos, before, after } = b;
      straightenLevel(b.children, reverse, start, stop);
      refreshBlock(b);
      moveBlock(b, Math.max(pos - before - (b.pos - b.before), Math.min(0, pos + after - (b.pos + b.after))));
    }
  };
  const straighten = () => {
    for (let round = 0; round < 16; round++) straightenLevel(blocks, round % 2 === 1, -Infinity, Infinity);
  };

  let best = null;
  const sweeps = [(l) => !l.down, (l) => l.down, () => true, () => true];
  for (const home of graph.clusters.length ? HOME : [1]) {
    for (const b of [...items, ...allBlocks]) for (const l of b.links) l.weight = l.base * (l.home ? home : 1);
    for (const sign of [1, -1]) {
      const perLayer = new Array(layerCount).fill(0);
      for (const it of items) { it.pos = perLayer[it.layer] * sign; perLayer[it.layer] += 160; }
      for (let round = 0; round < 28; round++) {
        settle(sweeps[round % sweeps.length]);
        const rough = items.map((it) => it.pos);
        blocks.forEach(refreshBlock);
        straighten();
        const c = cost();
        if (!best || c < best.c - 0.01) best = { c, pos: items.map((it) => it.pos) };
        items.forEach((it, i) => { it.pos = rough[i]; });
      }
    }
  }
  items.forEach((it, i) => { it.pos = best.pos[i]; });
  blocks.forEach(refreshBlock);

  const partOf = new Map();
  for (const b of blocks) {
    const mates = new Set([b, ...blocks.filter((o) => o.links.some((l) => b.members.includes(l.to)))]);
    const joined = [...mates].flatMap((o) => (partOf.has(o) ? partOf.get(o) : [o]));
    const part = [...new Set(joined)];
    part.forEach((o) => partOf.set(o, part));
  }
  const parts = [...new Set(partOf.values())];
  if (parts.length > 1) {
    let at = 0;
    const seq = (part) => Math.min(...part.map((b) => b.seq));
    for (const part of parts.sort((p, q) => seq(p) - seq(q))) {
      const lo = Math.min(...part.map((b) => b.pos - b.before));
      const hi = Math.max(...part.map((b) => b.pos + b.after));
      part.forEach((b) => moveBlock(b, at - lo));
      at += hi - lo + GAP.cluster;
    }
  }

  for (const it of items) {
    if (it.dummy) continue;
    /** @type {[string, string, string, any[]][]} */
    const sides = [
      ["in", "to", "from", segments.filter((s) => s.to === it)],
      ["out", "from", "to", segments.filter((s) => s.from === it)],
    ];
    for (const [side, mine, other, seg] of sides) {
      seg.sort((p, q) => p[other].pos - q[other].pos || p.e.id - q.e.id);
      const room = seg.map((s) => (side === "in" && !horizontal && s.last && s.e.labelW ? s.e.labelW + 12 : horizontal ? 20 : 24));
      const total = room.reduce((a, b) => a + b, 0);
      let at = it.pos - total / 2;
      seg.forEach((s, i) => {
        s[`${mine}Port`] = at + room[i] / 2;
        s[`${mine}Solo`] = seg.length === 1;
        at += room[i];
      });
    }
  }
  for (const s of segments) {
    if (s.from.dummy) { s.fromPort = s.from.pos; s.fromSolo = false; }
    if (s.to.dummy) { s.toPort = s.to.pos; s.toSolo = false; }
  }
  for (const s of segments) {
    const d = s.toPort - s.fromPort;
    if (!d || Math.abs(d) > 26) continue;
    const fits = (it, v) => !it.dummy && it.node.shape !== "diamond" && Math.abs(v - it.pos) <= it.half - 14;
    if (s.toSolo && fits(s.to, s.fromPort) && !(s.last && s.e.labelW && !horizontal)) s.toPort = s.fromPort;
    else if (s.fromSolo && fits(s.from, s.toPort)) s.fromPort = s.toPort;
  }

  segments.forEach((s, i) => {
    if (Math.abs(s.toPort - s.fromPort) > 0.5) return;
    s.toPort = s.fromPort;
    if (s.to.dummy) segments[i + 1].fromPort = s.toPort;
  });

  const gaps = Array.from({ length: Math.max(0, layerCount - 1) }, () => []);
  for (const s of segments) if (Math.abs(s.toPort - s.fromPort) > 0.5) gaps[s.from.layer].push(s);
  const within = (v, s) => v > Math.min(s.fromPort, s.toPort) - 1 && v < Math.max(s.fromPort, s.toPort) + 1;
  const near = (u, v) => Math.abs(u - v) < 7;
  const penalty = (p, q) =>
    (within(p.toPort, q) ? 1 : 0) + (within(q.fromPort, p) ? 1 : 0) + (near(p.toPort, q.fromPort) ? 50 : 0);
  const trackCount = gaps.map((list) => {
    const order = [];
    for (const s of list) {
      let bestAt = 0;
      let bestCost = Infinity;
      for (let at = 0; at <= order.length; at++) {
        let c = 0;
        order.forEach((o, i) => { c += i < at ? penalty(o, s) : penalty(s, o); });
        if (c < bestCost) { bestCost = c; bestAt = at; }
      }
      order.splice(bestAt, 0, s);
    }
    let used = 0;
    order.forEach((s, i) => {
      s.track = 0;
      const lo = Math.min(s.fromPort, s.toPort) - 9;
      const hi = Math.max(s.fromPort, s.toPort) + 9;
      for (let j = 0; j < i; j++) {
        const o = order[j];
        if (Math.min(o.fromPort, o.toPort) < hi && Math.max(o.fromPort, o.toPort) > lo) s.track = Math.max(s.track, o.track + 1);
      }
      used = Math.max(used, s.track + 1);
    });
    return used;
  });

  const titleAtStart = !horizontal && !mirrored;
  const titleAtEnd = !horizontal && mirrored;
  const thick = Array.from({ length: layerCount }, (_, l) => Math.max(0, ...items.filter((it) => it.layer === l).map((it) => it.main)));
  const clusterBlocks = allBlocks.filter((b) => b.cluster).sort((p, q) => framesOf(p.cluster.index).length - framesOf(q.cluster.index).length);
  const nested = (b, side, own) => own + Math.max(0, ...b.children.filter((c) => c.cluster && c[side] === b[side]).map((c) => nested(c, side, own)));
  for (const b of clusterBlocks) {
    b.padLo = nested(b, "lo", titleAtStart ? TITLE_PAD : PAD);
    b.padHi = nested(b, "hi", titleAtEnd ? TITLE_PAD : PAD);
  }
  const startPad = (l) => Math.max(0, ...clusterBlocks.filter((b) => b.lo === l).map((b) => b.padLo));
  const endPad = (l) => Math.max(0, ...clusterBlocks.filter((b) => b.hi === l).map((b) => b.padHi));
  const labelZone = Array.from({ length: layerCount }, (_, l) => {
    const labels = segments.filter((s) => s.last && s.to.layer === l && s.e.labelW);
    return labels.length ? (horizontal ? Math.max(...labels.map((s) => s.e.labelW)) + 6 : 20) : 0;
  });
  const pads = thick.map((_, l) => ({ start: startPad(l), end: endPad(l) }));
  const across = thick.map((_, l) => segments.filter((s) => s.from.layer === l && s.e.src.kind !== "hidden").sort((p, q) => p.fromPort - q.fromPort || p.e.id - q.e.id));
  const run = (l) => Math.max(0, across[l].length - 1) * TRACK;
  const reach = thick.map((_, l) => {
    const here = [...items.filter((it) => it.layer === l), ...clusterBlocks.filter((b) => b.lo <= l && l <= b.hi)];
    return [Math.min(...here.map((it) => it.pos - it.before)), Math.max(...here.map((it) => it.pos + it.after))];
  });

  const sheet = (cuts) => {
    const layerStart = [];
    const trackBase = [];
    const bands = [{ from: 0 }];
    let main = pads[0].start;
    for (let l = 0; l < layerCount; l++) {
      const band = bands.at(-1);
      layerStart[l] = main;
      main += thick[l];
      if (l === layerCount - 1) { Object.assign(band, { to: l, end: main + pads[l].end }); break; }
      main += pads[l].end + 14;
      trackBase[l] = main;
      const ahead = labelZone[l + 1] + pads[l + 1].start + ARROW;
      if (cuts.includes(l)) {
        Object.assign(band, { to: l, end: main + run(l) + 2 });
        bands.push({ from: l + 1 });
        main = 2 + run(l) + 12 + ahead;
      } else main += Math.max(0, trackCount[l] - 1) * TRACK + 12 + ahead;
    }
    let at = 0;
    for (const band of bands) {
      const layers = reach.slice(band.from, band.to + 1);
      const lo = Math.min(...layers.map((r) => r[0]));
      band.shift = at - lo;
      band.edge = at + Math.max(...layers.map((r) => r[1])) - lo;
      at = band.edge + (band.to < layerCount - 1 ? GUTTER * 2 + run(band.to) : 0);
    }
    return { layerStart, trackBase, bands, mainSize: Math.max(...bands.map((b) => b.end)), crossSize: at };
  };
  const outer = ({ mainSize, crossSize }) => ({
    width: Math.ceil((horizontal ? mainSize : crossSize) + MARGIN * 2),
    height: Math.ceil((horizontal ? crossSize : mainSize) + MARGIN * 2),
  });

  const emit = (cuts = []) => {
  const { layerStart, trackBase, bands, mainSize, crossSize } = sheet(cuts);
  const bandOf = (l) => bands.find((b) => l <= b.to);
  const beside = (l, c) => c + bandOf(l).shift;

  const centerMain = (it) => layerStart[it.layer] + thick[it.layer] / 2;
  const outline = (it, v) => {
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
  }));
  const frameRect = new Map(clusterBlocks.map((b, i) => [b.cluster.index, outClusters[i]]));
  const cutAtFrame = (points, f) => {
    const within = ([x, y]) => x > f.x - 0.5 && x < f.x + f.w + 0.5 && y > f.y - 0.5 && y < f.y + f.h + 0.5;
    let i = points.length - 1;
    while (i >= 0 && within(points[i])) i--;
    if (i < 0 || i === points.length - 1) return points;
    const [[x0, y0], [x1, y1]] = [points[i], points[i + 1]];
    const edge = Math.abs(y0 - y1) < Math.abs(x0 - x1) ? [x0 < x1 ? f.x : f.x + f.w, y0] : [x0, y0 < y1 ? f.y : f.y + f.h];
    return [...points.slice(0, i + 1), edge];
  };

  const outEdges = [];
  for (const e of flow) {
    if (e.src.kind === "hidden") continue;
    const segs = segments.filter((s) => s.e === e);
    const pts = [];
    for (const s of segs) {
      const l = s.from.layer;
      const [from, to] = [beside(l, s.fromPort), beside(l + 1, s.toPort)];
      if (!s.from.dummy) pts.push([centerMain(s.from) + outline(s.from, s.fromPort), from]);
      if (cuts.includes(l)) {
        const lane = (across[l].length - 1 - across[l].indexOf(s)) * TRACK;
        const aside = bandOf(l).edge + GUTTER + lane;
        pts.push([trackBase[l] + lane, from], [trackBase[l] + lane, aside], [2 + lane, aside], [2 + lane, to]);
      } else if (s.track !== undefined) {
        const t = trackBase[l] + s.track * TRACK;
        pts.push([t, from], [t, to]);
      }
      if (!s.to.dummy) pts.push([centerMain(s.to) - outline(s.to, s.toPort), to]);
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
    const it = items[e.a];
    const m = centerMain(it);
    const reach = Math.min(16, it.main / 4);
    const edge = beside(it.layer, it.pos + it.half);
    outEdges.push({
      points: [[m - reach, edge], [m - reach, edge + 20], [m + reach, edge + 20], [m + reach, edge]].map(([a, b]) => point(a, b)),
      kind: e.src.kind, head: e.src.head, tail: e.src.tail, label: null, from: e.src.from, to: e.src.to,
    });
  }

  return { ...outer({ mainSize, crossSize }), horizontal, nodes: outNodes, clusters: outClusters, edges: outEdges };
  };

  const cuttable = mirrored ? [] : thick.slice(1).map((_, l) => l).filter((l) => across[l].length <= 4 && !clusterBlocks.some((b) => b.lo <= l && l < b.hi));
  return { emit, size: (cuts) => outer(sheet(cuts)), lines: (l) => across[l].length, cuttable };
}
