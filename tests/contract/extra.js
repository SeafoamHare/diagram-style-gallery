import { exampleMeta } from "../../core/draw/examples/index.js";
import { buildStandaloneHTML } from "../../core/draw/file.js";
import { renderTitleStrip } from "../../core/draw/header.js";
import { addAfter, rename } from "../../core/edit.js";
import { ownStyleUrl, submissionUrl } from "../../core/link.js";
import { parse } from "../../core/parse/index.js";
import { planOf } from "../../core/plan.js";
import { autoFixContrast, evaluateRecipeContrast } from "../../core/style/contrast.js";
import { materialEyebrow, shortLabel } from "../../core/style/labels.js";
import { agentShortcut } from "../../core/style/prompt.js";
import { json } from "../content.js";
import { hash } from "./pages.js";
import { OPTIONS, styles } from "./subject.js";

const KINDS = ["architecture", "flowchart", "sequence"];
const LANGS = ["zh", "en"];
const english = json("i18n/diagrams.en.json");

function dice(seed) {
  let n = seed;
  return (sides) => { n = (n * 48271) % 2147483647; return n % sides; };
}

export const tangles = Array.from({ length: 90 }, (_, k) => {
  const roll = dice(k + 1);
  const size = 6 + roll(9);
  const shapes = ["[a]", "{b?}", "[(c)]", "([d])", "{{e}}"];
  const lines = [`flowchart ${["LR", "TD", "RL", "BT"][k % 4]}`];
  for (let i = 0; i < size; i++) {
    if (k % 3 === 0 && i % 4 === 0) lines.push(`${i ? "end\n" : ""}subgraph g${i} [group ${i}]`);
    lines.push(`n${i}${shapes[roll(shapes.length)]}`);
  }
  if (k % 3 === 0) lines.push("end");
  for (let i = 0; i < size + roll(size); i++) lines.push(`n${roll(size)} ${["-->", "-->|yes|", "-.->", "==>"][roll(4)]} n${roll(size)}`);
  return lines.join("\n");
});

const roll = dice(2024);
const grey = () => `#${(roll(256) * 65793).toString(16).padStart(6, "0")}`;
export const recoloured = styles.flatMap(({ recipe }) => Array.from({ length: 6 }, () => ({ ...recipe, inkColor: grey(), mutedColor: grey(), nodeSurface: grey(), accentColor: grey() })));

const digest = (value) => hash(JSON.stringify(value));
export function extra() {
  return {
    "tangled charts": tangles.map((text) => digest(planOf(text))),
    "tangled charts, folded": tangles.map((text) => digest(planOf(text, { paper: "16:9" }))),
    "a box renamed": tangles.map((text) => digest(rename(text, "n1", "Pay [cash] (now)"))),
    "a box added": tangles.map((text) => digest(addAfter(text, parse(text).graph.nodes[0].id, "New"))),
    "contrast": recoloured.map((recipe) => { const { ok, minRatio } = evaluateRecipeContrast(recipe); return `${ok} ${minRatio.toFixed(2)}`; }),
    "contrast mended": recoloured.map((recipe) => digest(autoFixContrast(recipe))),
    "materials": styles.map(({ recipe }) => materialEyebrow(recipe)),
    "short names": Object.entries(OPTIONS).flatMap(([group, ids]) => ids.flatMap((id) => LANGS.map((lang) => shortLabel(group, id, lang)))),
    "headings": styles.map(({ recipe, name }) => digest(renderTitleStrip(recipe, name))),
    "example titles": KINDS.flatMap((kind) => [exampleMeta(kind), exampleMeta(kind, english)]),
    "example web pages": styles.map(({ recipe }, i) => digest([buildStandaloneHTML(KINDS[i % 3], recipe, { title: "", lang: "zh" }), buildStandaloneHTML(KINDS[i % 3], recipe, { title: "", lang: "en", english })])),
    "advice for AI": styles.map(({ id }) => digest(LANGS.flatMap((lang) => ["", "erDiagram"].map((kind) => agentShortcut(id, lang, kind))))),
    "own styles": styles.map(({ name, recipe }) => digest([ownStyleUrl(name, recipe, "A -> B"), submissionUrl({ name, inspiration: "x", author: "octocat", recipe, sample: "A -> B" })])),
  };
}
