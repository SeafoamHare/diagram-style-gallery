import { byId, closest } from "../dom";

export function startMoreMenu() {
  const menu = byId<HTMLDetailsElement>("moreMenu");
  const summary = menu.querySelector("summary");
  document.addEventListener("click", (e) => {
    if (!menu.open || closest(e, "#moreMenu > summary")) return;
    if (menu.contains(document.activeElement)) summary?.focus({ preventScroll: true });
    menu.open = false;
  });
  menu.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    menu.open = false;
    summary?.focus();
  });
}
