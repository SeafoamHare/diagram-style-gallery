import pages from "../../content/i18n/pages.json";
import type { Lang } from "./addresses";
import { type Both, drawableStyles } from "./styles";

export const NAME = "Diagram Style Gallery";
export const LANGUAGE_NAME: Record<Lang, string> = { zh: "中文", en: "English" };
export const TEXTS: Both<typeof pages.zh> = pages;
export const fill = (text: string, ...values: (string | number)[]) =>
  text.replace(/\{(\d)(?:-(\d+))?\}/g, (_, i, less) => String(less ? Number(values[i]) - Number(less) : values[i]));

function homeIn(lang: Lang) {
  const { title, description, heading, lead } = TEXTS[lang].home;
  const counted = (text: string) => fill(text, drawableStyles.length);
  return { title: counted(title), description: counted(description), heading, lead: counted(lead) };
}
export const HOME = { zh: homeIn("zh"), en: homeIn("en") };
