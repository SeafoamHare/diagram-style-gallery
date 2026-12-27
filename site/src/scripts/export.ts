import { standaloneSVG } from "../../../core/draw/file.js";
import { GOOGLE_FONTS_LINK } from "../../../core/draw/fonts.js";

const SVG = "http://www.w3.org/2000/svg";
interface FontFace { rule: string; family: string; weight: number; url: string; ranges: [number, number][] }

function parseSVG(markup: string) {
  const doc = new DOMParser().parseFromString(markup, "image/svg+xml");
  if (doc.querySelector("parsererror")) throw new Error("invalid svg");
  return doc.documentElement;
}

function readFontFaces(css: string): FontFace[] {
  return [...css.matchAll(/@font-face\s*\{([^}]+)\}/g)].filter(([, body]) => !/font-style:\s*italic/.test(body)).map(([rule, body]) => {
    const value = (pattern: RegExp) => body.match(pattern)?.[1] ?? "";
    return {
      rule,
      family: value(/font-family:\s*'([^']+)'/),
      weight: Number(value(/font-weight:\s*(\d+)/)),
      url: value(/url\(([^)]+)\)/),
      ranges: (value(/unicode-range:\s*([^;]+)/) || "U+0-10FFFF").split(",").map((part) => {
        const [low, high] = part.trim().slice(2).split("-").map((x) => parseInt(x, 16));
        return [low, high || low];
      }),
    };
  });
}

function facesIn(svg: Element, faces: FontFace[]) {
  const used = new Set<FontFace>();
  for (const el of svg.querySelectorAll("text")) {
    const stack = (el.getAttribute("font-family") ?? "").split(",").map((x) => x.trim().replace(/['"]/g, ""));
    const weight = Number(el.getAttribute("font-weight")) || 400;
    for (const letter of new Set(el.textContent)) {
      const code = letter.codePointAt(0) ?? 0;
      for (const family of stack) {
        const found = faces.filter((f) => f.family === family && f.ranges.some(([low, high]) => code >= low && code <= high));
        if (!found.length) continue;
        used.add(found.reduce((a, b) => (Math.abs(b.weight - weight) < Math.abs(a.weight - weight) ? b : a)));
        break;
      }
    }
  }
  return [...used];
}

export const asDataUrl = (blob: Blob) => new Promise<string>((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => resolve(String(reader.result));
  reader.onerror = reject;
  reader.readAsDataURL(blob);
});

async function fontRules(svg: Element) {
  const faces = facesIn(svg, readFontFaces(await (await fetch(GOOGLE_FONTS_LINK)).text()));
  const files = new Map(await Promise.all([...new Set(faces.map((f) => f.url))].map(async (url) => [url, await asDataUrl(await (await fetch(url)).blob())] as const)));
  return faces.map((f) => f.rule.replace(f.url, files.get(f.url) ?? f.url)).join("\n");
}

async function withFonts(text: string) {
  const svg = parseSVG(text);
  const tooLate = new Promise<string>((resolve) => { setTimeout(resolve, 6000, ""); });
  const css = await Promise.race([fontRules(svg), tooLate]).catch(() => "");
  if (!css) return text;
  const style = svg.ownerDocument.createElementNS(SVG, "style");
  style.textContent = css;
  svg.prepend(style);
  return new XMLSerializer().serializeToString(svg);
}

export async function pngOf(markup: string) {
  parseSVG(markup);
  const { text, w, h } = standaloneSVG(markup);
  const scale = Math.min(4, Math.max(2, 1920 / w));
  const url = URL.createObjectURL(new Blob([await withFonts(text)], { type: "image/svg+xml;charset=utf-8" }));
  try {
    const image = new Image(w, h);
    image.src = url;
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(h * scale);
    canvas.getContext("2d")?.drawImage(image, 0, 0, canvas.width, canvas.height);
    return await new Promise<Blob>((resolve, reject) => canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("no picture"))), "image/png"));
  } finally {
    URL.revokeObjectURL(url);
  }
}

export function saveFile(filename: string, blob: Blob) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  return filename;
}
export function saveSVG(name: string, markup: string) {
  parseSVG(markup);
  return saveFile(`${name}.svg`, new Blob([standaloneSVG(markup).text], { type: "image/svg+xml;charset=utf-8" }));
}
export const savePNG = async (name: string, markup: string) => saveFile(`${name}.png`, await pngOf(markup));
export const saveHTML = (name: string, page: string) => saveFile(`${name}.html`, new Blob([page], { type: "text/html;charset=utf-8" }));

export function svgInPage(html: string) {
  const doc = new DOMParser().parseFromString(html, "text/html");
  const [svg] = [...doc.querySelectorAll("svg")].sort((a, b) => b.outerHTML.length - a.outerHTML.length);
  if (!svg) throw new Error("no picture");
  if (svg.querySelector("[class]")) {
    const style = doc.createElementNS(SVG, "style");
    style.textContent = [...doc.querySelectorAll("style")].map((s) => s.textContent).join("\n");
    svg.prepend(style);
  }
  return new XMLSerializer().serializeToString(svg);
}
