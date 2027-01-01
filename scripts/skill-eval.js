import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const USAGE = `Usage: node scripts/skill-eval.js <iteration folder>

  Measures the SVG of every run in a skill-creator iteration folder and
  writes measure.json and render.png next to each run's outputs folder.`;

const root = process.argv[2];
if (!root || !existsSync(root)) {
  console.log(USAGE);
  process.exit(root ? 1 : 0);
}

const folders = (path) => readdirSync(path, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);

const runsOf = (config) => {
  if (existsSync(join(config, "outputs"))) return [config];
  return folders(config).filter((name) => name.startsWith("run-")).map((name) => join(config, name));
};

const runs = [];
for (const name of folders(root)) {
  const metadata = join(root, name, "eval_metadata.json");
  if (!existsSync(metadata)) continue;
  const file = JSON.parse(readFileSync(metadata, "utf8")).prompt.match(/[\w-]+\.svg/)?.[0];
  for (const config of folders(join(root, name))) {
    for (const run of runsOf(join(root, name, config))) runs.push({ eval: name, config, run: resolve(run), file });
  }
}

const inPage = () => {
  const svg = document.documentElement;
  const canvas = svg.getBoundingClientRect();
  const pieces = [];
  for (const text of document.querySelectorAll("text")) {
    if (!text.textContent.trim() || text.closest("defs, clipPath, mask, symbol")) continue;
    const style = getComputedStyle(text);
    if (style.visibility === "hidden" || style.display === "none" || Number(style.opacity) === 0) continue;
    const box = text.getBoundingClientRect();
    if (box.width && box.height) pieces.push({ text: text.textContent.trim(), box, size: parseFloat(style.fontSize) * (text.getScreenCTM()?.a ?? 1) });
  }
  const walker = document.createTreeWalker(svg, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const parent = node.parentElement;
    if (!node.textContent.trim() || !parent.closest("foreignObject") || parent.closest("style, script")) continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    const box = range.getBoundingClientRect();
    if (box.width && box.height) pieces.push({ text: node.textContent.trim(), box, size: parseFloat(getComputedStyle(parent).fontSize) });
  }
  const area = (b) => b.width * b.height;
  const common = (a, b) => Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left)) * Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
  const overlaps = [];
  for (let i = 0; i < pieces.length; i++) {
    for (let j = i + 1; j < pieces.length; j++) {
      const [a, b] = [pieces[i], pieces[j]];
      const shared = common(a.box, b.box) / Math.min(area(a.box), area(b.box));
      const echo = a.text === b.text && shared > 0.8;
      if (shared > 0.2 && !echo) overlaps.push([a.text, b.text, Math.round(shared * 100) / 100]);
    }
  }
  const cut = pieces.filter(({ box }) => box.left < canvas.left - 2 || box.top < canvas.top - 2 || box.right > canvas.right + 2 || box.bottom > canvas.bottom + 2).map((p) => p.text);
  return {
    width: Math.round(canvas.width),
    height: Math.round(canvas.height),
    texts: [...new Set(pieces.map((p) => p.text))],
    smallestText: pieces.length ? Math.round(Math.min(...pieces.map((p) => p.size)) * 10) / 10 : null,
    overlaps,
    cut,
  };
};

const luminanceOf = async (page, png) => page.evaluate(async (data) => {
  const image = new Image();
  image.src = `data:image/png;base64,${data}`;
  await image.decode();
  const canvas = new OffscreenCanvas(image.width, image.height);
  const context = canvas.getContext("2d");
  context.drawImage(image, 0, 0);
  const { data: pixels } = context.getImageData(0, 0, image.width, image.height);
  const linear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  let sum = 0;
  for (let i = 0; i < pixels.length; i += 4) sum += 0.2126 * linear(pixels[i] / 255) + 0.7152 * linear(pixels[i + 1] / 255) + 0.0722 * linear(pixels[i + 2] / 255);
  return Math.round((sum / (pixels.length / 4)) * 1000) / 1000;
}, png.toString("base64"));

const { chromium } = createRequire(new URL("../site/package.json", import.meta.url))("playwright");
const browser = await chromium.launch();
const rows = [];
for (const { eval: name, config, run, file } of runs) {
  const svg = join(run, "outputs", file);
  const measure = { file, exists: existsSync(svg) };
  if (measure.exists) {
    const source = readFileSync(svg, "utf8");
    measure.bytes = Buffer.byteLength(source);
    measure.externalResources = [...source.matchAll(/(?:href|src)=["'](https?:[^"']+)/g)].map(([, url]) => url);
    const page = await browser.newPage({ viewport: { width: 1600, height: 1200 } });
    await page.goto(pathToFileURL(svg).href);
    measure.parses = await page.evaluate(() => document.documentElement.localName === "svg" && !document.querySelector("parsererror"));
    if (measure.parses) {
      await page.evaluate(() => document.fonts.ready);
      Object.assign(measure, await page.evaluate(inPage));
      measure.aspect = Math.round((measure.width / measure.height) * 1000) / 1000;
      const png = await page.locator("svg").first().screenshot({ path: join(run, "render.png"), omitBackground: false });
      measure.luminance = await luminanceOf(page, png);
    }
    await page.close();
  }
  writeFileSync(join(run, "measure.json"), `${JSON.stringify(measure, null, 2)}\n`);
  rows.push({ eval: name, config, size: measure.width ? `${measure.width}x${measure.height}` : "-", texts: measure.texts?.length ?? 0, overlaps: measure.overlaps?.length ?? "-", cut: measure.cut?.length ?? "-", smallest: measure.smallestText ?? "-", luminance: measure.luminance ?? "-" });
}
await browser.close();
console.table(rows);
