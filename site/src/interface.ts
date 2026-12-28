import interfaceInEnglish from "../../content/i18n/interface.en.json";
import type { Lang } from "./addresses";
import { ERRORS } from "./errors";
import { media, papers } from "./papers";
import { type Both, DIAGRAMS, diagramName } from "./styles";
import { HOME } from "./texts";

export const ENGLISH: Record<string, string> = {
  ...interfaceInEnglish,
  ...Object.fromEntries(DIAGRAMS.map((diagram) => [diagramName(diagram, "zh"), diagramName(diagram, "en")])),
  [HOME.zh.title]: HOME.en.title, [HOME.zh.heading]: HOME.en.heading, [HOME.zh.lead]: HOME.en.lead,
  ...Object.fromEntries(papers.map(({ name }) => [name.zh, name.en])),
  ...Object.fromEntries(Object.values(media).map(({ warning }) => [warning.zh, warning.en])),
  ...Object.fromEntries(Object.values(ERRORS).map(({ zh, en }) => [zh, en])),
};

export function say(lang: Lang, zh: string, ...values: (string | number)[]) {
  const text = lang === "en" && Object.hasOwn(ENGLISH, zh) ? ENGLISH[zh] : zh;
  return text.replace(/\{(\d)\}/g, (slot, i) => String(values[Number(i)] ?? slot));
}
export const inBoth = (write: (lang: Lang) => string): Both => ({ zh: write("zh"), en: write("en") });
