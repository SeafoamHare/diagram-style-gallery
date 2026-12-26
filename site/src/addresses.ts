import { SITE } from "../../core/project.js";

export type Lang = "zh" | "en";

export const HTML_LANG: Record<Lang, string> = { zh: "zh-Hant", en: "en" };

export const address = (lang: Lang, path: string) => `${SITE}${lang === "en" ? "en/" : ""}${path}`;

export const local = (path: string) => `${new URL(SITE).pathname}${path}`;
