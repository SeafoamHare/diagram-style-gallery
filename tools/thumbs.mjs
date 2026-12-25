#!/usr/bin/env node
/* Captures the pictures the gallery shows. Needed after adding a style, changing a specimen, or
   changing how the engine draws.

     npm install --no-save playwright && npx playwright install chromium
     node tools/thumbs.mjs [style-id ...]        all styles when no id is given
     node tools/thumbs.mjs --everyday            only what the engine draws, and the link previews
     node tools/thumbs.mjs --templates           only the templates' link previews

   Writes thumbs/<id>-<diagram>.webp (gallery) and thumbs/en/*.webp (English gallery). thumbs/<id>-everyday.webp
   is drawn by the engine, and the .jpg next to it is the link preview of the style's page, as not every site can
   show WebP (styles that cannot draw use their first specimen). assets/og*.png are the home pages' link previews.
   thumbs/templates/<id>.png and thumbs/en/templates/<id>.png are the link previews of the templates,
   <id>-picture.png next to them is what their pages offer to download.
   For a style in community/ it writes thumbs/<id>-everyday.png, the preview of links to its page. */
import { createRequire } from "node:module";
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { TEMPLATE_PAGES } from "./template-pages.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const { chromium } = createRequire(import.meta.url)("playwright");
const catalog = JSON.parse(readFileSync(join(ROOT, "catalog.json"), "utf8"));
const english = JSON.parse(readFileSync(join(ROOT, "i18n/diagram-text.en.json"), "utf8"));
const only = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const englishOnly = process.argv.includes("--en"); // keep the existing Chinese captures
const templatesOnly = process.argv.includes("--templates");
const everydayOnly = process.argv.includes("--everyday") || templatesOnly;

globalThis.window = globalThis;
await import("../flow-layout.js");
await import("../other-diagrams.js");
await import("../samples.js");
await import("../templates.js");
await import("../draw.js");
globalThis.DIAGRAM_TEXT_EN = english;
globalThis.I18N = { lang: "en" };
const { translateDiagram, renderDiagramSVG, sanitizeRecipe } = globalThis.DiagramEngine;
const { recipeOf, planOf, standaloneSVG, NOT_FOR_PICTURES } = globalThis.DrawKit;
const FONTS = readFileSync(join(ROOT, "index.html"), "utf8").match(/https:\/\/fonts\.googleapis\.com\/css2[^"]+/)[0];

const VIEW = { width: 1120, height: 860 };
const OUT = { width: 960, height: 737 };
const browser = await chromium.launch();
async function shrink(canvas, png, type, quality, size = OUT) {
  const url = await canvas.evaluate(async ([src, size, mime, q]) => {
    const img = new Image();
    img.src = src;
    await img.decode();
    const c = Object.assign(document.createElement("canvas"), size);
    const ctx = c.getContext("2d");
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, 0, 0, size.width, size.height);
    return c.toDataURL(mime, q);
  }, [`data:image/png;base64,${png.toString("base64")}`, size, type, quality]);
  return Buffer.from(url.split(",")[1], "base64");
}

const community = readdirSync(join(ROOT, "community")).filter((f) => /^[^_].*\.json$/.test(f))
  .map((f) => ({ id: f.slice(0, -5), recipe: JSON.parse(readFileSync(join(ROOT, "community", f), "utf8")).recipe }));
const everyday = (id, lang) => {
  globalThis.I18N.lang = lang;
  const own = community.find((s) => s.id === id);
  const recipe = own ? sanitizeRecipe(own.recipe, { frame: "none" }).recipe : recipeOf(id, catalog.styles.find((s) => s.id === id));
  const svg = renderDiagramSVG("everyday", recipe, `og-${id}`);
  globalThis.I18N.lang = "en";
  return svg;
};
const sheet = (css, body) => `<!DOCTYPE html><link rel="stylesheet" href="${FONTS}"><style>*{box-sizing:border-box;margin:0}svg{display:block;width:100%;height:100%}${css}</style>${body}`;

/* The home page's link preview: the promise, and the same flow in four styles. */
const PROMISE = {
  zh: ["幾行字，<br>變成好看的流程圖", "打字或貼上 Mermaid，43 套風格<br>免費、免登入、無浮水印"],
  en: ["A few lines of text,<br>a polished flowchart", "Type steps or paste Mermaid. 43 styles.<br>Free, no sign-up, no watermark."],
};
const preview = (lang) => sheet(`
  body{width:1200px;height:630px;overflow:hidden;background:#f4f3ef;color:#17181a;font-family:Geist,'Noto Sans TC',sans-serif;padding:0 0 0 56px;display:grid;grid-template-columns:430px 1fr;gap:44px;align-items:center}
  h1{font-size:${lang === "zh" ? 50 : 45}px;line-height:1.25;letter-spacing:-.02em;font-weight:700}p{margin-top:24px;font-size:23px;line-height:1.6;color:#4b4e54}small{display:block;margin-top:34px;font-size:20px;color:#1d4d57;font-weight:600}
  div{display:grid;grid-template-columns:392px 392px;gap:18px}b{display:block;font-weight:400;height:301px;border-radius:10px;overflow:hidden;box-shadow:0 6px 22px rgba(20,22,26,.16)}`,
  `<section><h1>${PROMISE[lang][0]}</h1><p>${PROMISE[lang][1]}</p><small>Diagram Style Gallery</small></section><div>${["memphis", "porcelain", "synthwave", "seventies"].map((id) => `<b>${everyday(id, lang)}</b>`).join("")}</div>`);

/* The picture itself, for the download button on the template's page. */
function templatePicture(x, lang) {
  const res = planOf(x[lang].text);
  const { text, w, h } = standaloneSVG(renderDiagramSVG("mine", recipeOf(x.style, catalog.styles.find((s) => s.id === x.style)), `dl-${x.id}`, { plan: res.plan, title: res.graph.title }));
  const view = { width: Math.round(w), height: Math.round(h) };
  const scale = Math.min(2, 2000 / Math.max(w, h));
  return { html: sheet(`body{width:${view.width}px;height:${view.height}px;overflow:hidden}svg{display:block;width:100%;height:100%}`, text), view, size: { width: Math.round(w * scale), height: Math.round(h * scale) } };
}

/* A template's link preview: its name and its picture. Wide pictures go below the name, others beside it. */
function templatePreview(x, lang) {
  const res = planOf(x[lang].text);
  const { text, w, h } = standaloneSVG(renderDiagramSVG("mine", recipeOf(x.style, catalog.styles.find((s) => s.id === x.style)), `og-${x.id}`, { plan: res.plan, title: res.graph.title }));
  const wide = w / h > 1.6;
  const scale = wide ? Math.min(1088 / w, 390 / h) : Math.min(640 / w, 542 / h);
  const tag = lang === "en" ? "Free template. Edit it as text." : "免費範本，打字就能改";
  return sheet(`
    body{width:1200px;height:630px;overflow:hidden;background:#f4f3ef;color:#17181a;font-family:Geist,'Noto Sans TC',sans-serif;padding:44px 56px;display:flex;gap:${wide ? 30 : 48}px;${wide ? "flex-direction:column" : "align-items:center;justify-content:space-between"}}
    h1{font-size:${wide ? 46 : 50}px;line-height:1.25;letter-spacing:-.02em;font-weight:700}p{margin-top:${wide ? 6 : 20}px;font-size:23px;color:#4b4e54}
    div{flex:none;width:${Math.round(w * scale)}px;height:${Math.round(h * scale)}px;border-radius:10px;overflow:hidden;box-shadow:0 6px 22px rgba(20,22,26,.16);${wide ? "margin:auto" : ""}}`,
    `<section><h1>${TEMPLATE_PAGES[x.id][lang].heading}</h1><p>${tag}</p></section><div>${text}</div>`);
}

for (const dir of ["thumbs/templates", "thumbs/en/templates"]) mkdirSync(join(ROOT, dir), { recursive: true });
const picked = catalog.styles.filter((s) => !only.length || only.includes(s.id));
const drawings = templatesOnly ? [] : picked.filter((s) => !NOT_FOR_PICTURES.includes(s.id)).flatMap((s) => ["zh", "en"].map((lang) => ({
  out: `thumbs/${lang === "en" ? "en/" : ""}${s.id}-everyday.webp`,
  preview: `thumbs/${lang === "en" ? "en/" : ""}${s.id}-everyday.jpg`,
  html: sheet("body{width:1120px;height:860px;overflow:hidden}", everyday(s.id, lang)),
})));
// Accepted submissions are drawn live on the site; only their link preview needs a file.
for (const { id } of templatesOnly ? [] : community.filter((s) => !only.length || only.includes(s.id))) {
  drawings.push({ out: `thumbs/${id}-everyday.png`, html: sheet("body{width:1120px;height:860px;overflow:hidden}", everyday(id, "zh")), view: VIEW, size: OUT });
}
if (!only.length) for (const lang of ["zh", "en"]) for (const x of globalThis.FLOW_SAMPLES) {
  const out = `thumbs/${lang === "en" ? "en/" : ""}templates/${x.id}`;
  drawings.push({ out: `${out}.png`, html: templatePreview(x, lang), size: { width: 1200, height: 630 } });
  drawings.push({ out: `${out}-picture.png`, ...templatePicture(x, lang) });
}
if (!only.length && !templatesOnly) for (const lang of ["zh", "en"]) drawings.push({ out: `assets/og${lang === "en" ? "-en" : ""}.png`, html: preview(lang), size: { width: 1200, height: 630 } });
const jobs = (everydayOnly ? [] : picked).flatMap((s) => s.diagrams.map((d, i) => ({ file: join(ROOT, s.files[d]), name: `${s.id}-${d}`, preview: i === 0 && NOT_FOR_PICTURES.includes(s.id) })));
const count = jobs.length + drawings.length;

async function worker() {
  const page = await browser.newPage({ viewport: VIEW, deviceScaleFactor: 2 });
  const canvas = await browser.newPage();
  const capture = async () => {
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(150);
    return page.screenshot();
  };
  for (let d = drawings.shift(); d; d = drawings.shift()) {
    const { width, height } = d.view || d.size || VIEW;
    await page.setViewportSize({ width, height });
    await page.setContent(d.html, { waitUntil: "networkidle" });
    const png = await capture();
    if (d.preview) writeFileSync(join(ROOT, d.preview), await shrink(canvas, png, "image/jpeg", 0.86));
    writeFileSync(join(ROOT, d.out), d.size ? await shrink(canvas, png, "image/png", undefined, d.size) : await shrink(canvas, png, "image/webp", 0.86));
  }
  await page.setViewportSize(VIEW);
  for (let job = jobs.shift(); job; job = jobs.shift()) {
    const { file, name, preview } = job;
    if (!englishOnly) {
      await page.goto(pathToFileURL(file).href, { waitUntil: "load" });
      const png = await capture();
      if (preview) writeFileSync(join(ROOT, `thumbs/${name}.jpg`), await shrink(canvas, png, "image/jpeg", 0.86));
      writeFileSync(join(ROOT, `thumbs/${name}.webp`), await shrink(canvas, png, "image/webp", 0.86));
    }
    await page.setContent(translateDiagram(readFileSync(file, "utf8")), { waitUntil: "load" });
    const png = await capture();
    if (preview) writeFileSync(join(ROOT, `thumbs/en/${name}.jpg`), await shrink(canvas, png, "image/jpeg", 0.86));
    writeFileSync(join(ROOT, `thumbs/en/${name}.webp`), await shrink(canvas, png, "image/webp", 0.86));
  }
}
await Promise.all(Array.from({ length: 4 }, worker));
await browser.close();
console.log(`✓ captured ${count} pictures`);
