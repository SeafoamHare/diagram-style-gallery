import { parseArgs } from "node:util";
import { PAPERS } from "../core/paper.js";
import { UsageError, wrong } from "./language.js";
import { DEFAULT_STYLE } from "./styles.js";

/** @type {import("node:util").ParseArgsConfig["options"]} */
const OPTIONS = {
  style: { type: "string", short: "s", default: DEFAULT_STYLE },
  dark: { type: "string", short: "d" },
  color: { type: "string", short: "c" },
  page: { type: "string", short: "p" },
  out: { type: "string", short: "o" },
  link: { type: "boolean" },
  write: { type: "boolean" },
  check: { type: "boolean" },
  json: { type: "boolean" },
  list: { type: "boolean" },
  help: { type: "boolean", short: "h" },
};

export function readOptions(args) {
  try {
    const { values: options, positionals: inputs } = parseArgs({ args, allowPositionals: true, options: OPTIONS });
    return { options, inputs };
  } catch (err) { throw new UsageError(err.message); }
}

export function checkPage(page) {
  const shapes = Object.keys(PAPERS);
  if (page !== undefined && !shapes.includes(page)) wrong(`沒有「${page}」這種版面，可以用 ${shapes.join("、")}`, `There is no page shape "${page}". Use ${shapes.join(", ")}`);
}

export function checkColor(color) {
  if (!/^#?[\da-f]{6}$/i.test(color)) wrong(`色碼要像 00857c 這樣的六位數，收到的是「${color}」`, `A colour is six digits such as 00857c, not "${color}"`);
}
