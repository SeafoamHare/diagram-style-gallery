import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { choose, inTurn } from "../core/choose.js";
import { renderUserDiagram } from "../core/draw/diagram.js";
import { FONT_MONO, FONT_SANS, GOOGLE_FONTS_LINK } from "../core/draw/fonts.js";
import { planExample } from "../core/plan.js";

const USAGE = `Usage: node scripts/demo.js [--out folder] [--mp4] [--frames 0,5.5,9]

  Records the demonstration at the top of the READMEs, in both languages,
  as .github/assets/demo.zh.webp and demo.en.webp. Needs ffmpeg.
  --out      write somewhere else
  --mp4      also write an MP4 of each, for posts
  --frames   only take pictures at these seconds, to look at`;

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const CONTENT = join(ROOT, "content");
const LANGS = ["zh", "en"];
const STAGE = { width: 1200, height: 675 };
const FPS = 24;
const STYLE_COUNT = 6;
const FLASH_COUNT = 10;

const args = process.argv.slice(2);
const valueOf = (flag) => (args.includes(flag) ? args[args.indexOf(flag) + 1] : undefined);
const stop = (message) => { console.error(message); process.exit(2); };
const known = ["--out", "--mp4", "--frames"];
if (args.some((arg, i) => arg.startsWith("--") ? !known.includes(arg) : !["--out", "--frames"].includes(args[i - 1]))) stop(USAGE);
const out = valueOf("--out") ?? join(ROOT, ".github", "assets");
const stills = valueOf("--frames")?.split(",").map(Number);
if (stills?.some(Number.isNaN)) stop(USAGE);
if (!stills && spawnSync("ffmpeg", ["-version"]).status !== 0) stop("ffmpeg is needed to make the animation.");

const json = (...path) => JSON.parse(readFileSync(join(CONTENT, ...path), "utf8"));
const gallery = json("gallery.json");
const config = JSON.parse(readFileSync(join(ROOT, "config.json"), "utf8"));
const example = json("example.json");
const english = json("i18n", "interface.en.json");
const say = (lang, zh, ...values) => (lang === "en" ? english[zh] ?? stop(`"${zh}" has no English in content/i18n/interface.en.json`) : zh)
  .replace(/\{(\d)\}/g, (_, i) => values[i]);

const drawable = gallery.styles.map((id) => ({ id, ...json("styles", id, "style.json") })).filter((style) => style.recipe);
const inMix = inTurn(drawable, (style) => style.category, gallery.categories.map(({ id }) => id), config.gallery?.mix);
const styles = choose(inMix, STYLE_COUNT + FLASH_COUNT, config.demo?.styles).slice(0, STYLE_COUNT + FLASH_COUNT);
const shortName = (name) => name.split(/ · |・|（| × | \/ /)[0];

const STEP = /^(.+?)\s*->\s*(.+?)(?:\s*[:：]\s*.+)?$/;
function scriptOf(lang) {
  const lines = example[lang];
  const picture = planExample(lines.join("\n"));
  const { edges } = picture.plan;
  const shown = new Set();
  const steps = lines.map((line) => {
    const [, from, to] = line.match(STEP) ?? [];
    if (!from) return { line, heading: true, nodes: [], edges: [] };
    const edge = edges.findIndex((e) => e.from === from.trim() && e.to === to.trim());
    if (edge < 0) stop(`content/example.json: "${line}" is not a line of the picture`);
    const nodes = [from.trim(), to.trim()].filter((id) => !shown.has(id) && shown.add(id));
    return { line, heading: false, nodes, edges: [edge] };
  });
  const title = lines[0].replace(/[:：]\s*$/, "");
  return {
    lang,
    steps,
    labelled: edges.map((e, i) => (e.label ? i : -1)).filter((i) => i >= 0),
    edgeCount: edges.length,
    chipCount: STYLE_COUNT,
    total: drawable.length,
    styles: styles.map(({ id, name, recipe, swatches }) => ({
      id,
      name: shortName(name[lang]),
      wall: recipe.wallColor,
      swatch: `linear-gradient(135deg, ${swatches[0].hex} 50%, ${recipe.accentColor} 50%)`,
      svg: renderUserDiagram(recipe, `demo-${id}`, picture),
    })),
    texts: {
      typed: say(lang, "你打的字"),
      download: say(lang, "下載 PNG"),
      count: say(lang, "{0} 套風格", "{0}"),
      done: say(lang, "已下載 {0}", `${lang === "en" ? title.toLowerCase().replace(/\s+/g, "-") : title}.png`),
    },
  };
}

const page = (script) => `<!doctype html>
<link rel="stylesheet" href="${GOOGLE_FONTS_LINK}">
<style>
*{box-sizing:border-box;margin:0}
body{width:${STAGE.width}px;height:${STAGE.height}px;overflow:hidden}
#stage{position:relative;width:100%;height:100%;overflow:hidden;color:#17181a;font-family:${FONT_SANS}}
#camera{position:absolute;inset:0;transform-origin:0 0}
#typedLabel{position:absolute;left:48px;top:104px;font-size:16px;color:#4b4e54}
#typed{position:absolute;left:48px;top:134px;width:412px;height:318px;padding:18px 20px;border:1px solid rgba(23,24,26,.22);border-radius:12px;background:#fff;font:17.5px/1.72 ${FONT_MONO};white-space:pre-wrap;overflow:hidden}
#caret{display:inline-block;width:2px;height:1.15em;margin-bottom:-.2em;background:#17181a}
#arrow{position:absolute;left:465px;top:279px;font-size:24px;line-height:1;color:#1d4d57}
#download{position:absolute;left:48px;top:476px;padding:14px 24px;border-radius:9px;background:#1d4d57;color:#fff;font-size:17px;font-weight:600;transform-origin:center}
#picture{position:absolute;right:48px;top:44px;width:660px;height:507px;border-radius:14px;overflow:hidden;box-shadow:0 10px 28px rgba(20,22,26,.14)}
.layer{position:absolute;inset:0}
.layer svg{display:block;width:100%;height:100%}
#chips{position:absolute;right:48px;top:578px;display:flex;gap:4px}
.chip{position:relative;z-index:1;display:flex;align-items:center;gap:7px;padding:8px 13px;border-radius:99px;font-size:15px;color:#4b4e54;white-space:nowrap}
.chip i{width:15px;height:15px;border-radius:50%;border:1px solid rgba(23,24,26,.22)}
#pill{position:absolute;top:0;height:100%;border-radius:99px;background:rgba(23,24,26,.075)}
#count{position:absolute;left:822px;top:576px;padding:9px 20px;border-radius:99px;background:#17181a;color:#f4f3ef;font-size:17px;font-weight:600;white-space:nowrap;font-variant-numeric:tabular-nums}
.ripple{position:absolute;left:0;top:0;border-radius:50%;border:2px solid #1d4d57;background:rgba(29,77,87,.12)}
#toast{position:absolute;left:822px;top:62px;z-index:3;padding:10px 18px;border-radius:8px;background:#17181a;color:#f4f3ef;font-size:15px;font-weight:500;box-shadow:0 14px 40px rgba(15,18,22,.22)}
#cursor{position:absolute;left:0;top:0;width:26px;height:26px;margin:-3px 0 0 -4px;transform-origin:4px 3px}
</style>
<div id="stage"><div id="camera">
  <p id="typedLabel"></p><div id="typed"><span id="text"></span><span id="caret"></span></div>
  <span id="arrow">→</span>
  <div id="download"></div>
  <div id="picture"></div>
  <div id="chips"><span id="pill"></span></div>
  <div id="count"></div>
  <div id="toast"></div>
  <svg id="cursor" viewBox="0 0 24 24"><path d="M3 2l7 19 2.6-7.4L20 11z" fill="#17181a" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>
</div></div>
<script>
const S = ${JSON.stringify(script)};
const $ = (id) => document.getElementById(id);
const clamp = (x) => Math.min(1, Math.max(0, x));
const ease = (x) => { x = clamp(x); return x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2; };
const out = (x) => 1 - (1 - clamp(x)) ** 3;
const bounce = (x) => { x = clamp(x) - 1; return 1 + 2.7 * x ** 3 + 1.7 * x ** 2; };
const spring = (dt, depth) => (dt < 0 ? 1 : dt < 0.07 ? 1 - depth * dt / 0.07 : 1 - depth * Math.exp(-(dt - 0.07) * 6) * Math.cos((dt - 0.07) * 16));
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const mix = (x, y, k) => x.map((v, i) => v + (y[i] - v) * k);
const BG = rgb("#f4f3ef");
const TINT = 0.1;

$("typedLabel").textContent = S.texts.typed;
$("download").textContent = S.texts.download;
$("toast").textContent = S.texts.done;
S.styles.forEach((style, i) => {
  $("picture").insertAdjacentHTML("beforeend", '<div class="layer">' + style.svg + "</div>");
  if (i < S.chipCount) $("chips").insertAdjacentHTML("beforeend", '<span class="chip"><i style="background:' + style.swatch + '"></i>' + style.name + "</span>");
});
const layers = [...document.querySelectorAll(".layer")].map((el) => {
  const svg = el.querySelector("svg");
  const connectors = svg.querySelector('[data-layer="connectors"]');
  const paths = [...connectors.querySelectorAll("path")];
  const group = connectors.parentElement;
  const labels = [...group.children].filter((el) => el.tagName === "text")
    .map((text) => [text, text.previousElementSibling?.tagName === "rect" ? text.previousElementSibling : undefined]);
  const extras = [...group.children].filter((el) => el !== connectors && !el.dataset.node && !labels.flat().includes(el));
  const isTraced = paths.length === S.edgeCount && !paths.some((p) => p.getAttribute("stroke-dasharray"));
  if (isTraced) for (const p of paths) { p.setAttribute("pathLength", "1"); p.dataset.marker = p.getAttribute("marker-end") ?? ""; }
  const nodes = Object.fromEntries([...svg.querySelectorAll("[data-node]")].map((g) => [g.dataset.node, g]));
  for (const g of Object.values(nodes)) { g.style.transformBox = "fill-box"; g.style.transformOrigin = "center"; }
  return { el, heading: svg.querySelector('[data-layer="heading"]'), connectors, paths, labels, extras, nodes, isTraced };
});
const chips = [...document.querySelectorAll(".chip")];
const chipBox = (i) => ({ left: chips[i].offsetLeft, width: chips[i].offsetWidth });
const box = (el) => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };

const typedLines = S.steps.map((s) => s.line);
const chars = typedLines.join("\\n").length;
const perChar = Math.min(0.075, 4.6 / chars);
const TYPE_START = 1.0;
let clock = TYPE_START;
const lineEnds = typedLines.map((line) => { clock += line.length * perChar; const end = clock; clock += 0.2; return end; });
const charAt = (t) => {
  let shown = 0, at = TYPE_START;
  for (const [i, line] of typedLines.entries()) {
    const n = clamp((t - at) / (line.length * perChar)) * line.length;
    shown += Math.floor(n);
    if (n < line.length) return shown;
    at = lineEnds[i] + 0.2;
    if (t >= lineEnds[i]) shown += 1;
  }
  return shown;
};
const typed = lineEnds.at(-1);
const reveals = { heading: [], nodes: {}, edges: {} };
S.steps.forEach((step, i) => {
  if (step.heading) reveals.heading.push(lineEnds[i]);
  for (const id of step.nodes) reveals.nodes[id] = lineEnds[i];
  for (const e of step.edges) reveals.edges[e] = lineEnds[i] + 0.08;
});

const HOLDS = [1.5, 1.15, 0.85, 0.65, 0.5];
const FLASH = 0.2;
const pictureBox = $("picture").getBoundingClientRect();
const inPicture = (spot) => ({ x: spot.x - pictureBox.left, y: spot.y - pictureBox.top });
const countSpot = { x: pictureBox.left + pictureBox.width / 2, y: box($("count")).y };
const firstSwitch = typed + 0.9;
const switches = [];
for (let i = 1, at = firstSwitch; i < S.chipCount; at += HOLDS[i - 1], i++) {
  switches.push({ at, index: i, length: Math.min(0.6, HOLDS[i - 1] * 0.8), from: inPicture(box(chips[i])) });
}
const flashStart = switches.at(-1).at + HOLDS.at(-1);
for (let i = S.chipCount; i < S.styles.length; i++) {
  switches.push({ at: flashStart + (i - S.chipCount) * FLASH, index: i, length: FLASH * 0.85, from: inPicture(countSpot) });
}
const landed = switches.at(-1).at;
const downloadAt = landed + 1.4;
const resetAt = downloadAt + 2.0;
const END = resetAt + 0.9;

const typedSpot = () => { const r = $("typed").getBoundingClientRect(); return { x: r.left + 250, y: r.top + 210 }; };
const restSpot = { x: 1080, y: 650 };
const chipMoves = switches.filter((s) => s.index < S.chipCount).map((s, k) => {
  const length = k === 0 ? 0.6 : Math.min(0.45, HOLDS[k - 1] * 0.6);
  return { at: s.at - length, length, to: box(chips[s.index]), click: true };
});
const moves = [
  { at: 0.25, length: 0.45, to: typedSpot(), click: true },
  ...chipMoves,
  { at: landed + 0.45, length: downloadAt - landed - 0.45, to: box($("download")), click: true },
  { at: resetAt, length: 0.6, to: restSpot },
];
function cursorAt(t) {
  let from = restSpot, pressed = 0;
  for (const m of moves) {
    if (t < m.at) break;
    const p = ease((t - m.at) / m.length);
    from = { x: from.x + (m.to.x - from.x) * p, y: from.y + (m.to.y - from.y) * p };
    if (m.click) pressed = Math.max(pressed, 1 - Math.abs((t - m.at - m.length - 0.03) / 0.07));
  }
  return { ...from, pressed: clamp(pressed) };
}
const ripples = moves.filter((m) => m.click).map((m) => {
  const el = document.createElement("div");
  el.className = "ripple";
  $("camera").insertBefore(el, $("cursor"));
  return { el, at: m.at + m.length, spot: m.to };
});

const CENTRE = { x: 600, y: 338 }, TYPING = box($("typed")), PICTURE = { x: 760, y: 330 };
const shots = [
  { at: 0.3, zoom: 1, on: CENTRE },
  { at: 1.2, zoom: 1.04, on: TYPING },
  { at: typed + 0.3, zoom: 1.04, on: TYPING },
  { at: typed + 1.4, zoom: 1.03, on: PICTURE },
  { at: flashStart - 0.3, zoom: 1.03, on: PICTURE },
  { at: landed + 0.2, zoom: 1.05, on: PICTURE },
  { at: downloadAt - 0.75, zoom: 1.05, on: PICTURE },
  { at: downloadAt - 0.1, zoom: 1, on: CENTRE },
];
const framing = ({ zoom, on }) => [on.x * (1 - zoom), on.y * (1 - zoom), zoom];
function cameraAt(t) {
  const next = shots.findIndex((shot) => shot.at > t);
  if (next <= 0) return framing(shots.at(next === 0 ? 0 : -1));
  const [a, b] = [framing(shots[next - 1]), framing(shots[next])];
  const p = ease((t - shots[next - 1].at) / (shots[next].at - shots[next - 1].at));
  return a.map((v, i) => v + (b[i] - v) * p);
}

const reach = Math.hypot(pictureBox.width, pictureBox.height) + 90;
function styleAt(t) {
  if (t >= resetAt) return { current: 0, previous: S.styles.length - 1, wipe: ease((t - resetAt) / 0.7), isFade: true };
  let current = 0, previous = 0, wipe = 1, from;
  for (const s of switches) if (t >= s.at) { previous = current; current = s.index; wipe = out((t - s.at) / s.length); from = s.from; }
  return { current, previous, wipe, from, isFade: false };
}

function render(t) {
  t = ((t % END) + END) % END;
  const gone = ease((t - resetAt) / 0.45);
  const { current, previous, wipe, from, isFade } = styleAt(t);

  const [x, y, zoom] = cameraAt(t);
  $("camera").style.transform = "translate(" + x + "px," + y + "px) scale(" + zoom + ")";

  const text = typedLines.join("\\n").slice(0, charAt(t));
  $("text").textContent = text;
  $("text").style.opacity = String(1 - gone);
  const isTyping = t >= TYPE_START && t <= typed + 0.05;
  $("caret").style.opacity = t < 0.75 || t > typed + 0.6 ? "0" : isTyping || Math.floor(t * 2.2) % 2 === 0 ? "1" : "0";

  layers.forEach((layer, i) => {
    const isOn = i === current || (i === previous && wipe < 1);
    layer.el.style.display = isOn ? "" : "none";
    if (!isOn) return;
    layer.el.style.zIndex = i === current ? "2" : "1";
    const radius = wipe * reach;
    const mask = i === current && wipe < 1 && !isFade
      ? "radial-gradient(circle at " + from.x + "px " + from.y + "px, #000 " + (radius - 90) + "px, transparent " + radius + "px)"
      : "";
    layer.el.style.webkitMaskImage = layer.el.style.maskImage = mask;
    layer.el.style.opacity = i === current && isFade ? String(wipe) : "1";
    const shown = (at) => clamp((t - at) / 0.32) * (1 - gone);
    if (layer.heading) layer.heading.style.opacity = String(Math.min(...reveals.heading.map(shown), 1));
    for (const [id, g] of Object.entries(layer.nodes)) {
      const p = clamp((t - (reveals.nodes[id] ?? Infinity)) / 0.42);
      g.style.opacity = String(clamp(p * 2.5) * (1 - gone));
      g.style.transform = "scale(" + (0.5 + 0.5 * bounce(p)) + ")";
    }
    let labelIndex = 0;
    for (let e = 0; e < S.edgeCount; e++) {
      const at = reveals.edges[e] ?? Infinity;
      const p = clamp((t - at) / 0.4);
      const label = S.labelled.includes(e) ? layer.labels[labelIndex++] : undefined;
      for (const part of label ?? []) if (part) part.style.opacity = String(shown(at + 0.25));
      if (layer.extras.length === S.edgeCount) layer.extras[e].style.opacity = String(shown(at + 0.3));
      if (!layer.isTraced) continue;
      const path = layer.paths[e];
      path.style.strokeDasharray = "1 1";
      path.style.strokeDashoffset = String(1 - out(p));
      path.style.opacity = p > 0 ? String(1 - gone) : "0";
      if (p >= 1 && path.dataset.marker) path.setAttribute("marker-end", path.dataset.marker); else path.removeAttribute("marker-end");
    }
    if (layer.extras.length !== S.edgeCount) for (const el of layer.extras) el.style.opacity = String(shown(typed));
    if (!layer.isTraced) layer.connectors.style.opacity = String(Math.max(0, ...Object.values(reveals.edges).map(shown)));
  });

  const chipSwitch = [...switches].reverse().find((s) => s.index < S.chipCount && t >= s.at);
  const onChip = t >= resetAt || !chipSwitch ? 0 : chipSwitch.index;
  const wasChip = onChip === 0 ? 0 : onChip - 1;
  const slide = chipSwitch && onChip ? bounce((t - chipSwitch.at) / Math.min(0.45, chipSwitch.length)) : 1;
  const [a, b] = [chipBox(wasChip), chipBox(onChip)];
  $("pill").style.left = a.left + (b.left - a.left) * slide + "px";
  $("pill").style.width = a.width + (b.width - a.width) * slide + "px";
  chips.forEach((chip, i) => {
    const isActive = i === (slide > 0.5 ? onChip : wasChip);
    chip.style.color = isActive ? "#17181a" : "#4b4e54";
    chip.style.fontWeight = isActive ? "600" : "400";
    const click = switches.find((s) => s.index === i);
    chip.style.transform = "scale(" + (click ? spring(t - click.at, 0.07) : 1) + ")";
  });
  const back = clamp((t - resetAt - 0.25) / 0.35);
  const away = clamp((t - resetAt) / 0.25);
  const leaving = clamp((t - flashStart + 0.3) / 0.2);
  $("chips").style.opacity = String(Math.max(1 - leaving, back));
  $("chips").style.transform = "translateY(" + 10 * leaving * (1 - back) + "px)";
  const arriving = clamp((t - flashStart + 0.08) / 0.3);
  $("count").style.opacity = String(clamp(arriving * 3) * (1 - away));
  const counted = Math.round(S.chipCount + (S.total - S.chipCount) * ease((t - flashStart) / (landed - flashStart)));
  $("count").textContent = S.texts.count.replace("{0}", String(counted));
  const pop = t < landed ? 1 : 1 + 0.16 * Math.exp(-(t - landed) * 5) * Math.sin((t - landed) * 14);
  $("count").style.transform = "translateX(-50%) scale(" + (0.6 + 0.4 * bounce(arriving)) * pop + ")";

  const tinted = (i) => mix(BG, rgb(S.styles[i].wall), TINT);
  $("stage").style.background = "rgb(" + mix(tinted(previous), tinted(current), wipe).map(Math.round) + ")";

  $("download").style.transform = "scale(" + spring(t - downloadAt, 0.08) + ")";
  const lift = clamp((t - downloadAt - 0.1) / 0.25) - clamp((t - downloadAt - 0.6) / 0.5);
  $("picture").style.transform = "translateY(" + (-6 * ease(lift)) + "px)";
  $("picture").style.boxShadow = "0 " + (10 + 10 * lift) + "px " + (28 + 18 * lift) + "px rgba(20,22,26," + (0.14 + 0.08 * lift) + ")";
  const toast = clamp((t - downloadAt - 0.15) / 0.2) - clamp((t - downloadAt - 1.75) / 0.25);
  $("toast").style.opacity = String(toast);
  $("toast").style.transform = "translate(-50%," + (-10 * (1 - bounce(toast))) + "px)";

  for (const r of ripples) {
    const p = (t - r.at) / 0.5;
    r.el.style.display = p >= 0 && p <= 1 ? "" : "none";
    const size = 10 + 44 * out(p);
    r.el.style.width = r.el.style.height = size + "px";
    r.el.style.transform = "translate(" + (r.spot.x - size / 2) + "px," + (r.spot.y - size / 2) + "px)";
    r.el.style.opacity = String(0.55 * (1 - p));
  }

  const c = cursorAt(t);
  $("cursor").style.transform = "translate(" + c.x + "px," + c.y + "px) scale(" + (1 - 0.18 * c.pressed) + ")";
}
window.END = END;
window.MARKS = { typed, styles: firstSwitch, flash: flashStart, download: downloadAt, reset: resetAt };
window.render = render;
</script>`;

const { chromium } = createRequire(new URL("../site/package.json", import.meta.url))("playwright");
const browser = await chromium.launch();
mkdirSync(out, { recursive: true });
for (const lang of LANGS) {
  const tab = await browser.newPage({ viewport: STAGE, deviceScaleFactor: 2 });
  await tab.setContent(page(scriptOf(lang)), { waitUntil: "networkidle" });
  await tab.evaluate(() => document.fonts.ready);
  const end = await tab.evaluate(() => window.END);
  if (stills) {
    console.log(`demo.${lang}:`, Object.entries(await tab.evaluate(() => window.MARKS)).map(([name, at]) => `${name} ${at.toFixed(2)} s`).join(", "), `, end ${end.toFixed(2)} s`);
    for (const at of stills) {
      await tab.evaluate((t) => window.render(t), at);
      await tab.screenshot({ path: join(out, `demo.${lang}.${at}s.png`) });
    }
    continue;
  }
  const frames = mkdtempSync(join(tmpdir(), "demo-"));
  const count = Math.round(end * FPS);
  for (let i = 0; i < count; i++) {
    await tab.evaluate((t) => window.render(t), i / FPS);
    await tab.screenshot({ path: join(frames, `${String(i).padStart(4, "0")}.png`) });
  }
  const encode = (height, ...more) => {
    const scale = `scale=${STAGE.width}:${height}:flags=lanczos`;
    const result = spawnSync("ffmpeg", ["-v", "error", "-y", "-framerate", String(FPS), "-i", join(frames, "%04d.png"), "-vf", scale, ...more], { stdio: "inherit" });
    if (result.status !== 0) stop("ffmpeg could not make the animation.");
  };
  encode(STAGE.height, "-c:v", "libwebp_anim", "-quality", "90", "-compression_level", "6", "-loop", "0", join(out, `demo.${lang}.webp`));
  if (args.includes("--mp4")) encode(-2, "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "18", "-movflags", "+faststart", join(out, `demo.${lang}.mp4`));
  rmSync(frames, { recursive: true });
  console.log(`demo.${lang}: ${count} frames, ${end.toFixed(1)} s`);
}
await browser.close();
