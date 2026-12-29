import { readColumn } from "./column.js";
import { ParseError } from "./error.js";
import { readFlow } from "./flowchart.js";
import { parseSequence } from "./sequence.js";
import { OTHER_DIAGRAM, extractDiagram, isWholeDiagram, normalizeMarks, oneDash, splitStatements, statementsNameOther } from "./source.js";
import { stateToFlow } from "./state.js";
import { parseSteps } from "./step-graph.js";
import { pickSteps } from "./steps.js";
import { readTable } from "./table.js";
import { STEP_ARROW, WISH, untab } from "./wording.js";

const MAX_NODES = 80;
const MAX_EDGES = 160;
const kinds = { sequenceDiagram: { parse: parseSequence }, stateDiagram: { toFlow: stateToFlow } };
const MERMAID_ONLY = /^(?:subgraph|class|classDef|style|linkStyle)\s|:::/;
const MERMAID_LIKE = /[[{|]|--[^->\s]|--\s+\S.*--|~~~|^end$/;

/**
 * @param {string} source
 */
export function parse(source) {
  try {
    const text = String(source);
    return { ok: true, graph: { ...finish(parseGraph(text)), others: extractDiagram(text).others || 0 } };
  } catch (err) {
    if (err instanceof ParseError) return { ok: false, error: { line: err.line, code: err.code, detail: err.detail } };
    throw err;
  }
}

function parseGraph(raw) {
  let title = "";
  const extracted = extractDiagram(raw);
  let source = extracted.text;
  let lineOffset = extracted.skipped;
  const front = source.match(/^\s*(?:```\w*\s*\n)?---\s*\n([\s\S]*?)\n---\s*\n/);
  if (front) {
    const t = front[1].match(/^\s*title:\s*(.+)$/m);
    if (t) title = t[1].trim().replace(/^(["'])(.*)\1$/, "$2");
    lineOffset += front[0].split("\n").length - 1;
    source = source.slice(front[0].length);
  }

  const alt = {};
  if (isWholeDiagram(source)) {
    const blank = (key) => (m, inline, block) => {
      alt[key] = (inline || block || "").trim().replace(/\s*\n\s*/g, " ");
      return "\n".repeat(m.split("\n").length - 1);
    };
    source = source
      .replace(/^[ \t]*accTitle[ \t]*:(.*)()$/m, blank("title"))
      .replace(/^[ \t]*accDescr[ \t]*(?::(.*)|\{([^}]*)\})$/m, blank("desc"));
  }

  if (/^\s*(?:<\?xml[^>]*>\s*)?(?:<!--[\s\S]*?-->\s*)?<svg\b/i.test(source)) throw new ParseError(1, "picture");
  const table = readTable(source);
  if (table) return { ...parseSteps(table), title };
  if (!isWholeDiagram(source) && !statementsNameOther(source)) {
    const column = readColumn(source);
    if (column) return { ...parseSteps(column), title };
  }

  source = source.replace(/([[({]\s*"`)([^`"]*\n[^`"]*)(`"\s*[\])}].*)/g, (m, open, body, close) => {
    const lines = body.trim().split(/\s*\n\s*/);
    return `${open}${lines.join("<br>")}${close}${"\n".repeat(body.split("\n").length - 1)}`;
  });

  if (!isWholeDiagram(source)) source = untab(source);
  const typed = splitStatements(source).map((s) => ({ ...s, line: s.line + lineOffset }));
  if (!typed.length) throw new ParseError(1, "empty");
  const statements = typed.map((s) => ({ ...s, text: normalizeMarks(oneDash(s.text.replace(/(^|[\s\])}])[\w-]+@(?=[<ox]?(?:--|==|-\.))/g, "$1"))) }));

  const first = statements[0];
  const other = first.text.match(OTHER_DIAGRAM);
  const kind = other && kinds[other[1].replace("-v2", "")];
  if (other && !kind) throw new ParseError(first.line, "unsupported", other[1]);
  if (kind && typed.length < 2) throw new ParseError(first.line, "empty");
  if (kind && kind.parse) {
    const read = kind.parse(typed.slice(1));
    return { ...read, title: title || read.title, alt };
  }
  if (kind) {
    const { statements: flow, ignored, ...rest } = kind.toFlow(typed.slice(1));
    const read = readFlow(flow);
    return { ...read, ...rest, kind: "state", title, alt, auto: true, ignored: ignored + read.ignored };
  }
  const head = first.text.match(/^(?:flowchart(?:-elk)?|graph)\b\s*(TB|TD|BT|LR|RL)?\s*(.*)$/);
  const direction = !head ? null : head[1] === "TB" || !head[1] ? "TD" : head[1];
  if (head) {
    if (head[2]) typed[0] = { ...first, text: (first.text = head[2]) };
    else { statements.shift(); typed.shift(); }
  }
  const linked = statements.some((s) => /--|==|-\.|~~~|^\w[\w-]*\s*[[({]/.test(s.text));
  const mermaid = statements.some((s) => MERMAID_ONLY.test(s.text) || ((head || linked) && MERMAID_LIKE.test(s.text)))
    || ((head || typed.some((s) => /--|==|-\./.test(s.text))) && linked && statements.some((s) => /\s&\s/.test(s.text)));
  if (!mermaid && !head && typed.length === 1 && WISH.test(typed[0].text) && !STEP_ARROW.test(typed[0].text)) throw new ParseError(1, "wish");
  if (!mermaid && (!head || statements.some((s) => !/[-=.]{2,}/.test(s.text) || /[-=.]>\s*[^\s>-]+\s+[^\s<=.-]/.test(s.text)))) {
    if (!typed.length) throw new ParseError(first.line, "empty");
    const stray = head && statements.some((s) => STEP_ARROW.test(s.text)) && typed.find((s, i) => !STEP_ARROW.test(statements[i].text) && /\s/.test(s.text));
    if (stray) throw new ParseError(stray.line, "syntax", stray.text.slice(0, 40));
    const steps = parseSteps(pickSteps(typed), direction);
    return { ...steps, title: title || steps.title };
  }
  try {
    return { title, alt, auto: !direction, direction: direction || "LR", ...readFlow(statements) };
  } catch (err) {
    throw head ? err : blamedOn(err, statements, typed);
  }
}

function blamedOn(err, statements, typed) {
  if (!(err instanceof ParseError) || err.code !== "syntax" || statements.some((s) => MERMAID_ONLY.test(s.text))) return err;
  const at = statements.findIndex((s) => MERMAID_LIKE.test(s.text));
  if (at < 0 || statements[at].line <= err.line) return err;
  const { text, line } = typed[at];
  return new ParseError(line, "syntax", (text.match(/[^\s>-]*[[{|]\S*/)?.[0] ?? text).slice(0, 40));
}

function finish(graph) {
  const { nodes, edges } = graph;
  if (!nodes.length) throw new ParseError(1, "empty");
  if (nodes.length > MAX_NODES) throw new ParseError(1, "toobig", `${nodes.length} / ${MAX_NODES}`);
  if (edges.length > MAX_EDGES) throw new ParseError(1, "toobig", `${edges.length} / ${MAX_EDGES}`);

  if (!graph.kind && !nodes.some((n) => n.explicitRole && n.role === "core") && !nodes.some((n) => n.shape === "diamond")) {
    const degree = new Map(nodes.map((n) => [n, edges.filter((e) => (e.from === n.id && e.fromGroup === undefined) || (e.to === n.id && e.toGroup === undefined)).length]));
    const [top, second] = nodes.filter((n) => !n.explicitRole && /^(?:box|round)$/.test(n.shape)).sort((p, q) => degree.get(q) - degree.get(p));
    if (top && degree.get(top) >= 3 && (!second || degree.get(top) > degree.get(second))) top.role = "core";
  }

  return graph;
}
