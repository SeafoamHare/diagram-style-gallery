import { adjustForContrast, hexToRgbStr, onSolid } from "../../../core/draw/colour.js";
import { byId } from "./dom";

const READABLE = 4.5;
const root = document.documentElement;
let chosen: { hex: string; code: string } | undefined;

const valueOf = (name: string) => getComputedStyle(root).getPropertyValue(name).trim();
const isDark = () => root.dataset.theme === "dark";

function paint() {
  if (chosen) {
    const { hex } = chosen;
    const readable = adjustForContrast(adjustForContrast(hex, valueOf("--bg"), READABLE), valueOf("--bg-elev"), READABLE);
    root.style.setProperty("--active-accent", hex);
    root.style.setProperty("--active-accent-soft", `rgba(${hexToRgbStr(hex)}, ${isDark() ? 0.2 : 0.15})`);
    root.style.setProperty("--active-accent-ink", onSolid(hex).title);
    root.style.setProperty("--active-accent-text", readable);
  }
  byId("telemetryHex").textContent = (chosen?.hex ?? valueOf("--accent-default")).toUpperCase();
  byId("telemetryCode").textContent = chosen?.code ?? "STANDBY";
}

export function setGlobalAccent(hex: string, code: string) {
  if (chosen?.hex === hex && chosen.code === code) return;
  chosen = { hex, code: code.toUpperCase() };
  paint();
}

export function startAccent() {
  paint();
  new MutationObserver(paint).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
}
