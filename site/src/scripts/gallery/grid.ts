import { ENGLISH } from "../../interface";
import type { Diagram } from "../../styles";
import { byId, closest, keepFocus } from "../dom";
import { isAsWritten, language, t } from "../language";
import { allStyles, ownStyles } from "../own-styles";
import { type ShownStyle, inShownOrder } from "../shown-styles";
import { card, categoriesOf, categoryTabs, curatedSpans, diagramOptions, inviteCard, useOptions } from "./cards";
import { isCompared } from "./compared";
import { favouriteCount, isFavourite } from "./favourites";

const NO_FILTERS = { category: "all", mode: "all", use: "all", query: "", isOnlyFavourites: false };
let filters = { ...NO_FILTERS };
let diagram: Diagram = "everyday";
let isUntouched = isAsWritten() && !ownStyles().length && !favouriteCount();

export const chosenDiagram = () => diagram;

function textToSearch(s: ShownStyle) {
  const both = [s.name, s.inspiration, s.summary, s.bestFor, ...s.swatches].flatMap(({ zh, en }) => [zh, en]);
  return [s.id, ...both, s.author ?? "", s.words, ...s.tags, ...s.tags.map((tag) => ENGLISH[tag] ?? ""), ...s.swatches.map((x) => x.hex)].join(" ").toLowerCase();
}
export function foundStyles() {
  const { category, mode, use, query, isOnlyFavourites } = filters;
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const found = allStyles().filter((s) => (!isOnlyFavourites || isFavourite(s.id))
    && (category === "all" || s.category === category)
    && (mode === "all" || s.mode === mode)
    && (use === "all" || s.uses.includes(use))
    && (!words.length || words.every((word) => textToSearch(s).includes(word))));
  return category === "all" ? inShownOrder(found) : found;
}

const NEW_FOR = 45 * 24 * 60 * 60 * 1000;
function markNew() {
  for (const title of byId("galleryGrid").querySelectorAll<HTMLElement>("[data-added]")) {
    if (Date.parse(title.dataset.added ?? "") > Date.now() - NEW_FOR) title.insertAdjacentHTML("beforeend", ` <span class="pill pill-new">${t("新")}</span>`);
    title.removeAttribute("data-added");
  }
}

export function renderGrid() {
  if (!favouriteCount()) filters.isOnlyFavourites = false;
  const onlyFavourites = byId("btnFavOnly");
  onlyFavourites.hidden = !favouriteCount();
  onlyFavourites.textContent = t("★ 收藏 ({0})", favouriteCount());
  onlyFavourites.classList.toggle("active", filters.isOnlyFavourites);
  onlyFavourites.ariaPressed = String(filters.isOnlyFavourites);

  const found = foundStyles();
  const drawable = (all: ShownStyle[]) => all.filter((s) => s.recipe).length;
  const total = drawable(allStyles());
  byId("resultMeta").textContent = found.length === allStyles().length ? "" : t("顯示 {0} / {1} 套風格", drawable(found), total);
  const { category, mode, use, query, isOnlyFavourites } = filters;
  const hasInvitation = !query && !isOnlyFavourites && mode === "all" && use === "all" && /^(?:all|community)$/.test(category);
  if (!found.length) {
    byId("galleryGrid").innerHTML = `
      <div class="empty-state" style="grid-column:1/-1">
        <h3>${t("沒有符合條件的風格")}</h3>
        <p>${t("試試別的關鍵字，或清除篩選。")}</p>
        <button class="btn" id="btnResetFilters" style="margin-top:0.85rem">${t("重設全部篩選")}</button>
      </div>`;
    byId("btnResetFilters").onclick = resetFilters;
    return;
  }
  if (!isUntouched) {
    const numbers = new Map(inShownOrder(allStyles()).map((s, index) => [s.id, index + 1]));
    const spans = curatedSpans(found.length + (hasInvitation ? 1 : 0));
    byId("galleryGrid").innerHTML = found.map((s, index) => card(s, language(), {
      index, number: numbers.get(s.id), span: spans[index], diagram, isFavourite: isFavourite(s.id), isCompared: isCompared(s.id),
    })).join("") + (hasInvitation ? inviteCard(language(), spans[found.length]) : "");
  }
  isUntouched = false;
  markNew();
}

export function renderFilters() {
  if (!categoriesOf(allStyles()).some(({ id }) => id === filters.category)) filters.category = "all";
  byId("categoryTabs").innerHTML = categoryTabs(allStyles(), filters.category, language());
  byId("useSelect").innerHTML = useOptions(language());
  byId<HTMLSelectElement>("useSelect").value = filters.use;
  byId<HTMLSelectElement>("modeSelect").value = filters.mode;
  byId("diagramSelect").innerHTML = diagramOptions(language());
  byId<HTMLSelectElement>("diagramSelect").value = diagram;
}

function resetFilters() {
  filters = { ...NO_FILTERS };
  byId<HTMLInputElement>("searchInput").value = "";
  renderFilters();
  renderGrid();
}

export function startFilters() {
  byId("btnFavOnly").onclick = () => {
    filters.isOnlyFavourites = !filters.isOnlyFavourites;
    renderGrid();
  };
  byId("categoryTabs").onclick = (e) => {
    const { cat } = closest(e, "[data-cat]")?.dataset ?? {};
    if (!cat) return;
    filters.category = cat;
    keepFocus(`#categoryTabs [data-cat="${cat}"]`, renderFilters);
    renderGrid();
  };
  const follow = (id: string, choose: (value: string) => void, on: "change" | "input" = "change") => {
    const field = byId<HTMLSelectElement | HTMLInputElement>(id);
    field.addEventListener(on, () => { choose(field.value); renderGrid(); });
  };
  follow("useSelect", (use) => { filters.use = use; });
  follow("modeSelect", (mode) => { filters.mode = mode; });
  follow("diagramSelect", (value) => { diagram = value as Diagram; });
  follow("searchInput", (query) => { filters.query = query; }, "input");
}
