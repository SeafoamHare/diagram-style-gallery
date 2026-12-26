import { PARSE_ERRORS } from "../core/parse/error.js";
import { readJson } from "./content.js";

const chinese = /^zh/i.test(process.env.LC_ALL || process.env.LC_MESSAGES || process.env.LANG || "");
const english = chinese ? {} : readJson("i18n/interface.en.json");

export const LANG = chinese ? "zh" : "en";
export const say = (zh, en) => (chinese ? zh : en);

export function explain({ code, detail }) {
  const zh = PARSE_ERRORS[code];
  return (english[zh] || zh).replace("{0}", () => detail ?? "{0}");
}

export class UsageError extends Error {}
export function wrong(zh, en) { throw new UsageError(say(zh, en)); }
