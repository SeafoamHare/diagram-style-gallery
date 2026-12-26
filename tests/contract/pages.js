import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { SITE } from "../../core/project.js";

export const hash = (text) => createHash("sha256").update(text).digest("base64url").slice(0, 10);

const entities = { amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'", "#34": '"', "#38": "&" };
const plain = (html) => html.replace(/&(amp|lt|gt|quot|#39|#34|#38);/g, (m, name) => entities[name]);

function facts(path, html) {
  const attributes = (tag) => Object.fromEntries([...tag.matchAll(/ ([\w:-]+)="([^"]*)"/g)].map(([, name, value]) => [name, plain(value)]));
  const tags = (name) => [...html.matchAll(new RegExp(`<${name}\\b(?:"[^"]*"|[^">])*>`, "g"))].map(([tag]) => attributes(tag));
  const meta = Object.fromEntries(tags("meta").map((m) => [m.name || m.property, m.content]));
  const links = tags("link");
  const leads = tags("a").map((a) => a.href && new URL(a.href, `${SITE}${path}`).href.replace(SITE, "")).filter(Boolean);
  const words = plain(html.replace(/<(script|style|svg|head)\b[\s\S]*?<\/\1>/g, "").replace(/<(?:"[^"]*"|[^">])+>/g, ""));
  return {
    lang: html.match(/<html[^>]* lang="([^"]+)"/)?.[1],
    title: plain(html.match(/<title>([^<]*)/)?.[1] || ""),
    description: meta.description,
    canonical: links.find((l) => l.rel === "canonical")?.href,
    languages: links.filter((l) => l.hreflang).map((l) => `${l.hreflang} ${l.href}`).sort(),
    spec: links.find((l) => l.type === "text/markdown")?.href,
    preview: `${meta["og:image"]} ${meta["og:image:width"]}x${meta["og:image:height"]}`,
    card: hash([meta["og:title"], meta["og:description"], meta["og:url"], meta["og:type"], meta["twitter:card"]].join("\n")),
    ...(!/(^|\/)index\.html$/.test(path) && {
      anchors: hash([...html.matchAll(/<(?:section|li)\b[^>]* id="([^"]+)"/g)].map(([, id]) => id).sort().join("\n")),
      leads: hash([...new Set(leads)].sort().join("\n")),
      words: hash(words.replace(/\s+/g, "")),
    }),
  };
}

export function describe(folder, path) {
  const read = () => readFileSync(join(folder, path), "utf8").replace(/\r\n/g, "\n");
  if (path === "sitemap.xml") return [...read().matchAll(/<loc>([^<]+)/g)].map(([, url]) => url).sort();
  if (/^specimens\/|\.(?:md|txt|svg)$|^google/.test(path)) return hash(read());
  if (/\.html$/.test(path)) return JSON.parse(JSON.stringify(facts(path, read())));
  return "exists";
}

export const filesIn = (folder, base = "") => readdirSync(join(folder, base), { withFileTypes: true }).flatMap((entry) =>
  (entry.isDirectory() ? filesIn(folder, `${base}${entry.name}/`) : [`${base}${entry.name}`])).sort();
