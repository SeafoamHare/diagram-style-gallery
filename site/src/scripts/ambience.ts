import { byId } from "./dom";

const DRIFT = 0.055;
const MOST_DRIFT = 70;
const WARM_UP = 2400;
const COOL_DOWN = 3200;
const FIRST_LIGHT = [1400, 3000];
const HOLD = [4000, 7000];
const DARK_GAP = [3500, 11000];
const SECOND_CHANCE = 0.25;
const SECOND_DELAY = [2600, 5200];
const RETRY = 3000;
const EXHIBIT_CHANCE = 0.75;
const MOST_LIGHTS = 2;
const EXHIBITS = ".hero-stage, .composer-box, .gallery-grid > .card, .door";
const calm = matchMedia("(prefers-reduced-motion: reduce)");

let frame = 0;
let pointer: { x: number; y: number } | undefined;

function update() {
  frame = 0;
  const header = document.querySelector<HTMLElement>(".site-header");
  const room = document.documentElement.scrollHeight - innerHeight;
  const share = room > 0 ? Math.min(1, Math.max(0, scrollY / room)) : 0;
  header?.style.setProperty("--depth", share.toFixed(4));
  byId("telemetryDepth").textContent = String(Math.round(share * 100)).padStart(2, "0");
  if (calm.matches) return;
  byId("concrete-wall").style.transform = `translate3d(0, -${Math.min(MOST_DRIFT, scrollY * DRIFT).toFixed(2)}px, 0)`;
  if (pointer) {
    const glow = byId("skylight-glow");
    glow.style.setProperty("--mx", `${pointer.x}px`);
    glow.style.setProperty("--my", `${pointer.y}px`);
  }
}
const later = () => { frame ||= requestAnimationFrame(update); };

const between = ([low, high]: number[]) => low + Math.random() * (high - low);
const lit = new Set<Element>();
const canLight = (lights: HTMLElement) => !document.hidden && !!lights.parentElement?.offsetParent && !document.querySelector(".modal-backdrop.open");

function aim(room: DOMRect) {
  const exhibits = [...document.querySelectorAll(EXHIBITS)]
    .filter((e) => !lit.has(e))
    .map((e) => ({ e, r: e.getBoundingClientRect() }))
    .filter(({ r }) => r.width > 0 && r.top < innerHeight * 0.8 && r.bottom > innerHeight * 0.2 && r.left < innerWidth && r.right > 0);
  if (exhibits.length && Math.random() < EXHIBIT_CHANCE) {
    const { e, r } = exhibits[Math.floor(Math.random() * exhibits.length)];
    return { e, x: r.left + r.width / 2 - room.left, y: r.top + r.height * 0.45 - room.top, w: Math.min(r.width * 1.3 + 340, innerWidth * 1.2), h: r.height * 1.25 + 320 };
  }
  const w = between([420, 760]) * (innerWidth < 741 ? 0.7 : 1);
  return { x: between([0.08, 0.92]) * innerWidth - room.left, y: between([0.18, 0.82]) * innerHeight - room.top, w, h: w * between([0.85, 1.1]) };
}

function lightUp(lights: HTMLElement, done?: () => void) {
  const { e, x, y, w, h } = aim(lights.getBoundingClientRect());
  const spot = document.createElement("div");
  spot.className = "spot on";
  Object.assign(spot.style, { left: `${x - w / 2}px`, top: `${y - h / 2}px`, width: `${w}px`, height: `${h}px` });
  spot.style.setProperty("--level", between([0.72, 1]).toFixed(2));
  if (e) lit.add(e);
  lights.append(spot);
  setTimeout(() => {
    spot.classList.replace("on", "off");
    setTimeout(() => {
      spot.remove();
      if (e) lit.delete(e);
      done?.();
    }, COOL_DOWN);
  }, WARM_UP + between(HOLD));
}

function cycle(lights: HTMLElement) {
  if (!canLight(lights)) return void setTimeout(() => cycle(lights), RETRY);
  lightUp(lights, () => setTimeout(() => cycle(lights), between(DARK_GAP)));
  if (Math.random() < SECOND_CHANCE) {
    setTimeout(() => { if (canLight(lights) && lights.childElementCount < MOST_LIGHTS) lightUp(lights); }, between(SECOND_DELAY));
  }
}

export function startAmbience() {
  update();
  addEventListener("scroll", later, { passive: true });
  addEventListener("resize", later, { passive: true });
  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    pointer = { x: e.clientX, y: e.clientY };
    later();
  }, { passive: true });
  if (calm.matches) return;
  const lights = byId("gallery-lights");
  lights.style.setProperty("--warm-up", `${WARM_UP}ms`);
  lights.style.setProperty("--cool-down", `${COOL_DOWN}ms`);
  setTimeout(() => cycle(lights), between(FIRST_LIGHT));
}
