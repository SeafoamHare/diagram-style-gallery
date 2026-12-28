import { choose, inTurn } from "../../core/choose.js";
import { searchWords } from "../../core/style/find.js";
import { sanitizeRecipe } from "../../core/style/recipe.js";
import type { Recipe } from "../../core/types";
import galleryFile from "../../content/gallery.json";
import search from "../../content/search.json";
import type { Lang } from "./addresses";
import { config } from "./config";

export type Both<T = string> = Record<Lang, T>;
export type Specimen = "architecture" | "flowchart" | "sequence";
export type Diagram = "everyday" | Specimen;
export type Swatch = { hex: string } & Both;

interface StyleFile {
  name: Both;
  category: string;
  mode: "light" | "dark";
  featured: boolean;
  added?: string;
  basedOn?: string;
  tags: string[];
  inspiration: Both;
  summary: Both;
  bestFor: Both;
  spec: Both;
  swatches: Swatch[];
  cssVars?: Record<string, string>;
  recipe?: Recipe;
}
export interface Source { name: string; url: string; holder: string; copyright: string; license: string }
export interface Style extends StyleFile {
  id: string;
  colours: Record<string, string>;
  specimens: Specimen[];
  diagrams: Diagram[];
  source?: Source;
  hasStory: boolean;
}
export type DrawableStyle = Style & { recipe: Recipe };
export interface SubmittedStyle { id: string; name: string; inspiration: string; author?: string; recipe: Recipe }

const styleFiles = import.meta.glob<StyleFile>("../../content/styles/*/style.json", { eager: true, import: "default" });
const submittedFiles = import.meta.glob<Omit<SubmittedStyle, "id">>(["../../content/community/*.json", "!**/_*"], { eager: true, import: "default" });
const specimenPaths = Object.keys(import.meta.glob("../../content/styles/*/specimens/*.html"));
const storyPaths = Object.keys(import.meta.glob("../../content/styles/*/story.json"));

export const DIAGRAMS = galleryFile.diagrams.map(({ id }) => id as Diagram);
export const SPECIMENS = DIAGRAMS.filter((diagram) => diagram !== "everyday");
export const diagramName = (diagram: Diagram, lang: Lang) => galleryFile.diagrams.find(({ id }) => id === diagram)?.[lang] ?? diagram;
const sources: Record<string, Omit<Source, "name">> = galleryFile.sources;

const coloursOf = ({ cssVars, recipe }: StyleFile) => cssVars ?? (recipe ? {
  "--color-paper": recipe.wallColor, "--color-ink": recipe.inkColor, "--color-muted": recipe.mutedColor, "--color-accent": recipe.accentColor,
} : {});

export const styles: Style[] = galleryFile.styles.map((id) => {
  const file = styleFiles[`../../content/styles/${id}/style.json`];
  const specimens = SPECIMENS.filter((diagram) => specimenPaths.includes(`../../content/styles/${id}/specimens/${diagram}.html`));
  return {
    ...file,
    id,
    specimens,
    hasStory: storyPaths.includes(`../../content/styles/${id}/story.json`),
    colours: coloursOf(file),
    diagrams: [...(file.recipe ? ["everyday" as const] : []), ...specimens],
    ...(file.basedOn && { source: { name: file.basedOn, ...sources[file.basedOn] } }),
  };
});
const isDrawable = (style: Style): style is DrawableStyle => Boolean(style.recipe);
export const drawableStyles = styles.filter(isDrawable);
export function drawableStyle(id: string) {
  const style = drawableStyles.find((s) => s.id === id);
  if (!style) throw new Error(`"${id}" is not a style to draw in`);
  return style;
}

export const submittedStyles: SubmittedStyle[] = Object.entries(submittedFiles).map(([path, file]) => ({
  ...file, id: path.replace(/^.*\/|\.json$/g, ""), recipe: sanitizeRecipe({ ...file.recipe }, { frame: "none" }).recipe,
}));

export const categories = galleryFile.categories;
export const uses = search.uses;
export const moods = Object.entries(search.words);
export const moodStyles: Record<string, string[]> = search.words;
export const wordsToFind = (style: Style) => searchWords(style.id, style, search);
export const adaptedFrom = Object.entries(sources).map(([name, source]) => ({ name, ...source, count: styles.filter((s) => s.basedOn === name).length }));

export const interleave = <T extends { category: string }>(all: T[]) => inTurn(all, (style) => style.category, categories.map(({ id }) => id), config.gallery?.mix);
export const defaultStyle = choose(interleave(drawableStyles), 1, [config.defaultStyle ?? ""])[0];
