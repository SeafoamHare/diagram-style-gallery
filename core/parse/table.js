import { ParseError } from "./error.js";
import { untab } from "./wording.js";

const TABLE_HEAD = /^(?:步驟|流程|階段|項目|事項|活動|內容|工作|作業|(?:工作|作業|活動|流程|步驟)(?:內容|項目|流程|步驟|名稱|說明)|(?:負責|權責|承辦|經辦|執行|主辦|協辦).*|人員|部門|單位|.{0,2}(?:時間|時限|期限|日期)|天數|工時|說明|備註|注意事項|(?:使用|相關|應附)?(?:表單|文件|附件)|名稱|編號|序號|項次|從|到|起點|終點|來源|目的地?|目標|角色|系統|下一步驟?|後續|條件|判斷|結果|標籤|steps?|tasks?|names?|owner|who|role|team|department|from|to|source|target|next(?: steps?)?|label|condition|when|no\.?|#|id|time|dates?|notes?|description)$/i;
const COLUMN = {
  name: /^(?:步驟|流程|項目|事項|活動|工作|作業|(?:工作|作業|活動|流程|步驟)(?:內容|項目|流程|步驟|名稱)|名稱|從|起點|來源|steps?|tasks?|activit(?:y|ies)|names?|from|source)$/i,
  next: /^(?:下一步驟?|後續|到|終點|目的地?|目標|next(?: steps?)?|to|target)$/i,
  label: /^(?:條件|判斷|結果|標籤|condition|when|label)$/i,
  number: /^(?:編號|序號|項次|no\.?|#|id)$/i,
};
const VERDICT = /^(?:有|沒有|無|是|否|可|不可|可以|不可以|支援|不支援|高|中|低|yes|no|high|low|medium|[✓✔✗✘×○●△▲oxvyn])$/i;

export function readTable(text) {
  const source = untab(text);
  const lines = source.replace(/\r\n?/g, "\n").split("\n");
  const piped = lines.filter((l) => /^\s*\|.*\|\s*$/.test(l)).length > 1;
  const rows = [];
  let others = 0;
  lines.forEach((text, i) => {
    if (piped ? !/^\s*\|.*\|\s*$/.test(text) : !/\S.*\t/.test(text)) { if (text.trim()) others++; return; }
    if (piped && /^[\s|:-]+$/.test(text)) return;
    const cells = (piped ? text.trim().slice(1, -1).split("|") : text.split("\t")).map((c) => c.trim());
    rows.push({ line: i + 1, cells });
  });
  if (rows.length < 2 || others > rows.length) return null;
  const known = rows[0].cells.filter((c) => TABLE_HEAD.test(c)).length;
  const verdicts = rows.slice(1).flatMap((r) => r.cells.slice(1)).filter(Boolean);
  if (!known && rows[0].cells.length > 2 && verdicts.filter((c) => VERDICT.test(c)).length * 2 > verdicts.length) throw new ParseError(rows[0].line, "compare");
  const head = piped || known * 2 >= rows[0].cells.length ? rows.shift().cells : [];
  const column = (kind) => head.findIndex((c) => COLUMN[kind].test(c));
  const next = column("next");
  const name = column("name");
  let items;
  if (next >= 0 && name >= 0) {
    const label = column("label") >= 0 ? column("label") : /^(?:從|起點|來源|from|source)$/i.test(head[name]) ? 2 : -1;
    const number = column("number");
    const byNumber = new Map(rows.map(({ cells }) => [cells[number], cells[name]]));
    const names = new Set(byNumber.values());
    rows.forEach(({ cells }) => names.add(cells[name]));
    const known = (c) => byNumber.has(c) || names.has(c);
    items = rows.map(({ line, cells }) => {
      const cell = /^(?:[-–—－/]|無|none|n\/a)?$/i.test(cells[next] || "") ? "" : cells[next];
      const several = cell.split(/\s*[、，,;；/]\s*/);
      return {
        line, text: cells[name] || "", label: cells[label] || "",
        sub: cells.filter((c, i) => c && ![name, next, label, number].includes(i)).join(" · "),
        next: (several.every(known) ? several : [cell]).filter(Boolean).map((c) => byNumber.get(c) || c),
      };
    });
  } else {
    const numbered = rows.every((r) => /^\d*$/.test(r.cells[0])) && rows.some((r) => r.cells[1]);
    const from = numbered ? 1 : 0;
    const width = Math.max(...rows.map((r) => r.cells.length));
    const differs = (k) => rows.every((r) => r.cells[k]) && new Set(rows.map((r) => r.cells[k])).size === rows.length;
    const columns = Array.from({ length: width - from }, (_, k) => k + from);
    const main = name >= from ? name : differs(from) ? from : columns.find(differs) ?? from;
    items = rows.map(({ line, cells }) => {
      const rest = cells.filter((c, k) => c && k >= from && k !== main);
      const text = cells[main] || rest.shift() || "";
      return { line, text, sub: rest.join(" · "), whole: true };
    });
  }
  items = items.filter((r) => r.text);
  return items.length ? { title: "", items, skipped: others } : null;
}
