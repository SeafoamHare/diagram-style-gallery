import { endOf, endsOf, startOf } from "../../../../core/draw/ends.js";
import { keyOf } from "../../../../core/draw/mark.js";
import { optionsOf, shortLabel } from "../../../../core/style/labels.js";
import { byId, closest, keepFocus } from "../dom";
import { language, t } from "../language";
import { isMine, onChange, onPictureChange, state } from "./state";
import { changeRecipe } from "./style";

type Field = "startMark" | "focusMark" | "endMark";
const SPOTS: { field: Field; part: string; name: string }[] = [
  { field: "startMark", part: "start", name: "起點" },
  { field: "focusMark", part: "focus", name: "重點" },
  { field: "endMark", part: "end", name: "終點" },
];
const NONE = { startMark: "none", focusMark: "none", endMark: "none" };
const NO_ROOM = "旁邊沒有空位，所以沒有畫";
const chosen = (field: Field) => state.recipe[field] ?? "none";

const reasons: Record<Field, () => string> = {
  startMark() {
    const { graph, plan } = state.mine;
    if (startOf(plan)) return NO_ROOM;
    if (graph.kind === "sequence") return "時序圖裡用 actor 寫的人物才算起點";
    return graph.steps || graph.kind ? "這張圖沒有明確的起點" : "Mermaid 的起點要寫成圓角框，例如 A([開始])";
  },
  focusMark() {
    const { plan } = state.mine;
    const key = keyOf(plan);
    if (key) return endsOf(state.recipe, plan).some((end) => end.node === key) ? "這格已經有起點或終點的裝飾，只留一個" : NO_ROOM;
    return plan.nodes.some((n: { role: string }) => n.role === "core") ? "這個形狀放不下，請把重點標在方框上" : "點圖上的方塊，按「標成重點」就會出現";
  },
  endMark() {
    const { graph, plan } = state.mine;
    if (graph.kind === "sequence") return "時序圖沒有終點";
    if (endOf(plan)) return NO_ROOM;
    return graph.steps || graph.kind ? "這張圖沒有明確的終點" : "Mermaid 的終點要寫成圓角框，例如 B([結束])";
  },
};
function whyMissing(field: Field, part: string) {
  if (chosen(field) === "none" || !isMine() || !state.mine.plan || state.mine.error) return "";
  return byId("composerStage").querySelector(`[data-extra="${part}"]`) ? "" : t(reasons[field]());
}

function render() {
  const lang = language();
  byId("extras").innerHTML = SPOTS.map(({ field, part, name }) => `
    <div class="extra-row" role="group" aria-label="${t(name)}">
      <span class="ctrl-label">${t(name)}</span>
      <div class="pill-grid">${optionsOf(field).map((id) => `<button class="pill-choice ${chosen(field) === id ? "active" : ""}" data-extra-field="${field}" data-val="${id}" aria-pressed="${chosen(field) === id}">${shortLabel(field, id, lang)}</button>`).join("")}</div>
      <p class="color-note" data-extra-note="${field}">${whyMissing(field, part)}</p>
    </div>`).join("");
  byId("extrasNote").textContent = isMine() ? "" : t("這張預覽圖不放小裝飾，換成「我的圖」就看得到");
  byId("btnNoExtras").hidden = SPOTS.every(({ field }) => chosen(field) === "none");
}
function renderNotes() {
  for (const { field, part } of SPOTS) document.querySelector(`[data-extra-note="${field}"]`)!.textContent = whyMissing(field, part);
}

export function startExtrasPanel() {
  onChange(render);
  onPictureChange(renderNotes);
  byId("extras").onclick = (e) => {
    const { extraField, val } = closest(e, "[data-extra-field]")?.dataset ?? {};
    if (extraField) keepFocus(`[data-extra-field="${extraField}"][data-val="${val}"]`, () => changeRecipe({ [extraField]: val }));
  };
  byId("btnNoExtras").onclick = () => {
    changeRecipe(NONE);
    byId("extras").querySelector("button")?.focus();
  };
}
