import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { choose, inTurn } from "../core/choose.js";
import { renderUserDiagram } from "../core/draw/diagram.js";
import { translatePage } from "../core/draw/examples/index.js";
import { standaloneSVG } from "../core/draw/file.js";
import { GOOGLE_FONTS_LINK } from "../core/draw/fonts.js";
import { isSkyline } from "../core/draw/skyline.js";
import { fit } from "../core/layout/index.js";
import { parse } from "../core/parse/index.js";
import { decorateExample, planExample, planOf } from "../core/plan.js";
import { sanitizeRecipe } from "../core/style/recipe.js";

const USAGE = `Usage: node scripts/thumbs.js [style ids...] [--everyday | --templates] [--en]

  Without a style id, every picture is taken again.
  --everyday   only the everyday flowcharts, the templates and the link previews
  --templates  only the templates
  --en         of the specimens, only the English pictures`;

const CONTENT = fileURLToPath(new URL("../content", import.meta.url));
const PUBLIC = fileURLToPath(new URL("../site/public", import.meta.url));
const homeCss = readFileSync(fileURLToPath(new URL("../site/src/css/home/page.css", import.meta.url)), "utf8");
const LANGS = ["zh", "en"];
const SCREEN = { width: 1120, height: 860 };
const TALL_SCREEN = { width: 1440, height: 1106 };
const THUMB = { width: 960, height: 737 };
const CARD = { width: 1200, height: 630 };

const args = process.argv.slice(2);
const flags = args.filter((arg) => arg.startsWith("--"));
const ids = args.filter((arg) => !arg.startsWith("--"));
const stop = (message) => { console.error(message); process.exit(2); };
if (flags.some((flag) => !["--everyday", "--templates", "--en"].includes(flag))) stop(USAGE);

const read = (...path) => readFileSync(join(CONTENT, ...path), "utf8");
const json = (...path) => JSON.parse(read(...path));
const textOf = (text) => (Array.isArray(text) ? text.join("\n") : text);
const isPicked = ({ id }) => !ids.length || ids.includes(id);
const isWanted = (group) => !flags.includes("--templates") && (group === "everyday" || !flags.includes("--everyday"));

const gallery = json("gallery.json");
const specimens = gallery.diagrams.map(({ id }) => id).filter((id) => id !== "everyday");
const inEnglish = json("i18n", "diagrams.en.json");
const pages = json("i18n", "pages.json");
const example = json("example.json");
const examples = Object.fromEntries(LANGS.map((lang) => [lang, planExample(textOf(example[lang]))]));
const config = json("../config.json");
const styles = gallery.styles.map((id) => ({ id, ...json("styles", id, "style.json") }));
const drawable = styles.filter((style) => style.recipe);
const inMix = inTurn(drawable, (style) => style.category, gallery.categories.map(({ id }) => id), config.gallery?.mix);
const cardStyles = {
  light: choose(inMix, 4, config.shareCard?.styles).slice(0, 4),
  dark: choose(inMix.filter((style) => style.mode === "dark"), 4, config.shareCard?.dark).slice(0, 4),
};
const submitted = readdirSync(join(CONTENT, "community")).filter((name) => /^[^_].*\.json$/.test(name))
  .map((name) => ({ id: name.slice(0, -".json".length), recipe: sanitizeRecipe(json("community", name).recipe, { frame: "none" }).recipe }));
const unknown = ids.filter((id) => ![...styles, ...submitted].some((style) => style.id === id));
if (unknown.length) stop(`There is no style "${unknown.join('", "')}".\n\n${USAGE}`);
const recipeOf = (id) => styles.find((style) => style.id === id).recipe;

const homeOf = (lang) => (lang === "en" ? "thumbs/en" : "thumbs");
const sheet = (css, body) => `<!doctype html><link rel="stylesheet" href="${GOOGLE_FONTS_LINK}"><style>*{box-sizing:border-box;margin:0}svg{display:block;width:100%;height:100%}${css}</style>${body}`;
const filled = ({ width, height }, svg) => sheet(`body{width:${width}px;height:${height}px;overflow:hidden}`, svg);
const cardCss = "width:1200px;height:630px;overflow:hidden;background:#f4f3ef;color:#17181a;font-family:Geist,'Noto Sans TC',sans-serif;";
const everyday = ({ id, recipe }, lang) => renderUserDiagram(recipe, `og-${id}`, decorateExample(examples[lang], examples.zh, example.decorations[id]));

const GRID_ORDER = [1, 0, 3, 2];
const GRID = { left: 530, gap: 18 };
const CELL = { width: 370, height: 284 };
const CUT_WIDTH = Math.round((CELL.width + CARD.width - GRID.left - CELL.width - GRID.gap) / 2) + 6;
const CARD_LEAST = 700;
const cardTemplates = [undefined, ...(config.shareCard?.templates ?? [])];
function cardDiagram(style, id, lang, width) {
  if (!gallery.templates.includes(id)) return everyday(style, lang);
  const { graph } = parse(textOf(json("templates", `${id}.json`)[lang].text));
  const ratio = width / CELL.height;
  const least = graph.kind === "sequence" ? 0 : CARD_LEAST;
  const made = fit(graph, { ratio, least, top: 56, directions: ["LR", "TD"] });
  const plan = { ...made, clusters: made.clusters.map(({ id, ...cluster }) => cluster), page: least, ratio, alt: graph.alt };
  return renderUserDiagram(style.recipe, `og-${style.id}`, { plan, title: graph.title });
}
function siteCard(lang, theme) {
  const { heading, lead, tags } = pages[lang].home.card;
  const pictures = GRID_ORDER.map((i, place) => {
    const width = place < 2 ? CELL.width : CUT_WIDTH;
    const style = cardStyles[theme][i];
    return `<figure style="background:${style.recipe.wallColor}"><div style="width:${width}px">${cardDiagram(style, cardTemplates[i], lang, width)}</div></figure>`;
  }).join("");
  return sheet(`${homeCss}
    body{width:1200px;height:630px;overflow:hidden;min-height:0;position:relative;--chip:rgba(255,255,255,.78);--edge:rgba(20,21,23,.1)}
    body[data-theme="dark"]{--chip:rgba(45,48,53,.86);--edge:rgba(238,237,233,.12)}
    section{position:absolute;left:56px;top:50%;transform:translateY(-50%);width:450px}
    mark{display:inline-block;padding:9px 18px;border-radius:999px;background:var(--accent-default);color:#fff;font-size:15px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;box-shadow:0 4px 12px -4px color-mix(in srgb,var(--accent-default) 60%,transparent)}
    h1{margin-top:26px;font-size:${lang === "zh" ? 52 : 43}px;line-height:1.2;letter-spacing:-.02em;font-weight:700}
    p{margin-top:20px;font-size:${lang === "zh" ? 21 : 19}px;line-height:1.5;color:var(--ink-muted);text-wrap:balance}
    ul{margin-top:26px;display:flex;flex-wrap:wrap;gap:${lang === "zh" ? 10 : 8}px;list-style:none}
    li{display:flex;align-items:center;gap:8px;padding:8px 15px 8px 13px;border-radius:999px;background:var(--chip);box-shadow:0 0 0 1px var(--edge),0 3px 8px -4px rgba(20,21,23,.3);font-size:${lang === "zh" ? 17 : 15}px}
    li::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--accent-default)}
    .grid{position:absolute;left:${GRID.left}px;top:50%;transform:translateY(-50%);display:grid;grid-auto-flow:column;grid-template:${CELL.height}px ${CELL.height}px / ${CELL.width}px ${CELL.width}px;gap:${GRID.gap}px}
    figure div{height:100%}
    figure{border-radius:10px;overflow:hidden;box-shadow:var(--shadow-float),0 0 0 1px var(--edge)}`,
  `<body data-theme="${theme}"><div class="bg-layer" id="concrete-wall"></div><div class="bg-layer" id="concrete-grain"></div>
  <section><mark>Diagram Style Gallery</mark><h1>${heading.replaceAll("\n", "<br>")}</h1><p>${lead}</p><ul>${tags.map((tag) => `<li>${tag}</li>`).join("")}</ul></section>
  <div class="grid">${pictures}</div>`);
}
function templateCard({ text, w, h }, lang, heading) {
  const isWide = w / h > 1.6;
  const scale = isWide ? Math.min(1088 / w, 390 / h) : Math.min(640 / w, 542 / h);
  return sheet(`
    body{${cardCss}padding:44px 56px;display:flex;gap:${isWide ? 30 : 48}px;${isWide ? "flex-direction:column" : "align-items:center;justify-content:space-between"}}
    h1{font-size:${isWide ? 46 : 50}px;line-height:1.25;letter-spacing:-.02em;font-weight:700}p{margin-top:${isWide ? 6 : 20}px;font-size:23px;color:#4b4e54}
    div{flex:none;width:${Math.round(w * scale)}px;height:${Math.round(h * scale)}px;border-radius:10px;overflow:hidden;box-shadow:0 6px 22px rgba(20,22,26,.16);${isWide ? "margin:auto" : ""}}`,
  `<section><h1>${heading}</h1><p>${pages[lang].templates.card}</p></section><div>${text}</div>`);
}

const webp = (path) => ({ path, type: "image/webp", size: THUMB });
const jpg = (path) => ({ path, type: "image/jpeg", size: THUMB });
const png = (path, size) => ({ path, type: "image/png", size });

function templatePictures(id, lang) {
  const template = json("templates", `${id}.json`);
  const { plan, graph } = planOf(textOf(template[lang].text));
  const drawn = standaloneSVG(renderUserDiagram(recipeOf(template.style), `dl-${id}`, { plan, title: graph.title }));
  const { text, w, h } = drawn;
  const view = { width: Math.round(w), height: Math.round(h) };
  const scale = Math.min(2, 2000 / Math.max(w, h));
  const path = `${homeOf(lang)}/templates/${id}`;
  return [
    { html: templateCard(drawn, lang, template[lang].page.heading), view: CARD, files: [png(`${path}.png`, CARD)] },
    { html: filled(view, text), view, files: [png(`${path}-picture.png`, { width: Math.round(w * scale), height: Math.round(h * scale) })] },
  ];
}
function specimenPictures({ id, recipe }) {
  const found = specimens.filter((diagram) => existsSync(join(CONTENT, "styles", id, "specimens", `${diagram}.html`)));
  return found.flatMap((diagram, i) => LANGS.filter((lang) => lang === "en" || !flags.includes("--en")).map((lang) => {
    const html = read("styles", id, "specimens", `${diagram}.html`);
    const path = `${homeOf(lang)}/${id}-${diagram}`;
    return { html: lang === "en" ? translatePage(html, inEnglish, recipe) : html, view: isSkyline(recipe?.wallTexture) ? TALL_SCREEN : SCREEN, files: [webp(`${path}.webp`), ...(!recipe && i === 0 ? [jpg(`${path}.jpg`)] : [])] };
  }));
}
const stylePictures = (style) => LANGS.map((lang) => {
  const path = `${homeOf(lang)}/${style.id}-everyday`;
  return { html: filled(SCREEN, everyday(style, lang)), files: [webp(`${path}.webp`), jpg(`${path}.jpg`)] };
});

const jobs = [
  ...(isWanted("everyday") ? drawable.filter(isPicked).flatMap(stylePictures) : []),
  ...(isWanted("everyday") ? submitted.filter(isPicked).map((style) => ({ html: filled(SCREEN, everyday(style, "zh")), files: [png(`thumbs/${style.id}-everyday.png`, THUMB)] })) : []),
  ...(!ids.length ? LANGS.flatMap((lang) => gallery.templates.flatMap((id) => templatePictures(id, lang))) : []),
  ...(!ids.length && isWanted("everyday") ? LANGS.flatMap((lang) => ["light", "dark"].map((theme) => ({ html: siteCard(lang, theme), view: CARD, files: [png(`assets/og${lang === "en" ? "-en" : ""}${theme === "dark" ? "-dark" : ""}.png`, CARD)] }))) : []),
  ...(isWanted("specimens") ? styles.filter(isPicked).flatMap(specimenPictures) : []),
];
const count = jobs.length;

const { chromium } = createRequire(new URL("../site/package.json", import.meta.url))("playwright");
const browser = await chromium.launch();

async function shrink(canvas, shot, { type, size }) {
  const url = await canvas.evaluate(async ([src, size, type]) => {
    const img = new Image();
    img.src = src;
    await img.decode();
    const c = Object.assign(document.createElement("canvas"), size);
    const ctx = c.getContext("2d");
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, 0, 0, size.width, size.height);
    return c.toDataURL(type, 0.86);
  }, [`data:image/png;base64,${shot.toString("base64")}`, size, type]);
  return Buffer.from(url.split(",")[1], "base64");
}
async function takePictures() {
  const page = await browser.newPage({ viewport: SCREEN, deviceScaleFactor: 2 });
  const canvas = await browser.newPage();
  for (let job = jobs.shift(); job; job = jobs.shift()) {
    await page.setViewportSize(job.view ?? SCREEN);
    await page.setContent(job.html, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(150);
    const shot = await page.screenshot();
    for (const file of job.files) writeFileSync(join(PUBLIC, file.path), await shrink(canvas, shot, file));
  }
}
for (const lang of LANGS) mkdirSync(join(PUBLIC, homeOf(lang), "templates"), { recursive: true });
await Promise.all(Array.from({ length: 4 }, takePictures));
await browser.close();
console.log(`Took ${count} pictures`);
