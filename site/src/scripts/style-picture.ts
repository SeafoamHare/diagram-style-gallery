import galleryFile from "../../../content/gallery.json";
import { escapeHtml } from "../../../core/text.js";
import { type Lang, local, thumbPath } from "../addresses";
import { say } from "../interface";
import { drawSample } from "../pictures";
import type { Diagram } from "../styles";
import { type ShownStyle, isDrawn } from "./shown-styles";

export const diagramName = (diagram: Diagram, lang: Lang) => say(lang, galleryFile.diagramLabels[diagram]);
const drawn = (style: ShownStyle, diagram: Diagram, prefix: string, lang: Lang, tag: "div" | "span") => {
  if (!style.recipe) throw new Error(`"${style.id}" cannot be drawn`);
  return `<${tag} class="custom-svg-thumb${diagram === "everyday" ? " is-whole" : ""}" style="background:${style.recipe.wallColor}">${drawSample(diagram, style.recipe, prefix, lang)}</${tag}>`;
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
