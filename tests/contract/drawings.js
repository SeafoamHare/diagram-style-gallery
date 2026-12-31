import { mermaidTheme, buildPromptFromRecipe } from "../../core/style/prompt.js";
import { withMainColor } from "../../core/style/recipe.js";
import { DIAGRAMS, REFUSED } from "./cases.js";
import { hash } from "./pages.js";
import { BASE_RECIPE, OPTIONS, PAPERS, drawing, inEnglish, plan, refusal, specimens, study, styles, texts, webPage } from "./subject.js";

const LANGS = ["zh", "en"];

export function drawings() {
  const seen = {};
  const everyText = [...texts, ...Object.entries(DIAGRAMS).map(([key, text]) => ({ key, text }))].map((x) => ({ ...x, planned: plan(x.text) }));
  const first = everyText[0];
  for (const { id, name, recipe } of styles) {
    const own = seen[id] = {};
    for (const { key, planned } of everyText) own[key] = hash(drawing(recipe, planned));
    for (const lang of LANGS) {
      for (const kind of ["everyday", "architecture", "flowchart", "sequence"]) own[`${kind} example.${lang}`] = hash(study(kind, recipe, lang, id));
      own[`web page.${lang}`] = hash(webPage(recipe, lang, name, first.planned));
      own[`prompt.${lang}`] = hash(buildPromptFromRecipe(recipe, name, lang));
    }
    for (const color of ["#00857c", "#ffee00", "#101010"]) own[`in ${color}`] = hash(drawing(withMainColor(recipe, color), first.planned));
    own["Mermaid theme"] = hash(mermaidTheme(recipe));
  }
  const options = seen["every option"] = {};
  const varied = everyText.filter((x) => Object.hasOwn(DIAGRAMS, x.key)).slice(0, 3);
  for (const [group, values] of Object.entries(OPTIONS)) for (const value of values) {
    const recipe = { ...BASE_RECIPE, [group]: value };
    for (const { key, planned } of varied) options[`${group} ${value}, ${key}`] = hash(drawing(recipe, planned));
    options[`${group} ${value}, architecture`] = hash(study("architecture", recipe, "zh"));
  }
  const layouts = seen["every layout"] = {};
  const blueprint = styles.find((s) => s.id === "blueprint").recipe;
  for (const { key, text } of everyText) {
    for (const paper of PAPERS) layouts[`${key}, ${paper}`] = hash(drawing(blueprint, plan(text, { paper })));
    for (const dir of ["LR", "TD"]) layouts[`${key}, ${dir}`] = hash(drawing(blueprint, plan(text, { dir })));
    layouts[`${key}, on a phone`] = hash(drawing(blueprint, plan(text, { prefer: "TD", page: 380 })));
    layouts[`${key}, no key step`] = hash(drawing(blueprint, plan(text, { focus: "" })));
  }
  seen["specimens in English"] = Object.fromEntries(specimens.map((specimen) => [specimen.path, hash(inEnglish(specimen))]));
  seen["refused"] = Object.fromEntries(Object.entries(REFUSED).map(([key, text]) => [key, refusal(text)]));
  return seen;
}
