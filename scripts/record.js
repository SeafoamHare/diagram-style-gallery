import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { planExample } from "../core/plan.js";

const USAGE = `Usage: node scripts/record.js [type|decorate|edit ...] [--lang zh|en] [--out folder] [--mp4]

  Records the site in use, for the READMEs, as .github/assets/videos/<name>.<lang>.webp.
  Build the site first (npm run build --prefix site). Needs ffmpeg.
  type       typing a few steps, picking a style and downloading the PNG
  decorate   a city skyline, a wall colour and decorations from the advanced settings
  edit       renaming a box, marking it and adding a next step, on the picture
  --lang     only this language
  --out      write somewhere else
  --mp4      also write an MP4 of each, for posts`;

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const VIEW = { width: 1280, height: 720 };
const FPS = 30;
const PORT = 4329;
const BASE = `http://localhost:${PORT}/diagram-style-gallery/`;

const args = process.argv.slice(2);
const stop = (message) => { console.error(message); process.exit(2); };
const valueOf = (flag) => (args.includes(flag) ? args[args.indexOf(flag) + 1] : undefined);
const NAMES = ["type", "decorate", "edit"];
const flagged = new Set(["--lang", "--out"].map(valueOf).filter(Boolean));
const asked = args.filter((arg) => !arg.startsWith("--") && !flagged.has(arg));
if (asked.some((name) => !NAMES.includes(name)) || args.some((arg) => arg.startsWith("--") && !["--lang", "--out", "--mp4"].includes(arg))) stop(USAGE);
const names = asked.length ? asked : NAMES;
const langs = valueOf("--lang") ? [valueOf("--lang")] : ["zh", "en"];
if (langs.some((lang) => !["zh", "en"].includes(lang))) stop(USAGE);
const out = valueOf("--out") ?? join(ROOT, ".github", "assets", "videos");
if (!existsSync(join(ROOT, "site", "dist", "index.html"))) stop("Build the site first: npm run build --prefix site");
if (spawnSync("ffmpeg", ["-version"]).status !== 0) stop("ffmpeg is needed to make the videos.");

const json = (path) => JSON.parse(readFileSync(join(ROOT, "content", path), "utf8"));
const example = json("example.json");
const videos = json("videos.json");

const CURSOR = `
addEventListener("DOMContentLoaded", () => {
  const style = document.createElement("style");
  style.textContent = "#rec-cursor{position:fixed;left:0;top:0;width:26px;height:26px;margin:-3px 0 0 -4px;z-index:2147483647;pointer-events:none;transform-origin:4px 3px;transition:scale .08s}"
    + ".rec-ripple{position:fixed;z-index:2147483646;pointer-events:none;width:52px;height:52px;margin:-26px 0 0 -26px;border-radius:50%;border:2px solid #1d4d57;background:rgba(29,77,87,.14);animation:rec-ripple .5s ease-out forwards}"
    + "@keyframes rec-ripple{from{transform:scale(.2);opacity:.7}to{transform:scale(1);opacity:0}}";
  document.head.append(style);
  const cursor = document.createElement("div");
  cursor.id = "rec-cursor";
  cursor.innerHTML = '<svg viewBox="0 0 24 24" width="26" height="26"><path d="M3 2l7 19 2.6-7.4L20 11z" fill="#17181a" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';
  cursor.style.translate = "-60px -60px";
  document.body.append(cursor);
  addEventListener("mousemove", (event) => { cursor.style.translate = event.clientX + "px " + event.clientY + "px"; }, true);
  addEventListener("mousedown", (event) => {
    cursor.style.scale = "0.82";
    const ripple = document.createElement("div");
    ripple.className = "rec-ripple";
    ripple.style.left = event.clientX + "px";
    ripple.style.top = event.clientY + "px";
    document.body.append(ripple);
    setTimeout(() => ripple.remove(), 600);
  }, true);
  addEventListener("mouseup", () => { cursor.style.scale = "1"; }, true);
});`;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);

function hands(tab) {
  let at = { x: VIEW.width - 120, y: VIEW.height - 60 };
  const centre = async (target) => {
    const box = await target.boundingBox();
    if (!box) stop(`Nothing to point at: ${target}`);
    return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
  };
  const move = async (target, ms = 550) => {
    const to = "x" in target ? target : await centre(target);
    const from = at;
    const steps = Math.max(1, Math.round(ms / 16));
    for (let i = 1; i <= steps; i++) {
      const k = ease(i / steps);
      await tab.mouse.move(from.x + (to.x - from.x) * k, from.y + (to.y - from.y) * k);
      await sleep(16);
    }
    at = to;
  };
  const reveal = async (target) => {
    const hidden = await target.evaluate((el) => {
      const into = (scroller, view) => {
        const box = el.getBoundingClientRect();
        const room = Math.min(120, (view.bottom - view.top - box.height) / 2);
        const by = box.top < view.top + 8 ? box.top - view.top - room : box.bottom > view.bottom - 8 ? box.bottom - view.bottom + room : 0;
        if (!by) return false;
        scroller.scrollBy({ top: by, behavior: "smooth" });
        return true;
      };
      for (let up = el.parentElement; up && up !== document.body; up = up.parentElement) {
        if (up.scrollHeight > up.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(up).overflowY)) {
          const { top, bottom } = up.getBoundingClientRect();
          if (into(up, { top, bottom })) return true;
        }
      }
      return into(window, { top: 0, bottom: innerHeight });
    });
    if (hidden) await sleep(650);
  };
  const click = async (target, ms) => {
    if (!("x" in target)) await reveal(target);
    await move(target, ms);
    await sleep(120);
    await tab.mouse.down();
    await sleep(90);
    await tab.mouse.up();
    await sleep(250);
  };
  const scrollTo = async (target, ms = 700) => {
    const top = await target.evaluate((el) => el.getBoundingClientRect().top + scrollY - 90);
    const from = await tab.evaluate(() => scrollY);
    const steps = Math.round(ms / 16);
    for (let i = 1; i <= steps; i++) {
      await tab.evaluate((y) => scrollTo(0, y), from + (top - from) * ease(i / steps));
      await sleep(16);
    }
  };
  const type = async (text, delay) => {
    for (const char of text) {
      await tab.keyboard.type(char);
      await sleep(char === "\n" ? delay * 4 : delay);
    }
  };
  return { move, click, scrollTo, type, wait: sleep };
}

const SCENES = {
  async type(tab, hand, lang) {
    await hand.wait(500);
    await hand.click(tab.locator("#mineSource"));
    await hand.move({ x: 330, y: 300 }, 400);
    const steps = example[lang].join("\n");
    await hand.type(steps, Math.min(30, 4500 / steps.length));
    await hand.wait(700);
    await hand.click(tab.locator(`#stylePicker [data-pick="${videos.type.style}"]`), 700);
    await hand.wait(1100);
    await hand.click(tab.locator("#btnCompPng"), 800);
    await hand.wait(2200);
  },
  async decorate(tab, hand, lang) {
    const { wallTexture, wallColor, decorations } = videos.decorate;
    const boxes = planExample(example[lang].join("\n")).plan.nodes.map((node) => node.id);
    await hand.wait(500);
    await hand.click(tab.locator("#advanced summary"));
    await hand.scrollTo(tab.locator("#decorations"), 600);
    for (const { box, kind } of decorations) {
      await hand.click(tab.locator(`[data-decoration="${kind}"]`), 450);
      await hand.click(tab.locator(`#composerStage [data-node="${boxes[box]}"]`), 550);
      await hand.wait(250);
    }
    await hand.click(tab.locator(`[data-decoration="${decorations.at(-1).kind}"]`), 500);
    await hand.click(tab.locator('[data-toggle-layer="wall"]'), 450);
    await hand.click(tab.locator(`[data-val="${wallTexture}"]`), 500);
    await hand.wait(500);
    await hand.click(tab.locator(`[data-swatch-field="wallColor"][data-swatch-val="${wallColor}"]`), 450);
    await hand.move({ x: 1180, y: 660 }, 600);
    await hand.wait(1800);
  },
  async edit(tab, hand, lang) {
    const { rename, next } = videos.edit;
    const boxes = planExample(example[lang].join("\n")).plan.nodes.map((node) => node.id);
    await hand.wait(600);
    await hand.click(tab.locator(`#composerStage [data-node="${boxes[rename.box]}"]`));
    await tab.keyboard.press("ControlOrMeta+A");
    await hand.type(rename[lang], 90);
    await hand.wait(300);
    await hand.click(tab.locator("#btnBoxFocus"), 450);
    await hand.wait(300);
    await hand.click(tab.locator("#boxEdit .btn-accent"), 400);
    await hand.wait(500);
    await hand.click(tab.locator(`#composerStage [data-node="${boxes[next.box]}"]`), 650);
    await hand.click(tab.locator("#btnBoxNext"), 450);
    await hand.wait(300);
    await hand.type(next[lang], 90);
    await hand.wait(300);
    await hand.click(tab.locator("#boxEdit .btn-accent"), 450);
    await hand.move({ x: 1180, y: 660 }, 600);
    await hand.wait(1800);
  },
};

async function record(browser, name, lang) {
  const context = await browser.newContext({ viewport: VIEW, deviceScaleFactor: 2, locale: lang === "en" ? "en-US" : "zh-TW", acceptDownloads: true });
  await context.addInitScript(CURSOR);
  const tab = await context.newPage();
  tab.on("pageerror", (error) => stop(`The site failed while recording ${name}: ${error.message}`));
  await tab.goto(`${BASE}${lang === "en" ? "en/" : ""}#composer`, { waitUntil: "networkidle" });
  await tab.evaluate(() => document.fonts.ready);
  if (name !== "type") {
    await tab.locator("#mineSource").fill(example[lang].join("\n"));
    await tab.locator("#mineSource").blur();
  }
  await tab.mouse.move(VIEW.width - 120, VIEW.height - 60);
  await sleep(800);

  const frames = mkdtempSync(join(tmpdir(), `record-${name}-`));
  const shots = [];
  const cdp = await context.newCDPSession(tab);
  cdp.on("Page.screencastFrame", ({ data, metadata, sessionId }) => {
    const file = join(frames, `${String(shots.length).padStart(5, "0")}.jpg`);
    writeFileSync(file, Buffer.from(data, "base64"));
    shots.push({ file, at: metadata.timestamp });
    cdp.send("Page.screencastFrameAck", { sessionId }).catch(() => {});
  });
  await cdp.send("Page.startScreencast", { format: "jpeg", quality: 95, everyNthFrame: 1 });
  await sleep(300);
  await SCENES[name](tab, hands(tab), lang).catch(async (error) => {
    const picture = join(tmpdir(), `${name}.${lang}.failed.png`);
    await tab.screenshot({ path: picture });
    console.error(`What the page looked like: ${picture}`);
    throw error;
  });
  const ended = Date.now() / 1000;
  await cdp.send("Page.stopScreencast");
  await context.close();

  const lines = shots.map(({ file, at }, i) => `file '${file}'\nduration ${((shots[i + 1]?.at ?? ended) - at).toFixed(4)}`);
  writeFileSync(join(frames, "list.txt"), `${lines.join("\n")}\nfile '${shots.at(-1).file}'\n`);
  const encode = (width, ...more) => {
    const result = spawnSync("ffmpeg", ["-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", join(frames, "list.txt"),
      "-vf", `fps=${FPS},scale=${width}:-2:flags=lanczos`, ...more], { stdio: "inherit" });
    if (result.status !== 0) stop(`ffmpeg could not make ${name}.${lang}.`);
  };
  encode(VIEW.width, "-c:v", "libwebp_anim", "-quality", "85", "-compression_level", "6", "-loop", "0", join(out, `${name}.${lang}.webp`));
  if (args.includes("--mp4")) encode(VIEW.width, "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "18", "-movflags", "+faststart", join(out, `${name}.${lang}.mp4`));
  rmSync(frames, { recursive: true });
  console.log(`${name}.${lang}: ${shots.length} frames, ${(ended - shots[0].at).toFixed(1)} s`);
}

const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".ico": "image/x-icon", ".woff2": "font/woff2", ".xml": "application/xml", ".txt": "text/plain", ".webmanifest": "application/manifest+json" };
const DIST = join(ROOT, "site", "dist");
const server = createServer((request, response) => {
  const path = decodeURIComponent(new URL(request.url, BASE).pathname).replace(/^\/diagram-style-gallery/, "");
  const file = [join(DIST, path), join(DIST, path, "index.html")].find((f) => f.startsWith(DIST) && existsSync(f) && statSync(f).isFile());
  if (!file) return response.writeHead(404).end();
  response.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" }).end(readFileSync(file));
}).listen(PORT);
try {
  mkdirSync(out, { recursive: true });
  const { chromium } = createRequire(new URL("../site/package.json", import.meta.url))("playwright");
  const browser = await chromium.launch();
  for (const name of names) for (const lang of langs) await record(browser, name, lang);
  await browser.close();
} finally {
  server.close();
}
