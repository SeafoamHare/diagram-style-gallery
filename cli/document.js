import { readFileSync, writeFileSync } from "node:fs";
import { basename, dirname, relative } from "node:path";
import { SITE } from "../core/project.js";
import { editLink } from "./picture.js";

export function embedHTML(light, dark) {
  const address = (path) => encodeURI(relative(dirname(light.source), path).replace(/\\/g, "/")).replace(/[#?]/g, encodeURIComponent);
  const title = light.title || basename(light.output, ".svg");
  if (!dark) return `![${title}](${address(light.output)})`;
  const alt = title.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
  return `<picture>\n  <source media="(prefers-color-scheme: dark)" srcset="${address(dark.output)}">\n  <img alt="${alt}" src="${address(light.output)}">\n</picture>`;
}

const LONGEST_LINK = 8000;
function readerLink({ source, style }, page) {
  const link = style.id ? `${SITE}#draw/${style.id}${page ? `@${page}` : ""}/${encodeURIComponent(source.trim())}` : editLink(source, style, page);
  return link && link.length < LONGEST_LINK ? link.replace(/\(/g, "%28").replace(/\)/g, "%29") : "";
}

function blockFor({ job, light, dark }, page) {
  const link = readerLink(job, page);
  const picture = embedHTML(light, dark);
  const linked = dark ? `<a href="${link}">\n${picture}\n</a>` : `[${picture}](${link})`;
  return [
    `<!-- diagram ${job.name} -->`,
    link ? linked : picture,
    "", "<details>", `<summary>${/[\u4e00-\u9fff]/.test(job.source) ? "圖的文字" : "Diagram source"}</summary>`, "",
    job.fence.replace(/\r\n/g, "\n").replace(new RegExp(`^${job.indent}`, "gm"), ""),
    "", "</details>", "<!-- /diagram -->",
  ].join("\n").replace(/^(?=.)/gm, job.indent);
}

function withPictures(text, parts, page) {
  let out = "";
  let from = 0;
  for (const part of parts) {
    const block = blockFor(part, page);
    out += (part.job.from < from ? "\n\n" : text.slice(from, part.job.from)) + (text.includes("\r\n") ? block.replace(/\n/g, "\r\n") : block);
    from = part.job.to;
  }
  return out + text.slice(from);
}

export function updateDocument(file, parts, { page, check }) {
  const text = readFileSync(file, "utf8");
  const mark = text.startsWith("\ufeff") ? "\ufeff" : "";
  const next = mark + withPictures(text.slice(mark.length), parts, page);
  const status = next === text ? "unchanged" : check ? "stale" : "written";
  if (status === "written") writeFileSync(file, next);
  return { source: file, output: file, status, pictures: parts.length };
}
