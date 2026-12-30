import { choose } from "../../../core/choose.js";
import { hexToRgb, isDarkHex } from "../../../core/draw/colour.js";
import { edgeOf, isGround } from "../../../core/draw/material.js";
import { GITHUB_HANDLE } from "../../../core/link.js";
import { shortLabel } from "../../../core/style/labels.js";
import type { Lang, Recipe } from "../../../core/types";
import { config } from "../config";
import type { Saved } from "./own-diagrams";
import { inBoth, say } from "../interface";
import { type Both, type Diagram, type Style, type Swatch, DIAGRAMS, interleave, styles, submittedStyles, uses, wordsToFind } from "../styles";

export interface ShownStyle {
  id: string;
  origin: "built-in" | "submitted" | "own";
  name: Both;
  category: string;
  mode: "light" | "dark";
  inspiration: Both;
  summary: Both;
  bestFor: Both;
  tags: string[];
  uses: string[];
  words: string;
  swatches: Swatch[];
  diagrams: Diagram[];
  recipe?: Recipe;
  builtIn?: Style;
  author?: string;
  savedAt?: string;
  saved?: Saved;
}
export interface MadeStyle { id: string; name: string; recipe: Recipe }

const same = (text: string): Both => ({ zh: text, en: text });

const builtInStyles: ShownStyle[] = styles.map((style) => ({
  ...style, origin: "built-in", builtIn: style, words: wordsToFind(style), uses: uses.filter((use) => use.styles.includes(style.id)).map((use) => use.id),
}));

function glassOf(recipe: Recipe, lang: Lang) {
  const chosen = [recipe.glassType, isGround(recipe) ? "" : edgeOf(recipe)].filter((id) => id && id !== "none");
  return chosen.length ? chosen.map((id) => shortLabel("glassType", id, lang)).join(" + ") : say(lang, "無");
}

export function madeStyle({ id, name, recipe }: MadeStyle, origin: "submitted" | "own"): ShownStyle {
  const materials = inBoth((lang) => [
    `${say(lang, "牆：")}${shortLabel("wallTexture", recipe.wallTexture, lang)}`,
    `${say(lang, "玻：")}${glassOf(recipe, lang)}`,
    `${say(lang, "框：")}${shortLabel("nodeStyle", recipe.nodeStyle, lang)}`,
  ].join(" · "));
  const swatch = (label: string, hex: string) => ({ hex, ...inBoth((lang) => say(lang, label)) });
  return {
    id, origin, recipe, name: same(name),
    category: origin === "own" ? "custom-user" : "community",
    mode: isDarkHex(recipe.wallColor) ? "dark" : "light",
    inspiration: inBoth((lang) => say(lang, "使用者於材質工坊自訂組裝")),
    summary: materials,
    bestFor: inBoth((lang) => say(lang, "自訂專案架構、流程與時序圖表")),
    tags: [
      "自訂",
      /^(?:pcone|cedar)$/.test(recipe.wallTexture) ? "清水模" : "客製",
      ...(recipe.glassType !== "none" ? ["玻璃"] : []),
      ...(recipe.lightMode !== "none" ? ["光影"] : []),
      ...(/^(?:wood-core|shelf)$/.test(recipe.nodeStyle) ? ["木作"] : []),
      ...(recipe.nodeStyle === "gallery" ? ["家具掛飾"] : []),
    ],
    uses: [], words: "",
    swatches: [
      swatch("底牆", recipe.wallColor), swatch("玻璃", recipe.glassColor), swatch("節點", recipe.nodeSurface),
      swatch("焦點", recipe.accentColor), swatch("遠端", recipe.linkColor),
    ],
    diagrams: DIAGRAMS,
  };
}

const submitted = submittedStyles.map((style): ShownStyle => ({
  ...madeStyle(style, "submitted"),
  inspiration: same(style.inspiration),
  author: style.author && GITHUB_HANDLE.test(style.author) ? style.author : undefined,
}));

export const publicStyles = [...builtInStyles, ...submitted];

const NEUTRAL = 0.12;
const VIVID = 0.25;
const chromaOf = (hex: string) => {
  const rgb = hexToRgb(hex);
  return (Math.max(...rgb) - Math.min(...rgb)) / 255;
};
export function accentOf({ builtIn, recipe, swatches }: ShownStyle) {
  const accent = builtIn?.colours["--color-accent"] ?? recipe?.accentColor ?? swatches[0].hex;
  if (chromaOf(accent) >= NEUTRAL) return accent;
  const vivid = swatches.map(({ hex }) => hex).sort((a, b) => chromaOf(b) - chromaOf(a))[0];
  return vivid && chromaOf(vivid) >= VIVID ? vivid : accent;
}
export const homeStyles = choose([...interleave(builtInStyles.filter((s) => s.recipe)), ...submitted], 5, config.home?.styles);
export const isDrawn = (style: ShownStyle, diagram: Diagram) => style.origin !== "built-in" || diagram === "everyday";
export const inShownOrder = (all: ShownStyle[]) => [...interleave(all.filter((s) => s.recipe)), ...all.filter((s) => !s.recipe)];
