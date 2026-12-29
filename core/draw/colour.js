import { MATERIALS } from "../style/generated.js";

export function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

export function hexToRgb(hex) {
  let h = String(hex || "#000000").trim().replace(/^#/, "");
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  if (h.length !== 6 || !/^[0-9a-fA-F]{6}$/.test(h)) return [28, 29, 31];
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

export function rgbToHex(r, g, b) {
  const f = (n) => clamp(Math.round(n), 0, 255).toString(16).padStart(2, "0");
  return `#${f(r)}${f(g)}${f(b)}`;
}

export function hexToRgbStr(hex) {
  const [r, g, b] = hexToRgb(hex);
  return `${r},${g},${b}`;
}

export function blendHex(bgHex, fgHex, alpha) {
  const [br, bg, bb] = hexToRgb(bgHex);
  const [fr, fg, fb] = hexToRgb(fgHex);
  const a = clamp(Number(alpha) || 0, 0, 1);
  return rgbToHex(br * (1 - a) + fr * a, bg * (1 - a) + fg * a, bb * (1 - a) + fb * a);
}

function relLum(hex) {
  const [r, g, b] = hexToRgb(hex).map((c) => {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(c1, c2) {
  const l1 = relLum(c1);
  const l2 = relLum(c2);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

export function isDarkHex(hex) {
  return relLum(hex) < 0.22;
}

export function adjustForContrast(fgHex, bgHex, targetRatio) {
  if (contrastRatio(fgHex, bgHex) >= targetRatio) return fgHex;
  const bgDark = isDarkHex(bgHex);
  const target = bgDark ? "#f4f3ef" : "#141517";
  for (let step = 1; step <= 20; step++) {
    const cand = blendHex(fgHex, target, step / 20);
    if (contrastRatio(cand, bgHex) >= targetRatio) return cand;
  }
  return target;
}

export const legible = (color, bg) => adjustForContrast(color, bg, 5.6);

export const lampOf = (r) => blendHex(r.accentColor, "#ffe39a", 0.75);

export const SOLID_FACES = {
  "solid-hero": { hero: "accentColor", input: "inkColor" },
  "color-block": { hero: "accentColor", input: "linkColor", sandbox: "trimColor" },
  interchange: { hero: "accentColor" },
  "station-sign": { hero: "accentColor", input: "inkColor", sandbox: "trimColor" },
  balcony: { hero: "accentColor" },
  "subway-sign": { hero: "accentColor" },
  peranakan: { hero: "accentColor" },
  stepped: { hero: "accentColor" },
  "palace-gate": { hero: "accentColor" },
  lattice: { hero: "accentColor" },
  surf: { hero: "accentColor" },
  "boba-cup": { hero: "trimColor" },
};

export const fillStyleOf = (r) => r.nodeFill || r.nodeStyle;
export const edgeStyleOf = (id) => MATERIALS.nodeStyle[id]?.edgeAs ?? id;

export function solidFace(r, kind) {
  const field = (SOLID_FACES[fillStyleOf(r)] || {})[kind];
  return field ? r[field] : null;
}

export function onSolid(fill) {
  return contrastRatio("#f9f8f4", fill) >= contrastRatio("#141517", fill)
    ? { title: "#f9f8f4", sub: contrastRatio("#f1eee6", fill) >= 4.5 ? "#f1eee6" : "#ffffff", tag: "#ffffff", line: "rgba(255,255,255,0.75)" }
    : { title: "#141517", sub: "#1f2124", tag: "#141517", line: "rgba(20,21,23,0.6)" };
}
