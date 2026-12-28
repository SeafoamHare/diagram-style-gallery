import { readFileSync, readdirSync } from "node:fs";

const CONTENT = new URL("../content/", import.meta.url);

export const readJson = (path) => JSON.parse(readFileSync(new URL(path, CONTENT), "utf8"));
export const config = readJson("../config.json");

export const submitted = () => readdirSync(new URL("community/", CONTENT))
  .filter((name) => name.endsWith(".json") && !name.startsWith("_"))
  .sort()
  .map((name) => ({ id: name.slice(0, -".json".length), ...readJson(`community/${name}`) }));
