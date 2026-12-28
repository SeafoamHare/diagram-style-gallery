import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

export const TARGET = new URL("../core/paper.js", import.meta.url);
export const paperFile = () => JSON.parse(readFileSync(new URL("../content/papers.json", import.meta.url), "utf8"));

export function paperData() {
  const papers = paperFile().papers.map(({ id, ratio: [width, height], least }) => [id, { ratio: width / height, least }]);
  return `export const PAPERS = ${JSON.stringify(Object.fromEntries(papers), null, 2)};\n`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) writeFileSync(TARGET, paperData());
