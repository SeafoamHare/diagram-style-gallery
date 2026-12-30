import { fit, layout } from "./layout/index.js";
import { PAPERS } from "./paper.js";
import { parse } from "./parse/index.js";

export const MOST_FOCUS = 300;
/**
 * @param {unknown} focus
 * @returns {string | string[] | undefined}
 */
export function readFocus(focus) {
  if (typeof focus === "string") return focus.slice(0, 200);
  if (!Array.isArray(focus)) return undefined;
  const ids = [...new Set(focus.filter((id) => typeof id === "string").map((id) => id.slice(0, 200)))].slice(0, MOST_FOCUS);
  return focusOf(ids);
}
/** @param {string | string[] | undefined} focus */
export const focusList = (focus) => (focus === undefined ? [] : [focus].flat().filter(Boolean));
/** @param {string[]} ids */
export const focusOf = (ids) => (ids.length === 1 ? ids[0] : ids.length ? ids : "");

function applyFocus(graph, focus) {
  const ids = focusList(focus);
  if (focus === undefined || (ids.length && !graph.nodes.some((n) => ids.includes(n.id)))) return;
  for (const n of graph.nodes) {
    if (ids.includes(n.id)) n.role = "core";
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

/**
 * @param {any} example
 * @param {any} named
 * @param {Record<string, string> | undefined} decorations
 */
export function decorateExample(example, named, decorations) {
  if (!decorations) return example;
  const ids = named.plan.nodes.map(({ id }) => id);
  const at = (id) => example.plan.nodes[ids.indexOf(id)].id;
  return { ...example, plan: { ...example.plan, decorations: Object.fromEntries(Object.entries(decorations).map(([id, kind]) => [at(id), kind])) } };
}
