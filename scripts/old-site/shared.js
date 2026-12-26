import { readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { COMMAND } from "../../core/project.js";

export const CONTENT = fileURLToPath(new URL("../../content", import.meta.url));
export const DIAGRAMS = ["architecture", "flowchart", "sequence"];
export const LANGS = ["zh", "en"];

export function folderFrom(argument, usage) {
  if (!argument) { console.error(`Usage: ${usage}`); process.exit(2); }
  return resolve(argument);
}
export const readText = (...path) => readFileSync(join(...path), "utf8").replace(/\r\n/g, "\n");
export const readJson = (...path) => JSON.parse(readText(...path));
export const load = (...path) => import(pathToFileURL(join(...path)).href);

const oneLine = (value) => {
  if (Array.isArray(value)) return `[${value.map(oneLine).join(", ")}]`;
  if (value && typeof value === "object") return `{ ${Object.entries(value).map(([key, v]) => `${JSON.stringify(key)}: ${oneLine(v)}`).join(", ")} }`;
  return JSON.stringify(value);
};
const isFlat = (value) => Object.values(value).every((v) => v === null || typeof v !== "object");
export function format(value, indent = "") {
  if (!value || typeof value !== "object") return JSON.stringify(value);
  if (!Object.keys(value).length) return Array.isArray(value) ? "[]" : "{}";
  const short = oneLine(value);
  if (isFlat(value) && indent.length + short.length <= 110 && !short.includes("\\n")) return short;
  const inner = `${indent}  `;
  const items = Array.isArray(value) ? value.map((v) => `${inner}${format(v, inner)}`) : Object.entries(value).map(([key, v]) => `${inner}${JSON.stringify(key)}: ${format(v, inner)}`);
  return Array.isArray(value) ? `[\n${items.join(",\n")}\n${indent}]` : `{\n${items.join(",\n")}\n${indent}}`;
}
export const writeJson = (path, value) => writeFileSync(path, `${format(value)}\n`);

export const cssFrom = (recipe) => ({
  "--color-paper": recipe.wallColor, "--color-ink": recipe.inkColor, "--color-muted": recipe.mutedColor, "--color-accent": recipe.accentColor,
});
export const promptFrom = ({ name, inspiration, swatches, spec }) => [
  `請使用「${name.zh}（${name.en}）」風格繪製這張圖表：`,
  `- 靈感與氣質：${inspiration.zh}`,
  `- 色票：${swatches.map((s) => `${s.zh} ${s.hex}`).join(" / ")}`,
  `- 視覺工藝：${spec.zh}`,
  "- 規範：正交折線、4px 網格對齊、繁體中文最低 12px、全文字通過 WCAG ≥ 4.5:1 對比。",
].join("\n");
const OLD_COMMAND = "node tools/draw.mjs";
const renamed = (from, to) => (value) => JSON.parse(JSON.stringify(value).replaceAll(from, to));
export const withOldCommand = renamed(COMMAND, OLD_COMMAND);
export const withNewCommand = renamed(OLD_COMMAND, COMMAND);
export const withoutGitOption = renamed(" --allow-git=root", "");
export const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
