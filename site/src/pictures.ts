import { renderUserDiagram } from "../../core/draw/diagram.js";
import { renderExample } from "../../core/draw/examples/index.js";
import { idPrefix, standaloneSVG } from "../../core/draw/file.js";
import { decorateExample, focusOf, planExample, planOf } from "../../core/plan.js";
import type { Picture, Planned, Recipe } from "../../core/types";
import example from "../../content/example.json";
import diagramsInEnglish from "../../content/i18n/diagrams.en.json";
import type { Lang } from "./addresses";
import { type Both, type Diagram, type SubmittedStyle, drawableStyle } from "./styles";
import { textOf } from "./templates";

export function drawText(id: string, text: string, styleId: string) {
  const { recipe } = drawableStyle(styleId);
  const { ok, plan, graph, error } = planOf(text);
  if (!ok) throw new Error(`"${id}" cannot be drawn: ${error?.code} on line ${error?.line}`);
  const { text: markup, w, h } = standaloneSVG(renderUserDiagram(recipe, idPrefix(id, recipe), { plan, title: graph.title }));
  return { markup: markup.trim().replace(/\n\s*/g, "\n"), isTall: h > w, background: recipe.wallColor };
}

export const EXAMPLE_TEXT: Both = { zh: textOf(example.zh), en: textOf(example.en) };
const examples: Both<Picture> = { zh: planExample(EXAMPLE_TEXT.zh), en: planExample(EXAMPLE_TEXT.en) };
export const EXAMPLE_DIRECTION = "TD";
export const exampleFocus = (lang: Lang) => focusOf(examples[lang].plan.nodes.filter(({ role }: { role: string }) => role === "core").map(({ id }: { id: string }) => id));
export const drawLikeExample = (recipe: Recipe, prefix: string, { plan, graph }: Planned, title = graph.title) =>
  renderUserDiagram(recipe, prefix, { plan, title, ratio: examples.zh.ratio });
export const drawExample = ({ id, recipe }: SubmittedStyle, lang: Lang) => standaloneSVG(renderUserDiagram(recipe, `${idPrefix(id, recipe)}-${lang}`, examples[lang])).text.trim();

export const diagramWords = (lang: Lang) => (lang === "en" ? diagramsInEnglish : undefined);
const exampleDecorations: Record<string, Record<string, string>> = example.decorations;
const exampleFor = (lang: Lang, styleId?: string) => decorateExample(examples[lang], examples.zh, styleId ? exampleDecorations[styleId] : undefined);
export const drawSample = (diagram: Diagram, recipe: Recipe, prefix: string, lang: Lang, builtIn?: string) =>
  (diagram === "everyday" ? renderUserDiagram(recipe, prefix, exampleFor(lang, builtIn)) : renderExample(diagram, recipe, prefix, diagramWords(lang)));
