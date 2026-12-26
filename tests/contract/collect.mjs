import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { availableParallelism, tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { COMMANDS, DIAGRAMS, REFUSED } from "./cases.mjs";
import {
  BASE_RECIPE, COMMAND, OPTIONS, PAPERS, drawing, encodeLink, inEnglish, mermaidTheme, plan, promptFor, published, readLink, readPublished, refusal, study, styles, texts, webPage, withMainColor,
} from "./subject.mjs";

const LANGS = ["zh", "en"];
const hash = (text) => createHash("sha256").update(text).digest("base64url").slice(0, 10);

export function drawings() {
  const seen = {};
  const everyText = [...texts, ...Object.entries(DIAGRAMS).map(([key, text]) => ({ key, lang: "zh", text }))].map((x) => ({ ...x, planned: plan(x.text) }));
  const first = everyText[0];
  for (const { id, name, recipe } of styles) {
    const own = seen[id] = {};
    for (const { key, lang, planned } of everyText) own[key] = hash(drawing(recipe, lang, planned));
    for (const lang of LANGS) {
      for (const kind of ["everyday", "architecture", "flowchart", "sequence"]) own[`${kind} example.${lang}`] = hash(study(kind, recipe, lang));
      own[`web page.${lang}`] = hash(webPage("mine", recipe, lang, name, first.planned));
      own[`prompt.${lang}`] = hash(promptFor(recipe, name, lang));
    }
    for (const color of ["#00857c", "#ffee00", "#101010"]) own[`in ${color}`] = hash(drawing(withMainColor(recipe, color), first.lang, first.planned));
    own["Mermaid theme"] = hash(mermaidTheme(recipe));
  }
  const options = seen["every option"] = {};
  const varied = everyText.filter((x) => Object.hasOwn(DIAGRAMS, x.key)).slice(0, 3);
  for (const [group, values] of Object.entries(OPTIONS)) for (const value of values) {
    const recipe = { ...BASE_RECIPE, [group]: value };
    for (const { key, lang, planned } of varied) options[`${group} ${value}, ${key}`] = hash(drawing(recipe, lang, planned));
    options[`${group} ${value}, architecture`] = hash(study("architecture", recipe, "zh"));
  }
  const layouts = seen["every layout"] = {};
  const blueprint = styles.find((s) => s.id === "blueprint").recipe;
  for (const { key, lang, text } of everyText) {
    for (const paper of PAPERS) layouts[`${key}, ${paper}`] = hash(drawing(blueprint, lang, plan(text, { paper })));
    for (const dir of ["LR", "TD"]) layouts[`${key}, ${dir}`] = hash(drawing(blueprint, lang, plan(text, { dir })));
    layouts[`${key}, on a phone`] = hash(drawing(blueprint, lang, plan(text, { prefer: "TD", page: 380 })));
    layouts[`${key}, no key step`] = hash(drawing(blueprint, lang, plan(text, { focus: "" })));
  }
  seen["specimens in English"] = Object.fromEntries(published().filter((path) => path.startsWith("specimens/")).map((path) => [path, hash(inEnglish(readPublished(path)))]));
  seen["refused"] = Object.fromEntries(Object.entries(REFUSED).map(([key, text]) => [key, refusal(text)]));
  return seen;
}

const entities = { amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'" };
const plain = (html) => html.replace(/&(amp|lt|gt|quot|#39);/g, (m, name) => entities[name]);
function facts(path, html) {
  const attributes = (tag) => Object.fromEntries([...tag.matchAll(/ ([\w:-]+)="([^"]*)"/g)].map(([, name, value]) => [name, plain(value)]));
  const tags = (name) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, "g"))].map(([tag]) => attributes(tag));
  const meta = Object.fromEntries(tags("meta").map((m) => [m.name || m.property, m.content]));
  const links = tags("link");
  const here = new URL(path, "https://site.example/");
  const leads = tags("a").map((a) => a.href && new URL(a.href, here).href.replace("https://site.example/", "")).filter(Boolean);
  const words = plain(html.replace(/<(script|style|svg|head)\b[\s\S]*?<\/\1>/g, "").replace(/<[^>]+>/g, ""));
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
export function addresses() {
  const seen = {};
  for (const path of published()) {
    if (path === "sitemap.xml") seen[path] = [...readPublished(path).matchAll(/<loc>([^<]+)/g)].map(([, url]) => url).sort();
    else if (/^specimens\/|\.(?:md|txt|svg)$|^google/.test(path)) seen[path] = hash(readPublished(path));
    else if (/\.html$/.test(path)) seen[path] = facts(path, readPublished(path));
    else seen[path] = "exists";
  }
  return seen;
}

export const LANGUAGES = { zh: "zh_TW.UTF-8", en: "C.UTF-8" };
function listFiles(folder, base = "") {
  return readdirSync(join(folder, base), { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1)).flatMap((entry) => {
    const path = `${base}${entry.name}`;
    return entry.isDirectory() ? listFiles(folder, `${path}/`) : [path];
  });
}
async function runCommand({ args, input = "", files }, lang) {
  const cwd = mkdtempSync(join(tmpdir(), "dsg-contract-"));
  try {
    for (const [name, text] of Object.entries(files)) {
      mkdirSync(dirname(join(cwd, name)), { recursive: true });
      writeFileSync(join(cwd, name), text);
    }
    const { code, out, err } = await new Promise((resolve) => {
      const child = execFile(process.execPath, [COMMAND, ...args], { cwd, env: { PATH: process.env.PATH, LC_ALL: LANGUAGES[lang] }, maxBuffer: 1e8 }, (error, stdout, stderr) => resolve({ code: error ? error.code : 0, out: stdout, err: stderr }));
      child.stdin.on("error", () => {});
      child.stdin.end(input);
    });
    const written = {};
    for (const name of listFiles(cwd)) {
      const text = readFileSync(join(cwd, name), "utf8");
      if (files[name] !== text) written[name] = name.endsWith(".svg") ? hash(text) : text;
    }
    return { code, out: out.replace(/<svg[\s\S]*<\/svg>/, (svg) => `<svg ${hash(svg)}>`), err, written };
  } finally { rmSync(cwd, { recursive: true }); }
}
export async function commands() {
  const queue = COMMANDS.flatMap((c, i) => LANGS.map((lang) => ({ ...c, lang, key: `${i + 1}. ${c.args.join(" ") || "(nothing)"} [${lang}]` })));
  const seen = Object.fromEntries(queue.map((c) => [c.key, null]));
  await Promise.all(Array.from({ length: Math.max(2, availableParallelism()) }, async () => {
    for (let c = queue.shift(); c; c = queue.shift()) {
      const result = await runCommand(c, c.lang);
      seen[c.key] = c.mayGrow ? { ...result, out: result.out.split("\n") } : result;
    }
  }));
  return seen;
}

const code = encodeURIComponent;
export function newLinks() {
  const source = "---\ntitle: 退貨 & <流程>\n---\nflowchart LR\n  a[顧客 😀] --> b{收到了？}\n  b -->|是| c[退款]";
  const mine = { source, title: "" };
  const withoutFrame = ({ frame, ...recipe }) => recipe;
  const recipe = styles.find((s) => s.id === "memphis").recipe;
  const values = (link) => JSON.parse(Buffer.from(link.slice(3), "base64url"));
  const packed = (data) => `#r/${Buffer.from(JSON.stringify(data)).toString("base64url")}`;
  const older = values(encodeLink({ name: "舊的", diagram: "mine", recipe: withoutFrame(recipe), mine }));
  older[3].length = 27;
  return [
    ...styles.map((s) => encodeLink({ name: s.name, diagram: "mine", recipe: s.recipe, mine })),
    ...["architecture", "flowchart", "sequence"].map((diagram) => encodeLink({ name: "", diagram, recipe })),
    ...PAPERS.map((paper) => encodeLink({ name: "", diagram: "mine", recipe, mine: { source: "A -> B", title: "Title", focus: "B", dir: "TD", paper } })),
    encodeLink({ name: "", diagram: "mine", recipe, mine: { source: "A -> B", title: "", focus: "" } }),
    packed(older),
    packed(older.slice(0, 4)),
    ...["blueprint", "Blue-Print", "ukiyo-e", "japanese", "no-such-style", "crt@16:9", "matcha@A4-wide", "crt@9x16", "crt@a5"].map((style) => `#draw/${style}/${code("甲 -> 乙\n乙 -> 丙")}`),
    `#draw/mondrian/${code(source)}`,
    `#draw/crt/${code(source.replace(/\n/g, "\\n"))}`,
    `#draw/crt/${code("A --> B").replace(/%20/g, "+")}`,
    `#draw/crt/${code(code("甲 -> 乙"))}`,
    `#draw/crt/${code("A --&gt; B")}`,
    "#draw/crt/折扣 50% -> 結帳%0A結帳 -> C++ 課",
    `#draw/${code("甲 -> 乙")}`,
    "#draw/crt/",
  ];
}
export const links = (known) => Object.fromEntries(known.map((link) => [link, readLink(link)]));
