import { MATERIALS } from "./generated.js";

/**
 * @param {string} group
 * @param {string} id
 * @param {import("../types.d.ts").Lang} lang
 * @returns {string}
 */
export function label(group, id, lang) {
  return MATERIALS[group][id]?.[lang === "en" ? "en" : "zh"];
}

export function shortLabel(group, id, lang) {
  return label(group, id, lang).split(/（| \(/)[0];
}

/**
 * @param {string} group
 * @param {string} id
 * @param {import("../types.d.ts").Lang} lang
 * @returns {string}
 */
export function menuLabel(group, id, lang) {
  return MATERIALS[group][id].menu?.[lang] ?? shortLabel(group, id, lang);
}

export function materialEyebrow(r) {
  return ["wallTexture", "glassType", "glassEdge", "nodeStyle"].map((k) => MATERIALS[k][r[k]]?.eyebrow).filter(Boolean).join(" · ");
}

export const optionsOf = (group) => Object.keys(MATERIALS[group]);
