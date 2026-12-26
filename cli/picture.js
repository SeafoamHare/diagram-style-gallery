import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, dirname } from "node:path";
import { renderUserDiagram } from "../core/draw/diagram.js";
import { idPrefix, standaloneSVG } from "../core/draw/file.js";
import { MAX_SOURCE, encodeRecipe } from "../core/link.js";
import { isWholeDiagram } from "../core/parse/source.js";
import { planOf } from "../core/plan.js";
import { SITE } from "../core/project.js";
import { explain, say } from "./language.js";

export function draw(source, name, style, { mermaid, page }) {
  const res = planOf(source, { paper: page });
  if (!res.ok) return { error: { line: res.error.line, code: res.error.code, message: explain(res.error) } };
  if (mermaid && !isWholeDiagram(source)) {
    return { error: { line: 1, code: "noheader", message: say("沒有 flowchart 開頭。純文字步驟請存成 .txt", "does not start with flowchart. Save plain steps as .txt") } };
  }
  const { graph, plan } = res;
  const title = graph.title || "";
  const { text, w, h } = standaloneSVG(renderUserDiagram(style.recipe, idPrefix(name, style.recipe), { plan, title }));
  return { svg: text, title, boxes: graph.nodes.length, links: graph.edges.length, width: w, height: h, ignoredLines: graph.ignored || 0, skippedLines: graph.skipped || 0 };
}

export function editLink(source, style, page) {
  if (source.length > MAX_SOURCE) return null;
  return `${SITE}#r/${encodeRecipe({ name: style.name, diagram: "mine", recipe: style.recipe, mine: { source, title: "", paper: page } })}`;
}

export function drawFile({ file, target, source, line, lenient, mermaid, style }, { page, link, check }) {
  const { svg, error, ...facts } = draw(source, basename(target, ".svg"), style, { mermaid, page });
  if (error) {
    if (error.line) error.line += line;
    return { source: file, status: lenient && error.code === "unsupported" ? "skipped" : "error", error };
  }
  const result = { source: file, output: target, status: "", ...facts, ...(link && { edit: editLink(source, style, page) }) };
  const old = existsSync(target) ? readFileSync(target, "utf8").replace(/\r\n/g, "\n") : null;
  if (old !== null && !old.includes('id="dsg-')) {
    const message = say(`${target} 已存在，而且不是這個工具產生的。請先移走，或用 --out 換個資料夾`, `${target} exists and was not made by this tool. Move it away first, or use --out`);
    return { ...result, status: "error", error: { line: 0, code: "exists", message } };
  }
  if (old === svg) return { ...result, status: "unchanged" };
  if (check) return { ...result, status: "stale" };
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, svg);
  return { ...result, status: "written" };
}
