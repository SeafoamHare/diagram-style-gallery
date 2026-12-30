import { escapeHtml } from "../../../../core/text.js";
import { byId } from "../dom";
import { language, t } from "../language";
import { styleById } from "../own-diagrams";
import { isInMaker } from "../router";
import { toast } from "../toast";

const MOST = 4;
let ids: string[] = [];

export const isCompared = (id: string) => ids.includes(id);
export const comparedStyles = () => ids.flatMap((id) => styleById(id) ?? []);
export const knownOf = (wanted: string[]) => [...new Set(wanted)].filter(styleById).slice(0, MOST);
export function compareOnly(wanted: string[]) {
  ids = knownOf(wanted);
  showDock();
}
export function toggleCompared(id: string) {
  if (!isCompared(id) && ids.length >= MOST) {
    toast(t("並排對比最多可選 4 套風格"));
    return false;
  }
  compareOnly(isCompared(id) ? ids.filter((x) => x !== id) : [...ids, id]);
  return true;
}

export function showDock() {
  byId("compareDock").classList.toggle("visible", ids.length > 0 && !isInMaker());
  byId("dockChips").innerHTML = comparedStyles().map((style) => {
    const name = escapeHtml(style.name[language()]);
    return `<span class="dock-chip">${name} <button data-remove-cmp="${style.id}" aria-label="${t("移除 {0}", name)}">×</button></span>`;
  }).join("");
  const open = byId<HTMLButtonElement>("btnOpenCompare");
  open.disabled = ids.length < 2;
  open.textContent = open.disabled ? t("再選 1 套即可對比") : t("開始並排對比 ({0})", ids.length);
}
