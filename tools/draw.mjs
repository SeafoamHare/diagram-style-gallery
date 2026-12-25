#!/usr/bin/env node
/* Draws Mermaid flowcharts and plain steps in a gallery style, exactly as the website does.
   No browser and no dependencies; needs Node 20+. Run it with --help for the options. */
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { basename, dirname, extname, join, relative } from "node:path";
import { parseArgs } from "node:util";

const chinese = /^zh/i.test(process.env.LC_ALL || process.env.LC_MESSAGES || process.env.LANG || "");
const say = (zh, en) => (chinese ? zh : en);

// The page's own files, in the order index.html loads them.
globalThis.window = globalThis;
globalThis.location = new URL(`https://seafoamhare.github.io/diagram-style-gallery/?lang=${chinese ? "zh" : "en"}`);
for (const file of ["i18n", "catalog", "flow-layout", "templates", "draw", "share"]) await import(`../${file}.js`);
const { DiagramEngine: Engine, DrawKit: Draw, ShareKit: Share, I18N: { t } } = globalThis;
const STYLES = globalThis.DIAGRAM_GALLERY_CATALOG.styles.filter((s) => !Draw.NOT_FOR_PICTURES.includes(s.id));
const nameOf = (s) => (chinese ? s.name : s.enName);

const HELP = say(`用法：node tools/draw.mjs <檔案或資料夾…> [選項]

  把 Mermaid flowchart（.mmd、.mermaid）或純文字步驟（.txt）畫成 SVG，放在原始檔旁邊。
  資料夾會連同子資料夾一起找 .mmd 和 .mermaid。用 - 代表從標準輸入讀取，SVG 會寫到標準輸出。

  -s, --style <風格>   風格代號（預設 ${Draw.DEFAULT_STYLE}）、網站複製出來的配方檔 .json，或網站的分享連結
  -c, --color <色碼>   換成你的主色，例如 00857c
  -o, --out <資料夾>   SVG 改放到這個資料夾
      --link           一併列出可在網站上手動調整的連結（圖的內容就在連結裡）
      --check          不寫檔，只檢查 SVG 是不是最新的
      --json           用 JSON 回報結果
      --list           列出所有風格
  -h, --help           顯示這份說明

  結束代碼：0 成功，1 有圖畫不出來或不是最新，2 指令寫錯`, `Usage: node tools/draw.mjs <files or folders...> [options]

  Draws Mermaid flowcharts (.mmd, .mermaid) and plain steps (.txt) as SVG files next to their sources.
  Folders are searched for .mmd and .mermaid files, subfolders included. Use - to read from standard
  input and write the SVG to standard output.

  -s, --style <style>  a style id (default ${Draw.DEFAULT_STYLE}), a recipe .json copied from the site, or a share link
  -c, --color <hex>    your main colour, such as 00857c
  -o, --out <folder>   put the SVG files in this folder instead
      --link           also print links for changing each diagram by hand (the link contains the diagram)
      --check          write nothing, only check that the SVG files are up to date
      --json           report as JSON
      --list           list all styles
  -h, --help           show this text

  Exit code: 0 done, 1 a diagram failed or is out of date, 2 wrong usage`);

class UsageError extends Error {}
const wrong = (zh, en) => { throw new UsageError(say(zh, en)); };

/* ---- Style ---- */
function readStyle(value) {
  const BASE = Draw.PRESET_RECIPES["concrete-fluted"];
  const link = value.match(/#r\/([\w-]+)/);
  if (link) {
    const shared = Share.decodeRecipe(link[1], BASE);
    return shared || wrong("這個分享連結讀不出來，可能沒有複製完整", "This share link cannot be read; it may be incomplete");
  }
  if (/\.json$/i.test(value)) {
    let raw;
    try { raw = JSON.parse(readFileSync(value, "utf8")); } catch (err) { wrong(`讀不了 ${value}：${err.message}`, `Cannot read ${value}: ${err.message}`); }
    const given = (raw && raw.recipe) || raw;
    if (!given || !given.wallColor || !given.inkColor) wrong(`${value} 不是風格配方`, `${value} is not a style recipe`);
    const { recipe, invalid } = Engine.sanitizeRecipe(given, BASE);
    if (invalid.length) wrong(`${value} 有無效的欄位：${invalid.join("、")}`, `${value} has invalid fields: ${invalid.join(", ")}`);
    return { name: String(raw.name || ""), recipe };
  }
  const meta = STYLES.find((s) => s.id === value);
  if (meta) return { name: nameOf(meta), recipe: Draw.recipeOf(meta.id, meta) };
  const near = STYLES.map((s) => s.id).filter((id) => value && (id.includes(value) || value.includes(id)));
  return wrong(
    `沒有「${value}」這套風格。${near.length ? `是不是 ${near.join("、")}？` : ""}用 --list 看全部`,
    `There is no style "${value}". ${near.length ? `Did you mean ${near.join(", ")}? ` : ""}Use --list to see them all`,
  );
}

/* ---- Files ---- */
const MERMAID = /\.(?:mmd|mermaid)$/i;
function findSources(folder) {
  return readdirSync(folder, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1)).flatMap((entry) => {
    const path = join(folder, entry.name);
    if (entry.isDirectory()) return /^\.|^node_modules$/.test(entry.name) ? [] : findSources(path);
    return MERMAID.test(entry.name) ? [path] : [];
  });
}

function collect(args, out) {
  const jobs = [];
  for (const arg of args) {
    if (!existsSync(arg)) wrong(`找不到 ${arg}`, `${arg} does not exist`);
    const folder = statSync(arg).isDirectory();
    const files = folder ? findSources(arg) : [arg];
    if (!files.length) wrong(`${arg} 裡沒有 .mmd 或 .mermaid 檔`, `There are no .mmd or .mermaid files in ${arg}`);
    for (const file of files) {
      if (/\.(?:md|markdown|svg)$/i.test(file)) wrong(`${file}：請把每張圖各存成一個 .mmd 檔`, `${file}: save each diagram in a .mmd file of its own`);
      const target = out === undefined ? file : join(out, folder ? relative(arg, file) : basename(file));
      jobs.push({ file, folder, target: target.slice(0, target.length - extname(target).length) + ".svg" });
    }
  }
  const unique = jobs.filter((job, i) => jobs.findIndex((o) => o.file === job.file && o.target === job.target) === i);
  for (const job of unique) {
    const twin = unique.find((o) => o !== job && o.target === job.target);
    if (twin) wrong(`${job.file} 和 ${twin.file} 會寫到同一個檔案 ${job.target}`, `${job.file} and ${twin.file} would both be written to ${job.target}`);
  }
  return unique;
}

/* ---- Drawing ---- */
function draw(source, name, style, mermaidOnly) {
  const fail = ({ line, code, detail }) => ({ error: { line, code, message: t(Draw.PARSE_ERRORS[code], detail) } });
  const res = Draw.planOf(source);
  if (!res.ok) return fail(res.error);
  const { graph, plan } = res;
  if (mermaidOnly && !/^\s*(?:flowchart(?:-elk)?|graph)\b/m.test(source)) {
    return { error: { line: 1, code: "noheader", message: say("沒有 flowchart 開頭。純文字步驟請存成 .txt", "does not start with flowchart. Save plain steps as .txt") } };
  }
  const markup = Engine.renderDiagramSVG("mine", style.recipe, Draw.idPrefix(name, style.recipe), { plan, title: graph.title || "", heading: true });
  const { text, w, h } = Draw.standaloneSVG(markup);
  return { svg: text, boxes: graph.nodes.length, links: graph.edges.length, width: w, height: h, ignoredLines: graph.ignored || 0, skippedLines: graph.skipped || 0 };
}

function editLink(source, style) {
  if (source.length > Share.MAX_SOURCE) return null;
  return `${Share.SITE}#r/${Share.encodeRecipe({ name: style.name, diagram: "mine", recipe: style.recipe, mine: { source, title: "" } })}`;
}

function run({ file, folder, target }, style, options) {
  const source = readFileSync(file, "utf8").replace(/^\ufeff/, "");
  const { svg, error, ...facts } = draw(source, basename(target, ".svg"), style, MERMAID.test(file));
  if (error) {
    // A folder may well hold sequence diagrams and others for a different tool.
    return { source: file, status: folder && error.code === "unsupported" ? "skipped" : "error", error };
  }
  const result = { source: file, output: target, status: "", ...facts, ...(options.link && { edit: editLink(source, style) }) };
  const old = existsSync(target) ? readFileSync(target, "utf8").replace(/\r\n/g, "\n") : null;
  if (old !== null && !old.includes('id="dsg-')) {
    const message = say(`${target} 已存在，而且不是這個工具產生的。請先移走，或用 --out 換個資料夾`, `${target} exists and was not made by this tool. Move it away first, or use --out`);
    return { ...result, status: "error", error: { line: 0, code: "exists", message } };
  }
  if (old === svg) return { ...result, status: "unchanged" };
  if (options.check) return { ...result, status: "stale" };
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, svg);
  return { ...result, status: "written" };
}

function report(r) {
  const at = r.error && r.error.line ? `${r.source}:${r.error.line}` : r.source;
  if (r.status === "error") return console.error(`✗ ${at}: ${r.error.message}`);
  if (r.status === "skipped") return console.log(`– ${at}: ${say("略過，", "skipped, ")}${r.error.message}`);
  const state = { written: "", unchanged: say("（沒有變動）", " (unchanged)"), stale: say("（不是最新）", " (out of date)") }[r.status];
  console.log(`${r.status === "stale" ? "✗" : "✓"} ${r.output}${state}  ${say(`${r.boxes} 個方塊、${r.links} 條線`, `${r.boxes} boxes, ${r.links} links`)}, ${r.width}×${r.height}`);
  if (r.ignoredLines) console.log(say(`    略過 ${r.ignoredLines} 行樣式設定，外觀由風格決定`, `    styling lines ignored: ${r.ignoredLines} (the style decides the look)`));
  if (r.skippedLines) console.log(say(`    略過 ${r.skippedLines} 行不像步驟的文字`, `    lines left out because they are not steps: ${r.skippedLines}`));
  if (r.edit) console.log(`    ${r.edit}`);
  if (r.edit === null) console.log(say("    圖太大，連結放不下", "    too large for a link"));
}

function main() {
  let args;
  try {
    args = parseArgs({
      allowPositionals: true,
      options: {
        style: { type: "string", short: "s", default: Draw.DEFAULT_STYLE }, color: { type: "string", short: "c" }, out: { type: "string", short: "o" },
        link: { type: "boolean" }, check: { type: "boolean" }, json: { type: "boolean" }, list: { type: "boolean" }, help: { type: "boolean", short: "h" },
      },
    });
  } catch (err) { throw new UsageError(err.message); }
  const { values: options, positionals: inputs } = args;
  if (options.help) return console.log(HELP);
  if (options.list) {
    const list = STYLES.map((s) => ({ id: s.id, mode: s.mode, name: nameOf(s) }));
    if (options.json) return console.log(JSON.stringify(list, null, 2));
    return list.forEach((s) => console.log(`${s.id.padEnd(18)}${s.mode.padEnd(7)}${s.name}`));
  }
  if (!inputs.length) throw new UsageError(HELP);

  const style = readStyle(options.style);
  if (options.color !== undefined) {
    if (!/^#?[\da-f]{6}$/i.test(options.color)) wrong(`色碼要像 00857c 這樣的六位數，收到的是「${options.color}」`, `A colour is six digits such as 00857c, not "${options.color}"`);
    const hex = `#${options.color.replace("#", "").toLowerCase()}`;
    style.recipe = Draw.withMainColor(style.recipe, hex);
    const used = style.recipe.accentColor.toLowerCase();
    if (used !== hex) console.error(say(`注意：${hex} 在這個底色上看不清楚，改用 ${used}`, `Note: ${hex} is hard to see on this background, so ${used} is used`));
  }

  if (inputs.includes("-")) {
    if (inputs.length > 1 || options.out !== undefined || options.check) wrong("- 只能單獨使用，不能搭配其他檔案、--out 或 --check", "- cannot be combined with other files, --out or --check");
    const source = readFileSync(0, "utf8");
    const { svg, error, ...facts } = draw(source, "stdin", style, false);
    if (error) process.exitCode = 1;
    if (options.json) console.log(JSON.stringify(error ? { ok: false, error } : { ok: true, ...facts, ...(options.link && { edit: editLink(source, style) }), svg }, null, 2));
    else if (error) report({ source: "-", status: "error", error });
    else {
      process.stdout.write(svg);
      if (options.link) console.error(editLink(source, style) || say("圖太大，連結放不下", "too large for a link"));
    }
    return;
  }

  const results = collect(inputs, options.out).map((job) => run(job, style, options));
  const bad = results.filter((r) => r.status === "error" || r.status === "stale");
  if (bad.length) process.exitCode = 1;
  if (options.json) console.log(JSON.stringify({ ok: !bad.length, results }, null, 2));
  else {
    results.forEach(report);
    if (bad.some((r) => r.status === "stale")) console.log(say("拿掉 --check 再執行一次就會更新", "Run the same command without --check to update them"));
  }
}

try {
  main();
} catch (err) {
  if (!(err instanceof UsageError)) throw err;
  console.error(err.message);
  process.exitCode = 2;
}
