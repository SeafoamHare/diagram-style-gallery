import { escapeHtml } from "../../text.js";
import { FITTED } from "../boards.js";
import { renderTitleStrip } from "../header.js";
import { renderSkyline, skylineHeight } from "../skyline.js";
import { renderArchitecture } from "./architecture.js";
import { renderFlowchart } from "./flowchart.js";
import { renderSequence } from "./sequence.js";

export function translateDiagram(markup, map) {
  const swap = (text) => {
    const key = text.trim();
    return Object.hasOwn(map, key) ? text.replace(key, () => escapeHtml(map[key])) : text;
  };
  return markup
    .replace(/>([^<>]*[\u4e00-\u9fff][^<>]*)</g, (m, text) => `>${swap(text)}<`)
    .replace(/(\s[\w-]+=")([^"]*[\u4e00-\u9fff][^"]*)"/g, (m, head, text) => `${head}${swap(text)}"`);
}

/**
 * @param {string} page
 * @param {import("../../types.d.ts").Words} map
 * @param {import("../../types.d.ts").Recipe} [recipe]
 * @returns {string}
 */
export function translatePage(page, map, recipe) {
  const translated = translateDiagram(page, map);
  const title = map[page.match(/<h1><svg [^>]*aria-label="([^"]*)"/)?.[1] ?? ""];
  if (!recipe || !title || !FITTED.includes(recipe.headerBar)) return translated;
  return translated.replace(/<h1>[\s\S]*?<\/h1>/, () => `<h1>${renderTitleStrip(recipe, title)}</h1>`);
}

function withSkyline(markup, r, prefix) {
  const foot = skylineHeight(r, 960);
  if (!foot) return markup;
  return markup.replace('viewBox="0 0 960 600"', `viewBox="0 0 960 ${600 + foot}"`)
    .replace(/<rect width="100%"[^>]*>/, (wall) => `${wall}${renderSkyline(r, prefix, { x: 0, bottom: 600 + foot, width: 960 })}`);
}

const EXAMPLES = { architecture: renderArchitecture, flowchart: renderFlowchart, sequence: renderSequence };

/**
 * @param {import("../../types.d.ts").ExampleKind} kind
 * @param {import("../../types.d.ts").Recipe} recipe
 * @param {string} prefix
 * @param {import("../../types.d.ts").Words} [english]
 * @returns {string}
 */
export function renderExample(kind, recipe, prefix, english) {
  const markup = withSkyline(EXAMPLES[kind](recipe, prefix, DIAGRAM_META[kind].title), recipe, prefix);
  return english ? translateDiagram(markup, english) : markup;
}

export function exampleMeta(kind, english) {
  const meta = DIAGRAM_META[kind];
  return english ? { ...meta, title: english[meta.title] || meta.title } : meta;
}

const DIAGRAM_META = {
  architecture: { eyebrow: "ARCHITECTURE", title: "hare_code 系統架構：決策與執行分離" },
  flowchart: { eyebrow: "FLOWCHART", title: "Agent Turn 執行與工具權限判定流程" },
  sequence: { eyebrow: "SEQUENCE", title: "工具核准與沙箱執行時序" },
};
