import { blockGap, moveBlock } from "./blocks.js";
import { GAP } from "./spacing.js";

const HOME = [1, 5];

function placeItems(items) {
  const order = items.slice().sort((p, q) => p.want - q.want || p.pos - q.pos || p.seq - q.seq);
  const clash = (p, q) => p.lo <= q.hi && q.lo <= p.hi;
  const fwd = new Map();
  const bwd = new Map();
  for (let i = 0; i < order.length; i++) {
    const it = order[i];
    let x = it.want;
    for (let j = 0; j < i; j++) {
      const o = order[j];
      if (clash(it, o)) x = Math.max(x, fwd.get(o) + o.after + blockGap(it, o) + it.before);
    }
    fwd.set(it, x);
  }
  for (let i = order.length - 1; i >= 0; i--) {
    const it = order[i];
    let x = it.want;
    for (let j = order.length - 1; j > i; j--) {
      const o = order[j];
      if (clash(it, o)) x = Math.min(x, bwd.get(o) - o.before - blockGap(it, o) - it.after);
    }
    bwd.set(it, x);
  }
  for (const it of order) it.pos = (fwd.get(it) + bwd.get(it)) / 2;
}

const average = (links, at, fallback) => {
  const total = links.reduce((sum, l) => sum + l.weight, 0);
  return total ? links.reduce((sum, l) => sum + at(l) * l.weight, 0) / total : fallback;
};

function slide(piece, pulls, rivals, lo, hi) {
  if (!pulls.length) return 0;
  pulls.sort((p, q) => p.at - q.at);
  const half = pulls.reduce((sum, l) => sum + l.weight, 0) / 2;
  let sum = 0;
  let k = 0;
  while (sum + pulls[k].weight < half) sum += pulls[k++].weight;
  const want = sum + pulls[k].weight === half ? (pulls[k].at + pulls[k + 1].at) / 2 : pulls[k].at;
  for (const o of rivals) {
    if (o === piece || o.lo > piece.hi || piece.lo > o.hi) continue;
    if (o.pos < piece.pos) lo = Math.max(lo, o.pos + o.after + blockGap(o, piece) + piece.before);
    else hi = Math.min(hi, o.pos - o.before - blockGap(piece, o) - piece.after);
  }
  return lo > hi ? 0 : Math.max(lo, Math.min(hi, want)) - piece.pos;
}

export function placeAcross(graph, { items, segments }, { blocks, allBlocks, refreshBlock }, layerCount) {
  const settle = (pickLinks) => {
    const picked = (links) => { const some = links.filter(pickLinks); return some.length ? some : links; };
    for (const b of allBlocks) if (!b.cluster) b.want = average(picked(b.links), (l) => l.to.pos, b.members[0].pos);
    const settleLevel = (list) => {
      for (const b of list) {
        if (b.children) settleLevel(b.children);
        refreshBlock(b);
        if (b.children) b.want = b.pos;
      }
      const before = list.map((b) => b.pos);
      placeItems(list);
      list.forEach((b, i) => {
        const { pos } = b;
        b.pos = before[i];
        moveBlock(b, pos - before[i]);
      });
    };
    settleLevel(blocks);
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

  const straightenLevel = (list, reverse, lo, hi) => {
    for (const b of list.slice().sort((p, q) => (reverse ? q.pos - p.pos : p.pos - q.pos) || p.seq - q.seq)) {
      moveBlock(b, slide(b, b.links.map((l) => ({ at: b.pos + l.to.pos - l.m.pos, weight: l.weight })), list, lo + b.before, hi - b.after));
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
}

export function spreadParts(blocks) {
  const partOf = new Map();
  for (const b of blocks) {
    const mates = new Set([b, ...blocks.filter((o) => o.links.some((l) => b.members.includes(l.to)))]);
    const joined = [...mates].flatMap((o) => (partOf.has(o) ? partOf.get(o) : [o]));
    const part = [...new Set(joined)];
    part.forEach((o) => partOf.set(o, part));
  }
  const parts = [...new Set(partOf.values())];
  if (parts.length < 2) return;
  let at = 0;
  const seq = (part) => Math.min(...part.map((b) => b.seq));
  for (const part of parts.sort((p, q) => seq(p) - seq(q))) {
    const lo = Math.min(...part.map((b) => b.pos - b.before));
    const hi = Math.max(...part.map((b) => b.pos + b.after));
    part.forEach((b) => moveBlock(b, at - lo));
    at += hi - lo + GAP.cluster;
  }
}
