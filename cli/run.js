import { readFileSync } from "node:fs";
import { embedHTML, updateDocument } from "./document.js";
import { HELP } from "./help.js";
import { UsageError, say, wrong } from "./language.js";
import { checkColor, checkPage, readOptions } from "./options.js";
import { draw, drawFile, editLink } from "./picture.js";
import { TOO_LARGE, report } from "./report.js";
import { collect, isMarkdown, refuseSharedTargets } from "./sources.js";
import { listStyles, readStyle, recolour } from "./styles.js";

const asJson = (value) => console.log(JSON.stringify(value, null, 2));

function readStyles({ style, dark, color }) {
  const styles = [style, dark].filter((asked) => asked !== undefined).map(readStyle);
  if (color === undefined) return styles;
  checkColor(color);
  return styles.map((own) => recolour(own, color));
}

function drawInput(style, { page, link, json }) {
  const source = readFileSync(0, "utf8");
  const { svg, error, ...facts } = draw(source, "stdin", style, { mermaid: false, page });
  if (error) {
    if (json) asJson({ ok: false, error });
    else report({ source: "-", status: "error", error });
    return false;
  }
  const edit = link && editLink(source, style, page);
  if (json) asJson({ ok: true, ...facts, ...(link && { edit }), svg });
  else {
    process.stdout.write(svg);
    if (link) console.error(edit || TOO_LARGE);
  }
  return true;
}

function drawEach(job, [style, darkStyle], options) {
  const light = drawFile({ ...job, style, target: `${job.target}.svg` }, options);
  const dark = darkStyle ? drawFile({ ...job, style: darkStyle, target: `${job.target}-dark.svg` }, options) : null;
  return { job: { ...job, style }, light, dark };
}

const isDrawn = ({ light, dark }) => [light, dark].every((r) => !r || (r.output && r.status !== "error"));

function showEmbed({ job, light, dark }, { check, write }) {
  if (check || !isDrawn({ light, dark }) || !(job.embed || dark) || (write && job.embed)) return;
  (dark || light).embed = embedHTML(light, dark);
}

function drawFiles(inputs, styles, options) {
  if (options.write && !inputs.some(isMarkdown)) wrong("--write 只能用在 .md 檔", "--write needs a .md file");
  const jobs = collect(inputs, options);
  refuseSharedTargets(jobs.flatMap((job) => (styles.length > 1 ? ["", "-dark"] : [""]).map((end) => ({ file: job.file, target: `${job.target}${end}.svg` }))));
  const drawn = jobs.map((job) => drawEach(job, styles, options));
  for (const one of drawn) showEmbed(one, options);
  const results = drawn.flatMap(({ light, dark }) => (dark && dark.output ? [light, dark] : [light]));
  if (options.write) {
    const inDocuments = drawn.filter(({ job }) => job.embed);
    for (const file of new Set(inDocuments.map(({ job }) => job.file))) {
      results.push(updateDocument(file, inDocuments.filter((one) => one.job.file === file && isDrawn(one)), options));
    }
  }
  const stale = results.some((r) => r.status === "stale");
  const ok = !stale && !results.some((r) => r.status === "error");
  if (options.json) asJson({ ok, results });
  else {
    results.forEach(report);
    if (stale) console.log(say("拿掉 --check 再執行一次就會更新", "Run the same command without --check to update them"));
  }
  return ok;
}

/**
 * @param {string[]} args
 * @returns {boolean}
 */
export function run(args) {
  const { options, inputs } = readOptions(args);
  if (options.help) {
    console.log(HELP);
    return true;
  }
  if (options.list) {
    if (options.json) asJson(listStyles());
    else for (const { id, mode, name } of listStyles()) console.log(`${id.padEnd(18)}${mode.padEnd(7)}${name}`);
    return true;
  }
  if (!inputs.length) throw new UsageError(HELP);
  checkPage(options.page);
  const styles = readStyles(options);
  if (!inputs.includes("-")) return drawFiles(inputs, styles, options);
  if (inputs.length > 1 || options.out !== undefined || options.check || options.write || styles.length > 1) {
    wrong("- 只能單獨使用，不能搭配其他檔案、--out、--dark、--write 或 --check", "- cannot be combined with other files, --out, --dark, --write or --check");
  }
  return drawInput(styles[0], options);
}
