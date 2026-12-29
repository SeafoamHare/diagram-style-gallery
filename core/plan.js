import { fit, layout } from "./layout/index.js";
import { PAPERS } from "./paper.js";
import { parse } from "./parse/index.js";

function applyFocus(graph, focus) {
  if (focus === undefined || (focus && !graph.nodes.some((n) => n.id === focus))) return;
  for (const n of graph.nodes) {
    if (n.id === focus) n.role = "core";
    else if (n.role === "core") n.role = "service";
  }
}

/**
 * @param {string} source
 * @param {import("./types.d.ts").PlanOptions} [options]
 * @returns {import("./types.d.ts").Planned}
 */
export function planOf(source, { focus, dir, prefer, page = 640, paper, decorations, looks } = {}) {
  const res = parse(source);
  if (!res.ok) return res;
  const { graph } = res;
  applyFocus(graph, focus);
  const chosen = { ...(decorations && { decorations }), ...(looks && { looks }) };
  const named = (made) => (looks ? made : { ...made, clusters: made.clusters.map(({ id, ...c }) => c) });
  if (paper && Object.hasOwn(PAPERS, paper)) {
    const { ratio, least } = PAPERS[paper];
    if (graph.auto && dir) graph.direction = dir;
    const plan = fit(graph, { ratio, least, top: 56, directions: graph.auto && !dir ? ["LR", "TD"] : [graph.direction] });
    graph.direction = plan.direction || graph.direction;
    return { ok: true, graph, plan: { ...named(plan), page: least, ratio, alt: graph.alt, ...chosen } };
  }
  if (graph.auto) graph.direction = dir || prefer || graph.direction;
  let plan = layout(graph);
  if (graph.auto && !dir && graph.direction === "LR" && plan.width > 1500) {
    graph.direction = "TD";
    plan = layout(graph);
  }
  return { ok: true, graph, plan: { ...named(plan), page, alt: graph.alt, ...chosen } };
}

export function planExample(text) {
  const { graph } = parse(text);
  graph.direction = "TD";
  graph.nodes[graph.nodes.length - 1].role = "core";
  const made = layout(graph);
  return { plan: { ...made, clusters: made.clusters.map(({ id, ...c }) => c), page: 440, alt: graph.alt }, title: graph.title, ratio: 1120 / 860 };
}
