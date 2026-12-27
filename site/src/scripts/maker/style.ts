import { encodeRecipe } from "../../../../core/link.js";
import { autoFixContrast } from "../../../../core/style/contrast.js";
import { materialEyebrow } from "../../../../core/style/labels.js";
import { withMainColor } from "../../../../core/style/recipe.js";
import type { Recipe } from "../../../../core/types";
import { drawableStyle } from "../../styles";
import { siteAddress } from "../ask-ai";
import { language, t } from "../language";
import { allStyles, ownStyles, publicRecipe, saveOwnStyle, styleById } from "../own-styles";
import { inShownOrder, publicStyles } from "../shown-styles";
import { offer, shareLink, toast } from "../toast";
import { claim } from "./diagram";
import { readDraft } from "./saved";
import { type Look, changed, state } from "./state";

export const DEFAULT_STYLE = "blueprint";
const PLAIN_STYLE = "default";
const MOST_STEPS = 40;

const past: Look[] = [];
let future: Look[] = [];
const lookNow = (): Look => structuredClone({
  recipe: state.recipe, original: state.original, name: state.name, baseId: state.baseId, mainColor: state.mainColor, editingId: state.editingId,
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
  const isOtherMaterial = (["wallTexture", "glassType", "nodeStyle"] as const).some((field) => before[field] !== recipe[field]);
  return { ...recipe, ...(isOtherMaterial && { eyebrowTag: materialEyebrow(recipe) }) };
}
export function changeRecipe(patch: Partial<Recipe>) {
  claim();
  remember();
  state.recipe = recipeWith(state.recipe, patch);
  changed();
}
export const makeReadable = () => changeRecipe(autoFixContrast(state.recipe));

function colourWith(hex: string) {
  const { accentColor, linkColor, nodeHeroFill } = state.original;
  state.mainColor = hex;
  state.recipe = hex ? withMainColor(state.recipe, hex) : { ...state.recipe, accentColor, linkColor, nodeHeroFill };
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
  Object.assign(state, { recipe: { ...recipe }, original: { ...recipe }, name, baseId, editingId });
  colourWith(keepsColour ? state.mainColor : "");
  changed();
}

export function styleToDraw(id: string) {
  const style = styleById(id);
  if (style?.recipe) return { recipe: style.recipe, origin: style.origin, baseId: id, name: style.name[language()] };
  const { recipe, name } = drawableStyle(PLAIN_STYLE);
  return { recipe, origin: "built-in", baseId: PLAIN_STYLE, name: name[language()] };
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
export const isChanged = () => !isPublicAsIs();

const isPublicName = (name: string) => publicStyles.some((s) => s.name.zh === name || s.name.en === name);
const codeOf = (name: string, recipe: Recipe) => encodeRecipe({ name, diagram: "mine", recipe });
const looksSame = (a: Recipe, b: Recipe) => codeOf("", a) === codeOf("", b);
const NOT_SAVED = "儲存失敗：瀏覽器空間不足或已停用儲存，請先用「複製 JSON」備份";

const sendToSelf = (id: string) => ({
  label: t("傳給自己"),
  run() {
    const style = ownStyles().find((s) => s.id === id);
    if (style?.recipe) void shareLink(`${siteAddress()}#r/${codeOf(style.name.zh, style.recipe)}`, style.name.zh, t("已複製連結，貼到聊天或筆記裡留著"));
  },
});
const putBack = (id: string, recipe: Recipe) => ({
  label: t("換回原本的"),
  run() {
    const style = ownStyles().find((s) => s.id === id);
    if (!style) return;
    const name = style.name.zh;
    if (!saveOwnStyle(id, name, recipe)) {
      toast(t(NOT_SAVED));
      return;
    }
    if (state.editingId === id) loadStyle({ recipe, name, baseId: id, editingId: id });
    toast(t("已換回原本的樣子"));
  },
});

export function saveAsOwn(isNew: boolean) {
  const isFirst = !ownStyles().length;
  const editing = isNew ? undefined : ownStyles().find((s) => s.id === state.editingId);
  const stem = isPublicName(state.name) && !state.editingId ? t("我的 {0}", state.name) : state.name || t("我的風格");
  let name = editing?.name.zh ?? stem;
  for (let n = 2; !editing && ownStyles().some((s) => s.name.zh === name); n++) name = `${stem} ${n}`;
  const id = editing?.id ?? `custom-${Date.now().toString(36)}`;
  if (!saveOwnStyle(id, name, { ...state.recipe })) {
    toast(t(NOT_SAVED));
    return;
  }
  Object.assign(state, { editingId: id, name, baseId: id, original: { ...state.recipe }, mainColor: "", isBorrowed: false });
  changed();
  if (isFirst) offer({ title: t("已暫存在這台裝置"), detail: t("想一直留著，就把連結傳給自己。"), choices: [sendToSelf(id)] });
  else if (!editing) toast(t("已存成「{0}」，在所有風格的最前面", name));
  else if (!editing.recipe || looksSame(editing.recipe, state.recipe)) toast(t("已更新「{0}」✓", name));
  else offer({ title: t("已更新"), detail: t("想留住新的樣子，再傳一次連結。"), choices: [sendToSelf(id), putBack(id, editing.recipe)] });
}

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
  const { recipe, name, baseId } = styleToDraw(DEFAULT_STYLE);
  Object.assign(state, { recipe: { ...recipe }, original: { ...recipe }, name, baseId });
}
