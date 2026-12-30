import { SITE } from "../../core/project.js";

export type Lang = "zh" | "en";

export const LANGS: Lang[] = ["zh", "en"];
export const HTML_LANG: Record<Lang, string> = { zh: "zh-Hant", en: "en" };
export const OTHER: Record<Lang, Lang> = { zh: "en", en: "zh" };

export const inHome = (lang: Lang, path: string) => `${lang === "en" ? "en/" : ""}${path}`;
export const address = (lang: Lang, path: string) => `${SITE}${inHome(lang, path)}`;
export const local = (path: string) => `${new URL(SITE).pathname}${path}`;
export const localIn = (lang: Lang, path: string) => local(inHome(lang, path));

export const ROUTES = LANGS.map((lang) => ({ prefix: inHome(lang, "").replace("/", "") || undefined, lang }));

export const stylePath = (id: string) => `styles/${id}.html`;
export const templatePath = (id: string) => `templates/${id}.html`;
export const guidePath = (id: string) => `guides/${id}.html`;
export const ABOUT_PATH = "about.html";
export const specPath = (id: string, lang: Lang) => `profiles/${id}${lang === "en" ? ".en" : ""}.md`;
export const specimenPath = (id: string, diagram: string) => `specimens/${id}/${diagram}.html`;
export const thumbPath = (lang: Lang, name: string) => `thumbs/${inHome(lang, name)}`;
