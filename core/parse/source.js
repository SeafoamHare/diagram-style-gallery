export const OTHER_DIAGRAM = /^(sequenceDiagram|classDiagram|stateDiagram(?:-v2)?|erDiagram|gantt|pie|journey|gitGraph|mindmap|timeline|quadrantChart|requirementDiagram|C4\w+|sankey-beta|xychart-beta|block-beta|architecture-beta|packet-beta|kanban)\b/;

const STYLING = /^\s*(?:classDef|style|linkStyle)\s/;
const codeBefore = (isDiagram) => (isDiagram ? /#\w+$|&(?:gt|lt|amp|quot)$/ : /[#&](?:gt|lt|amp|quot)$/);

export function splitStatements(source) {
  const out = [];
  const code = codeBefore(isWholeDiagram(source));
  const lines = source.replace(/\r\n?/g, "\n").split("\n");
  lines.forEach((text, i) => {
    if (/^\s*(?:%%|```)/.test(text)) return;
    const indent = text.search(/\S/);
    let depth = 0;
    let quoted = false;
    let cur = "";
    for (const ch of text) {
      if (ch === '"') quoted = !quoted;
      if (!quoted && "[({".includes(ch)) depth++;
      if (!quoted && "])}".includes(ch)) depth = Math.max(0, depth - 1);
      if (ch === ";" && !quoted && depth === 0 && (STYLING.test(cur) || !code.test(cur))) {
        if (cur.trim()) out.push({ line: i + 1, text: cur.trim(), indent });
        cur = "";
      } else {
        cur += ch;
      }
    }
    cur = cur.replace(/\s%%.*$/, "");
    if (cur.trim()) out.push({ line: i + 1, text: cur.trim(), indent });
  });
  return out;
}

const HEADER = /^\s*(?:flowchart(?:-elk)?|graph|sequenceDiagram|stateDiagram(?:-v2)?)\b/;
const isHeader = (line) => HEADER.test(line) && !/[，。：,:]/.test(line.split(/;|%%/)[0]);

const OF_A_DIAGRAM = /--|==|-\.|-[>x)]|[[\]{}|]|:::|^\s*(?:note|accTitle|accDescr)\b/i;
function isRemark(line, header, before) {
  if (!/[。！？.!?：:]\s*$/.test(line) || OF_A_DIAGRAM.test(line)) return false;
  if (/^\s*sequence/.test(header)) return !/^\s*(?:title|participant|actor)\b/.test(line);
  const [, state] = (/^\s*state/.test(header) && line.match(/^\s*([\p{L}\p{N}_.-]+)\s*[:：]\s*\S/u)) || [];
  return !state || !before.some((l) => l.split(/[^\p{L}\p{N}_.-]+/u).includes(state));
}

export function extractDiagram(source) {
  const lines = source.replace(/\r\n?/g, "\n").split("\n");
  const fences = lines.flatMap((l, i) => (/^\s*```/.test(l) ? [i] : []));
  const isDrawing = (k) => /```\s*mermaid/i.test(lines[fences[k]]) || lines.slice(fences[k] + 1, fences[k + 1]).some((l) => HEADER.test(l));
  for (let k = 0; k < fences.length; k += 2) {
    const body = lines.slice(fences[k] + 1, fences[k + 1]);
    if (isDrawing(k)) return { text: body.join("\n"), skipped: fences[k] + 1, others: fences.filter((f, i) => i > k && i % 2 === 0 && isDrawing(i)).length };
  }
  const head = lines.findIndex(isHeader);
  while (head >= 0 && lines.length > head + 2 && (!lines[lines.length - 1].trim() || isRemark(lines[lines.length - 1], lines[head], lines.slice(head + 1, -1)))) lines.pop();
  if (head > 0 && lines.find((l) => l.trim()).trim() !== "---" && lines.slice(0, head).some((l) => l.trim() && !/^\s*%%/.test(l))) {
    return { text: lines.slice(head).join("\n"), skipped: head };
  }
  return { text: lines.join("\n"), skipped: 0 };
}

const WIDE_MARKS = { "［": "[", "］": "]", "｛": "{", "｝": "}", "｜": "|", "（": "(", "）": ")" };

export function normalizeMarks(text) {
  let out = "";
  let depth = 0;
  let quoted = false;
  let piped = false;
  for (let i = 0; i < text.length; i++) {
    const ch = WIDE_MARKS[text[i]] && !quoted ? WIDE_MARKS[text[i]] : text[i];
    if (ch === '"') quoted = !quoted;
    else if (!quoted && ch === "|") piped = !piped;
    else if (!quoted && "[({".includes(ch)) depth++;
    else if (!quoted && "])}".includes(ch)) depth = Math.max(0, depth - 1);
    if (!quoted && !piped && depth === 0) {
      const arrow = text.slice(i).match(/^(?:[-－—–]+[>＞]|[→⟶➔➜➝▶►➤])/);
      if (arrow && !/[-.=<]$/.test(out)) { out += arrow[0].length > 2 && /^-+>$/.test(arrow[0]) ? arrow[0] : "-->"; i += arrow[0].length - 1; continue; }
    }
    out += ch;
  }
  return out;
}

export const oneDash = (text) => text.replace(/(^|[\s\])}])-\s*([^-.=<>\s|[\](){}"][^-<>|[\](){}"]*?)\s*->/g, "$1-- $2 -->");
export const statementsNameOther = (source) => source.split("\n").some((l) => OTHER_DIAGRAM.test(l.trim()));
/** @param {string} text */
export function declaredKind(text) {
  const header = text.split("\n").find(isHeader);
  if (!header) return undefined;
  return /^\s*sequence/.test(header) ? "sequence" : /^\s*state/.test(header) ? "state" : "flow";
}
export const isWholeDiagram = (text) => /```\s*mermaid/i.test(text) || text.split("\n").some(isHeader);
