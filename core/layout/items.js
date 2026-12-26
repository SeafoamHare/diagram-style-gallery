import { measure } from "./shape.js";
import { LOOP } from "./spacing.js";

function besideLoops(loops, horizontal) {
  const widths = loops.map((e) => e.labelW).filter(Boolean);
  if (!widths.length) return { room: loops.length ? LOOP.room : 0, long: 0 };
  const [wide, tall] = [Math.max(...widths), widths.length * LOOP.line];
  return { room: LOOP.label + (horizontal ? tall : wide) + 6, long: horizontal ? wide : tall };
}

export function makeItems(graph, { flow, loops, layerOf }, framesOf, horizontal) {
  const items = graph.nodes.map((node, i) => {
    const incoming = flow.filter((e) => e.b === i);
    const size = measure(node, horizontal, incoming.map((e) => e.labelW), flow.filter((e) => e.a === i).length);
    const cross = horizontal ? size.h : size.w;
    const loop = besideLoops(loops.filter((e) => e.a === i), horizontal);
    const main = horizontal ? size.w : size.h;
    return {
      seq: i, node, size, dummy: false, cluster: node.cluster, layer: layerOf[i], lo: layerOf[i], hi: layerOf[i],
      before: cross / 2, after: cross / 2 + loop.room, half: cross / 2,
      main, long: Math.max(main, loop.long), links: [], pos: 0, want: 0,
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
        before: 4, after: 4, half: 4, main: 0, long: 0, links: [], pos: 0, want: 0,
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
  return { items, segments };
}
