import { ownStyleUrl, submissionUrl } from "../../../../core/link.js";
import { sanitizeRecipe } from "../../../../core/style/recipe.js";
import { EXAMPLE_TEXT } from "../../pictures";
import { byId } from "../dom";
import { language, t } from "../language";
import { copyText, toast } from "../toast";
import { onChange, state } from "./state";
import { isChanged, loadStyle, saveAsOwn } from "./style";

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
