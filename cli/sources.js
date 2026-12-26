import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { basename, extname, join, relative } from "node:path";
import { planOf } from "../core/plan.js";
import { wrong } from "./language.js";

const MERMAID = /\.(?:mmd|mermaid)$/i;
const MARKDOWN = /\.(?:md|markdown)$/i;
export const isMarkdown = (path) => MARKDOWN.test(path);

function fencesIn(text) {
  const found = [];
  let open = null;
  let at = 0;
  for (const line of text.split(/(?<=\n)/)) {
    const [, indent, marks, info] = line.match(/^([ \t]*)(`{3,}|~{3,})[ \t]*(.*?)\s*$/) ?? [];
    const closes = open && marks && !info && marks.startsWith(open.marks);
    if (closes) found.push({ ...open, end: at, to: at + line.replace(/\r?\n$/, "").length });
    if (closes) open = null;
    else if (!open && marks && !(marks.startsWith("`") && info.includes("`"))) open = { indent, marks, info, from: at, start: at + line.length };
    at += line.length;
  }
  return found;
}

function mermaidBlocks(text) {
  const written = [...text.matchAll(/^[ \t]*<!-- diagram ([^\s>]+) -->\r?\n[\s\S]*?^[ \t]*<!-- \/diagram -->/gm)].map((m) => ({ name: m[1], from: m.index, to: m.index + m[0].length }));
  return fencesIn(text).filter(({ info }) => /^mermaid\b/.test(info)).map(({ indent, from, start, end, to }) => ({
    source: text.slice(start, end).replace(new RegExp(`^${indent}`, "gm"), ""),
    line: text.slice(0, from).split("\n").length,
    fence: text.slice(from, to),
    indent,
    ...(written.find((w) => from > w.from && from < w.to) || { name: "", from, to }),
  }));
}

function nameBlocks(blocks, usesTitles) {
  const taken = new Set();
  for (const b of blocks) {
    if (taken.has(b.name)) b.name = "";
    if (b.name) taken.add(b.name);
  }
  blocks.forEach((b, i) => {
    if (b.name) return;
    const res = usesTitles && planOf(b.source);
    const title = ((res && res.ok && res.graph.title) || "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-+|-+$/g, "").slice(0, 40);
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
  nameBlocks(blocks, write);
  return blocks.map((b) => ({ file, target: `${target}-${b.name}`, ...b, lenient: true, mermaid: true, embed: true }));
}

export function collect(inputs, { out, write }) {
  const found = [];
  const seen = new Set();
  for (const input of inputs) {
    if (!existsSync(input)) wrong(`找不到 ${input}`, `${input} does not exist`);
    const folder = statSync(input).isDirectory();
    const files = folder ? findSources(input) : [input];
    if (!files.length) wrong(`${input} 裡沒有 .mmd 或 .mermaid 檔`, `There are no .mmd or .mermaid files in ${input}`);
    for (const file of files) {
      if (/\.svg$/i.test(file)) wrong(`${file} 已經是圖了，請指定原始檔`, `${file} is a picture already; name its source`);
      const path = out === undefined ? file : join(out, folder ? relative(input, file) : basename(file));
      const target = path.slice(0, path.length - extname(path).length);
      const key = JSON.stringify([file, target]);
      if (!seen.has(key)) found.push(...sourcesIn(file, target, { folder, write }));
      seen.add(key);
    }
  }
  return found;
}

export function refuseSharedTargets(jobs) {
  for (const job of jobs) {
    const twin = jobs.find((other) => other !== job && other.target === job.target);
    if (twin) wrong(`${job.file} 和 ${twin.file} 會寫到同一個檔案 ${job.target}`, `${job.file} and ${twin.file} would both be written to ${job.target}`);
  }
}
