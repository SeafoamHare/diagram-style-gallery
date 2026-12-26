import { SITE } from "../project.js";
import { escapeHtml } from "../text.js";
import { isDarkHex } from "./colour.js";
import { renderUserDiagram } from "./diagram.js";
import { exampleMeta, renderExample } from "./examples/index.js";
import { FONT_MONO, FONT_SANS, GOOGLE_FONTS_LINK } from "./fonts.js";
import { renderTitleStrip } from "./header.js";

/**
 * @param {string} name
 * @param {import("../types.d.ts").Recipe} recipe
 */
export function idPrefix(name, recipe) {
  let h = 0;
  for (const ch of name + JSON.stringify(recipe)) h = (Math.imul(h, 31) + ch.codePointAt(0)) >>> 0;
  return `dsg-${h.toString(36)}`;
}

export function standaloneSVG(markup) {
  const svg = markup.trim();
  const [, w, h] = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/).map(Number);
  const text = svg
    .replace(/^<svg\b[^>]*>/, (tag) => tag.replace(/ (?:width|height)="[^"]*"/g, "").replace(/^<svg/, `<svg width="${w}" height="${h}"`) + `\n        <!-- Made with ${SITE} -->`)
    .replace(/<[a-z]+\b[^>]*\sdata-layer="[^>]*>/gi, (tag) => tag.replace(/ (?:data-layer|data-node|style)="[^"]*"/g, ""));
  return { text: `${text}\n`, w, h };
}

/**
 * @param {import("../types.d.ts").ExampleKind | "mine"} kind
 * @param {import("../types.d.ts").Recipe} recipe
 * @param {{ title?: string, mine?: import("../types.d.ts").Picture, lang: import("../types.d.ts").Lang, english?: import("../types.d.ts").Words }} options
 * @returns {string}
 */
export function buildStandaloneHTML(kind, recipe, { title, mine, lang, english }) {
  const isMine = kind === "mine";
  const meta = isMine ? { eyebrow: "", title: mine.title } : exampleMeta(kind, english);
  const prefix = `custom-${kind}`;
  const svg = (isMine ? renderUserDiagram(recipe, prefix, mine) : renderExample(kind, recipe, prefix, english))
    .replace(/ data-(?:node|layer)="[^"]*"| style="cursor:pointer"/g, "");
  const tag = (recipe.eyebrowTag || "CUSTOM STUDIO RECIPE").toUpperCase();
  const borderCol = isDarkHex(recipe.wallColor) ? "rgba(255,255,255,0.12)" : "rgba(24,26,28,0.16)";

  return `<!DOCTYPE html>
<html lang="${lang === "en" ? "en" : "zh-Hant"}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title || meta.title || "Diagram")}</title>
  <link href="${GOOGLE_FONTS_LINK}" rel="stylesheet">
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
      --color-paper: ${recipe.wallColor};
      --color-ink: ${recipe.inkColor};
      --color-muted: ${recipe.mutedColor};
      --color-accent: ${recipe.accentColor};
      --font-sans: ${FONT_SANS};
      --font-mono: ${FONT_MONO};
    }
    body {
      font-family: var(--font-sans);
      background: var(--color-paper);
      color: var(--color-ink);
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 3rem 2rem;
    }
    .frame { max-width: 1200px; width: 100%; min-width: 0; }
    .diagram-container { width: 100%; overflow-x: auto; }
    .eyebrow {
      font-family: var(--font-mono);
      font-size: 0.66rem;
      font-weight: 500;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: var(--color-muted);
      margin-bottom: 0.45rem;
    }
    svg { width: 100%; min-width: ${isMine ? Math.min(960, mine.plan.width) : 960}px; display: block; }${isMine ? "" : `
    h1 + svg { border: 1px solid ${borderCol}; }`}
    @media print {
      .diagram-container { overflow-x: visible; }
      svg { min-width: 0; }
    }
  </style>
</head>
<body>
  <div class="frame">
    ${isMine ? "" : `<p class="eyebrow">${meta.eyebrow} · ${escapeHtml(tag)}</p>`}
    <div class="diagram-container">
      ${isMine ? "" : `<h1>${renderTitleStrip(recipe, meta.title)}</h1>`}
      ${svg}
    </div>
  </div>
</body>
</html>
`;
}
