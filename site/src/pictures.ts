import { renderUserDiagram } from "../../core/draw/diagram.js";
import { idPrefix, standaloneSVG } from "../../core/draw/file.js";
import { planExample, planOf } from "../../core/plan.js";
import type { Picture } from "../../core/types";
import example from "../../content/example.json";
import type { Lang } from "./addresses";
import { type SubmittedStyle, drawableStyle, textOf } from "./gallery";

export function drawText(id: string, text: string, styleId: string) {
  const { recipe } = drawableStyle(styleId);
  const { ok, plan, graph, error } = planOf(text);
  if (!ok) throw new Error(`"${id}" cannot be drawn: ${error?.code} on line ${error?.line}`);
  const { text: markup, w, h } = standaloneSVG(renderUserDiagram(recipe, idPrefix(id, recipe), { plan, title: graph.title }));
  return { markup: markup.trim().replace(/\n\s*/g, "\n"), isTall: h > w, background: recipe.wallColor };
}

const examples: Record<Lang, Picture> = { zh: planExample(textOf(example.zh)), en: planExample(textOf(example.en)) };
export const drawExample = ({ id, recipe }: SubmittedStyle, lang: Lang) => standaloneSVG(renderUserDiagram(recipe, `${idPrefix(id, recipe)}-${lang}`, examples[lang])).text.trim();
