#!/usr/bin/env node
/* Builds every generated file from its sources. No dependencies; needs Node 20+.

     node tools/build.mjs            write generated files
     node tools/build.mjs --check    exit 1 if a generated file is stale or a source is invalid (used in CI)

   Sources:   catalog.json, profiles/<id>.json, specimens/, i18n/*.json, community/<id>.json, samples.js,
              tools/template-pages.mjs, tools/guide-pages.mjs, home-parts.js, index.html
   Generated: catalog.js, profiles/<id>.md, profiles/<id>.en.md, styles/<id>.html, templates.html, templates/<id>.html,
              en/index.html, en/styles/<id>.html, en/templates.html, en/templates/<id>.html, guides/<id>.html, en/guides/<id>.html, llms.txt, skills/styled-diagrams/SKILL.md,
              sitemap.xml, and inside index.html the parts between build: comments */
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { readSpecimen, specMarkdown, promptDetails } from "./spec.mjs";
import { TEMPLATE_PAGES } from "./template-pages.mjs";
import { GUIDES, WORKFLOW } from "./guide-pages.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CHECK = process.argv.includes("--check");
const read = (p) => readFileSync(join(ROOT, p), "utf8");
const json = (p) => JSON.parse(read(p));
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const problems = [];
const outputs = new Map();

/* ---- The browser engine doubles as the recipe validator ---- */
globalThis.window = globalThis;
globalThis.location = new URL("https://example.com/?lang=en"); // translateDiagram() turns specimens into English
globalThis.DIAGRAM_TEXT_EN = json("i18n/diagram-text.en.json");
await import("../i18n.js");
await import("../flow-layout.js");
await import("../other-diagrams.js");
await import("../samples.js");
await import("../templates.js");
await import("../draw.js");
await import("../home-parts.js");
const { EN } = globalThis.I18N;
const Engine = globalThis.DiagramEngine;
const Draw = globalThis.DrawKit;
const { SITE } = Draw;
const canDraw = (id) => !Draw.NOT_FOR_PICTURES.includes(id);

/* ---- Built-in styles ---- */
const catalog = json("catalog.json");
const english = json("i18n/styles.en.json");
const LABEL = {
  zh: { everyday: "日常流程圖", architecture: "系統架構圖", flowchart: "流程圖", sequence: "時序圖" },
  en: { everyday: "Everyday process", architecture: "Architecture", flowchart: "Flowchart", sequence: "Sequence" },
};

// The first picture on a style's page, which is what a link to it shows.
const previewOf = (s, lang) => `thumbs/${lang === "en" ? "en/" : ""}${s.id}-${canDraw(s.id) ? "everyday" : s.diagrams[0]}.jpg`;
const styles = catalog.styles.map((s) => {
  const en = english[s.id];
  if (!en || en.swatches.length !== s.swatches.length) {
    problems.push(`i18n/styles.en.json: "${s.id}" is missing or has the wrong number of swatches`);
    return s;
  }
  for (const f of [s.profilePath, ...Object.values(s.files), ...s.diagrams.flatMap((d) => [`thumbs/${s.id}-${d}.webp`, `thumbs/en/${s.id}-${d}.webp`])]) {
    if (!existsSync(join(ROOT, f))) problems.push(`${s.id}: ${f} does not exist`);
  }
  for (const f of [previewOf(s, "zh"), previewOf(s, "en"), ...(canDraw(s.id) ? [`thumbs/${s.id}-everyday.webp`, `thumbs/en/${s.id}-everyday.webp`] : [])]) {
    if (!existsSync(join(ROOT, f))) problems.push(`${s.id}: ${f} does not exist, run "node tools/thumbs.mjs ${s.id}"`);
  }
  const profile = json(s.profilePath);
  for (const key of ["name", "enName", "mode", "inspiration", "summary", "tags", "swatches", "cssVars", "prompt"]) {
    if (JSON.stringify(profile[key]) !== JSON.stringify(s[key])) problems.push(`${s.profilePath}: "${key}" differs from catalog.json`);
  }
  const source = catalog.sources[s.basedOn];
  if (s.basedOn && !source) problems.push(`catalog.json: "${s.id}" is based on "${s.basedOn}", which is not in "sources"`);
  // The licence asks for its notice in every copy, and specimens are downloaded one at a time.
  if (source) for (const f of Object.values(s.files)) if (!read(f).includes(source.copyright)) problems.push(`${f}: the "${source.copyright}" notice is missing`);
  const html = read(s.files[s.diagrams[0]]);
  const specimen = { zh: readSpecimen(html), en: readSpecimen(Engine.translateDiagram(html)) };
  const enPrompt = [
    `Draw this diagram in the “${s.enName}” style. Output one self-contained SVG (or HTML with inline SVG).`,
    `- Character: ${en.inspiration}`,
    `- Palette: ${s.swatches.map((w, i) => `${en.swatches[i]} ${w.hex}`).join(" / ")}`,
    `- Craft: ${en.spec}`,
    ...promptDetails(specimen.en, "en"),
    `- Rules: orthogonal connectors, 4px grid, all text at WCAG contrast ≥ 4.5:1.`,
  ].join("\n");
  const [first, ...rest] = s.prompt.split("\n");
  const zhPrompt = [first, ...rest.slice(0, -1), ...promptDetails(specimen.zh, "zh"), rest.at(-1)].join("\n");
  return {
    ...s,
    prompt: zhPrompt,
    page: `styles/${s.id}.html`,
    source: source && { name: s.basedOn, ...source },
    en: { page: `en/styles/${s.id}.html`, inspiration: en.inspiration, summary: en.summary, bestFor: en.bestFor, swatches: en.swatches, prompt: enPrompt },
    specimen,
    spec: { zh: profile.spec, en: en.spec },
  };
});

/* ---- Community styles: one JSON file each, rendered live from the recipe ---- */
const HANDLE = /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i;
const community = readdirSync(join(ROOT, "community")).filter((f) => f.endsWith(".json") && !f.startsWith("_")).sort().map((file) => {
  const where = `community/${file}`;
  const id = file.slice(0, -5);
  let entry;
  try { entry = json(where); } catch (err) { problems.push(`${where}: not valid JSON (${err.message})`); return null; }
  const { name, inspiration, author, recipe } = entry;
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) problems.push(`${where}: use lowercase letters, digits and hyphens in the file name`);
  if (catalog.styles.some((s) => s.id === id)) problems.push(`${where}: the id "${id}" is already a built-in style`);
  if (typeof name !== "string" || !name.trim() || name.length > 40) problems.push(`${where}: "name" must be 1–40 characters`);
  if (typeof inspiration !== "string" || !inspiration.trim() || inspiration.length > 120) problems.push(`${where}: "inspiration" must be 1–120 characters`);
  if (author && !HANDLE.test(author)) problems.push(`${where}: "author" is not a GitHub handle`);
  if (!recipe || typeof recipe !== "object") { problems.push(`${where}: "recipe" is missing`); return null; }
  const missing = Engine.RECIPE_KEYS.filter((k) => k !== "frame" && !Object.hasOwn(recipe, k)); // frames came later
  const unknown = Object.keys(recipe).filter((k) => !Engine.RECIPE_KEYS.includes(k));
  const { recipe: clean, invalid } = Engine.sanitizeRecipe(recipe, { frame: "none" });
  if (missing.length) problems.push(`${where}: recipe is missing ${missing.join(", ")}`);
  if (unknown.length) problems.push(`${where}: recipe has unknown fields ${unknown.join(", ")}`);
  if (invalid.length) problems.push(`${where}: recipe has invalid values in ${invalid.join(", ")}`);
  if (!missing.length && !invalid.length) {
    const { ok, minRatio, worst } = Engine.evaluateRecipeContrast(clean);
    if (!ok) problems.push(`${where}: contrast ${minRatio.toFixed(1)}:1 is below 4.5:1 (${worst.fg} on ${worst.bg}); press "Some text is hard to read" on the site to fix it`);
  }
  return { id, name, inspiration, author: author || "", page: `styles/${id}.html`, recipe: clean };
}).filter(Boolean);

/* ---- Words people search with, and what each style is good for ---- */
const search = json("i18n/search.json");
for (const [where, ids] of [...search.uses.map((u) => [u.id, u.styles]), ...Object.entries(search.words)]) {
  for (const id of ids) if (!styles.some((s) => s.id === id)) problems.push(`i18n/search.json: "${where}" names an unknown style "${id}"`);
}
const wordsFor = (s) => [
  s.mode === "dark" ? "深色 暗色 dark night" : "淺色 亮色 light",
  ...search.uses.filter((u) => u.styles.includes(s.id)).map((u) => `${u.label} ${u.words}`),
  ...Object.entries(search.words).filter(([, ids]) => ids.includes(s.id)).map(([words]) => words),
].join(" ");

/* ---- catalog.js ---- */
const totalDiagrams = styles.reduce((n, s) => n + s.diagrams.length, 0);
if (catalog.totalStyles !== styles.length || catalog.totalDiagrams !== totalDiagrams) {
  problems.push(`catalog.json: totals should be ${styles.length} styles and ${totalDiagrams} diagrams`);
}
const forBrowser = {
  totalStyles: styles.length,
  totalDiagrams,
  categories: catalog.categories,
  diagramLabels: catalog.diagramLabels,
  sources: catalog.sources,
  uses: search.uses.map(({ id, label }) => ({ id, label })),
  moods: search.words, // the styles for each group of words, best first
  // Styles the engine can draw in are shown with the everyday diagram first.
  styles: styles.map(({ specimen, spec, source, ...s }) => ({
    ...s,
    diagrams: [...(canDraw(s.id) ? ["everyday"] : []), ...s.diagrams],
    uses: search.uses.filter((u) => u.styles.includes(s.id)).map((u) => u.id),
    searchWords: wordsFor(s),
  })),
  community,
};
outputs.set("catalog.js", `// Generated by tools/build.mjs. Edit catalog.json, i18n/ or community/ instead.
window.DIAGRAM_GALLERY_CATALOG = ${JSON.stringify(forBrowser, null, 1)};
window.DIAGRAM_TEXT_EN = ${JSON.stringify(json("i18n/diagram-text.en.json"), null, 1)};
`);

/* ---- Full specs for people and agents ---- */
for (const s of styles) {
  if (!s.specimen) continue;
  outputs.set(`profiles/${s.id}.md`, specMarkdown({ ...s, specimen: s.specimen.zh }, "zh", SITE));
  outputs.set(`profiles/${s.id}.en.md`, specMarkdown({ ...s, specimen: s.specimen.en }, "en", SITE));
}

const FONTS = read("index.html").match(/<link href="https:\/\/fonts\.googleapis\.com[^>]+>/)[0];

const alternates = (zh, en) => `<link rel="alternate" hreflang="zh-Hant" href="${SITE}${zh}" />
  <link rel="alternate" hreflang="en" href="${SITE}${en}" />
  <link rel="alternate" hreflang="x-default" href="${SITE}${en}" />`;

/* ---- A static page per style and language, so links get their own preview image and search result ---- */
const STYLE_PAGE = {
  zh: {
    lang: "zh-Hant", base: "../", thumbs: "thumbs/", spec: ".md",
    title: "{0}流程圖風格｜貼上文字就能套用", draw: "用這套畫我的圖", open: "在圖鑑開啟", full: "完整規格",
    palette: "色票", prompt: "給 AI 的說明", credit: "來源", other: "English", from: "靈感：", share: "分享", copy: "複製", hex: "複製 {0}",
    theme: "Mermaid 主題", themeText: "GitHub、Notion 這類直接顯示 Mermaid 的地方，把這一行貼在圖的最前面，就會換成這套的顏色。",
    described: "用「{0}」風格畫流程圖：貼上文字或 Mermaid 就能套用，下載 PNG 或 SVG。",
    adapted: (src, licence) => `改作自 ${src.holder} 的 <a href="${src.url}">${src.name}</a>，依 <a href="${licence}">MIT 授權</a>使用。`,
  },
  en: {
    lang: "en", base: "../../", thumbs: "thumbs/en/", spec: ".en.md",
    title: "{0} flowchart style for text or Mermaid", draw: "Use this for my diagram", open: "Open in gallery", full: "Full spec",
    palette: "Palette", prompt: "Prompt for your AI", credit: "Credit", other: "中文", from: "Inspired by: ", share: "Share", copy: "Copy", hex: "Copy {0}",
    theme: "Mermaid theme", themeText: "Where Mermaid is shown as it is, such as GitHub and Notion, put this line before the diagram to give it the colours of this style.",
    described: "Draw flowcharts in the {0} style from plain text or Mermaid. Download as PNG or SVG.",
    adapted: (src, licence) => `Adapted from <a href="${src.url}">${src.name}</a> by ${src.holder}, used under the <a href="${licence}">MIT licence</a>.`,
  },
};
// A style in community/ has one page for both languages.
const pageOf = (s, lang) => (lang === "en" && s.en ? s.en.page : s.page);
const nameOf = (s, lang) => (lang === "en" && s.enName ? s.enName : s.name);
function stylePage(s, i, lang) {
  const w = STYLE_PAGE[lang];
  const prev = styles[(i - 1 + styles.length) % styles.length];
  const next = styles[(i + 1) % styles.length];
  const name = nameOf(s, lang);
  const { summary, prompt, inspiration } = lang === "en" ? s.en : s;
  const description = `${canDraw(s.id) ? `${w.described.replace("{0}", name)}${lang === "en" ? " " : ""}` : ""}${summary}`;
  const title = canDraw(s.id) ? w.title.replace("{0}", name) : `${name} · Diagram Style Gallery`;
  const shown = [...(canDraw(s.id) ? ["everyday"] : []), ...s.diagrams];
  const url = `${SITE}${pageOf(s, lang)}`;
  // The files of the specimens are Chinese; the English gallery shows them translated.
  const larger = (d) => (lang === "zh" && s.files[d] ? `${w.base}${s.files[d]}` : `../#style/${s.id}/${d}`);
  const figure = (d) => `
      <figure>
        <a href="${larger(d)}"><img src="${w.base}${w.thumbs}${s.id}-${d}.webp" width="960" height="737" alt="${esc(lang === "en" ? `${name}: ${LABEL.en[d]}` : `${name}：${LABEL.zh[d]}`)}" ${d === shown[0] ? 'fetchpriority="high"' : 'loading="lazy"'} /></a>
        <figcaption>${LABEL[lang][d]}</figcaption>
      </figure>`;
  return `<!DOCTYPE html>
<html lang="${w.lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <link rel="canonical" href="${url}" />
  ${alternates(s.page, s.en.page)}
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="Diagram Style Gallery" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:image" content="${SITE}${previewOf(s, lang)}" />
  <meta property="og:image:width" content="960" />
  <meta property="og:image:height" content="737" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="icon" href="${w.base}assets/favicon.svg" type="image/svg+xml" />
  <link rel="alternate" type="text/markdown" href="${w.base}profiles/${s.id}${w.spec}" title="${w.full}" />
  <link rel="stylesheet" href="${w.base}assets/style-page.css" />
  <script src="${w.base}visits.js" defer></script>
  <script src="${w.base}assets/page.js" defer></script>
</head>
<body style="--paper:${s.cssVars["--color-paper"]};--ink:${s.cssVars["--color-ink"]};--muted:${s.cssVars["--color-muted"]};--accent:${s.cssVars["--color-accent"]}">
  <header>
    <a href="../">← Diagram Style Gallery</a>
    <h1>${esc(name)}${lang === "zh" ? `<span lang="en">${esc(s.enName)}</span>` : ""}</h1>
    <p>${esc(summary)}</p>
    <p class="from">${w.from}${esc(inspiration)}</p>
    <nav>${canDraw(s.id) ? `
      <a class="cta" href="../#composer/mine/${s.id}">${w.draw}</a>` : ""}
      <button class="btn" data-share>${w.share}</button>
      <a${canDraw(s.id) ? "" : ' class="cta"'} href="../#style/${s.id}">${w.open}</a>
      <a href="${w.base}profiles/${s.id}${w.spec}">${w.full}</a>
      <a href="${w.base}${pageOf(s, lang === "en" ? "zh" : "en")}" lang="${lang === "en" ? "zh-Hant" : "en"}">${w.other}</a>
    </nav>
  </header>
  <main>${shown.map(figure).join("")}
    <section>
      <h2>${w.palette}</h2>
      <ul class="palette">${s.swatches.map((c, k) => `<li><i style="background:${c.hex}"></i>${esc(lang === "en" ? s.en.swatches[k] : c.name)} <button class="link" data-copy="${c.hex}" title="${w.hex.replace("{0}", c.hex)}"><code>${c.hex}</code></button></li>`).join("")}</ul>
    </section>
    <section>
      <h2>${w.prompt}</h2>
      <pre id="prompt">${esc(prompt)}</pre>
      <p class="after"><button class="btn" data-copy aria-controls="prompt">${w.copy}</button></p>
    </section>${canDraw(s.id) ? `
    <section>
      <h2>${w.theme}</h2>
      <p>${w.themeText}</p>
      <pre id="theme">${esc(Draw.mermaidTheme(Draw.recipeOf(s.id, s)))}</pre>
      <p class="after"><button class="btn" data-copy aria-controls="theme">${w.copy}</button></p>
    </section>` : ""}${s.source ? `
    <section>
      <h2>${w.credit}</h2>
      <p>${w.adapted(s.source, `${w.base}${s.source.license}`)}</p>
    </section>` : ""}
  </main>
  <footer>
    <a href="${prev.id}.html">← ${esc(nameOf(prev, lang))}</a>
    <a href="https://github.com/SeafoamHare/diagram-style-gallery">GitHub</a>
    <a href="${next.id}.html">${esc(nameOf(next, lang))} →</a>
  </footer>
</body>
</html>
`;
}
styles.forEach((s, i) => { if (s.en) for (const lang of ["zh", "en"]) outputs.set(pageOf(s, lang), stylePage(s, i, lang)); });

/* ---- The same for every accepted submission, with its maker's name on it ---- */
function communityPage(s) {
  const { recipe } = s;
  const url = `${SITE}${s.page}`;
  const card = existsSync(join(ROOT, `thumbs/${s.id}-everyday.png`)) ? [`thumbs/${s.id}-everyday.png`, 960, 737] : ["assets/og.png", 1200, 630];
  const picture = (lang) => {
    globalThis.I18N = { lang };
    const svg = Draw.standaloneSVG(Engine.renderDiagramSVG("everyday", recipe, `${Draw.idPrefix(s.id, recipe)}-${lang}`)).text.trim();
    globalThis.I18N = { lang: "en" };
    return `
      <figure class="drawn">${svg}</figure>`;
  };
  const by = s.author ? `<a href="https://github.com/${s.author}">@${s.author}</a>` : "";
  const colours = [["底牆", "Wall", "wallColor"], ["方塊", "Boxes", "nodeSurface"], ["文字", "Text", "inkColor"], ["主色", "Accent", "accentColor"], ["連線", "Links", "linkColor"]];
  return `<!DOCTYPE html>
<html lang="zh-Hant">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(s.name)}${s.author ? ` · @${s.author}` : ""} · Diagram Style Gallery</title>
  <meta name="description" content="${esc(s.inspiration)}" />
  <link rel="canonical" href="${url}" />
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="Diagram Style Gallery" />
  <meta property="og:title" content="${esc(s.name)}${s.author ? ` · @${s.author}` : ""}" />
  <meta property="og:description" content="${esc(s.inspiration)}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:image" content="${SITE}${card[0]}" />
  <meta property="og:image:width" content="${card[1]}" />
  <meta property="og:image:height" content="${card[2]}" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="icon" href="../assets/favicon.svg" type="image/svg+xml" />
  ${FONTS}
  <link rel="stylesheet" href="../assets/style-page.css" />
  <script src="../visits.js" defer></script>
  <script src="../assets/page.js" defer></script>
</head>
<body style="--paper:${recipe.wallColor};--ink:${recipe.inkColor};--muted:${recipe.mutedColor};--accent:${recipe.accentColor}">
  <header>
    <a href="../">← Diagram Style Gallery</a>
    <h1>${esc(s.name)}</h1>
    <p>${esc(s.inspiration)}</p>
    ${by ? `<p>由 ${by} 投稿 <span lang="en">Made by ${by}</span></p>
    ` : ""}<nav>
      <a class="cta" href="../#composer/mine/${s.id}">用這套畫我的圖 <span lang="en">Use this for my diagram</span></a>
      <button class="btn" data-share>分享 <span lang="en">Share</span></button>
      <a href="../#style/${s.id}">在圖鑑開啟 <span lang="en">Open in gallery</span></a>
    </nav>
  </header>
  <main>${picture("zh")}${picture("en")}
    <section>
      <h2>色票 Palette</h2>
      <ul class="palette">${colours.map(([zh, en, key]) => `<li><i style="background:${recipe[key]}"></i>${zh} <span lang="en">${en}</span> <code>${recipe[key]}</code></li>`).join("")}</ul>
    </section>
    <section>
      <h2>徽章 Badge</h2>
      <p><img src="../assets/badge.svg" alt="In the Diagram Style Gallery" width="196" height="24" /></p>
      <pre>${esc(`[![In the Diagram Style Gallery](${SITE}assets/badge.svg)](${url})`)}</pre>
    </section>
  </main>
  <footer>
    <a href="../">Diagram Style Gallery</a>
    <a href="https://github.com/SeafoamHare/diagram-style-gallery/blob/main/CONTRIBUTING.md">投稿你的風格 Submit yours</a>
  </footer>
</body>
</html>
`;
}
if (!problems.length) for (const s of community) outputs.set(s.page, communityPage(s));

/* ---- Templates: every sample text with the picture it makes ---- */
const PAGES = {
  zh: {
    lang: "zh-Hant", path: "templates.html", home: "", base: "",
    title: "流程圖範本：請假、退貨、客訴、報到、採購等 {0} 份，免費改成自己的",
    heading: "流程圖範本", suffix: "流程圖",
    lead: "{0} 份常用流程，每一份都附上原本的文字。按「改成我的」就能換成你的內容、換風格，再下載 PNG 或 SVG。免費、免登入。",
    cta: "改成我的", style: "這張的風格：", other: ["English", "en/templates.html"], back: "Diagram Style Gallery",
    png: "下載 PNG", share: "分享", copy: "複製文字",
    more: "怎麼改、還有哪種版本 →", decide: "改之前，先想好這幾件事", others: "其他範本", all: "看全部 {0} 份範本",
  },
  en: {
    lang: "en", path: "en/templates.html", home: "en/", base: "../",
    title: "{0} free flowchart templates you can edit as text",
    heading: "Flowchart templates", suffix: " flowchart",
    lead: "{0} everyday processes, each with the text it is made from. Press “Make it mine” to change the words and the style, then download a PNG or SVG. Free, no sign-up.",
    cta: "Make it mine", style: "Style: ", other: ["中文", "../templates.html"], back: "Diagram Style Gallery",
    png: "Download PNG", share: "Share", copy: "Copy the text",
    more: "How to adapt it, and another version →", decide: "Settle these before you use it", others: "Other templates", all: "See all {0} templates",
  },
};
const samples = globalThis.FLOW_SAMPLES;
const styleOf = (x) => styles.find((s) => s.id === x.style);
// `id` keeps the names inside two pictures on one page apart.
function templatePicture(id, x, text, where) {
  const res = Draw.planOf(text);
  if (!res.ok || !styleOf(x)) { problems.push(`${where} cannot be drawn`); return ""; }
  const recipe = Draw.recipeOf(x.style, styleOf(x));
  const svg = Engine.renderDiagramSVG("mine", recipe, Draw.idPrefix(id, recipe), { plan: res.plan, title: res.graph.title });
  const { text: markup, w, h } = Draw.standaloneSVG(svg);
  return `<div class="picture${h > w ? " tall" : ""}" style="background:${recipe.wallColor}">${markup.trim().replace(/\n\s*/g, "\n")}</div>`;
}
function templatesPage(lang) {
  const w = PAGES[lang];
  const n = samples.length;
  const sections = samples.map((x) => {
    const { name, use, text } = x[lang];
    const style = styleOf(x);
    return `
    <section id="${x.id}">
      <h2><a href="templates/${x.id}.html">${esc(x.kind ? name : `${name}${w.suffix}`)}</a></h2>
      <p>${esc(use)}</p>
      ${templatePicture(x.id, x, text, `samples.js: "${x.id}" (${lang})`)}
      <p class="after"><a class="cta" href="./#template/${x.id}/${x.style}">${w.cta}</a> <a href="templates/${x.id}.html">${w.more}</a> <span>${w.style}<a href="${w.base}${pageOf(style, lang)}">${esc(nameOf(style, lang))}</a></span></p>
      <pre>${esc(text)}</pre>
    </section>`;
  }).join("");
  const title = w.title.replace("{0}", n);
  const lead = w.lead.replace("{0}", n);
  return `<!DOCTYPE html>
<html lang="${w.lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(lead)}" />
  <link rel="canonical" href="${SITE}${w.path}" />
  ${alternates("templates.html", "en/templates.html")}
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Diagram Style Gallery" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(lead)}" />
  <meta property="og:url" content="${SITE}${w.path}" />
  <meta property="og:image" content="${SITE}assets/og${lang === "en" ? "-en" : ""}.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="icon" href="${w.base}assets/favicon.svg" type="image/svg+xml" />
  ${FONTS}
  <link rel="stylesheet" href="${w.base}assets/style-page.css" />
  <script src="${w.base}visits.js" defer></script>
</head>
<body class="templates">
  <header>
    <a href="./">← ${w.back}</a>
    <h1>${esc(w.heading)}</h1>
    <p>${esc(lead)}</p>
    <nav class="groups">${globalThis.FLOW_GROUPS.map(([group, zh, en]) => `
      <p><b>${lang === "en" ? en : zh}</b> ${samples.filter((x) => x.group === group).map((x) => `<a href="#${x.id}">${esc(x[lang].name)}</a>`).join(" ")}</p>`).join("")}
    </nav>
  </header>
  <main>${sections}
  </main>
  <footer>
    <a href="./">${w.back}</a>
    <a href="${w.other[1]}">${w.other[0]}</a>
    <a href="https://github.com/SeafoamHare/diagram-style-gallery">GitHub</a>
  </footer>
</body>
</html>
`;
}
outputs.set("templates.html", templatesPage("zh"));
outputs.set("en/templates.html", templatesPage("en"));

/* ---- A page for each template, for people who search for that one process ---- */
const templatePath = (lang, id) => `${PAGES[lang].home}templates/${id}.html`;
const templateImage = (lang, id) => `thumbs/${PAGES[lang].home}templates/${id}.png`;
function templatePage(x, i, lang) {
  const w = PAGES[lang];
  const page = TEMPLATE_PAGES[x.id][lang];
  const where = `tools/template-pages.mjs: "${x.id}" (${lang})`;
  const base = `../${w.base}`; // the site's root, and ../ is the home page in this language
  const style = styleOf(x);
  const url = `${SITE}${templatePath(lang, x.id)}`;
  const { variant } = page;
  // Others of the same kind first, then whatever comes next.
  const following = samples.map((_, step) => samples[(i + step) % samples.length]).slice(1);
  const more = [...following.filter((o) => o.group === x.group), ...following.filter((o) => o.group !== x.group)].slice(0, 4);
  const picture = templateImage(lang, `${x.id}-picture`);
  if (!existsSync(join(ROOT, picture))) problems.push(`${picture} does not exist, run "node tools/thumbs.mjs --templates"`);
  const image = templateImage(lang, x.id);
  if (!existsSync(join(ROOT, image))) problems.push(`${image} does not exist, run "node tools/thumbs.mjs --templates"`);
  return `<!DOCTYPE html>
<html lang="${w.lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(page.title)}</title>
  <meta name="description" content="${esc(page.lead)}" />
  <link rel="canonical" href="${url}" />
  ${alternates(templatePath("zh", x.id), templatePath("en", x.id))}
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="Diagram Style Gallery" />
  <meta property="og:title" content="${esc(page.title)}" />
  <meta property="og:description" content="${esc(page.lead)}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:image" content="${SITE}${image}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="icon" href="${base}assets/favicon.svg" type="image/svg+xml" />
  ${FONTS}
  <link rel="stylesheet" href="${base}assets/style-page.css" />
  <script src="${base}visits.js" defer></script>
  <script src="${base}assets/page.js" defer></script>
</head>
<body class="templates template">
  <header>
    <a href="../templates.html">← ${esc(w.heading)}</a>
    <h1>${esc(page.heading)}</h1>
    <p>${esc(page.lead)}</p>
  </header>
  <main>
    <div>
      ${templatePicture(x.id, x, x[lang].text, `samples.js: "${x.id}" (${lang})`)}
      <p class="after"><a class="cta" href="../#template/${x.id}/${x.style}">${w.cta}</a> <a class="btn" href="${base}${picture}" download="${esc(page.heading)}.png" data-visit="template-png">${w.png}</a> <button class="btn" data-share>${w.share}</button> <span>${w.style}<a href="${base}${pageOf(style, lang)}">${esc(nameOf(style, lang))}</a></span></p>
      <pre id="source">${esc(x[lang].text)}</pre>
      <p class="after"><button class="btn" data-copy aria-controls="source">${w.copy}</button></p>
    </div>
    <section>
      <h2>${w.decide}</h2>
      <ul>${page.decide.map((d) => `<li>${esc(d).replace(/`([^`]+)`/g, "<code>$1</code>")}</li>`).join("")}</ul>
    </section>
    <section id="variant">
      <h2>${esc(variant.name)}</h2>
      <p>${esc(variant.why)}</p>
      ${templatePicture(`${x.id}-2`, x, variant.text, where)}
      <p class="after"><a class="cta" href="../#draw/${x.style}/${encodeURIComponent(variant.text)}">${w.cta}</a></p>
      <pre>${esc(variant.text)}</pre>
    </section>
    <section>
      <h2>${w.others}</h2>
      <ul class="cards">${more.map((o) => `<li><a href="${o.id}.html"><img src="${base}${templateImage(lang, o.id)}" width="1200" height="630" alt="" loading="lazy" />${esc(TEMPLATE_PAGES[o.id][lang].heading)}</a></li>`).join("")}</ul>
      <p><a href="../templates.html">${w.all.replace("{0}", samples.length)}</a></p>
    </section>
  </main>
  <footer>
    <a href="../">${w.back}</a>
    <a href="${base}${templatePath(lang === "en" ? "zh" : "en", x.id)}">${w.other[0]}</a>
    <a href="https://github.com/SeafoamHare/diagram-style-gallery">GitHub</a>
  </footer>
</body>
</html>
`;
}
/* ---- Guides: one question each, answered with the tool at hand ---- */
const guidePath = (lang, id) => `${PAGES[lang].home}guides/${id}.html`;
const coded = (text) => esc(text).replace(/`([^`]+)`/g, "<code>$1</code>");
function guidePage(id, lang) {
  const w = PAGES[lang];
  const g = GUIDES[id];
  const drawable = styles.filter((s) => canDraw(s.id));
  const fill = (text) => text.replaceAll("{n}", drawable.length).replaceAll("{site}", SITE).replaceAll("{workflow}", WORKFLOW);
  const page = g[lang];
  const base = `../${w.base}`;
  const url = `${SITE}${guidePath(lang, id)}`;
  const intro = `${page.box ? `
    <form class="paste" action="../" data-style="${g.style}">
      <label for="pasted">${esc(page.box)}</label>
      <textarea id="pasted" rows="7" spellcheck="false" placeholder="${esc(page.placeholder)}"></textarea>
      <button class="cta" type="submit">${esc(page.go)}</button>
    </form>` : ""}${page.text ? `
    ${templatePicture(id, { style: g.style }, page.text, `tools/guide-pages.mjs: "${id}" (${lang})`)}` : ""}`;
  const sections = page.sections.map((s, k) => `
    <section>
      <h2>${esc(s.h)}</h2>${s.p ? `
      <p>${coded(s.p)}</p>` : ""}${s.list ? `
      <ul>${s.list.map((x) => `<li>${coded(x)}</li>`).join("")}</ul>` : ""}${s.code ? `
      <pre id="code-${k}">${esc(fill(s.code))}</pre>
      <p class="after"><button class="btn" data-copy aria-controls="code-${k}">${w.copy}</button></p>` : ""}
    </section>`).join("");
  const gallery = g.themes ? `
    <section>
      <h2>${esc(fill(page.all))}</h2>
      <ul class="cards themes">${globalThis.HomeParts.interleave(drawable).map((s, k) => `<li id="${s.id}">
        <a href="${base}${pageOf(s, lang)}"><img src="${base}thumbs/${w.home}${s.id}-everyday.webp" width="960" height="737" alt="${esc(lang === "en" ? `The flowchart in the ${s.enName} style` : `「${s.name}」風格的流程圖`)}" ${k < 3 ? "" : 'loading="lazy" '}/>${esc(nameOf(s, lang))}</a>
        <p><a href="../#composer/mine/${s.id}">${esc(page.use)}</a> <button class="link" data-copy aria-controls="theme-${s.id}">${esc(page.copy)}</button></p>
        <details><summary>${esc(page.see)}</summary><pre id="theme-${s.id}">${esc(Draw.mermaidTheme(Draw.recipeOf(s.id, s)))}</pre></details></li>`).join("")}</ul>
    </section>` : "";
  return `<!DOCTYPE html>
<html lang="${w.lang}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(fill(page.title))}</title>
  <meta name="description" content="${esc(fill(page.lead))}" />
  <link rel="canonical" href="${url}" />
  ${alternates(guidePath("zh", id), guidePath("en", id))}
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="Diagram Style Gallery" />
  <meta property="og:title" content="${esc(fill(page.title))}" />
  <meta property="og:description" content="${esc(fill(page.lead))}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:image" content="${SITE}assets/og${lang === "en" ? "-en" : ""}.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="icon" href="${base}assets/favicon.svg" type="image/svg+xml" />
  ${FONTS}
  <link rel="stylesheet" href="${base}assets/style-page.css" />
  <script src="${base}visits.js" defer></script>
  <script src="${base}assets/page.js" defer></script>
</head>
<body class="templates template guide">
  <header>
    <a href="../">← ${w.back}</a>
    <h1>${esc(page.heading)}</h1>
    <p>${esc(fill(page.lead))}</p>
  </header>
  <main>${intro}${gallery}${sections}
    <section>
      <ul>${Object.keys(GUIDES).filter((o) => o !== id).map((o) => `<li><a href="${o}.html">${esc(GUIDES[o][lang].heading)}</a></li>`).join("")}<li><a href="../templates.html">${w.all.replace("{0}", samples.length)}</a></li></ul>
    </section>
  </main>
  <footer>
    <a href="../">${w.back}</a>
    <a href="${base}${guidePath(lang === "en" ? "zh" : "en", id)}">${w.other[0]}</a>
    <a href="https://github.com/SeafoamHare/diagram-style-gallery">GitHub</a>
  </footer>
</body>
</html>
`;
}
for (const id of Object.keys(GUIDES)) for (const lang of ["zh", "en"]) outputs.set(guidePath(lang, id), guidePage(id, lang));

for (const id of Object.keys(TEMPLATE_PAGES)) if (!samples.some((x) => x.id === id)) problems.push(`tools/template-pages.mjs: "${id}" is not in samples.js`);
samples.forEach((x, i) => {
  if (!TEMPLATE_PAGES[x.id]) { problems.push(`tools/template-pages.mjs: "${x.id}" is missing`); return; }
  for (const lang of ["zh", "en"]) outputs.set(templatePath(lang, x.id), templatePage(x, i, lang));
});

/* ---- Indexes ---- */
const usableStyles = styles.filter((s) => canDraw(s.id));
const mermaidExample = "flowchart TD\n  start([Order arrives]) --> stock{In stock?}\n  stock -->|yes| ship[Pack and ship]:::core\n  stock -->|no| wait[Tell the customer]";
const HOW_TO_DRAW = `## Write the diagram

Write Mermaid: \`flowchart\`, \`sequenceDiagram\` or \`stateDiagram-v2\`. Class, ER, Gantt and other kinds are not supported. Rewrite them as a flowchart: one box per table or class, such as \`[(ORDER<br/>id, status)]\`, and "1 to many" on the line.

- Put a title in front matter: \`---\`, \`title: Order system\`, \`---\` before the first line. It is drawn into the picture.
- Mark the one box that matters most with \`:::core\`. \`:::user\`, \`:::external\`, \`:::db\`, \`:::optional\` and \`:::sandbox\` give boxes the look of their role.
- A second line in a box (\`[Order service<br/>order-svc]\`) becomes its subtitle.
- Leave out \`style\`, \`classDef\` and colours: the style decides the look.
- Up to 80 boxes and 160 links. About 12 boxes read best. For a longer process, make two pictures, or group the steps with \`subgraph\` and give the picture a page shape (below).
- Keep a box under about 8 words, or 12 Chinese characters.

## Draw it with a command (Node 20 or later, nothing to install)

    ${Draw.COMMAND} diagram.mmd --style <style id> --json --link

- Writes diagram.svg next to the source. The report names the line if something cannot be read, and says how many lines were left out.
- "edit" is a link where your user can change the diagram and download a PNG. It contains the diagram's text.
- \`--dark <style id>\` also writes diagram-dark.svg and prints a \`<picture>\` element for a README.
- \`--color 00857c\` uses the user's main colour.
- \`--page 16:9\` fills a page of that shape and folds long diagrams into columns: ${Object.keys(Draw.PAPERS).join(", ")}.
- For a README, \`README.md --write\` puts the pictures in place and folds the Mermaid away under them.
- \`README.md\` instead of a .mmd file draws every Mermaid block in it. A folder draws every .mmd in it. \`-\` reads standard input.

## Or give your user a link

    ${SITE}#draw/<style id>/<text>

<text> is the Mermaid text, or plain steps such as "A -> B", percent-encoded as encodeURIComponent does (line breaks are %0A, spaces %20). The page opens with the finished picture and PNG and SVG downloads. Example:

    ${SITE}#draw/blueprint/${encodeURIComponent(mermaidExample).replace(/\(/g, "%28").replace(/\)/g, "%29")}

Inside a Markdown link, encode parentheses too: %28 and %29. Leave a space after the link. Chinese and other letters may stay as they are; %, # and line breaks may not.

Add a page shape after the style for slides and paper: \`#draw/blueprint@16:9/<text>\`, \`#draw/blueprint@a4/<text>\`.

Text after # stays in the browser and is not sent to the server.

## Draw it yourself

Only when the diagram needs a layout of its own, read the style's spec at ${SITE}profiles/<style id>.en.md. It has colours, sizes, type, line weights, paste-ready SVG <defs> and reference excerpts.
`;

// The same words the gallery's search understands, so "something cute" means the same to an assistant.
const MOODS = `## Pick by mood

${Object.entries(search.words).map(([words, ids]) => `- ${words}: ${ids.filter(canDraw).map((id) => `\`${id}\``).join(", ")}`).join("\n")}

## Pick by where it goes

${search.uses.map((u) => `- ${EN[u.label]}: ${u.styles.filter(canDraw).map((id) => `\`${id}\``).join(", ")}`).join("\n")}
`;

outputs.set("llms.txt", `# Diagram Style Gallery

> Turns Mermaid (flowchart, sequence and state diagrams) or plain steps into good-looking SVG and PNG in ${usableStyles.length} visual styles. In the browser or from the command line. Free, no sign-up. Each style also has a full spec in Markdown.

${HOW_TO_DRAW}
${MOODS}
## Styles

${styles.map((s) => `- [${s.enName}](${SITE}profiles/${s.id}.en.md): id \`${s.id}\`, ${s.mode}. ${s.en?.summary} Best for: ${s.en?.bestFor}.${canDraw(s.id) ? "" : " An interactive page, spec only: the command and links cannot draw it."}`).join("\n")}

## Optional

- [Gallery](${SITE}en/): browse the styles
- [Templates](${SITE}en/templates.html): everyday processes with their text
${Object.entries(GUIDES).map(([id, g]) => `- [${g.en.heading}](${SITE}${guidePath("en", id)})`).join("\n")}
- [Skill](${SITE}skills/styled-diagrams/SKILL.md): this guide as a skill file for coding agents
- [Source](https://github.com/SeafoamHare/diagram-style-gallery): MIT licensed
${Object.entries(catalog.sources).map(([name, src]) => `- [${name}](${src.url}) by ${src.holder}: ${styles.filter((s) => s.basedOn === name).length} styles are adapted from it, under the [MIT licence](${SITE}${src.license})`).join("\n")}
`);

outputs.set("skills/styled-diagrams/SKILL.md", `---
name: styled-diagrams
description: Draws flowcharts, architecture, sequence and state diagrams as good-looking SVG in one of ${usableStyles.length} visual styles, from Mermaid or plain steps. Use when the user wants a diagram or flowchart, wants a Mermaid diagram to look better, or wants diagrams that match a brand colour, a README or a slide deck.
---

# Styled diagrams

Pick a style, write the diagram as Mermaid, and let the gallery lay it out. Do not place boxes by hand.

Pick by where the picture goes: \`blueprint\` or \`swiss\` for engineering docs, \`default\` for articles, \`matcha\` for slides and handbooks, \`sketchy\` for drafts, \`mono-print\` for paper, \`terminal\` or \`blueprint-dark\` for dark pages. If the user names a mood or a colour, see "Pick by mood".

${HOW_TO_DRAW}
${MOODS}
## Before you hand it over

Read the report: no errors, and no lines left out that belong to the diagram. If you can view images, look at the SVG. Tell the user which style you used and how to change it.

## Styles

| id | tone | best for |
| --- | --- | --- |
${usableStyles.map((s) => `| \`${s.id}\` | ${s.mode} | ${s.en?.bestFor} |`).join("\n")}
`);

outputs.set("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${["", "en/", "templates.html", "en/templates.html", ...["zh", "en"].flatMap((lang) => [...Object.keys(GUIDES).map((id) => guidePath(lang, id)), ...samples.map((x) => templatePath(lang, x.id))]), ...styles.map((s) => s.page), ...styles.flatMap((s) => (s.en ? [s.en.page] : [])), ...community.map((s) => s.page)].map((p) => `  <url><loc>${SITE}${p}</loc></url>`).join("\n")}
</urlset>
`);

const withLinks = (html, label, lang = "zh", base = "") => html.replace(/(<!-- build:style-links -->)[\s\S]*?(<!-- \/build:style-links -->)/,
  (m, open, close) => `${open}<ul>${[...styles, ...community].map((s) => `<li><a href="${base}${pageOf(s, lang)}">${esc(s.enName ? label(s) : s.name)}</a></li>`).join("")}</ul>${close}`);
/* What a first visit shows is written into the page, so nothing jumps while the scripts load and search engines
   see every style. The page draws the same pieces itself later, from home-parts.js. */
const PIECE = /(<!-- build:(hero-[a-z]+|tabs|uses|gallery) -->)[\s\S]*?(<!-- \/build:\2 -->)/g;
function withPieces(html, lang) {
  const before = globalThis.I18N;
  const t = (zh, ...values) => (lang === "en" && Object.hasOwn(EN, zh) ? EN[zh] : zh).replace(/\{(\d)\}/g, (m, i) => values[i] ?? m);
  globalThis.I18N = { lang, t };
  globalThis.DIAGRAM_GALLERY_CATALOG = forBrowser;
  const Parts = globalThis.HomeParts;
  Parts.home = lang === "en" ? "../" : "";
  const all = [...forBrowser.styles, ...community.map((s) => ({ ...s, enName: "", category: "community", isCommunity: true, diagrams: ["everyday"] }))];
  const getStyle = (id) => all.find((s) => s.id === id);
  const cats = [...forBrowser.categories, ...(community.length ? [{ id: "community", label: "社群投稿" }] : [])];
  const pieces = {
    "hero-text": esc(Parts.heroText()), "hero-pic": Parts.heroPic(getStyle(Parts.HERO_STYLES[0])), "hero-styles": Parts.heroStyles(getStyle, Parts.HERO_STYLES[0]),
    "hero-samples": Parts.heroSamples(), tabs: Parts.tabs(cats, all, "all"), uses: Parts.useOptions(forBrowser.uses),
    gallery: Parts.interleave(all).map((s, index) => Parts.card(s, { index })).join("") + Parts.inviteCard(),
  };
  globalThis.I18N = before;
  return html.replace(PIECE, (m, open, name, close) => `${open}${pieces[name].replace(/\n\s*/g, "\n")}${close}`);
}
const home = withLinks(read("index.html"), (s) => `${s.name} · ${s.enName}`);
outputs.set("index.html", withPieces(home, "zh"));
for (const [, n] of home.replace(PIECE, "").matchAll(/(\d+) 套/g)) if (Number(n) !== usableStyles.length) problems.push(`index.html: says ${n} styles, there are ${usableStyles.length} to draw in`);

/* ---- The English home page: the same page, already translated, for readers and search engines ---- */
function englishHome() {
  const unesc = (s) => s.replace(/&gt;/g, ">").replace(/&lt;/g, "<").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
  const say = (text) => {
    const key = unesc(text.trim());
    if (Object.hasOwn(EN, key)) return text.replace(text.trim(), () => esc(EN[key]));
    if (/[\u4e00-\u9fff]/.test(key) && key !== "中文") problems.push(`i18n.js: no English for "${key}" in index.html`);
    return text;
  };
  const page = home.replace(/<ul>.*?<\/ul>(?=<!-- \/build:style-links)/, "") // names of styles stay as they are
    .replace(PIECE, "$1$3")
    .replace(/<a class="btn" id="btnLang".*?<\/a>/, `<a class="btn" id="btnLang" href="./" hreflang="zh-Hant" lang="zh-Hant" data-raw>中文</a>`)
    .replace(/<!-- tools\/build[^>]*-->/, "<!-- Generated by tools/build.mjs from index.html -->")
    .replace('<html lang="zh-Hant"', '<html lang="en" data-home="../"')
    .replace("CONTRIBUTING.zh-TW.md", "CONTRIBUTING.md")
    .replace(/>([^<>]*[\u4e00-\u9fff][^<>]*)</g, (m, text) => `>${say(text)}<`)
    .replace(/ (title|placeholder|aria-label|content)="([^"]*[\u4e00-\u9fff][^"]*)"/g, (m, name, text) => ` ${name}="${say(text)}"`)
    .replace(/ (href|src)="(?!https?:|#|\.\/)([^"]+)"/g, (m, name, path) => ` ${name}="${/^(?:templates\.html|guides\/)/.test(path) ? path : `../${path}`}"`)
    .replace(/(rel="canonical" href="|property="og:url" content=")([^"]+)"/g, (m, head, url) => `${head}${url}en/"`)
    .replace("assets/og.png", "assets/og-en.png");
  return withPieces(withLinks(page.replace('id="btnLang" href="./"', 'id="btnLang" href="../"'), (s) => s.enName, "en", "../"), "en");
}
outputs.set("en/index.html", englishHome());

/* ---- Write or compare ---- */
const stale = [];
for (const [path, content] of outputs) {
  const full = join(ROOT, path);
  if (existsSync(full) && readFileSync(full, "utf8") === content) continue;
  stale.push(path);
  if (!CHECK) {
    mkdirSync(dirname(full), { recursive: true });
    writeFileSync(full, content);
  }
}

for (const p of problems) console.error(`✗ ${p}`);
if (CHECK && stale.length) console.error(`✗ out of date, run "node tools/build.mjs": ${stale.join(", ")}`);
if (problems.length || (CHECK && stale.length)) process.exit(1);
console.log(CHECK ? `✓ ${outputs.size} generated files are up to date` : `✓ wrote ${stale.length} of ${outputs.size} files`);
