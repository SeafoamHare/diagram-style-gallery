#!/usr/bin/env node
/* Draws Mermaid diagrams and plain steps in a gallery style, exactly as the website does.
   No browser and no dependencies; needs Node 20+. Run it with --help for the options. */
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { basename, dirname, extname, join, relative } from "node:path";
import { parseArgs } from "node:util";

const chinese = /^zh/i.test(process.env.LC_ALL || process.env.LC_MESSAGES || process.env.LANG || "");
const say = (zh, en) => (chinese ? zh : en);

// The page's own files, in the order index.html loads them.
globalThis.window = globalThis;
globalThis.location = new URL(`https://seafoamhare.github.io/diagram-style-gallery/?lang=${chinese ? "zh" : "en"}`);
for (const file of ["i18n", "catalog", "flow-layout", "other-diagrams", "templates", "draw", "share"]) await import(`../${file}.js`);
const { DiagramEngine: Engine, DrawKit: Draw, ShareKit: Share, I18N: { t } } = globalThis;
const { styles: BUILT_IN, community = [] } = globalThis.DIAGRAM_GALLERY_CATALOG;
const STYLES = [
  ...BUILT_IN.filter((s) => !Draw.NOT_FOR_PICTURES.includes(s.id)).map((s) => ({ id: s.id, mode: s.mode, name: say(s.name, s.enName) })),
  ...community.map((s) => ({ id: s.id, mode: Engine.isDarkHex(s.recipe.wallColor) ? "dark" : "light", name: s.author ? `${s.name} (@${s.author})` : s.name })),
];

const HELP = say(`用法：node tools/draw.mjs <檔案或資料夾…> [選項]

  把 Mermaid 流程圖、時序圖、狀態圖（.mmd、.mermaid）或純文字步驟（.txt）畫成 SVG，放在原始檔旁邊。
  指定 .md 檔時，裡面每一段 \`\`\`mermaid 各畫成一張：README.md 會產生 README-1.svg、README-2.svg。
  資料夾會連同子資料夾一起找 .mmd 和 .mermaid。用 - 代表從標準輸入讀取，SVG 會寫到標準輸出。

  -s, --style <風格>   風格代號（預設 ${Draw.DEFAULT_STYLE}）、網站複製出來的配方檔 .json，或網站的分享連結
  -d, --dark <風格>    另外用這套深色風格畫一份 <檔名>-dark.svg，並列出隨讀者明暗模式切換的 HTML
  -c, --color <色碼>   換成你的主色，例如 00857c
  -p, --page <版面>    排成一頁的形狀，太長會自動折成幾欄：${Object.keys(Draw.PAPERS).join("、")}
  -o, --out <資料夾>   SVG 改放到這個資料夾
      --link           一併列出可在網站上手動調整的連結（圖的內容就在連結裡）
      --write          只用在 .md：把每段 \`\`\`mermaid 換成畫好的圖，原始碼收在圖的下面，點圖可以打開來改。
                       之後改了原始碼，再執行一次就會更新，圖的檔名不會變
      --check          不寫檔，只檢查 SVG 是不是最新的（加上 --write 時也檢查 .md）
      --json           用 JSON 回報結果
      --list           列出所有風格
  -h, --help           顯示這份說明

  結束代碼：0 成功，1 有圖畫不出來或不是最新，2 指令寫錯`, `Usage: node tools/draw.mjs <files or folders...> [options]

  Draws Mermaid flowcharts, sequence and state diagrams (.mmd, .mermaid) and plain steps (.txt) as SVG
  files next to their sources. In a .md file named directly, every \`\`\`mermaid block becomes a picture:
  README.md gives README-1.svg, README-2.svg and so on. Folders are searched for .mmd and .mermaid
  files, subfolders included. Use - to read from standard input and write the SVG to standard output.

  -s, --style <style>  a style id (default ${Draw.DEFAULT_STYLE}), a recipe .json copied from the site, or a share link
  -d, --dark <style>   also draw <name>-dark.svg in this style, and print the HTML that shows
                       each reader the one for their light or dark mode
  -c, --color <hex>    your main colour, such as 00857c
  -p, --page <shape>   fill a page of this shape, folding long diagrams into columns:
                       ${Object.keys(Draw.PAPERS).join(", ")}
  -o, --out <folder>   put the SVG files in this folder instead
      --link           also print links for changing each diagram by hand (the link contains the diagram)
      --write          for .md files: put each picture where its \`\`\`mermaid block is and fold the source away
                       under it. The picture links to a copy the reader can change. Run it again after
                       changing a source; file names stay the same
      --check          write nothing, only check that the SVG files are up to date (with --write, the .md too)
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
  const known = Draw.styleById(value, chinese ? "zh" : "en");
  if (known) return known;
  const near = STYLES.map((s) => s.id).filter((id) => value && (id.includes(value) || value.includes(id)));
  return wrong(
    `沒有「${value}」這套風格。${near.length ? `是不是 ${near.join("、")}？` : ""}用 --list 看全部`,
    `There is no style "${value}". ${near.length ? `Did you mean ${near.join(", ")}? ` : ""}Use --list to see them all`,
  );
}

/* ---- Files ---- */
const MERMAID = /\.(?:mmd|mermaid)$/i;
const MARKDOWN = /\.(?:md|markdown)$/i;
/* `line`: how many lines of the document come before the block, so messages can name the right one.
   `name`: what --write called it, so its picture keeps its file when blocks are added, moved or removed.
   `from`, `to`: the part of the document that --write replaces. */
function mermaidBlocks(text) {
  const written = [...text.matchAll(/^[ \t]*<!-- diagram ([^\s>]+) -->\r?\n[\s\S]*?^[ \t]*<!-- \/diagram -->/gm)].map((m) => ({ name: m[1], from: m.index, to: m.index + m[0].length }));
  return [...text.matchAll(/^([ \t]*)(`{3,}|~{3,})[ \t]*mermaid\b.*\r?\n([\s\S]*?)^[ \t]*\2[ \t]*$/gm)].map((m) => ({
    source: m[3].replace(new RegExp(`^${m[1]}`, "gm"), ""),
    line: text.slice(0, m.index).split("\n").length,
    fence: m[0],
    indent: m[1],
    ...(written.find((w) => m.index > w.from && m.index < w.to) || { name: "", from: m.index, to: m.index + m[0].length }),
  }));
}
// Named after its title, or numbered. Names already in use are left alone.
function nameBlocks(blocks) {
  const taken = new Set(blocks.map((b) => b.name).filter(Boolean));
  blocks.forEach((b, i) => {
    if (b.name) return;
    const res = Draw.planOf(b.source);
    const title = ((res.ok && res.graph.title) || "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-+|-+$/g, "").slice(0, 40);
    let name = title || String(i + 1);
    for (let k = 2; taken.has(name); k++) name = title ? `${title}-${k}` : String(i + k);
    taken.add(name);
    b.name = name;
  });
}
function findSources(folder) {
  return readdirSync(folder, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1)).flatMap((entry) => {
    const path = join(folder, entry.name);
    if (entry.isDirectory()) return /^\.|^node_modules$/.test(entry.name) ? [] : findSources(path);
    return MERMAID.test(entry.name) ? [path] : [];
  });
}

function collect(args, { out, write }) {
  const jobs = [];
  for (const arg of args) {
    if (!existsSync(arg)) wrong(`找不到 ${arg}`, `${arg} does not exist`);
    const folder = statSync(arg).isDirectory();
    const files = folder ? findSources(arg) : [arg];
    if (!files.length) wrong(`${arg} 裡沒有 .mmd 或 .mermaid 檔`, `There are no .mmd or .mermaid files in ${arg}`);
    for (const file of files) {
      if (/\.svg$/i.test(file)) wrong(`${file} 已經是圖了，請指定原始檔`, `${file} is a picture already; name its source`);
      const path = out === undefined ? file : join(out, folder ? relative(arg, file) : basename(file));
      const target = path.slice(0, path.length - extname(path).length);
      const text = readFileSync(file, "utf8").replace(/^\ufeff/, "");
      if (!MARKDOWN.test(file)) { jobs.push({ file, target, source: text, line: 0, lenient: folder, mermaid: MERMAID.test(file) }); continue; }
      const blocks = mermaidBlocks(text);
      if (write) nameBlocks(blocks);
      if (!blocks.length) wrong(`${file} 裡沒有 \`\`\`mermaid 區塊`, `There are no \`\`\`mermaid blocks in ${file}`);
      blocks.forEach((b, i) => jobs.push({ file, target: `${target}-${b.name || i + 1}`, ...b, lenient: true, mermaid: true, embed: true }));
    }
  }
  return jobs.filter((job, i) => jobs.findIndex((o) => o.file === job.file && o.target === job.target) === i);
}

// One picture per job and style; no two may end up in the same file.
function pictures(jobs, styles) {
  const unique = jobs.flatMap((job) => styles.map(({ style, suffix }) => ({ ...job, style, suffix, target: `${job.target}${suffix}.svg` })));
  for (const job of unique) {
    const twin = unique.find((o) => o !== job && o.target === job.target);
    if (twin) wrong(`${job.file} 和 ${twin.file} 會寫到同一個檔案 ${job.target}`, `${job.file} and ${twin.file} would both be written to ${job.target}`);
  }
  return unique;
}

/* ---- Drawing ---- */
function draw(source, name, style, mermaidOnly, paper) {
  const fail = ({ line, code, detail }) => ({ error: { line, code, message: t(Draw.PARSE_ERRORS[code], detail) } });
  const res = Draw.planOf(source, { paper });
  if (!res.ok) return fail(res.error);
  const { graph, plan } = res;
  if (mermaidOnly && !globalThis.FlowLayout.isWholeDiagram(source)) {
    return { error: { line: 1, code: "noheader", message: say("沒有 flowchart 開頭。純文字步驟請存成 .txt", "does not start with flowchart. Save plain steps as .txt") } };
  }
  const markup = Engine.renderDiagramSVG("mine", style.recipe, Draw.idPrefix(name, style.recipe), { plan, title: graph.title || "" });
  const { text, w, h } = Draw.standaloneSVG(markup);
  return { svg: text, title: graph.title || "", boxes: graph.nodes.length, links: graph.edges.length, width: w, height: h, ignoredLines: graph.ignored || 0, skippedLines: graph.skipped || 0 };
}

function editLink(source, style, paper) {
  if (source.length > Share.MAX_SOURCE) return null;
  return `${Share.SITE}#r/${Share.encodeRecipe({ name: style.name, diagram: "mine", recipe: style.recipe, mine: { source, title: "", paper } })}`;
}

function run({ file, target, source, line, lenient, mermaid, style }, options) {
  const { svg, error, ...facts } = draw(source, basename(target, ".svg"), style, mermaid, options.page);
  if (error) {
    if (error.line) error.line += line;
    // A folder or document may well hold class diagrams and others for a different tool.
    return { source: file, status: lenient && error.code === "unsupported" ? "skipped" : "error", error };
  }
  const result = { source: file, output: target, status: "", ...facts, ...(options.link && { edit: editLink(source, style, options.page) }) };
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

/* ---- Pictures inside a document ---- */
// Short where the style has a name; a changed style travels as a recipe. Brackets would end a Markdown link.
function readerLink(source, style, paper) {
  const plain = style.baseId && !style.recoloured ? `${Share.SITE}#draw/${style.baseId}${paper ? `@${paper}` : ""}/${encodeURIComponent(source.trim())}` : editLink(source, style, paper);
  return plain && plain.length < 8000 ? plain.replace(/\(/g, "%28").replace(/\)/g, "%29") : "";
}
// The document with every block replaced by its picture and the folded source.
function withPictures(text, parts, paper) {
  let out = "";
  let from = 0;
  for (const { job, light, dark } of parts) {
    const link = readerLink(job.source, job.style, paper);
    const picture = embedHTML(light, dark);
    const summary = /[\u4e00-\u9fff]/.test(job.source) ? "圖的文字" : "Diagram source";
    const block = [
      `<!-- diagram ${job.name} -->`,
      !link ? picture : dark ? `<a href="${link}">\n${picture}\n</a>` : `[${picture}](${link})`,
      "", "<details>", `<summary>${summary}</summary>`, "",
      job.fence.replace(/\r\n/g, "\n").replace(new RegExp(`^${job.indent}`, "gm"), ""),
      "", "</details>", "<!-- /diagram -->",
    ].join("\n").replace(/^(?=.)/gm, job.indent);
    out += text.slice(from, job.from) + (text.includes("\r\n") ? block.replace(/\n/g, "\r\n") : block);
    from = job.to;
  }
  return out + text.slice(from);
}

// What to paste into a README: the picture, or the pair that follows the reader's light or dark mode.
function embedHTML(light, dark) {
  const near = (path) => relative(dirname(light.source), path).replace(/\\/g, "/");
  const alt = (light.title || basename(light.output, ".svg")).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
  if (!dark) return `![${light.title || basename(light.output, ".svg")}](${encodeURI(near(light.output))})`;
  return `<picture>\n  <source media="(prefers-color-scheme: dark)" srcset="${encodeURI(near(dark.output))}">\n  <img alt="${alt}" src="${encodeURI(near(light.output))}">\n</picture>`;
}

function report(r) {
  const at = r.error && r.error.line ? `${r.source}:${r.error.line}` : r.source;
  if (r.status === "error") return console.error(`✗ ${at}: ${r.error.message}`);
  if (r.status === "skipped") return console.log(`– ${at}: ${say("略過，", "skipped, ")}${r.error.message}`);
  const state = { written: "", unchanged: say("（沒有變動）", " (unchanged)"), stale: say("（不是最新）", " (out of date)") }[r.status];
  if (r.pictures !== undefined) return console.log(`${r.status === "stale" ? "✗" : "✓"} ${r.output}${state}  ${say(`${r.pictures} 張圖`, `${r.pictures} pictures`)}`);
  console.log(`${r.status === "stale" ? "✗" : "✓"} ${r.output}${state}  ${say(`${r.boxes} 個方塊、${r.links} 條線`, `${r.boxes} boxes, ${r.links} links`)}, ${r.width}×${r.height}`);
  if (r.ignoredLines) console.log(say(`    略過 ${r.ignoredLines} 行樣式設定，外觀由風格決定`, `    styling lines ignored: ${r.ignoredLines} (the style decides the look)`));
  if (r.skippedLines) console.log(say(`    略過 ${r.skippedLines} 行不像步驟的文字`, `    lines left out because they are not steps: ${r.skippedLines}`));
  if (r.edit) console.log(`    ${r.edit}`);
  if (r.edit === null) console.log(say("    圖太大，連結放不下", "    too large for a link"));
  if (r.embed) console.log(r.embed.replace(/^/gm, "    "));
}

function main() {
  let args;
  try {
    args = parseArgs({
      allowPositionals: true,
      options: {
        style: { type: "string", short: "s", default: Draw.DEFAULT_STYLE }, dark: { type: "string", short: "d" }, color: { type: "string", short: "c" }, out: { type: "string", short: "o" }, page: { type: "string", short: "p" },
        link: { type: "boolean" }, write: { type: "boolean" }, check: { type: "boolean" }, json: { type: "boolean" }, list: { type: "boolean" }, help: { type: "boolean", short: "h" },
      },
    });
  } catch (err) { throw new UsageError(err.message); }
  const { values: options, positionals: inputs } = args;
  if (options.help) return console.log(HELP);
  if (options.list) {
    if (options.json) return console.log(JSON.stringify(STYLES, null, 2));
    return STYLES.forEach((s) => console.log(`${s.id.padEnd(18)}${s.mode.padEnd(7)}${s.name}`));
  }
  if (!inputs.length) throw new UsageError(HELP);

  if (options.page !== undefined && !Object.hasOwn(Draw.PAPERS, options.page)) wrong(`沒有「${options.page}」這種版面，可以用 ${Object.keys(Draw.PAPERS).join("、")}`, `There is no page shape "${options.page}". Use ${Object.keys(Draw.PAPERS).join(", ")}`);
  const style = readStyle(options.style);
  const styles = [{ style, suffix: "" }, ...(options.dark !== undefined ? [{ style: readStyle(options.dark), suffix: "-dark" }] : [])];
  if (options.color !== undefined) {
    if (!/^#?[\da-f]{6}$/i.test(options.color)) wrong(`色碼要像 00857c 這樣的六位數，收到的是「${options.color}」`, `A colour is six digits such as 00857c, not "${options.color}"`);
    const hex = `#${options.color.replace("#", "").toLowerCase()}`;
    for (const { style: s } of styles) {
      s.recoloured = true;
      s.recipe = Draw.withMainColor(s.recipe, hex);
      const used = s.recipe.accentColor.toLowerCase();
      if (used !== hex) console.error(say(`注意：${hex} 在 ${s.name || "這套風格"} 的底色上看不清楚，改用 ${used}`, `Note: ${hex} is hard to see on the background of ${s.name || "this style"}, so ${used} is used`));
    }
  }

  if (inputs.includes("-")) {
    if (inputs.length > 1 || options.out !== undefined || options.check || options.write || styles.length > 1) wrong("- 只能單獨使用，不能搭配其他檔案、--out、--dark、--write 或 --check", "- cannot be combined with other files, --out, --dark, --write or --check");
    const source = readFileSync(0, "utf8");
    const { svg, error, ...facts } = draw(source, "stdin", style, false, options.page);
    if (error) process.exitCode = 1;
    if (options.json) console.log(JSON.stringify(error ? { ok: false, error } : { ok: true, ...facts, ...(options.link && { edit: editLink(source, style, options.page) }), svg }, null, 2));
    else if (error) report({ source: "-", status: "error", error });
    else {
      process.stdout.write(svg);
      if (options.link) console.error(editLink(source, style, options.page) || say("圖太大，連結放不下", "too large for a link"));
    }
    return;
  }

  if (options.write && !inputs.some((f) => MARKDOWN.test(f))) wrong("--write 只能用在 .md 檔", "--write needs a .md file");
  const jobs = pictures(collect(inputs, options), styles);
  const all = jobs.map((job) => run(job, options));
  jobs.forEach((job, i) => {
    if (options.check || job.suffix || !all[i].output || !(job.embed || styles.length > 1)) return;
    const last = i + styles.length - 1; // the dark version comes right after the light one
    if (!options.write || !job.embed) all[last].embed = embedHTML(all[i], last > i ? all[last] : null);
  });
  if (options.write) {
    for (const file of new Set(jobs.filter((job) => job.embed).map((job) => job.file))) {
      const text = readFileSync(file, "utf8");
      const parts = jobs.flatMap((job, i) => (job.file === file && !job.suffix && all[i].output && all[i].status !== "error" ? [{ job, light: all[i], dark: styles.length > 1 ? all[i + 1] : null }] : []));
      const bom = text.startsWith("\ufeff") ? "\ufeff" : "";
      const next = bom + withPictures(text.slice(bom.length), parts, options.page);
      const status = next === text ? "unchanged" : options.check ? "stale" : "written";
      if (status === "written") writeFileSync(file, next);
      all.push({ source: file, output: file, status, pictures: parts.length });
      jobs.push({});
    }
  }
  const results = all.filter((r, i) => r.output || !jobs[i].suffix); // what cannot be read is said once, not once per style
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
