import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const CONTENT = new URL("../content/", import.meta.url);
export const TARGET = new URL("../core/style/generated.js", import.meta.url);

function readPart(ref, from) {
  const url = new URL(ref, from);
  const file = JSON.parse(readFileSync(url, "utf8"));
  const part = url.hash.split("/").slice(1).reduce((found, key) => found[key], file);
  return withoutRefs(part, url);
}

function withoutRefs(part, url) {
  if (Array.isArray(part)) return part.map((one) => withoutRefs(one, url));
  if (!part || typeof part !== "object") return part;
  if (part.$ref) return readPart(part.$ref, url);
  return Object.fromEntries(Object.entries(part).map(([key, value]) => [key, withoutRefs(value, url)]));
}

export const styleSchema = () => readPart("style.schema.json", CONTENT);
export const decorations = () => readPart("decorations.json", CONTENT);

const idsOf = ({ anyOf }) => anyOf.map((option) => option.const);
const namesOf = ({ anyOf }) => Object.fromEntries(anyOf.map(({ const: id, ...names }) => [id, names]));

export function styleData() {
  const elements = styleSchema().properties.recipe.allOf;
  const fields = elements.flatMap(({ properties }) => Object.entries(properties));
  const withOptions = [...fields.filter(([, field]) => field.anyOf), ["decoration", decorations()]];
  const parts = {
    RECIPE: {
      required: elements.flatMap(({ required }) => required),
      properties: Object.fromEntries(fields.map(([key, field]) => [key, field.anyOf ? { enum: idsOf(field) } : field])),
    },
    MATERIALS: Object.fromEntries(withOptions.map(([key, field]) => [key, namesOf(field)])),
  };
  return Object.entries(parts).map(([name, value]) => `export const ${name} = ${JSON.stringify(value, null, 2)};\n`).join("\n");
}

if (process.argv[1] === fileURLToPath(import.meta.url)) writeFileSync(TARGET, styleData());
