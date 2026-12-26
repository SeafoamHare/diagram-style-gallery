import { ParseError } from "./error.js";
import { BULLET, LEAVES, NUMBERED, STEP_ARROW, branchOf } from "./wording.js";

const DOWN = /^[\s|│┃┆┊╎]*(?:[↓⬇▼▽⇩⇓🡓]\ufe0f?|(?!))[\s|│┃┆┊╎]*(?:[（(:：]?\s*([^\s|│┃（(:：].{0,30}?)\s*[)）]?)?$/u;
const BAR = /^\s*[|│┃┆┊╎]\s*$/;
const BOX_EDGE = /^[\s|│┃┌┐└┘├┤┬┴┼─━═╔╗╚╝╠╣╦╩║╭╮╰╯+=*-]*$/;
const BOX_CORNER = /[┌┐└┘╔╗╚╝╭╮╰╯]|\+[-=]{3,}\+/;

export function readColumn(source) {
  const raw = source.replace(/\r\n?/g, "\n").split("\n");
  const fences = raw.flatMap((l, i) => (/^\s*```/.test(l) ? [i] : []));
  let [from, to] = [0, raw.length];
  for (let k = 0; k < fences.length; k += 2) {
    const end = fences[k + 1] === undefined ? raw.length : fences[k + 1];
    if (raw.slice(fences[k] + 1, end).some((l) => DOWN.test(l) || BOX_CORNER.test(l))) { [from, to] = [fences[k] + 1, end]; break; }
  }
  const drawn = raw.slice(from, to).filter((l) => BOX_CORNER.test(l) && BOX_EDGE.test(l)).length > 1;
  if (drawn && raw.slice(from, to).some((l) => l.split(/[│┃║|]/).filter((c) => /[\p{L}\p{N}]/u.test(c)).length > 1 || l.split(/[┌╔╭]/).length > 2)) {
    throw new ParseError(from + 1, "boxart");
  }

  const parts = [];
  let gap = true;
  let kept = 0;
  raw.forEach((text, i) => {
    if (i < from || i >= to) return;
    const last = parts[parts.length - 1];
    const label = text.match(DOWN);
    const down = label || (/^\s*[vV]\s*$/.test(text) && i > 0 && BAR.test(raw[i - 1]));
    if (down) {
      if (last && last.arrow) last.label = last.label || (label && label[1]) || "";
      else parts.push({ arrow: true, label: (label && label[1]) || "" });
      gap = true;
    } else if (!text.trim() || BAR.test(text) || (drawn && BOX_EDGE.test(text))) gap = true;
    else {
      const bare = (drawn ? text.replace(/^[\s│┃║|]+|[\s│┃║|]+$/g, "") : text).trim();
      if (gap || !last || last.arrow) parts.push({ block: [bare], line: i + 1 });
      else last.block.push(bare);
      gap = false;
    }
  });
  if (!parts.some((p) => p.arrow)) {
    if (drawn) throw new ParseError(from + 1, "boxart");
    return null;
  }

  const items = [];
  const plainName = (t) => t.replace(/\*\*|`/g, "").replace(BULLET, "").replace(NUMBERED, "").replace(/^\[([^[\]]+)\]$/, "$1").trim();
  const names = (part) => (STEP_ARROW.test(part.block[0]) ? part.block[0].split(STEP_ARROW).filter((x, i) => i % 2 === 0) : [part.block[0]]).map(plainName).filter(Boolean);
  const TREE = /^[├└|+`\\│]?[─━-]+\s*/;
  const waysOf = (part) => part.block.slice(1).filter((l) => TREE.test(l)).map((l) => branchOf(l.replace(TREE, ""))).filter(Boolean);
  const endsOf = (part) => {
    const ways = waysOf(part);
    if (ways.length < 2) return [names(part).at(-1)];
    const on = ways.filter((w) => !LEAVES.test(w.text));
    return (on.length ? on : ways).map((w) => w.text);
  };
  const used = new Set();
  const use = (part) => {
    if (used.has(part)) return;
    used.add(part);
    kept += part.block.length;
    const all = names(part);
    const ways = waysOf(part);
    if (ways.length > 1) {
      for (const w of ways) items.push({ text: all[0], line: part.line, next: [w.text], label: w.label });
      return;
    }
    const sub = all.length === 1 ? part.block.slice(1).map(plainName).join(" · ") : "";
    all.forEach((text, i) => items.push({ text, sub, line: part.line, next: all[i + 1] ? [all[i + 1]] : [] }));
  };
  parts.forEach((p, i) => {
    const [a, b] = [parts[i - 1], parts[i + 1]];
    if (!p.arrow || !a || !b || !names(a).length || !names(b).length) return;
    use(a);
    use(b);
    for (const end of endsOf(a)) items.push({ text: end, line: a.line, next: [names(b)[0]], label: p.label });
  });
  if (!items.length) return null;
  const written = raw.filter((l) => l.trim() && !/^\s*```/.test(l) && !DOWN.test(l) && !BAR.test(l) && !/^\s*[vV]\s*$/.test(l) && !(drawn && BOX_EDGE.test(l))).length;
  return { title: "", items, skipped: written - kept };
}
