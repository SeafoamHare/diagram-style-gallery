import interfaceInEnglish from "../../content/i18n/interface.en.json";
import type { Lang } from "./addresses";
import { type Both, DIAGRAMS, diagramName } from "./styles";

export const ENGLISH: Record<string, string> = {
  ...interfaceInEnglish, ...Object.fromEntries(DIAGRAMS.map((diagram) => [diagramName(diagram, "zh"), diagramName(diagram, "en")])),
};

export function say(lang: Lang, zh: string, ...values: (string | number)[]) {
  const text = lang === "en" && Object.hasOwn(ENGLISH, zh) ? ENGLISH[zh] : zh;
  return text.replace(/\{(\d)\}/g, (slot, i) => String(values[Number(i)] ?? slot));
}
export const inBoth = (write: (lang: Lang) => string): Both => ({ zh: write("zh"), en: write("en") });
