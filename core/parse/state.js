import { CJK } from "../text.js";
import { ParseError } from "./error.js";
import { cleanLabel } from "./label.js";

const IGNORED = /^(?:classDef|class|style|click|links?|properties|details|hide\s+empty|scale)\b/i;
const NAME_FIRST = /^\w+(?:\s*-->|\s*(?::::[\w-]+\s*)?(?:[:：]|$)|[-.][\p{L}\p{N}])/u;

export function stateToFlow(statements) {
  const cjk = statements.some((s) => CJK.test(s.text));
  const words = cjk ? { start: "開始", end: "結束" } : { start: "Start", end: "End" };
  const names = new Map();
  const special = new Map();
  const describe = (id, text) => names.set(id, [...(names.get(id) || []), ...cleanLabel(text)]);
  const quote = (text) => text.replace(/"/g, "”").replace(/\|/g, "｜");
  const out = [];
  const scopes = [0];
  let scopeCount = 0;
  let notes = 0;
  let direction = null;
  let ignored = 0;

  const STATE = String.raw`(?:\[\*\]|[\p{L}\p{N}_](?:[\p{L}\p{N}_. -]*[\p{L}\p{N}_])?)`;
  const TRANSITION = new RegExp(`^(${STATE})(?::::[\\w-]+)?\\s*-->\\s*(${STATE})(?::::[\\w-]+)?\\s*(?:[:：]\\s*(.*))?$`, "u");
  const ONLY = new RegExp(`^(${STATE})(?::::[\\w-]+)?\\s*(?:[:：]\\s*(.+))?$`, "u");
  const ids = new Map();
  const written = new Map();
  const key = (raw) => {
    const name = raw.replace(/\s+/g, " ");
    if (!ids.has(name)) {
      const plain = name.replace(/[\s.-]+/g, "_");
      let id = plain;
      for (let k = 2; written.has(id); k++) id = `${plain}_${k}`;
      ids.set(name, id);
      written.set(id, name);
    }
    return ids.get(name);
  };

  const rows = [];
  for (let i = 0; i < statements.length; i++) {
    const st = statements[i];
    const { text } = st;
    const named = text.match(/^state\s+"([^"]*)"\s+as\s+([\p{L}\p{N}_-]+)\s*(\{?)$/u);
    const kind = text.match(/^state\s+([\p{L}\p{N}_-]+)\s*(?:<<|\[\[)\s*(choice|fork|join)\s*(?:>>|\]\])$/u);
    const plain = text.match(/^state\s+([\p{L}\p{N}_-]+)\s*(\{?)$/u);
    const note = text.match(/^note\s+(?:left|right)\s+of\s+([\p{L}\p{N}_-]+)\s*(?:[:：]\s*(.*))?$/iu);
    if (named) {
      names.set(key(named[2]), cleanLabel(named[1]));
      rows.push({ st, id: key(named[2]), open: Boolean(named[3]) });
    } else if (kind) {
      special.set(key(kind[1]), kind[2]);
      rows.push({ st, id: key(kind[1]) });
    } else if (plain) {
      rows.push({ st, id: key(plain[1]), open: Boolean(plain[2]) });
    } else if (note) {
      const lines = note[2] ? [note[2]] : [];
      if (!note[2]) {
        while (++i < statements.length && !/^end\s*note$/i.test(statements[i].text)) lines.push(statements[i].text);
        if (i >= statements.length) throw new ParseError(st.line, "noblockend", "note");
      }
      rows.push({ st, note: lines.join("<br>"), id: key(note[1]) });
    } else if (text === "}") {
      rows.push({ st, close: true });
    } else if (/^direction\b/.test(text) && !NAME_FIRST.test(text)) {
      const way = text.match(/^direction\s+(TB|TD|BT|LR|RL)$/);
      if (way && !rows.some((r) => r.open)) direction = way[1] === "TB" ? "TD" : way[1];
    } else if (/^-{2,}$/.test(text) || (IGNORED.test(text) && !NAME_FIRST.test(text) && !TRANSITION.test(text))) {
      ignored++;
    } else {
      const move = text.match(TRANSITION);
      const only = !move && text.match(ONLY);
      if (move) rows.push({ st, from: move[1], to: move[2], label: move[3] || "" });
      else if (only && only[1] !== "[*]") {
        if (only[2]) describe(key(only[1]), only[2]);
        rows.push({ st, id: key(only[1]) });
      } else throw new ParseError(st.line, "syntax", text.slice(0, 40));
    }
  }

  const composite = new Set(rows.filter((r) => r.open).map((r) => r.id));
  const box = (id) => {
    if (composite.has(id)) return id;
    const sort = special.get(id);
    if (sort) return `${id}@{shape: ${sort}}`;
    return `${id}("${quote((names.get(id) || [written.get(id)]).join("<br>"))}")`;
  };
  const end = (raw, which) => (raw === "[*]" ? `__${which}_${scopes[scopes.length - 1]}(["${words[which]}"])` : box(key(raw)));
  for (const r of rows) {
    const say = (text) => out.push({ line: r.st.line, text });
    if (r.open) {
      say(`subgraph ${r.id} ["${quote((names.get(r.id) || [written.get(r.id)]).join(" "))}"]`);
      scopes.push(++scopeCount);
    } else if (r.close) {
      if (scopes.length < 2) throw new ParseError(r.st.line, "syntax", "}");
      scopes.pop();
      say("end");
    } else if (r.note !== undefined) {
      say(`${box(r.id)} -.- __note_${++notes}["${quote(r.note)}"]:::opt`);
    } else if (r.from) {
      say(`${end(r.from, "start")} -->${r.label ? `|"${quote(r.label)}"|` : ""} ${end(r.to, "end")}`);
    } else say(box(r.id));
  }
  if (scopes.length > 1) throw new ParseError(statements[statements.length - 1].line, "noblockend", "state {");
  return { statements: out, direction: direction || "TD", ignored };
}
