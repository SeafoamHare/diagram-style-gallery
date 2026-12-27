import { encodeRecipe, ownStyleUrl, submissionUrl } from "../../../../core/link.js";
import { sanitizeRecipe } from "../../../../core/style/recipe.js";
import type { Recipe } from "../../../../core/types";
import { EXAMPLE_TEXT } from "../../pictures";
import { siteAddress } from "../ask-ai";
import { byId } from "../dom";
import { language, t } from "../language";
import { ownStyles, saveOwnStyle } from "../own-styles";
import { publicStyles } from "../shown-styles";
import { copyText, offer, shareLink, toast } from "../toast";
import { changed, onChange, state } from "./state";
import { isChanged, loadStyle, pickStyle } from "./style";

const dialog = () => byId<HTMLDialogElement>("submitDialog");
const nameField = () => byId<HTMLInputElement>("submitName");
const recipeNamed = (name: string) => ({ ...state.recipe, eyebrowTag: name.toUpperCase() });

function open() {
  if (!isChanged()) {
    toast(t("這套和圖鑑裡的一樣，先換個顏色或材質再投稿"));
    byId<HTMLDetailsElement>("advanced").open = true;
    return;
  }
  if (!nameField().value && state.editingId) nameField().value = state.name;
  byId("submitError").textContent = "";
  dialog().showModal();
}
function send(e: Event) {
  const name = nameField().value.trim();
  const inspiration = byId<HTMLInputElement>("submitInspiration").value.trim();
  if (!name || !inspiration) {
    e.preventDefault();
    byId("submitError").textContent = t(name ? "寫一句靈感來源，會印在卡片上" : "請先取個名字");
    byId(name ? "submitInspiration" : "submitName").focus();
    return;
  }
  window.open(submissionUrl({ name, inspiration, author: undefined, recipe: recipeNamed(name), sample: EXAMPLE_TEXT[language()] }), "_blank", "noopener");
}
function copyLink() {
  const name = nameField().value.trim() || state.name || t("自訂風格");
  void copyText(ownStyleUrl(name, recipeNamed(name), EXAMPLE_TEXT[language()]), t("風格連結"));
}

const isPublicName = (name: string) => publicStyles.some((s) => s.name.zh === name || s.name.en === name);
const codeOf = (recipe: Recipe, name = "") => encodeRecipe({ name, diagram: "mine", recipe });
const NOT_SAVED = "儲存失敗：瀏覽器空間不足或已停用儲存，請先用「複製 JSON」備份";

const shareWithSelf = (id: string) => ({
  label: t("分享給自己"),
  run() {
    const style = ownStyles().find((s) => s.id === id);
    if (!style?.recipe) return;
    const name = style.name.zh;
    void shareLink(`${siteAddress()}#r/${codeOf(style.recipe, name)}`, name, t("已複製連結，貼到聊天或筆記裡留著"));
  },
});
const submitToAll = (id: string) => ({
  label: t("投稿給大家"),
  run() {
    if (!ownStyles().some((s) => s.id === id)) return;
    if (state.editingId !== id) pickStyle(id);
    nameField().value = state.name;
    open();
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

function saveAsOwn(isNew: boolean) {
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
  if (isFirst) offer({ title: t("已存好，但隨時可能會消失"), detail: t("喜歡的話，記得分享給自己，或投稿給大家。"), choices: [shareWithSelf(id), submitToAll(id)] });
  else if (!editing) toast(t("已存成「{0}」，在所有風格的最前面", name));
  else if (!editing.recipe || codeOf(editing.recipe) === codeOf(state.recipe)) toast(t("已更新「{0}」✓", name));
  else offer({ title: t("已更新，但隨時可能會消失"), detail: t("喜歡的話，記得分享給自己，或投稿給大家。"), choices: [shareWithSelf(id), submitToAll(id), putBack(id, editing.recipe)] });
}

function importRecipe() {
  const text = window.prompt(t("貼上先前匯出的 5 層配方 JSON："));
  if (!text) return;
  try {
    const pasted = JSON.parse(text);
    if (!pasted.wallColor || !pasted.inkColor) throw new Error("missing fields");
    const { recipe, invalid } = sanitizeRecipe(pasted, state.recipe);
    if (invalid.length) {
      toast(t("未匯入，JSON 欄位值無效：{0}", invalid.join(", ")));
      return;
    }
    loadStyle({ recipe });
    toast(t("已成功匯入配方 JSON ✓"));
  } catch { toast(t("JSON 格式錯誤，請確認後再試")); }
}

export function startKeeping() {
  onChange(() => {
    byId("btnCompSave").textContent = t(state.editingId ? "更新這套風格" : "存成我的風格");
    byId("btnCompSaveNew").hidden = !state.editingId;
  });
  byId("btnCompSave").onclick = () => saveAsOwn(false);
  byId("btnCompSaveNew").onclick = () => saveAsOwn(true);
  byId("btnCompCopyJson").onclick = () => copyText(JSON.stringify(state.recipe, null, 2), t("5 層配方 JSON"));
  byId("btnCompImportJson").onclick = importRecipe;
  byId("btnCompSubmit").onclick = open;
  byId("btnAskSubmit").onclick = open;
  byId("btnSubmitLink").onclick = copyLink;
  byId("btnSubmitCancel").onclick = () => dialog().close();
  dialog().addEventListener("close", () => document.querySelector<HTMLElement>("#moreMenu > summary")?.focus({ preventScroll: true }));
  byId<HTMLFormElement>("submitForm").addEventListener("submit", (e) => {
    if (e.submitter instanceof HTMLButtonElement && e.submitter.value === "send") send(e);
  });
}
