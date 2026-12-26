import { sanitizeRecipe } from "../../../core/style/recipe.js";
import type { Recipe } from "../../../core/types";
import { drawableStyle } from "../styles";
import { type MadeStyle, type ShownStyle, madeStyle, publicStyles } from "./shown-styles";
import { KEYS, readJson, write } from "./storage";

export const BASE_RECIPE = drawableStyle("concrete-fluted").recipe;
type SavedStyle = MadeStyle & { savedAt?: string };

const isSaved = (entry: unknown): entry is SavedStyle => {
  const { id, recipe } = (entry ?? {}) as Partial<SavedStyle>;
  return typeof id === "string" && /^custom-[\w-]+$/.test(id) && Boolean(recipe) && typeof recipe === "object";
};
function load(): ShownStyle[] {
  const saved = readJson(KEYS.ownStyles);
  return (Array.isArray(saved) ? saved.filter(isSaved) : []).map(({ id, name, recipe, savedAt }) => ({
    ...madeStyle({ id, name: String(name), recipe: sanitizeRecipe({ ...recipe }, BASE_RECIPE).recipe }, "own"), savedAt,
  }));
}

let own = load();
const listeners: (() => void)[] = [];
export const onOwnStylesChange = (run: () => void) => listeners.push(run);
export function reloadOwnStyles() {
  own = load();
  for (const run of listeners) run();
}
function save(list: ShownStyle[]) {
  const entries = list.map(({ id, name, recipe, savedAt }) => ({ id, name: name.zh, recipe, savedAt }));
  if (!write(KEYS.ownStyles, JSON.stringify(entries))) return false;
  reloadOwnStyles();
  return true;
}

export const ownStyles = () => own;
export const allStyles = () => [...own, ...publicStyles];
export const styleById = (id: string) => allStyles().find((s) => s.id === id);
export const publicRecipe = (id: string) => {
  const style = publicStyles.find((s) => s.id === id);
  return style?.recipe ? { name: style.name, recipe: style.recipe } : undefined;
};

export function saveOwnStyle(id: string, name: string, recipe: Recipe) {
  const entry = { ...madeStyle({ id, name, recipe }, "own"), savedAt: new Date().toISOString() };
  return save(own.some((s) => s.id === id) ? own.map((s) => (s.id === id ? entry : s)) : [entry, ...own]);
}
export const renameOwnStyle = (id: string, name: string) => save(own.map((s) => (s.id === id ? { ...s, name: { zh: name, en: name } } : s)));
export const deleteOwnStyle = (id: string) => save(own.filter((s) => s.id !== id));
