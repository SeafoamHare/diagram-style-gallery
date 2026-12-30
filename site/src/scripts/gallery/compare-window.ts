import { escapeHtml } from "../../../../core/text.js";
import { type Diagram, diagramName } from "../../styles";
import { siteAddress } from "../ask-ai";
import { byId, closest } from "../dom";
import { language, t } from "../language";
import { address, leaveWindow, updateAddress } from "../router";
import type { ShownStyle } from "../shown-styles";
import { pictureIn } from "../style-picture";
import { shareLink } from "../toast";
import { compareOnly, comparedStyles, knownOf } from "./compared";
import { chosenDiagram } from "./grid";
import { closeWindow, openWindow } from "./window";

let isOpen = false;
let isSplit = false;
let diagram: Diagram = "everyday";
let sides: [left: string, right: string] = ["", ""];
let handleAt = 50;

export const isComparing = () => isOpen;
export const compareAddress = () => (isOpen ? `#compare/${comparedStyles().map((s) => s.id).join(",")}/${diagram}` : "");
const nearest = (style: ShownStyle) => (style.diagrams.includes(diagram) ? diagram : style.diagrams[0]);
const nameOf = (style: ShownStyle) => escapeHtml(style.name[language()]);
const useButton = (style: ShownStyle) => `<button class="btn btn-sm btn-accent" data-use="${style.id}">${t("用這套")}</button>`;

export function showComparison(ids: string[], wanted = chosenDiagram()) {
  const [left, right] = knownOf(ids);
  if (!right) return false;
  compareOnly(ids);
  sides = [left, right];
  diagram = wanted;
  handleAt = 50;
  if (!isOpen) openWindow(byId("compareModal"));
  isOpen = true;
  renderComparison();
  return true;
}
export function hideComparison() {
  if (!isOpen) return;
  isOpen = false;
  byId("compareBody").innerHTML = "";
  closeWindow(byId("compareModal"));
}
export const closeComparison = () => leaveWindow(hideComparison);

export function renderComparison() {
  for (const button of document.querySelectorAll<HTMLElement>("#compareDiagramSwitch button")) {
    button.classList.toggle("active", button.dataset.cmpDiag === diagram);
    button.ariaPressed = String(button.dataset.cmpDiag === diagram);
  }
  byId("btnCmpGrid").classList.toggle("active", !isSplit);
  byId("btnCmpSplit").classList.toggle("active", isSplit);
  byId("btnCmpShare").style.display = comparedStyles().some((s) => s.origin === "own") ? "none" : "";
  if (isSplit) renderOverlay();
  else renderSideBySide();
}

function renderSideBySide() {
  byId("compareBody").innerHTML = `<div class="compare-grid">${comparedStyles().map((style) => {
    const shown = nearest(style);
    const note = shown === diagram ? "" : t("（無此圖，顯示{0}）", diagramName(shown, language()));
    return `
      <div class="compare-cell">
        <div class="compare-cell-head">
          <span>${nameOf(style)} <span class="compare-note">${note}</span></span>
          ${useButton(style)}
        </div>
        <div class="compare-cell-stage">${pictureIn(style, shown, "full", language())}</div>
      </div>`;
  }).join("")}</div>`;
}

function renderOverlay() {
  const all = comparedStyles();
  const [left, right] = sides.map((id, i) => all.find((s) => s.id === id) ?? all[i]);
  const picker = (side: "Left" | "Right", label: string, chosen: ShownStyle) => `<div class="split-pick"><label>${t(label)} <select id="selSplit${side}">${
    all.map((s) => `<option value="${s.id}" ${s === chosen ? "selected" : ""}>${nameOf(s)}</option>`).join("")}</select></label> ${useButton(chosen)}</div>`;
  const layer = (style: ShownStyle) => pictureIn(style, nearest(style), "split", language());
  byId("compareBody").innerHTML = `
    <div class="split-wrap">
      <div class="split-bar">
        ${picker("Left", "左側：", left)}
        <span style="color:var(--soft)">${t("⇄ 拖曳滑桿或按 ←／→ 比較細節")}</span>
        ${picker("Right", "右側：", right)}
      </div>
      <div class="split-stage" id="splitStage">
        <div class="split-layer">${layer(right)}</div>
        <div class="split-layer" id="splitTop">${layer(left)}</div>
        <div class="split-handle" id="splitHandle" role="slider" tabindex="0" aria-label="${t("疊圖位置")}" aria-valuemin="2" aria-valuemax="98"><div class="split-knob" aria-hidden="true">⇄</div></div>
        <span class="split-label left">${nameOf(left)}</span>
        <span class="split-label right">${nameOf(right)}</span>
      </div>
    </div>`;
  byId<HTMLSelectElement>("selSplitLeft").onchange = (e) => { sides[0] = (e.target as HTMLSelectElement).value; renderOverlay(); };
  byId<HTMLSelectElement>("selSplitRight").onchange = (e) => { sides[1] = (e.target as HTMLSelectElement).value; renderOverlay(); };
  startHandle(byId("splitStage"), byId("splitHandle"));
}

function startHandle(stage: HTMLElement, handle: HTMLElement) {
  const moveTo = (percent: number) => {
    handleAt = Math.max(2, Math.min(98, percent));
    byId("splitTop").style.clipPath = `inset(0 ${100 - handleAt}% 0 0)`;
    handle.style.left = `${handleAt}%`;
    handle.setAttribute("aria-valuenow", String(Math.round(handleAt)));
  };
  const follow = (e: PointerEvent) => {
    const box = stage.getBoundingClientRect();
    moveTo(((e.clientX - box.left) / box.width) * 100);
  };
  let isDragging = false;
  stage.onpointerdown = (e) => { isDragging = true; stage.setPointerCapture(e.pointerId); follow(e); };
  stage.onpointermove = (e) => { if (isDragging) follow(e); };
  stage.onpointerup = stage.onpointercancel = () => { isDragging = false; };
  handle.onkeydown = (e) => {
    const step = { ArrowLeft: -4, ArrowRight: 4 }[e.key];
    if (!step) return;
    e.preventDefault();
    moveTo(handleAt + step);
  };
  moveTo(handleAt);
}

export function startComparison() {
  byId("btnOpenCompare").onclick = () => { if (showComparison(comparedStyles().map((s) => s.id))) updateAddress("add"); };
  byId("btnCloseCompare").onclick = closeComparison;
  byId("compareModal").addEventListener("click", (e) => { if (e.target === e.currentTarget) closeComparison(); });
  byId("btnCmpShare").onclick = () => shareLink(`${siteAddress()}${address()}`, t("風格對比"));
  byId("btnCmpGrid").onclick = () => { isSplit = false; renderComparison(); };
  byId("btnCmpSplit").onclick = () => { isSplit = true; renderComparison(); };
  byId("compareDiagramSwitch").onclick = (e) => {
    const chosen = closest(e, "[data-cmp-diag]")?.dataset.cmpDiag;
    if (!chosen) return;
    diagram = chosen as Diagram;
    renderComparison();
    updateAddress("replace");
  };
}
