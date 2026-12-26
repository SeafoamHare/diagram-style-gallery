import { say } from "./language.js";

export const TOO_LARGE = say("圖太大，連結放不下", "too large for a link");
const STATES = { written: "", unchanged: say("（沒有變動）", " (unchanged)"), stale: say("（不是最新）", " (out of date)") };

export function report(r) {
  const at = r.error && r.error.line ? `${r.source}:${r.error.line}` : r.source;
  if (r.status === "error") return console.error(`✗ ${at}: ${r.error.message}`);
  if (r.status === "skipped") return console.log(`– ${at}: ${say("略過，", "skipped, ")}${r.error.message}`);
  const head = `${r.status === "stale" ? "✗" : "✓"} ${r.output}${STATES[r.status]}  `;
  if (r.pictures !== undefined) return console.log(head + say(`${r.pictures} 張圖`, `${r.pictures} pictures`));
  console.log(`${head}${say(`${r.boxes} 個方塊、${r.links} 條線`, `${r.boxes} boxes, ${r.links} links`)}, ${r.width}×${r.height}`);
  if (r.ignoredLines) console.log(say(`    略過 ${r.ignoredLines} 行樣式設定，外觀由風格決定`, `    styling lines ignored: ${r.ignoredLines} (the style decides the look)`));
  if (r.skippedLines) console.log(say(`    略過 ${r.skippedLines} 行不像步驟的文字`, `    lines left out because they are not steps: ${r.skippedLines}`));
  if (r.edit) console.log(`    ${r.edit}`);
  if (r.edit === null) console.log(`    ${TOO_LARGE}`);
  if (r.embed) console.log(r.embed.replace(/^/gm, "    "));
}
