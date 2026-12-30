import { MAX_SOURCE, encodeRecipe, ownStyleUrl, submissionUrl } from "../../../../core/link.js";
import { sanitizeRecipe, withoutOptional } from "../../../../core/style/recipe.js";
import { EXAMPLE_TEXT } from "../../pictures";
import { siteAddress } from "../ask-ai";
import { byId } from "../dom";
import { language, t } from "../language";
import { type Saved, ownDiagramById, ownDiagrams, saveOwnDiagram, toKeep } from "../own-diagrams";
import { copyText, offer, shareLink, toast } from "../toast";
import { claim, drawAgain, openSaved, textNow, titleOf } from "./diagram";
import { changed, firstWords, keptDecorations, keptLooks, onChange, state } from "./state";
import { isChanged, loadStyle, remember } from "./style";
import { markKept, mayDiscard } from "./unsaved";

const dialog = () => byId<HTMLDialogElement>("submitDialog");
const nameField = () => byId<HTMLInputElement>("submitName");
const recipeNamed = (name: string) => ({ ...state.recipe, eyebrowTag: name.toUpperCase() });

export function openSubmission() {
  if (!isChanged()) {
    toast(t("這套和圖鑑裡的一樣，先換個顏色或材質再投稿"));
    byId<HTMLDetailsElement>("advanced").open = true;
    return;
  }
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

export function openOwnDiagram(id: string) {
  const own = ownDiagramById(id);
  if (!own?.saved) return false;
  openSaved(own.saved.drawing);
  remember();
  Object.assign(state, structuredClone(own.saved.look), { editingId: id, isBorrowed: false });
  markKept();
  changed();
  return true;
}

const shareWithSelf = (id: string) => ({
  label: t("分享給自己"),
  run() {
    const own = ownDiagramById(id);
    if (!own?.saved) return;
    const { look, drawing } = own.saved;
    if (drawing.source.length > MAX_SOURCE) {
      toast(t("圖太大，連結放不下，請改傳圖片"));
      return;
    }
    const code = encodeRecipe({ name: look.name, diagram: "mine", recipe: look.recipe, mine: drawing });
    void shareLink(`${siteAddress()}#r/${code}`, own.name.zh, t("已複製連結，貼到聊天或筆記裡留著"));
  },
});
const submitToAll = (id: string) => ({
  label: t("投稿給大家"),
  run() {
    const saved = ownDiagramById(id)?.saved;
    if (!saved) return;
    if (state.editingId !== id || JSON.stringify(state.recipe) !== JSON.stringify(saved.look.recipe)) {
      if (!mayDiscard()) return;
      openOwnDiagram(id);
    }
    nameField().value = "";
    openSubmission();
  },
});

const savedNow = (): Saved => {
  const { recipe, original, name, baseId, mainColor, ownHeroFill } = state;
  return {
    look: { recipe: { ...recipe }, original: { ...original }, name, baseId, mainColor, ownHeroFill: ownHeroFill === true },
    drawing: toKeep({ ...state.mine, source: textNow(), decorations: keptDecorations(), looks: keptLooks() }),
  };
};
function saveAsOwn(isNew: boolean) {
  drawAgain();
  claim();
  const editing = isNew ? undefined : ownDiagramById(state.editingId ?? "");
  const stem = titleOf() || firstWords() || t("我的圖");
  let name = editing?.name.zh ?? stem;
  for (let n = 2; !editing && ownDiagrams().some((s) => s.name.zh === name); n++) name = `${stem} ${n}`;
  const id = editing?.id ?? `custom-${Date.now().toString(36)}`;
  const before = JSON.stringify(editing?.saved);
  if (!saveOwnDiagram(id, name, savedNow())) {
    toast(t("沒有存成功，先按「分享連結」留一份"));
    return;
  }
  Object.assign(state, { editingId: id, isBorrowed: false });
  markKept();
  changed();
  if (editing && before === JSON.stringify(ownDiagramById(id)?.saved)) {
    toast(t("已更新「{0}」✓", name));
    return;
  }
  offer({
    title: t(editing ? "已更新，但隨時可能會消失" : "已存好，但隨時可能會消失"),
    detail: t("喜歡的話，記得分享給自己，或投稿給大家。"),
    choices: [shareWithSelf(id), submitToAll(id)],
  });
}

function importRecipe() {
  const text = window.prompt(t("貼上先前匯出的 5 層配方 JSON："));
  if (!text) return;
  try {
    const pasted = JSON.parse(text);
    if (!pasted.wallColor || !pasted.inkColor) throw new Error("missing fields");
    const { recipe, invalid } = sanitizeRecipe(pasted, pasted.nodeStyle ? withoutOptional(state.recipe) : state.recipe);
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
    byId("btnCompSave").textContent = t(state.editingId ? "更新這張圖" : "存成我的圖");
    byId("btnCompSaveNew").hidden = !state.editingId;
  });
  byId("btnCompSave").onclick = () => saveAsOwn(false);
  byId("btnCompSaveNew").onclick = () => saveAsOwn(true);
  byId("btnCompCopyJson").onclick = () => copyText(JSON.stringify(state.recipe, null, 2), t("5 層配方 JSON"));
  byId("btnCompImportJson").onclick = importRecipe;
  byId("btnCompSubmit").onclick = openSubmission;
  byId("btnSubmitLink").onclick = copyLink;
  byId("btnSubmitCancel").onclick = () => dialog().close();
  dialog().addEventListener("close", () => document.querySelector<HTMLElement>("#moreMenu > summary")?.focus({ preventScroll: true }));
  byId<HTMLFormElement>("submitForm").addEventListener("submit", (e) => {
    if (e.submitter instanceof HTMLButtonElement && e.submitter.value === "send") send(e);
  });
}
