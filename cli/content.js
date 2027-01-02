import { listFolder, readText } from "./files.js";

const readFile = (path) => JSON.parse(readText(path));

export const readJson = (path) => readFile(`content/${path}`);
export const config = readFile("config.json");

export const submitted = () => listFolder("content/community")
  .filter((name) => name.endsWith(".json") && !name.startsWith("_"))
  .sort()
  .map((name) => ({ id: name.slice(0, -".json".length), ...readJson(`community/${name}`) }));
