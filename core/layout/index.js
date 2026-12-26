import { arrange } from "./flow.js";
import { layoutSequence } from "./sequence.js";

export const layout = (graph) => (graph.kind === "sequence" ? layoutSequence(graph) : arrange(graph).emit());

export function fit(graph, { ratio, least = 0, top = 0, directions = [graph.direction] }) {
  if (graph.kind === "sequence") return layout(graph);
  let best = null;
  for (const direction of directions) {
    const made = arrange({ ...graph, direction });
    const most = made.cuttable.length > 24 ? 2 : made.cuttable.length > 14 ? 3 : 4;
    const consider = (cuts, from) => {
      const { width, height } = made.size(cuts);
      const [wide, tall] = [ratio / width, 1 / (height + top)];
      const seen = Math.min(wide, tall, least ? ratio / least : Infinity);
      const even = least && seen === ratio / least ? 1 : 1 + 0.03 * Math.min(2, Math.max(wide, tall) / seen);
      const score = seen * even * 0.94 ** cuts.length * 0.97 ** cuts.reduce((sum, l) => sum + made.lines(l), 0);
      if (!best || score > best.score * 1.0001) best = { score, made, cuts, direction };
      if (cuts.length < most) for (let i = from; i < made.cuttable.length; i++) consider([...cuts, made.cuttable[i]], i + 1);
    };
    consider([], 0);
  }
  return { ...best.made.emit(best.cuts), direction: best.direction, folds: best.cuts.length };
}
