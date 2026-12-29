import { autoFixContrast } from "../../../../core/style/contrast.js";
import { encodeRecipe } from "../../../../core/link.js";
import { materialEyebrow } from "../../../../core/style/labels.js";
import { withMainColor } from "../../../../core/style/recipe.js";
import type { Recipe } from "../../../../core/types";
import { defaultStyle } from "../../styles";
import { language } from "../language";
import { allStyles, ownStyles, publicRecipe, styleById } from "../own-styles";
import { inShownOrder, publicStyles } from "../shown-styles";
import { claim } from "./diagram";
import { readDraft } from "./saved";
import { type Look, changed, locked, state } from "./state";

const MOST_STEPS = 40;

const past: Look[] = [];
let future: Look[] = [];
const lookNow = (): Look => structuredClone({
  recipe: state.recipe, original: state.original, name: state.name, baseId: state.baseId, mainColor: state.mainColor, editingId: state.editingId, ownHeroFill: state.ownHeroFill,
});
export const canUndo = () => past.length > 0;
export const canRedo = () => future.length > 0;
let lastAdjusted = "";
export function remember(adjusted = "") {
  if (adjusted && adjusted === lastAdjusted) return;
  lastAdjusted = adjusted;
  past.push(lookNow());
  if (past.length > MOST_STEPS) past.shift();
  future = [];
}
function move(from: Look[], to: Look[]) {
  const look = from.pop();
  if (!look) return;
  to.push(lookNow());
  lastAdjusted = "";
  claim();
  Object.assign(state, look);
  changed();
}
export const undo = () => move(past, future);
export const redo = () => move(future, past);

export function recipeWith(before: Recipe, patch: Partial<Recipe>): Recipe {
  const recipe = { ...before, ...patch };
  if (recipe.glassEdge === undefined) delete recipe.glassEdge;
  for (const field of ["nodeFill", "heroFace", "boxFace"] as const) if (recipe[field] === undefined) delete recipe[field];
  const isOtherMaterial = (["wallTexture", "glassType", "glassEdge", "nodeStyle", "nodeFill"] as const).some((field) => before[field] !== recipe[field]);
  return { ...recipe, ...(isOtherMaterial && { eyebrowTag: materialEyebrow(recipe) }) };
}
export function changeRecipe(patch: Partial<Recipe>, look: Partial<Look> = {}) {
  claim();
  remember();
  Object.assign(state, look);
  state.recipe = recipeWith(state.recipe, patch);
  changed();
}
export const makeReadable = () => changeRecipe(autoFixContrast(state.recipe));

function colourWith(hex: string, isNewStyle = false) {
  const { accentColor, linkColor, nodeHeroFill } = state.original;
  const keepsHero = !isNewStyle && (state.ownHeroFill || locked.has("nodes"));
  const next = hex ? withMainColor(state.recipe, hex) : { ...state.recipe, accentColor, linkColor, nodeHeroFill };
  state.mainColor = hex;
  state.recipe = keepsHero ? { ...next, nodeHeroFill: state.recipe.nodeHeroFill } : next;
}
export function setMainColour(hex: string) {
  claim();
  colourWith(hex);
}

interface Loaded { recipe: Recipe; name?: string; baseId?: string; editingId?: string | null; keepsColour?: boolean; isBorrowed?: boolean }
export function loadStyle({ recipe, name = "", baseId = "", editingId = null, keepsColour = false, isBorrowed = false }: Loaded) {
  remember();
  if (isBorrowed) state.isBorrowed = true;
  else claim();
  Object.assign(state, { recipe: { ...recipe }, original: { ...recipe }, name, baseId, editingId, ownHeroFill: false });
  colourWith(keepsColour ? state.mainColor : "", true);
  changed();
}

export function styleToDraw(id: string) {
  const style = styleById(id);
  if (style?.recipe) return { recipe: style.recipe, origin: style.origin, baseId: id, name: style.name[language()] };
  return { recipe: defaultStyle.recipe, origin: "built-in", baseId: defaultStyle.id, name: defaultStyle.name[language()] };
}
export function pickStyle(id: string) {
  const { recipe, name, baseId, origin } = styleToDraw(id);
  loadStyle({ recipe, name, baseId, editingId: origin === "own" ? id : null, keepsColour: origin === "built-in" });
}
export const pickerStyles = () => inShownOrder(allStyles().filter((s) => s.recipe));
export function pickAnyStyle() {
  const others = pickerStyles().filter((s) => s.id !== state.baseId);
  pickStyle(others[Math.floor(Math.random() * others.length)].id);
}

export const isPublicAsIs = () => Boolean(publicRecipe(state.baseId)) && JSON.stringify(state.recipe) === JSON.stringify(state.original);
export const codeOf = (recipe: Recipe, name = "") => encodeRecipe({ name, diagram: "mine", recipe });
export const isChanged = () => !publicStyles.some(({ recipe }) => recipe && codeOf(recipe) === codeOf(state.recipe));

export function followOwnStyles() {
  if (!state.editingId) return;
  const style = ownStyles().find((s) => s.id === state.editingId);
  if (style) state.name = style.name.zh;
  else Object.assign(state, { editingId: null, baseId: "" });
}
export function restoreStyle() {
  const draft = readDraft();
  if (!draft) return false;
  Object.assign(state, draft);
  return true;
}
export function loadStartStyle() {
  if (restoreStyle()) return;
  const { recipe, name, baseId } = styleToDraw(defaultStyle.id);
  Object.assign(state, { recipe: { ...recipe }, original: { ...recipe }, name, baseId });
}
