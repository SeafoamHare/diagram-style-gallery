import { byId } from "./dom";

const DRIFT = 0.055;
const MOST_DRIFT = 70;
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

export function startAmbience() {
  update();
  addEventListener("scroll", later, { passive: true });
  addEventListener("resize", later, { passive: true });
  addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    pointer = { x: e.clientX, y: e.clientY };
    later();
  }, { passive: true });
}
