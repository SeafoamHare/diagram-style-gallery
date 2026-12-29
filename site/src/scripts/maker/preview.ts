import { focusList } from "../../../../core/plan.js";
import { isDarkHex } from "../../../../core/draw/colour.js";
import { renderUserDiagram } from "../../../../core/draw/diagram.js";
import { exampleMeta } from "../../../../core/draw/examples/index.js";
import { renderTitleStrip } from "../../../../core/draw/header.js";
import { evaluateRecipeContrast } from "../../../../core/style/contrast.js";
import { escapeHtml } from "../../../../core/text.js";
import type { Picture } from "../../../../core/types";
import { diagramWords, drawSample } from "../../pictures";
import { byId, closest } from "../dom";
import { language, t } from "../language";
import { openZoom } from "../zoom";
import { isDecorating } from "./decoration-panel";
import { titleOf } from "./diagram";
import { openLayerOf } from "./materials-panel";
import { saveDraft } from "./saved";
import { onChange, onPictureChange, state, zoneNamed } from "./state";
import { makeReadable } from "./style";

const stage = () => byId("composerStage");
export const boxesOnStage = () => [...stage().querySelectorAll<SVGElement>("[data-node]")];
export const zonesOnStage = () => [...stage().querySelectorAll<SVGElement>("[data-zone]")];
export const itemsOnStage = () => [...boxesOnStage(), ...zonesOnStage()];
export const itemKey = (item: { dataset: DOMStringMap }) => item.dataset.node ?? item.dataset.zone ?? "";
export const boxOnStage = (id: string) => itemsOnStage().find((item) => itemKey(item) === id);

export const myPicture = (): Picture => ({ plan: state.mine.plan, title: titleOf() });
export const pictureNow = (prefix: string, marksItems = false) => (state.kind === "mine"
  ? renderUserDiagram(state.recipe, prefix, { ...myPicture(), marksItems })
  : drawSample(state.kind, state.recipe, prefix, language()));

function nameBoxes() {
  const boxes = boxesOnStage();
  const start = boxes.find((box) => focusList(state.mine.focus).includes(box.dataset.node ?? "")) ?? boxes[0];
  for (const box of boxes) {
    const { node = "" } = box.dataset;
    box.setAttribute("tabindex", box === start ? "0" : "-1");
    box.setAttribute("role", "button");
    box.setAttribute("aria-label", node.length > 40 || !state.mine.graph?.steps ? (box.textContent ?? "").trim().replace(/\s+/g, " ") : node);
  }
  for (const zone of zonesOnStage()) {
    zone.setAttribute("tabindex", "-1");
    zone.setAttribute("role", "button");
    zone.setAttribute("aria-label", t("分區「{0}」", zoneNamed(zone.dataset.zone ?? "")?.title || zone.dataset.zone || ""));
  }
}

function exampleHead() {
  if (state.kind === "mine") return "";
  const { recipe } = state;
  const { eyebrow, title } = exampleMeta(state.kind, diagramWords(language()));
  return `<p class="comp-eyebrow" style="color:${recipe.mutedColor}">${eyebrow} · ${escapeHtml((recipe.eyebrowTag || "CUSTOM STUDIO").toUpperCase())}</p>
    <h2 class="comp-title">${renderTitleStrip(recipe, title)}</h2>`;
}

function render() {
  const { recipe, mine, kind } = state;
  const isMine = kind === "mine";
  const isStale = isMine && Boolean(mine.error);
  const isDrawn = !isMine || Boolean(mine.plan);
  if (!state.isBorrowed) saveDraft(state);

  const el = stage();
  const border = `border:1px solid ${isDarkHex(recipe.wallColor) ? "rgba(255,255,255,0.14)" : "rgba(24,26,28,0.16)"}`;
  el.style.background = recipe.wallColor;
  el.style.color = recipe.inkColor;
  el.innerHTML = `
    <div class="comp-preview-frame" data-raw>
      ${exampleHead()}
      <div class="comp-svg-box${isMine ? " is-mine" : ""}"${isMine ? "" : ` style="${border}"`}>
        ${isDrawn ? pictureNow("live", true) : `<p class="mine-empty">${t("文字看得懂之後，圖會出現在這裡。")}</p>`}
      </div>
    </div>`;
  el.classList.toggle("is-stale", isStale);
  el.classList.toggle("is-mine", isMine);
  el.dataset.note = isStale && isDrawn ? t("這是上一版的圖") : isMine && mine.isSample ? t("範例") : "";
  byId("previewHint").hidden = !isMine || isStale;
  if (isMine && !isStale) nameBoxes();

  const badge = byId("wcagBadge");
  badge.hidden = evaluateRecipeContrast(recipe).ok;
  badge.textContent = t("有些字看不清楚，幫我修正");
}

export function startPreview() {
  onChange(render);
  onPictureChange(render);
  byId("wcagBadge").onclick = makeReadable;
  byId("btnZoom").onclick = () => {
    if (state.kind !== "mine" || state.mine.plan) openZoom(pictureNow("zoom"), state.recipe.wallColor);
  };
  stage().addEventListener("click", (e) => {
    if (isDecorating() || (state.kind === "mine" && !state.mine.error && closest(e, "[data-node], [data-zone], [data-edge]"))) return;
    openLayerOf(closest(e, "[data-layer]")?.dataset.layer ?? "");
  });
}
