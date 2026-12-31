import { readdirSync } from "node:fs";
import { renderExample, translatePage } from "../../core/draw/examples/index.js";
import { buildStandaloneHTML, idPrefix, standaloneSVG } from "../../core/draw/file.js";
import { renderUserDiagram } from "../../core/draw/diagram.js";
import { decodeDraw, decodeRecipe } from "../../core/link.js";
import { PAPERS as papers } from "../../core/paper.js";
import { decorateExample, planExample, planOf } from "../../core/plan.js";
import { findStyleId, searchWords } from "../../core/style/find.js";
import { optionsOf } from "../../core/style/labels.js";
import { CONTENT, asText, example, gallery, json, read, templates } from "../content.js";

const search = json("search.json");
const english = json("i18n/diagrams.en.json");
const all = gallery.styles.map((id) => ({ id, ...json(`styles/${id}/style.json`) }));
export const styles = all.filter((s) => s.recipe).map((s) => ({ id: s.id, name: s.name.zh, recipe: s.recipe }));
export const BASE_RECIPE = json("base-recipe.json");
export const OPTIONS = Object.fromEntries(
  ["wallTexture", "lightMode", "shadowMode", "glassType", "glassHardware", "nodeStyle", "titleFont", "headerBar", "frame", "lineStyle", "focusMark", "endMarks"].map((group) => [group, optionsOf(group)]),
);
export const PAPERS = Object.keys(papers);
export const texts = templates.flatMap((x) => ["zh", "en"].flatMap((lang) => [
  { key: `${x.id}.${lang}`, text: x[lang].text },
  { key: `${x.id}-2.${lang}`, text: x[lang].variant.text },
]));
export const specimens = gallery.styles.flatMap((id) => readdirSync(new URL(`styles/${id}/specimens/`, CONTENT)).map((name) => ({ path: `specimens/${id}/${name}`, recipe: styles.find((s) => s.id === id)?.recipe, html: read(`styles/${id}/specimens/${name}`) })));

export function plan(text, options) {
  const res = planOf(text, options);
  if (!res.ok) throw new Error(`${res.error.code} on line ${res.error.line}: ${text.slice(0, 60)}`);
  return { plan: res.plan, title: res.graph.title || "" };
}
export const refusal = (text) => { const res = planOf(text); return res.ok ? "drawn" : res.error; };
export const drawing = (recipe, planned) => standaloneSVG(renderUserDiagram(recipe, idPrefix("contract", recipe), planned)).text;
const examples = { zh: planExample(asText(example.zh)), en: planExample(asText(example.en)) };
export const study = (kind, recipe, lang, id) => (kind === "everyday" ? drawing(recipe, decorateExample(examples[lang], examples.zh, example.decorations[id])) : standaloneSVG(renderExample(kind, recipe, idPrefix("contract", recipe), lang === "en" ? english : undefined)).text);
export const webPage = (recipe, lang, title, mine) => buildStandaloneHTML("mine", recipe, { title, mine, lang });
export const inEnglish = ({ html, recipe }) => translatePage(html, english, recipe);

const findable = all.filter((s) => s.recipe).map((s) => ({ id: s.id, words: searchWords(s.id, s, search) }));
export function readLink(hash) {
  if (hash.startsWith("#r/")) return decodeRecipe(hash.slice(3), BASE_RECIPE);
  const { styleId, ...rest } = decodeDraw(hash);
  return { style: findStyleId(styleId, findable, search.words), ...rest };
}
