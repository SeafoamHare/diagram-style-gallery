import { HTML_LANG, type Lang, localIn } from "../addresses";
import { ENGLISH, say } from "../interface";
import { KEYS, read, write } from "./storage";

const isEnglishPage = document.documentElement.lang === "en";
const isLang = (value: string | null): value is Lang => value === "en" || value === "zh";

function detect(): { lang: Lang; isUnsure?: boolean } {
  if (isEnglishPage) return { lang: "en" };
  const asked = new URLSearchParams(location.search).get("lang");
  if (isLang(asked)) return { lang: asked };
  const saved = read(KEYS.language);
  if (isLang(saved)) return { lang: saved };
  if (/^zh\b/i.test(navigator.language)) return { lang: "zh" };
  return location.hash.length > 1 ? { lang: "en" } : { lang: "zh", isUnsure: true };
}

let { lang, isUnsure = false } = detect();
const listeners: (() => void)[] = [];

export const language = () => lang;
export const isEnglish = () => lang === "en";
export const isUnsureOfLanguage = () => isUnsure;
export const isAsWritten = () => (lang === "en") === isEnglishPage;
export const onLanguageChange = (run: () => void) => listeners.push(run);
export const t = (zh: string, ...values: (string | number)[]) => say(lang, zh, ...values);

const written = new WeakMap<Node, Record<string, string>>();
function translate(holder: Node, slot: string, read: () => string, write: (text: string) => void) {
  const slots = written.get(holder) ?? {};
  written.set(holder, slots);
  slots[slot] ??= read();
  const zh = slots[slot].trim();
  if (zh && Object.hasOwn(ENGLISH, zh)) write(slots[slot].replace(zh, () => t(zh)));
}

export function translatePage(root: Element) {
  const isLeftAlone = (el: Element | null) => Boolean(el?.closest("svg, iframe, script, style, [data-raw]"));
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!isLeftAlone(node.parentElement)) translate(node, "text", () => node.nodeValue ?? "", (text) => { node.nodeValue = text; });
  }
  for (const el of root.querySelectorAll("[title], [placeholder], [aria-label]")) {
    if (isLeftAlone(el)) continue;
    for (const name of ["title", "placeholder", "aria-label"]) {
      const value = el.getAttribute(name);
      if (value !== null) translate(el, name, () => value, (text) => el.setAttribute(name, text));
    }
  }
}

export function applyLanguage() {
  document.documentElement.lang = HTML_LANG[lang];
  translatePage(document.documentElement);
}

export function switchLanguage() {
  const next: Lang = lang === "en" ? "zh" : "en";
  write(KEYS.language, next);
  if (isEnglishPage) {
    location.href = `${localIn("zh", "")}${location.hash}`;
    return;
  }
  lang = next;
  isUnsure = false;
  applyLanguage();
  for (const run of listeners) run();
}
