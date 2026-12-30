import { setGlobalAccent } from "../accent";
import { byId, closest } from "../dom";
import { KEYS, read, write } from "../storage";

const HALLS = ["curated", "rail", "grid"] as const;
type Hall = (typeof HALLS)[number];
const STAGGER = 65;
const IN_A_ROW = 3;
const DRAG_FROM = 6;

const calm = matchMedia("(prefers-reduced-motion: reduce)");
const isHall = (value: string | null | undefined): value is Hall => HALLS.includes(value as Hall);
let hall: Hall = isHall(read(KEYS.hall)) ? (read(KEYS.hall) as Hall) : "curated";
const revealed = new Set<string>();
const grid = () => byId("galleryGrid");

function showHall() {
  for (const name of HALLS) grid().classList.toggle(`layout-${name}`, name === hall);
  for (const button of byId("hallSwitch").querySelectorAll<HTMLElement>("[data-hall]")) button.ariaPressed = String(button.dataset.hall === hall);
  byId("railSteps").hidden = hall !== "rail";
}
function chooseHall(chosen: Hall) {
  if (chosen === hall) return;
  hall = chosen;
  write(KEYS.hall, hall);
  showHall();
  if (hall === "rail") grid().scrollLeft = 0;
}

const sight = new IntersectionObserver((entries) => {
  let order = 0;
  for (const { isIntersecting, target } of entries) {
    if (!isIntersecting || !(target instanceof HTMLElement)) continue;
    target.style.setProperty("--reveal-delay", `${(order++ % IN_A_ROW) * STAGGER}ms`);
    target.classList.add("is-in");
    if (target.dataset.code) revealed.add(target.dataset.code);
    sight.unobserve(target);
  }
}, { threshold: 0.08 });

function watchCards() {
  sight.disconnect();
  for (const card of grid().querySelectorAll<HTMLElement>(".card")) {
    if (calm.matches || revealed.has(card.dataset.code ?? "")) card.classList.add("is-in");
    else sight.observe(card);
  }
}
function settle(e: TransitionEvent) {
  if (e.propertyName === "opacity" && e.target instanceof HTMLElement) e.target.style.removeProperty("--reveal-delay");
}

function stepRail(by: 1 | -1) {
  const card = grid().querySelector<HTMLElement>(".card");
  if (!card) return;
  const gap = parseFloat(getComputedStyle(grid()).columnGap) || 0;
  grid().scrollBy({ left: by * (card.offsetWidth + gap), behavior: calm.matches ? "auto" : "smooth" });
}

function dragRail() {
  let drag: { x: number; left: number; isMoving: boolean } | undefined;
  let isJustDragged = false;
  grid().addEventListener("pointerdown", (e) => {
    if (hall !== "rail" || e.pointerType !== "mouse" || e.button !== 0 || closest(e, "button, input, select, textarea")) return;
    drag = { x: e.clientX, left: grid().scrollLeft, isMoving: false };
  });
  addEventListener("pointermove", (e) => {
    if (!drag) return;
    const moved = e.clientX - drag.x;
    if (!drag.isMoving && Math.abs(moved) > DRAG_FROM) {
      drag.isMoving = true;
      grid().classList.add("is-dragging");
    }
    if (drag.isMoving) grid().scrollLeft = drag.left - moved;
  });
  addEventListener("pointerup", () => {
    isJustDragged = Boolean(drag?.isMoving);
    drag = undefined;
    grid().classList.remove("is-dragging");
  });
  grid().addEventListener("click", (e) => {
    if (!isJustDragged) return;
    isJustDragged = false;
    e.preventDefault();
    e.stopPropagation();
  }, true);
  grid().addEventListener("dragstart", (e) => { if (hall === "rail") e.preventDefault(); });
}

function takeAccent(e: Event) {
  const card = closest(e, ".card[data-accent]");
  if (card?.dataset.accent) setGlobalAccent(card.dataset.accent, card.dataset.code ?? "");
}

export function startHall() {
  showHall();
  if (!calm.matches) grid().classList.add("can-reveal");
  watchCards();
  new MutationObserver(watchCards).observe(grid(), { childList: true });
  grid().addEventListener("transitionend", settle);
  grid().addEventListener("pointerover", takeAccent);
  grid().addEventListener("focusin", takeAccent);
  byId("hallSwitch").addEventListener("click", (e) => {
    const { hall: chosen } = closest(e, "[data-hall]")?.dataset ?? {};
    if (isHall(chosen)) chooseHall(chosen);
  });
  byId("btnRailPrev").addEventListener("click", () => stepRail(-1));
  byId("btnRailNext").addEventListener("click", () => stepRail(1));
  dragRail();
}
