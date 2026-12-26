import { sanitizeRecipe } from "../../core/style/recipe.js";
import type { Recipe } from "../../core/types";
import galleryFile from "../../content/gallery.json";
import workflow from "../../content/guides/workflow.yml?raw";
import search from "../../content/search.json";
import type { Lang } from "./addresses";

type Both<T = string> = Record<Lang, T>;
export type Diagram = "architecture" | "flowchart" | "sequence";
type Text = string | string[];

interface StyleFile {
  name: Both;
  category: string;
  mode: "light" | "dark";
  featured: boolean;
  basedOn?: string;
  tags: string[];
  inspiration: Both;
  summary: Both;
  bestFor: Both;
  spec: Both;
  swatches: ({ hex: string } & Both)[];
  cssVars?: Record<string, string>;
  recipe?: Recipe;
}
export interface Source { name: string; url: string; holder: string; copyright: string; license: string }
export interface Style extends StyleFile {
  id: string;
  colours: Record<string, string>;
  specimens: { diagram: Diagram; path: string; html: string }[];
  source?: Source;
}
export type DrawableStyle = Style & { recipe: Recipe };

export interface SubmittedStyle { id: string; name: string; inspiration: string; author?: string; recipe: Recipe }

interface TemplateSide {
  name: string;
  use: string;
  text: Text;
  page: { title: string; heading: string; lead: string; decide: string[] };
  variant: { name: string; why: string; text: Text };
}
interface TemplateFile extends Both<TemplateSide> { style: string; group: string; kind?: string }
export interface Template extends TemplateFile { id: string }

export interface GuideSection { h: string; p?: string; list?: string[]; code?: Text }
interface GuideSide {
  title: string; heading: string; lead: string; sections: GuideSection[];
  box?: string; go?: string; placeholder?: Text; text?: Text;
  copy?: string; use?: string; see?: string; all?: string;
}
interface GuideFile extends Both<GuideSide> { style: string; themes?: boolean }
export interface Guide extends GuideFile { id: string }

const styleFiles = import.meta.glob<StyleFile>("../../content/styles/*/style.json", { eager: true, import: "default" });
const specimenFiles = import.meta.glob<string>("../../content/styles/*/specimens/*.html", { eager: true, import: "default", query: "?raw" });
const submittedFiles = import.meta.glob<Omit<SubmittedStyle, "id">>(["../../content/community/*.json", "!**/_*"], { eager: true, import: "default" });
const templateFiles = import.meta.glob<TemplateFile>("../../content/templates/*.json", { eager: true, import: "default" });
const guideFiles = import.meta.glob<GuideFile>("../../content/guides/*.json", { eager: true, import: "default" });

const DIAGRAMS: Diagram[] = ["architecture", "flowchart", "sequence"];
const sources: Record<string, Omit<Source, "name">> = galleryFile.sources;

const coloursOf = ({ cssVars, recipe }: StyleFile) => cssVars ?? (recipe ? {
  "--color-paper": recipe.wallColor, "--color-ink": recipe.inkColor, "--color-muted": recipe.mutedColor, "--color-accent": recipe.accentColor,
} : {});

export const styles: Style[] = galleryFile.styles.map((id) => {
  const file = styleFiles[`../../content/styles/${id}/style.json`];
  return {
    ...file,
    id,
    colours: coloursOf(file),
    specimens: DIAGRAMS.flatMap((diagram) => {
      const html = specimenFiles[`../../content/styles/${id}/specimens/${diagram}.html`];
      return html ? [{ diagram, path: `specimens/${id}/${diagram}.html`, html }] : [];
    }),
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
export const shownDiagrams = (style: Style) => [...(style.recipe ? ["everyday" as const] : []), ...style.specimens.map((s) => s.diagram)];

export const submittedStyles: SubmittedStyle[] = Object.entries(submittedFiles).map(([path, file]) => ({
  ...file, id: path.replace(/^.*\/|\.json$/g, ""), recipe: sanitizeRecipe({ ...file.recipe }, { frame: "none" }).recipe,
}));

export const templates: Template[] = galleryFile.templates.map((id) => ({ ...templateFiles[`../../content/templates/${id}.json`], id }));
export const templateGroups = galleryFile.templateGroups;
export const guides: Guide[] = galleryFile.guides.map((id) => ({ ...guideFiles[`../../content/guides/${id}.json`], id }));
export const guideWorkflow = workflow;
export const moods = Object.entries(search.words);
export const uses = search.uses;
export const adaptedFrom = Object.entries(sources).map(([name, source]) => ({ name, ...source, count: styles.filter((s) => s.basedOn === name).length }));

export const textOf = (text: Text) => (Array.isArray(text) ? text.join("\n") : text);

const FAMILY_ORDER = ["color", "art", "color", "concrete", "color", "industrial", "custom", "color", "presets", "interactive"];
export function interleave<T extends { category: string }>(all: T[]) {
  const rest = Map.groupBy(all, (s) => s.category);
  const mixed: T[] = [];
  while (FAMILY_ORDER.some((family) => rest.get(family)?.length)) for (const family of FAMILY_ORDER) mixed.push(...(rest.get(family)?.splice(0, 1) ?? []));
  return [...all.filter((s) => !FAMILY_ORDER.includes(s.category)), ...mixed];
}
