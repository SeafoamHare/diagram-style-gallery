import type { DiagramKind } from "../../kinds";
import { type Diagram, DIAGRAMS } from "../../styles";
import { byId, closest, keepFocus, onNarrowChange, opensNewTab } from "../dom";
import { isAsWritten, onLanguageChange, t } from "../language";
import { deleteOwnDiagram, onOwnDiagramsChange, ownDiagramById, renameOwnDiagram, styleById } from "../own-diagrams";
import { type Gallery, drawNewDiagram, isInMaker, openOwnDiagram, startFromTemplate, updateAddress } from "../router";
import { copyText, toast } from "../toast";
import { closeComparison, compareAddress, hideComparison, isComparing, renderComparison, showComparison, startComparison } from "./compare-window";
import { compareOnly, showDock, toggleCompared } from "./compared";
import { isFavourite, onFavouritesElsewhere, setFavourite } from "./favourites";
import { renderFilters, renderGrid, startFilters } from "./grid";
import { startHall } from "./hall";
import { chooseHeroKind, heroDrawing, heroStyle, renderHero, showInHero, startHero } from "./hero";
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
function renameDiagram(id: string) {
  const name = window.prompt(t("新的名稱："), ownDiagramById(id)?.name.zh)?.trim().slice(0, 60);
  if (name) renameOwnDiagram(id, name);
}
function deleteDiagram(id: string) {
  if (!window.confirm(t("確定要刪除這張圖嗎？"))) return;
  toast(t(deleteOwnDiagram(id) ? "已刪除這張圖" : "刪除失敗：瀏覽器已停用儲存"));
}

const ON_CLICK: [selector: string, run: (data: DOMStringMap, el: HTMLElement) => void][] = [
  ["[data-copy-hex]", ({ copyHex = "", copyName }) => copyText(copyHex, `${copyName} ${copyHex}`)],
  ["[data-use]", ({ use = "" }) => drawNewDiagram(heroDrawing(), use)],
  ["[data-zoom-inspected]", zoomIntoStyle],
  ["[data-rename-custom]", ({ renameCustom = "" }) => renameDiagram(renameCustom)],
  ["[data-del-custom]", ({ delCustom = "" }) => deleteDiagram(delCustom)],
  ["[data-open-own]", ({ openOwn = "" }) => openOwnDiagram(openOwn)],
  ["[data-fav]", ({ fav = "" }) => toggleFavourite(fav)],
  ["[data-cmp]", ({ cmp = "" }) => toggleInComparison(cmp)],
  ["[data-remove-cmp]", ({ removeCmp = "" }) => toggleInComparison(removeCmp)],
  ["#btnClearCompare", () => { compareOnly([]); renderGrid(); }],
  ["[data-open-id]", ({ openId = "", openDiag }) => openStyleHere(openId, openDiag)],
  ["[data-insp-diag]", ({ inspDiag }) => chooseDiagram(inspDiag as Diagram)],
  ["[data-start-composer]", () => drawNewDiagram(heroDrawing(), heroStyle())],
  ["[data-copy-from]", ({ copyFrom = "" }, el) => copyText(byId(copyFrom).textContent ?? "", (el.textContent ?? "").trim())],
  ["[data-sample]", ({ sample = "" }) => startFromTemplate(sample)],
  ["[data-hero]", ({ hero = "" }) => keepFocus(`[data-hero="${hero}"]`, () => showInHero(hero))],
  ["[data-hero-kind]", ({ heroKind = "" }) => keepFocus(`[data-hero-kind="${heroKind}"]`, () => chooseHeroKind(heroKind as DiagramKind))],
  ["#heroPic", () => openStyleHere(heroStyle(), "everyday")],
  ["#btnModeComposer", () => drawNewDiagram(heroDrawing(), heroStyle())],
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
  startHall();
  startHero();
  startStyleWindow();
  startComparison();
  document.body.addEventListener("click", onClick);
  document.addEventListener("keydown", onKey);
  onNarrowChange(renderStyle);
  onLanguageChange(renderAll);
  onOwnDiagramsChange(() => { renderFilters(); renderGrid(); });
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
