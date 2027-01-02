import { readFileSync, readdirSync } from "node:fs";

const ROOT = new URL("../", import.meta.url);

export const readText = (path) => readFileSync(new URL(path, ROOT), "utf8");
export const listFolder = (path) => readdirSync(new URL(`${path}/`, ROOT));
