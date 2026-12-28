import { readFileSync } from "node:fs";

export const CONTENT = new URL("../content/", import.meta.url);
export const read = (path) => readFileSync(new URL(path, CONTENT), "utf8");
export const json = (path) => JSON.parse(read(path));
export const asText = (value) => (Array.isArray(value) ? value.join("\n") : value);

export const config = json("../config.json");
export const gallery = json("gallery.json");
export const recipeOf = (id) => json(`styles/${id}/style.json`).recipe;
export const example = json("example.json");
export const templates = gallery.templates.map((id) => {
  const template = json(`templates/${id}.json`);
  const side = (lang) => ({ ...template[lang], text: asText(template[lang].text), variant: { ...template[lang].variant, text: asText(template[lang].variant.text) } });
  return { ...template, id, zh: side("zh"), en: side("en") };
});
