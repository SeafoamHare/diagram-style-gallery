import { readDecorations } from "./draw/decorations.js";
import { readLooks } from "./draw/looks.js";
import { readLayout } from "./layout/adjust.js";
import { PAPERS } from "./paper.js";
import { readFocus } from "./plan.js";
import { REPO, SITE } from "./project.js";
import { OPTIONAL_FIELDS, sanitizeRecipe } from "./style/recipe.js";

/** @type {import("./types.d.ts").Shared["diagram"][]} */
const DIAGRAMS = ["architecture", "flowchart", "sequence", "mine"];
export const MAX_SOURCE = 20000;
export const GITHUB_HANDLE = /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i;

export const LINK_KEYS = [
  "wallTexture", "wallColor", "wallIntensity", "lightMode", "lightColor", "lightOpacity", "shadowMode", "shadowStrength",
  "glassType", "glassColor", "glassOpacity", "glassBorderColor", "glassHardware", "nodeStyle", "nodeSurface", "nodeSecondary",
  "nodeHeroFill", "nodeRadius", "trimColor", "inkColor", "mutedColor", "accentColor", "linkColor", "strokeWeight",
  "titleFont", "eyebrowTag", "headerBar", "frame", "lineStyle", "focusMark", "endMarks", "glassEdge", "nodeFill",
  "heroFace", "boxFace", "nodeGlassOpacity", "zoneFace", "zoneRadius",
];
function valuesOf(recipe) {
  const isSent = (key) => !OPTIONAL_FIELDS.includes(key) || typeof recipe[key] === "number" || (recipe[key] || "none") !== "none";
  return LINK_KEYS.filter((_, i) => LINK_KEYS.slice(i).some(isSent)).map((key) => (isSent(key) ? recipe[key] : null));
}

function toBase64Url(text) {
  let bin = "";
  for (const b of new TextEncoder().encode(text)) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(code) {
  const bin = atob(code.replace(/-/g, "+").replace(/_/g, "/"));
  return new TextDecoder("utf-8", { fatal: true }).decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
}

/**
 * @param {import("./types.d.ts").Shared} shared
 * @returns {string}
 */
export function encodeRecipe({ name, diagram, recipe, mine }) {
  /** @type {any[]} */
  const data = [1, name || "", DIAGRAMS.indexOf(diagram), valuesOf(recipe)];
  if (diagram === "mine" && mine && mine.source.trim()) {
    const { paper, decorations } = mine;
    const looks = mine.looks && Object.keys(mine.looks).length ? mine.looks : undefined;
    const layout = readLayout(mine.layout);
    data.push(mine.source, mine.title, mine.focus === undefined ? null : mine.focus, mine.dir || "", ...(paper || decorations || looks || layout ? [paper || ""] : []), ...(decorations || looks || layout ? [decorations || null] : []), ...(looks || layout ? [looks || null] : []), ...(layout ? [layout] : []));
  }
  return toBase64Url(JSON.stringify(data));
}

export const IS_SHARED = /^#(?:r|draw)\//;
export const drawUrl = (base, styleId, source) => `${base}#draw/${styleId}/${encodeURIComponent(source)}`;
const decodeRuns = (text) => text.replace(/(?:%[\da-f]{2})+/gi, (run) =>
  new TextDecoder().decode(Uint8Array.from(run.match(/[\da-f]{2}/gi), (byte) => parseInt(byte, 16))).replace(/\ufffd/g, ""));

const LABEL_OR_BREAK = /"[^"]*"|\[[^[\]]*\]|\([^()]*\)|\{(?!\s*\\n)[^{}]*\}|(?<=[-=.][>xo])\|[^|]*\||\\n/g;
const readBreaks = (text) => text.replace(LABEL_OR_BREAK, (part) => (part === "\\n" || /[-=.]>|--/.test(part) ? part.replace(/\\n/g, "\n") : part));

function readDrawText(text) {
  let s;
  try { s = decodeURIComponent(text); } catch { s = decodeRuns(/%[\da-f]{2}/i.test(text) ? text.replace(/%[\da-f]?$/i, "") : text); }
  if (!/\s/.test(s) && /%(?:20|0a|3e|e[3-9]%)/i.test(s)) s = decodeRuns(s);
  if (!/ /.test(s) && /\+[-=.]*>|>\+|(?:^|\n)(?:flowchart|graph|title:)\+/.test(s)) s = s.replace(/\+/g, " ");
  if (!/\n/.test(s)) s = readBreaks(s);
  if (/[-=.]>/.test(s)) return s.slice(0, MAX_SOURCE);
  return s.replace(/&(gt|lt|amp|quot);/g, (m, name) => ({ gt: ">", lt: "<", amp: "&", quot: '"' })[name]).slice(0, MAX_SOURCE);
}

export function decodeDraw(hash) {
  const [, first, text] = hash.match(/^#draw\/([^/]*)(?:\/([\s\S]*))?$/) || [, ""];
  const head = readDrawText(first).trim();
  if (/\n|[-=]>|→/.test(head)) return { styleId: "", source: readDrawText(hash.slice(6)) };
  const [styleId, page = ""] = head.split("@");
  const paper = page.toLowerCase().replace(/x/, ":");
  return { styleId, source: readDrawText(text || ""), ...(Object.hasOwn(PAPERS, paper) && { paper }) };
}

/**
 * @param {string} code
 * @param {import("./types.d.ts").Recipe} base
 * @returns {import("./types.d.ts").Shared | null}
 */
export function decodeRecipe(code, base) {
  try {
    const [version, name, diagram, values, source, title, focus, dir, paper, chosen, looked, placed] = JSON.parse(fromBase64Url(code));
    if (version !== 1 || !Array.isArray(values)) return null;
    const raw = {};
    LINK_KEYS.forEach((k, i) => { if (values[i] !== undefined && values[i] !== null) raw[k] = values[i]; });
    const { recipe, invalid } = sanitizeRecipe(raw, base);
    if (invalid.length) return null;
    const hasMine = typeof source === "string";
    const decorations = readDecorations(chosen);
    const looks = readLooks(looked);
    const layout = readLayout(placed);
    return {
      name: String(name || "").slice(0, 60),
      diagram: DIAGRAMS[diagram] || "architecture",
      recipe,
      mine: hasMine ? { source: source.slice(0, MAX_SOURCE), title: String(title || "").slice(0, 120), ...(readFocus(focus) !== undefined && { focus: readFocus(focus) }), ...(/^(?:LR|TD)$/.test(dir) && { dir }), ...(Object.hasOwn(PAPERS, paper) && { paper }), ...(decorations && { decorations }), ...(looks && Object.keys(looks).length && { looks }), ...(layout && { layout }) } : null,
    };
  } catch { return null; }
}

export const ownStyleUrl = (name, recipe, sample = "") => `${SITE}#r/${encodeRecipe({ name, diagram: "mine", recipe, mine: { source: sample, title: "" } })}`;

export function submissionUrl({ name, inspiration, author, recipe, sample = "" }) {
  const entry = { name, inspiration, ...(author && { author }), recipe };
  const q = new URLSearchParams({
    template: "submit-style.yml",
    title: `[Style] ${name}`,
    style: name,
    inspiration,
    ...(author && { author }),
    preview: ownStyleUrl(name, recipe, sample),
    recipe: JSON.stringify(entry, null, 1),
  });
  return `${REPO}/issues/new?${q}`;
}
