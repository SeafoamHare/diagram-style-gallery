import baseRecipe from "../../../content/base-recipe.json";
import { readDecorations } from "../../../core/draw/decorations.js";
import { readLooks } from "../../../core/draw/looks.js";
import { PAPERS } from "../../../core/paper.js";
import { readFocus } from "../../../core/plan.js";
import { sanitizeRecipe, withoutOptional } from "../../../core/style/recipe.js";
import type { OwnDrawing, Recipe } from "../../../core/types";
import { type ShownStyle, madeStyle, publicStyles } from "./shown-styles";
import { KEYS, readJson, write } from "./storage";

export const BASE_RECIPE = baseRecipe as Recipe;
type Raw = Record<string, unknown>;
export interface Look {
  recipe: Recipe;
  original: Recipe;
  name: string;
  baseId: string;
  mainColor: string;
  editingId: string | null;
  ownHeroFill?: boolean;
}
export type SavedLook = Omit<Look, "editingId">;
export interface Saved { look: SavedLook; drawing: OwnDrawing }

export const isDrawing = (value: unknown): value is Raw & { source: string } => typeof (value as Raw | null)?.source === "string";
export const toKeep = ({ source, title, focus, dir, paper, decorations, looks }: Raw & { source: string } | OwnDrawing): OwnDrawing => ({
  source,
  title: String(title || ""),
  focus: readFocus(focus),
  dir: typeof dir === "string" && /^(?:LR|TD)$/.test(dir) ? dir : undefined,
  paper: typeof paper === "string" && Object.hasOwn(PAPERS, paper) ? paper : undefined,
  decorations: readDecorations(decorations),
  looks: readLooks(looks),
});

export function readLook(saved: Raw | null | undefined): SavedLook | null {
  if (!saved?.recipe || typeof saved.recipe !== "object") return null;
  const { recipe, invalid } = sanitizeRecipe({ ...saved.recipe }, BASE_RECIPE);
  if (invalid.length) return null;
  return {
    recipe,
    original: saved.original ? sanitizeRecipe({ ...(saved.original as Raw) }, withoutOptional(recipe)).recipe : recipe,
    name: String(saved.name || ""),
    baseId: String(saved.baseId || ""),
    mainColor: /^#[\da-f]{6}$/i.test(String(saved.mainColor)) ? String(saved.mainColor) : "",
    ownHeroFill: saved.ownHeroFill === true,
  };
}

const isEntry = (entry: unknown): entry is Raw & { id: string } => {
  const { id } = (entry ?? {}) as Raw;
  return typeof id === "string" && /^custom-[\w-]+$/.test(id);
};
function shown(id: string, name: string, saved: Saved, savedAt?: string): ShownStyle {
  return { ...madeStyle({ id, name, recipe: saved.look.recipe }, "own"), saved, savedAt };
}
function load(): ShownStyle[] {
  const kept = readJson(KEYS.ownDiagrams);
  return (Array.isArray(kept) ? kept : []).flatMap((entry) => {
    if (!isEntry(entry) || !isDrawing(entry.drawing)) return [];
    const look = readLook(entry.look as Raw);
    return look ? [shown(entry.id, String(entry.name), { look, drawing: toKeep(entry.drawing) }, typeof entry.savedAt === "string" ? entry.savedAt : undefined)] : [];
  });
}

let own = load();
const listeners: (() => void)[] = [];
export const onOwnDiagramsChange = (run: () => void) => listeners.push(run);
export function reloadOwnDiagrams() {
  own = load();
  for (const run of listeners) run();
}
function save(list: ShownStyle[]) {
  const entries = list.map(({ id, name, saved, savedAt }) => ({ id, name: name.zh, ...saved, savedAt }));
  if (!write(KEYS.ownDiagrams, JSON.stringify(entries))) return false;
  reloadOwnDiagrams();
  return true;
}

export const ownDiagrams = () => own;
export const ownDiagramById = (id: string) => own.find((s) => s.id === id);
export const allStyles = () => [...own, ...publicStyles];
export const styleById = (id: string) => publicStyles.find((s) => s.id === id);
export const publicRecipe = (id: string) => {
  const style = styleById(id);
  return style?.recipe ? { name: style.name, recipe: style.recipe } : undefined;
};

export function saveOwnDiagram(id: string, name: string, saved: Saved) {
  const entry = shown(id, name, saved, new Date().toISOString());
  return save(own.some((s) => s.id === id) ? own.map((s) => (s.id === id ? entry : s)) : [entry, ...own]);
}
export const renameOwnDiagram = (id: string, name: string) => save(own.map((s) => (s.id === id ? { ...s, name: { zh: name, en: name } } : s)));
export const deleteOwnDiagram = (id: string) => save(own.filter((s) => s.id !== id));
