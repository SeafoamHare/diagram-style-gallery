import { ParseError } from "./error.js";
import { cleanLabel } from "./label.js";

const IGNORED = /^(?:classDef|class|style|click|links?|properties|details|hide\s+empty|scale)\b/i;
const MAX_ACTORS = 16;
const MAX_EVENTS = 160;
const BLOCKS = /^(loop|alt|opt|par|critical|break|rect)\b\s*(.*)$/i;
const PARTS = /^(else|and|option)\b\s*(.*)$/i;
const COLOUR = /^(?:rgba?\([^)]*\)|hsla?\([^)]*\)|#[\da-f]{3,8}|transparent|aqua|black|blue|brown|coral|crimson|cyan|gold|gr[ae]y|green|indigo|ivory|khaki|lavender|lime|magenta|maroon|navy|olive|orange|orchid|pink|plum|purple|red|salmon|silver|tan|teal|tomato|violet|wheat|white|yellow|(?:light|dark|medium|pale|deep|hot|sky|steel|royal|dodger|forest|sea|spring|slate|alice|ghost|honey|mint|misty|old|peach|powder|rosy|sandy|snow|thistle)\w+)(?=\s|$)\s*/i;
const NAME_FIRST = /^\w+(?:<<--?>>|--?>|--?[x)]|[-.][\p{L}\p{N}]|\s+(?:<<--?>>|--?>>?|--?[x)])\s*[^\s:：][^:：]*[:：])/u;
const ARROWS = [/^(.+?)\s*(<<-->>|<<->>|-->>|->>|-->|->)\s*([+-]?)\s*(.+)$/, /^(.+?)\s*(--x|-x|--\)|-\))\s*([+-]?)\s*(.+)$/];
const TYPES = { actor: ["pill", "input"], database: ["store", "store"], collections: ["store", "store"], queue: ["store", "store"] };

export function parseSequence(statements) {
  const actors = new Map();
  const events = [];
  const groups = [];
  const open = [];
  let title = "";
  let number = 0;
  let step = 0;
  let ignored = 0;
  let messages = 0;

  const touch = (raw, lines, type) => {
    const id = raw.trim().replace(/^"(.*)"$/, "$1");
    if (!actors.has(id)) {
      const [shape, role] = TYPES[type] || ["box", "service"];
      actors.set(id, { id, lines: [id], shape, role, explicitRole: false, cluster: null });
      const box = open.find((b) => b.box);
      if (box) box.box.members.push(id);
    }
    if (lines && lines.length) actors.get(id).lines = lines;
    return id;
  };

  for (const { line, text } of statements) {
    const fail = () => { throw new ParseError(line, "syntax", text.slice(0, 40)); };
    const words = NAME_FIRST.test(text) ? "" : text;
    const declared = words.match(/^(?:create\s+)?(participant|actor)\s+(.+?)(?:\s+as\s+(.+))?$/i);
    if (declared) {
      const modern = declared[2].match(/^(.+?)@\{(.*)\}$/);
      const type = modern && (modern[2].match(/["']?type["']?\s*:\s*["']?(\w+)/) || [])[1];
      const alias = modern && (modern[2].match(/["']?alias["']?\s*:\s*["']([^"']+)/) || [])[1];
      const name = declared[3] || alias;
      touch(modern ? modern[1] : declared[2], name ? cleanLabel(name) : null, type || declared[1].toLowerCase());
      continue;
    }
    const block = words.match(BLOCKS);
    if (block) {
      const kind = block[1].toLowerCase();
      open.push({ line, kind });
      events.push({ type: "open", kind, label: kind === "rect" ? "" : cleanLabel(block[2]).join(" ") });
      continue;
    }
    const boxed = words.match(/^box\b\s*(.*)$/i);
    if (boxed) {
      const group = { title: cleanLabel(boxed[1].replace(COLOUR, "")).join(" "), members: [] };
      groups.push(group);
      open.push({ line, kind: "box", box: group });
      continue;
    }
    const part = words.match(PARTS);
    if (part) {
      const inside = open[open.length - 1];
      if (!inside || !/^(?:alt|par|critical)$/.test(inside.kind)) fail();
      events.push({ type: "part", label: cleanLabel(part[2]).join(" ") });
      continue;
    }
    if (/^end$/i.test(text)) {
      const last = open.pop();
      if (!last) throw new ParseError(line, "end");
      if (!last.box) events.push({ type: "close" });
      continue;
    }
    const auto = words.match(/^autonumber\b\s*(off|\d+)?\s*(\d+)?/i);
    if (auto) {
      step = auto[1] === "off" ? 0 : Number(auto[2] || 1);
      if (step) number = Number(auto[1] || 1) - step;
      continue;
    }
    const lit = words.match(/^(activate|deactivate|destroy)\s+(.+)$/i);
    if (lit) {
      events.push({ type: { activate: "on", deactivate: "off", destroy: "destroy" }[lit[1].toLowerCase()], id: touch(lit[2]) });
      continue;
    }
    const note = text.match(/^note\s+(right\s+of|left\s+of|over)\s+([^:：]+)[:：]\s*(.*)$/i);
    if (note) {
      const ids = note[2].split(",").map((x) => touch(x));
      events.push({ type: "note", side: note[1].split(/\s/)[0].toLowerCase(), from: ids[0], to: ids[ids.length - 1], lines: cleanLabel(note[3]) });
      continue;
    }
    const named = words.match(/^title\b\s*[:：]?\s*(.+)$/i);
    if (named) { title = cleanLabel(named[1]).join(" "); continue; }

    const colon = text.search(/[:：]/);
    const head = colon < 0 ? text : text.slice(0, colon);
    if (IGNORED.test(words) && !ARROWS[0].test(head)) { ignored++; continue; }
    const m = head.match(ARROWS[0]) || head.match(ARROWS[1]);
    if (!m) fail();
    const [, from, arrow, mark, to] = m;
    if (step) number += step;
    const [a, b] = [touch(from), touch(to)];
    messages++;
    events.push({
      type: "message", from: a, to: b,
      lines: colon < 0 ? [] : cleanLabel(text.slice(colon + 1)),
      kind: arrow.includes("--") ? "dashed" : "solid",
      head: arrow.endsWith(">>") ? "arrow" : arrow.endsWith("x") ? "x" : arrow.endsWith(")") ? "open" : "",
      tail: arrow.startsWith("<<") ? "arrow" : "",
      ...(step && { number }),
    });
    if (mark === "+") events.push({ type: "on", id: b });
    if (mark === "-") events.push({ type: "off", id: a });
  }
  if (open.length) throw new ParseError(open[open.length - 1].line, "noblockend", open[open.length - 1].kind);
  if (!actors.size) throw new ParseError(1, "empty");
  if (actors.size > MAX_ACTORS) throw new ParseError(1, "toobig", `${actors.size} / ${MAX_ACTORS}`);
  if (messages > MAX_EVENTS) throw new ParseError(1, "toobig", `${messages} / ${MAX_EVENTS}`);
  return {
    kind: "sequence", title, auto: false, direction: "TD", clusters: [], ignored,
    nodes: [...actors.values()], events, groups: groups.filter((g) => g.members.length),
    edges: events.filter((e) => e.type === "message"),
  };
}
