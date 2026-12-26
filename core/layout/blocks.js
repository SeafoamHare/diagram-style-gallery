import { FONT, textWidth } from "../text.js";
import { GAP, PAD, TITLE_PAD } from "./spacing.js";

export const blockGap = (p, q) => (p.cluster || q.cluster ? GAP.cluster : p.members[0].dummy || q.members[0].dummy ? GAP.dummy : GAP.node);

export const titleWidth = ({ title }) => textWidth(title, FONT.label, 0.68) + 24;

export function moveBlock(b, by) {
  if (!by) return;
  b.pos += by;
  if (b.children) for (const c of b.children) moveBlock(c, by);
  else for (const m of b.members) m.pos += by;
}

function makeBlock(cluster, children, members) {
  const b = {
    seq: members[0].seq, cluster, children, members, pos: 0, want: 0,
    lo: Math.min(...members.map((m) => m.layer)), hi: Math.max(...members.map((m) => m.layer)),
  };
  const own = new Set(members);
  b.links = members.flatMap((m) => m.links.filter((l) => !own.has(l.to)).map((l) => ({ m, ...l })));
  return b;
}

export function makeBlocks(graph, items, flow, horizontal) {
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
    const titleW = horizontal ? 0 : titleWidth(b.cluster);
    const slack = Math.max(0, titleW - (hi - lo) - PAD * 2);
    b.pos = (lo + hi) / 2;
    b.before = (hi - lo) / 2 + crossPadStart + slack / 2;
    b.after = (hi - lo) / 2 + PAD + slack / 2;
  };
  return { blocks, allBlocks, refreshBlock };
}
