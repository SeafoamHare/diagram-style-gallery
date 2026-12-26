import { FONT, textWidth } from "../text.js";
import { assignLayers, breakCycles } from "./layers.js";

export function layerEdges(graph, framesOf) {
  const index = new Map(graph.nodes.map((n, i) => [n.id, i]));
  const n = graph.nodes.length;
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
  return { flow, loops, layerOf, layerCount };
}
