import type { DiagramKind } from "../../kinds";
import { type Diagram, DIAGRAMS } from "../../styles";
import { byId, closest, keepFocus, onNarrowChange, opensNewTab } from "../dom";
import { isAsWritten, onLanguageChange, t } from "../language";
import { deleteOwnStyle, onOwnStylesChange, renameOwnStyle, styleById } from "../own-styles";
import { type Gallery, drawInStyle, drawOwnText, isInMaker, startFromTemplate, startOwnDiagram, updateAddress } from "../router";
import { copyText, toast } from "../toast";
import { closeComparison, compareAddress, hideComparison, isComparing, renderComparison, showComparison, startComparison } from "./compare-window";
import { compareOnly, comparedStyles, showDock, toggleCompared } from "./compared";
import { isFavourite, onFavouritesElsewhere, setFavourite } from "./favourites";
import { renderFilters, renderGrid, startFilters } from "./grid";
import { chooseHeroKind, focusHeroText, heroDrawing, heroStyle, isHeroProblemShown, renderHero, showInHero, startHero } from "./hero";
import { chooseDiagram, closeStyle, hideStyle, isStyleOpen, renderSidebar, renderStyle, showStyle, startStyleWindow, step, styleAddress, zoomIntoStyle } from "./style-window";

function openStyleHere(id: string, diagram?: string) {
  if (showStyle(id, diagram as Diagram | undefined)) updateAddress("add");
}
function toggleFavourite(id: string) {
  setFavourite(id, !isFavourite(id));
  keepFocus(`[data-fav="${id}"]`, renderGrid);
}
function toggleInComparison(id: string) {
  if (toggleCompared(id)) keepFocus(`[data-cmp="${id}"]`, renderGrid);
}
function renameStyle(id: string) {
  const name = window.prompt(t("新的名稱："), styleById(id)?.name.zh)?.trim().slice(0, 60);
  if (name) renameOwnStyle(id, name);
}
function deleteStyle(id: string) {
  if (!window.confirm(t("確定要刪除這套自訂風格嗎？"))) return;
  setFavourite(id, false);
  compareOnly(comparedStyles().map((s) => s.id).filter((x) => x !== id));
  toast(t(deleteOwnStyle(id) ? "已刪除自訂風格" : "刪除失敗：瀏覽器已停用儲存"));
}

const ON_CLICK: [selector: string, run: (data: DOMStringMap, el: HTMLElement) => void][] = [
  ["[data-copy-hex]", ({ copyHex = "", copyName }) => copyText(copyHex, `${copyName} ${copyHex}`)],
  ["[data-use]", ({ use = "" }) => drawInStyle(use)],
  ["[data-zoom-inspected]", zoomIntoStyle],
  ["[data-rename-custom]", ({ renameCustom = "" }) => renameStyle(renameCustom)],
  ["[data-del-custom]", ({ delCustom = "" }) => deleteStyle(delCustom)],
  ["[data-fav]", ({ fav = "" }) => toggleFavourite(fav)],
  ["[data-cmp]", ({ cmp = "" }) => toggleInComparison(cmp)],
  ["[data-remove-cmp]", ({ removeCmp = "" }) => toggleInComparison(removeCmp)],
  ["#btnClearCompare", () => { compareOnly([]); renderGrid(); }],
  ["[data-open-id]", ({ openId = "", openDiag }) => openStyleHere(openId, openDiag)],
  ["[data-insp-diag]", ({ inspDiag }) => chooseDiagram(inspDiag as Diagram)],
  ["[data-start-composer]", startOwnDiagram],
  ["[data-copy-from]", ({ copyFrom = "" }, el) => copyText(byId(copyFrom).textContent ?? "", (el.textContent ?? "").trim())],
  ["[data-sample]", ({ sample = "" }) => startFromTemplate(sample)],
  ["[data-hero]", ({ hero = "" }) => keepFocus(`[data-hero="${hero}"]`, () => showInHero(hero))],
  ["[data-hero-kind]", ({ heroKind = "" }) => keepFocus(`[data-hero-kind="${heroKind}"]`, () => chooseHeroKind(heroKind as DiagramKind))],
  ["#heroPic", () => (isHeroProblemShown() ? focusHeroText() : openStyleHere(heroStyle(), "everyday"))],
  ["#btnModeComposer", () => drawOwnText(heroDrawing(), heroStyle())],
];

function onClick(e: MouseEvent) {
  for (const [selector, run] of ON_CLICK) {
    const el = closest(e, selector);
    if (!el) continue;
    if (el instanceof HTMLAnchorElement && opensNewTab(e)) return;
    e.preventDefault();
    run(el.dataset, el);
    return;
  }
}

function onKey(e: KeyboardEvent) {
  if (e.metaKey || e.ctrlKey || e.altKey || document.querySelector("dialog[open]")) return;
  if (e.key === "Escape") {
    if (isStyleOpen()) closeStyle();
    else if (isComparing()) closeComparison();
    return;
  }
  if (closest(e, "input, textarea, select")) return;
  if (isStyleOpen()) {
    if (e.key === "ArrowLeft") step(-1);
    else if (e.key === "ArrowRight") step(1);
    else if (/^[1-4]$/.test(e.key)) chooseDiagram(DIAGRAMS[Number(e.key) - 1]);
    return;
  }
  if (e.key === "/" && !isInMaker() && !isComparing()) {
    e.preventDefault();
    byId("searchInput").focus();
  }
}

function renderAll() {
  renderHero();
  renderFilters();
  renderGrid();
  showDock();
  renderStyle();
  if (isComparing()) renderComparison();
}

export function startGallery(): Gallery {
  if (isAsWritten()) {
    renderFilters();
    renderGrid();
  } else renderAll();
  startFilters();
  startHero();
  startStyleWindow();
  startComparison();
  document.body.addEventListener("click", onClick);
  document.addEventListener("keydown", onKey);
  onNarrowChange(renderStyle);
  onLanguageChange(renderAll);
  onOwnStylesChange(() => { renderFilters(); renderGrid(); });
  onFavouritesElsewhere(() => { renderGrid(); renderSidebar(); });
  return {
    address: () => styleAddress() || compareAddress(),
    isWindowOpen: () => isStyleOpen() || isComparing(),
    openStyle(id, diagram) {
      if (!styleById(id)) return false;
      hideComparison();
      return showStyle(id, diagram);
    },
    openComparison(ids, diagram) {
      if (!showComparison(ids, diagram)) return false;
      hideStyle();
      return true;
    },
    closeWindows() {
      hideStyle();
      hideComparison();
    },
    showDock,
  };
}
