import { planOf } from "../../../core/plan.js";
import { escapeHtml } from "../../../core/text.js";
import type { Recipe } from "../../../core/types";
import { type Lang, local, thumbPath } from "../addresses";
import { drawLikeExample, drawSample } from "../pictures";
import { type Diagram, diagramName } from "../styles";
import { type ShownStyle, isDrawn } from "./shown-styles";
import { orRefuse } from "./refuse";

export const framed = (recipe: Recipe, svg: string, isWhole: boolean, tag: "div" | "span" = "div") =>
  `<${tag} class="custom-svg-thumb${isWhole ? " is-whole" : ""}" style="background:${recipe.wallColor}">${svg}</${tag}>`;
const drawn = (style: ShownStyle, diagram: Diagram, prefix: string, lang: Lang, tag: "div" | "span") => {
  if (!style.recipe) throw new Error(`"${style.id}" cannot be drawn`);
  return framed(style.recipe, drawSample(diagram, style.recipe, prefix, lang, style.builtIn?.id), diagram === "everyday", tag);
};
const thumb = (style: ShownStyle, diagram: Diagram, lang: Lang) => local(thumbPath(lang, `${style.id}-${diagram}.webp`));

export function pictureIn(style: ShownStyle, diagram: Diagram, place: "card" | "full" | "split" | "zoom", lang: Lang, isUrgent = true) {
  if (style.origin !== "built-in" || (place !== "card" && isDrawn(style, diagram))) return drawn(style, diagram, `${place}-${style.id}-${diagram}`, lang, "div");
  return `<img src="${thumb(style, diagram, lang)}" width="960" height="737" alt="${escapeHtml(style.name[lang])}, ${diagramName(diagram, lang)}" ${isUrgent ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" />`;
}

export function smallPicture(style: ShownStyle, lang: Lang) {
  if (style.origin !== "built-in") return drawn(style, "everyday", `pick-${style.id}`, lang, "span");
  return `<img src="${thumb(style, "everyday", lang)}" width="960" height="737" alt="" loading="lazy" decoding="async" />`;
}

export function savedPicture({ id, saved }: ShownStyle) {
  if (!saved) throw new Error(`"${id}" is not a saved diagram`);
  const { look: { recipe }, drawing: { source, title, focus, dir, paper, decorations, looks } } = saved;
  const planned = orRefuse(source, () => planOf(source, { focus, dir, paper, decorations, looks: looks || {} }));
  return framed(recipe, planned.ok ? drawLikeExample(recipe, `saved-${id}`, planned, title || planned.graph.title) : "", true);
}
