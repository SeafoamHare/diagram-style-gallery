import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { basename, extname, join, relative } from "node:path";
import { planOf } from "../core/plan.js";
import { wrong } from "./language.js";

const MERMAID = /\.(?:mmd|mermaid)$/i;
const MARKDOWN = /\.(?:md|markdown)$/i;
export const isMarkdown = (path) => MARKDOWN.test(path);

function mermaidBlocks(text) {
  const written = [...text.matchAll(/^[ \t]*<!-- diagram ([^\s>]+) -->\r?\n[\s\S]*?^[ \t]*<!-- \/diagram -->/gm)].map((m) => ({ name: m[1], from: m.index, to: m.index + m[0].length }));
  return [...text.matchAll(/^([ \t]*)(`{3,}|~{3,})[ \t]*mermaid\b.*\r?\n([\s\S]*?)^[ \t]*\2[ \t]*$/gm)].map((m) => ({
    source: m[3].replace(new RegExp(`^${m[1]}`, "gm"), ""),
    line: text.slice(0, m.index).split("\n").length,
    fence: m[0],
    indent: m[1],
    ...(written.find((w) => m.index > w.from && m.index < w.to) || { name: "", from: m.index, to: m.index + m[0].length }),
  }));
}

function nameBlocks(blocks) {
  const taken = new Set(blocks.map((b) => b.name).filter(Boolean));
  blocks.forEach((b, i) => {
    if (b.name) return;
    const res = planOf(b.source);
    const title = ((res.ok && res.graph.title) || "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-+|-+$/g, "").slice(0, 40);
    let name = title || String(i + 1);
    for (let k = 2; taken.has(name); k++) name = title ? `${title}-${k}` : String(i + k);
    taken.add(name);
    b.name = name;
  });
}

function findSources(folder) {
  return readdirSync(folder, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1)).flatMap((entry) => {
    const path = join(folder, entry.name);
    if (entry.isDirectory()) return /^\.|^node_modules$/.test(entry.name) ? [] : findSources(path);
    return MERMAID.test(entry.name) ? [path] : [];
  });
}

function sourcesIn(file, target, { folder, write }) {
  const text = readFileSync(file, "utf8").replace(/^\ufeff/, "");
  if (!isMarkdown(file)) return [{ file, target, source: text, line: 0, lenient: folder, mermaid: MERMAID.test(file) }];
  const blocks = mermaidBlocks(text);
  if (!blocks.length) wrong(`${file} 裡沒有 \`\`\`mermaid 區塊`, `There are no \`\`\`mermaid blocks in ${file}`);
  if (write) nameBlocks(blocks);
  return blocks.map((b, i) => ({ file, target: `${target}-${b.name || i + 1}`, ...b, lenient: true, mermaid: true, embed: true }));
}

export function collect(inputs, { out, write }) {
  const found = [];
  for (const input of inputs) {
    if (!existsSync(input)) wrong(`找不到 ${input}`, `${input} does not exist`);
    const folder = statSync(input).isDirectory();
    const files = folder ? findSources(input) : [input];
    if (!files.length) wrong(`${input} 裡沒有 .mmd 或 .mermaid 檔`, `There are no .mmd or .mermaid files in ${input}`);
    for (const file of files) {
      if (/\.svg$/i.test(file)) wrong(`${file} 已經是圖了，請指定原始檔`, `${file} is a picture already; name its source`);
      const path = out === undefined ? file : join(out, folder ? relative(input, file) : basename(file));
      found.push(...sourcesIn(file, path.slice(0, path.length - extname(path).length), { folder, write }));
    }
  }
  return found.filter((a, i) => found.findIndex((b) => b.file === a.file && b.target === a.target) === i);
}

export function refuseSharedTargets(jobs) {
  for (const job of jobs) {
    const twin = jobs.find((other) => other !== job && other.target === job.target);
    if (twin) wrong(`${job.file} 和 ${twin.file} 會寫到同一個檔案 ${job.target}`, `${job.file} and ${twin.file} would both be written to ${job.target}`);
  }
}
