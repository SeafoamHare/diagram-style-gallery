#!/usr/bin/env node
/* Captures gallery thumbnails from the specimens. Needed only after adding or changing a specimen.

     npm install --no-save playwright && npx playwright install chromium
     node tools/thumbs.mjs [style-id ...]        all styles when no id is given

   Writes thumbs/<id>-<diagram>.webp (gallery), thumbs/en/*.webp (English gallery) and, for the first
   diagram of each style, a .png (link previews, which not every site can show as WebP). */
import { createRequire } from "node:module";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const { chromium } = createRequire(import.meta.url)("playwright");
const catalog = JSON.parse(readFileSync(join(ROOT, "catalog.json"), "utf8"));
const english = JSON.parse(readFileSync(join(ROOT, "i18n/diagram-text.en.json"), "utf8"));
const only = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const englishOnly = process.argv.includes("--en"); // keep the existing Chinese captures

globalThis.window = globalThis;
await import("../flow-layout.js");
await import("../other-diagrams.js");
await import("../templates.js");
globalThis.DIAGRAM_TEXT_EN = english;
globalThis.I18N = { lang: "en" };
const { translateDiagram } = globalThis.DiagramEngine;

const VIEW = { width: 1120, height: 860 };
const OUT = { width: 960, height: 737 };
const browser = await chromium.launch();
async function shrink(canvas, png, type, quality) {
  const url = await canvas.evaluate(async ([src, size, mime, q]) => {
    const img = new Image();
    img.src = src;
    await img.decode();
    const c = Object.assign(document.createElement("canvas"), size);
    const ctx = c.getContext("2d");
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, 0, 0, size.width, size.height);
    return c.toDataURL(mime, q);
  }, [`data:image/png;base64,${png.toString("base64")}`, OUT, type, quality]);
  return Buffer.from(url.split(",")[1], "base64");
}

mkdirSync(join(ROOT, "thumbs/en"), { recursive: true });
const jobs = catalog.styles
  .filter((s) => !only.length || only.includes(s.id))
  .flatMap((s) => s.diagrams.map((d, i) => ({ file: join(ROOT, s.files[d]), name: `${s.id}-${d}`, preview: i === 0 })));
const count = jobs.length;

async function worker() {
  const page = await browser.newPage({ viewport: VIEW, deviceScaleFactor: 2 });
  const canvas = await browser.newPage();
  const capture = async () => {
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(150);
    return page.screenshot();
  };
  for (let job = jobs.shift(); job; job = jobs.shift()) {
    const { file, name, preview } = job;
    if (!englishOnly) {
      await page.goto(pathToFileURL(file).href, { waitUntil: "load" });
      const png = await capture();
      if (preview) writeFileSync(join(ROOT, `thumbs/${name}.png`), await shrink(canvas, png, "image/png"));
      writeFileSync(join(ROOT, `thumbs/${name}.webp`), await shrink(canvas, png, "image/webp", 0.86));
    }
    await page.setContent(translateDiagram(readFileSync(file, "utf8")), { waitUntil: "load" });
    writeFileSync(join(ROOT, `thumbs/en/${name}.webp`), await shrink(canvas, await capture(), "image/webp", 0.86));
  }
}
await Promise.all(Array.from({ length: 4 }, worker));
await browser.close();
console.log(`✓ captured ${count} specimens`);
