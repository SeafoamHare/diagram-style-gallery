import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { TEMPLATE_PAGES } from "../../tools/template-pages.mjs";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));

globalThis.window = globalThis;
globalThis.location = new URL("https://example.com/?lang=en");
for (const file of ["i18n", "catalog", "flow-layout", "other-diagrams", "samples", "templates", "draw", "share"]) await import(`../../${file}.js`);
const { DiagramEngine: Engine, DrawKit: Draw, ShareKit: Share } = globalThis;

const inLanguage = (lang, work) => {
  const before = globalThis.I18N;
  globalThis.I18N = { lang };
  try { return work(); } finally { globalThis.I18N = before; }
};

const catalog = globalThis.DIAGRAM_GALLERY_CATALOG;
export const styles = catalog.styles.filter((s) => !Draw.NOT_FOR_PICTURES.includes(s.id)).map((s) => ({ id: s.id, name: s.name, recipe: Draw.recipeOf(s.id, s) }));
export const BASE_RECIPE = Draw.PRESET_RECIPES["concrete-fluted"];
export const OPTIONS = Object.fromEntries(
  ["wallTexture", "lightMode", "shadowMode", "glassType", "glassHardware", "nodeStyle", "titleFont", "headerBar", "frame"].map((group) => [group, Engine.optionsOf(group)]),
);
export const PAPERS = Object.keys(Draw.PAPERS);
export const texts = globalThis.FLOW_SAMPLES.flatMap((x) => ["zh", "en"].flatMap((lang) => [
  { key: `${x.id}.${lang}`, lang, text: x[lang].text },
  { key: `${x.id}-2.${lang}`, lang, text: TEMPLATE_PAGES[x.id][lang].variant.text },
]));

export const withMainColor = Draw.withMainColor;
export const mermaidTheme = Draw.mermaidTheme;
export const promptFor = (recipe, name, lang) => Engine.buildPromptFromRecipe(recipe, name, lang);

export function plan(text, options) {
  const res = Draw.planOf(text, options);
  if (!res.ok) throw new Error(`${res.error.code} on line ${res.error.line}: ${text.slice(0, 60)}`);
  return { plan: res.plan, title: res.graph.title || "" };
}
export const refusal = (text) => { const res = Draw.planOf(text); return res.ok ? "drawn" : res.error; };
export const drawing = (recipe, lang, planned) => inLanguage(lang, () => Draw.standaloneSVG(Engine.renderDiagramSVG("mine", recipe, Draw.idPrefix("contract", recipe), planned)).text);
export const study = (kind, recipe, lang) => inLanguage(lang, () => Draw.standaloneSVG(Engine.renderDiagramSVG(kind, recipe, Draw.idPrefix("contract", recipe))).text);
export const webPage = (kind, recipe, lang, title, planned) => inLanguage(lang, () => Engine.buildStandaloneHTML(kind, recipe, title, planned));

export const inEnglish = (page) => inLanguage("en", () => Engine.translateDiagram(page));

export const encodeLink = (shared) => `#r/${Share.encodeRecipe(shared)}`;
export function readLink(hash) {
  if (hash.startsWith("#r/")) return Share.decodeRecipe(hash.slice(3), BASE_RECIPE);
  const { styleId, ...rest } = Share.decodeDraw(hash);
  return { style: Share.findStyleId(styleId), ...rest };
}

export const COMMAND = join(ROOT, "tools/draw.mjs");

const SITE_DIR = ROOT;
const PUBLISHED = ["index.html", "templates.html", "llms.txt", "sitemap.xml", "googled111cc3292cf998a.html", "LICENSES", "assets", "en", "guides", "profiles", "specimens", "styles", "templates", "thumbs", "skills"];
const filesIn = (path) => (/\.[a-z]+$/.test(path) ? [path] : readdirSync(join(SITE_DIR, path)).sort().flatMap((name) => filesIn(`${path}/${name}`)));
export const published = () => PUBLISHED.flatMap(filesIn);
export const readPublished = (path) => readFileSync(join(SITE_DIR, path), "utf8").replace(/\r\n/g, "\n");
