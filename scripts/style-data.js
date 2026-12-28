import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const CONTENT = new URL("../content/", import.meta.url);
export const TARGET = new URL("../core/style/generated.js", import.meta.url);

const json = (name) => JSON.parse(readFileSync(new URL(name, CONTENT), "utf8"));

function withoutRefs(part, definitions) {
  if (Array.isArray(part) || typeof part !== "object") return part;
  if (part.$ref) return withoutRefs(definitions[part.$ref.replace("#/definitions/", "")], definitions);
  return Object.fromEntries(Object.entries(part).map(([key, value]) => [key, withoutRefs(value, definitions)]));
}

export function styleData() {
  const { definitions } = json("style.schema.json");
  const { required, properties } = withoutRefs(definitions.recipe, definitions);
  const parts = { RECIPE: { required, properties }, MATERIALS: json("materials.json") };
  return Object.entries(parts).map(([name, value]) => `export const ${name} = ${JSON.stringify(value, null, 2)};\n`).join("\n");
}

if (process.argv[1] === fileURLToPath(import.meta.url)) writeFileSync(TARGET, styleData());
