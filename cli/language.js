import { readJson } from "./content.js";

const chinese = /^zh/i.test(process.env.LC_ALL || process.env.LC_MESSAGES || process.env.LANG || "");
const errors = readJson("i18n/errors.json");

export const LANG = chinese ? "zh" : "en";
export const say = (zh, en) => (chinese ? zh : en);

export function explain({ code, detail }) {
  const { zh, en } = errors[code];
  return say(zh, en).replace("{0}", () => detail ?? "{0}");
}

export class UsageError extends Error {}
export function wrong(zh, en) { throw new UsageError(say(zh, en)); }
