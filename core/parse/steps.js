import { FULL_WIDTH } from "../text.js";
import { ANSWER, ASKS, BULLET, GREETING, IF, LONG_NAME, NAME, NOTE, NOTE_HEAD, NUM, NUMBERED, OTHERWISE, PROCESS, SIGNOFF, SMALL_TALK, STEP_ARROW, branchOf, numberOf } from "./wording.js";

const ONE_CJK = "[\\u3400-\\u9fff）)」』】]";
const TIGHT = new RegExp(`(?<=${ONE_CJK})\\s*[>＞]\\s*(?=[\\u3400-\\u9fff（(「『【])`, "g");

function unpack(st) {
  const text = st.text.replace(TIGHT, " -> ");
  const out = [];
  let rest = text;
  if (/^[（(]?1\s*[.)、．）]/.test(text)) {
    for (let n = 2; ; n++) {
      const at = rest.slice(2).search(new RegExp(`(?:[（(]|(?<!\\d))${n}\\s*[.)、．）](?!\\d)`));
      if (at < 0) break;
      out.push(rest.slice(0, at + 2));
      rest = rest.slice(at + 2);
    }
  } else if ((text.match(/[①-⑳]/g) || []).length > 1) {
    const parts = text.split(/(?=[①-⑳])/).filter((x) => x.trim());
    rest = parts.pop();
    out.push(...parts);
  }
  return [...out, rest].map((t) => ({ ...st, text: out.length ? t.trim().replace(/[；;，,、]\s*$/, "") : t })).filter((x) => x.text);
}

export function pickSteps(statements) {
  let title = "";
  let skipped = 0;
  const rows = statements.flatMap(unpack).map((s) => {
    const heading = /^#{1,6}\s/.test(s.text);
    const text = s.text.replace(/^#{1,6}\s+/, "").replace(/\*\*|`/g, "").replace(/^[├└│|]?[├└]?[─━]+\s*/, "• ");
    const bullet = !heading && BULLET.test(text);
    const inner = (bullet ? text.replace(BULLET, "") : text).replace(/^\[[ xX]?\]\s*/, "");
    const kind = NUMBERED.test(inner) && inner.replace(NUMBERED, "") ? "number" : heading ? "heading" : bullet ? "bullet" : "plain";
    const mark = kind === "number" ? inner.match(NUMBERED)[0] : "";
    const bare = (kind === "number" ? inner.replace(NUMBERED, "") : inner).trim();
    const style = !mark ? "" : /^\d+(?:\.\d+)+\s/.test(mark) ? "deep" : /^\d/.test(mark) ? "digit" : /^[（(]/.test(mark) ? "bracket" : new RegExp(`^${NUM}`).test(mark) ? "han" : "word";
    return { ...s, kind, style, no: numberOf(mark), text: bare, free: STEP_ARROW.test(bare) || IF.test(bare) || OTHERWISE.test(bare) };
  });
  const notes = rows.filter((r, i) => i > 1 && (NOTE.test(r.text) || (i > rows.length - 3 && (SMALL_TALK.test(r.text) || SIGNOFF.test(r.text)))));
  for (const n of notes.filter((r) => NOTE_HEAD.test(r.text))) {
    for (let k = rows.indexOf(n) + 1; k < rows.length && rows[k].kind !== "heading" && !(rows[k].style === "han" && n.style === "han"); k++) {
      if (rows[k].kind === "plain" && rows[k].free) break;
      if (!notes.includes(rows[k])) notes.push(rows[k]);
    }
  }
  const from = rows.indexOf(notes.find((n) => SMALL_TALK.test(n.text) || SIGNOFF.test(n.text)));
  for (const r of from > 0 ? [...new Set([...notes, ...rows.slice(from)])] : notes) { rows.splice(rows.indexOf(r), 1); skipped++; }

  const digits = rows.filter((r) => r.style === "digit");
  const run = digits.length > 1 && digits.every((r, i) => r.no === i + 1);
  const outline = run && rows.some((r) => r.style === "han");
  if (outline) for (const r of rows) if (r.style === "han") r.kind = "heading";

  const count = (kind) => rows.filter((r) => r.kind === kind).length;
  const parents = rows.filter((r, i) => /plain|heading/.test(r.kind) && rows[i + 1] && rows[i + 1].kind === "bullet");
  const answers = (r) => { const b = branchOf(r.text); return Boolean(b) && ANSWER.test(b.label); };
  const underQuestion = (r, i) => i > 0 && answers(r) && (ASKS.test(rows[i - 1].text) || underQuestion(rows[i - 1], i - 1));
  const under = new Set(rows.filter(underQuestion));
  const marked = count("number") > 1 ? "number" : parents.length > 1 ? "parent" : rows.filter((r) => r.kind === "bullet" && !under.has(r)).length > 1 ? "bullet" : "";
  const depth = Math.min(...rows.filter((r) => r.kind === marked && r.style !== "deep").map((r) => r.indent));
  const isStep = (r) => !under.has(r) && r.style !== "deep"
    && (marked === "parent" ? parents.includes(r) : (r.kind === marked && r.indent <= depth + 1 && (r.style !== "bracket" || !run)) || (r.free && r.kind !== "bullet" && (!marked || r.indent <= depth + 1) && r.kind !== "heading"));

  const first = rows[0];
  const others = rows.slice(1);
  const names = first && others.length && !isStep(first) && first.text.length <= 40 && !under.has(others[0]) && (
    ((first.kind === "heading" || /[:：]$/.test(first.text)) && (others.length > 1 || others[0].free))
    || (first.kind === "plain" && first.text.length <= 24 && !/[，。！!?？]/.test(first.text) && !SMALL_TALK.test(first.text) && !GREETING.test(first.text) && (
      (marked === "number" && isStep(others[0])) || outline
      || (others.length > 1 && PROCESS.test(first.text) && !others.some((r) => r.text.includes(first.text) || PROCESS.test(r.text)))
      || (others.every((r) => STEP_ARROW.test(r.text)) && !others.some((r) => r.text.split(STEP_ARROW).some((x) => x && x.trim() === first.text))))));
  if (names) {
    rows.shift();
    if (first.kind === "heading" || !(SMALL_TALK.test(first.text) || /[，。！!]/.test(first.text))) title = first.text.replace(/\s*(?:如下(?:所示)?|as follows)?\s*[:：]?$/i, "").replace(/^[【［「]|[】］」]$/g, "").trim();
    else skipped++;
  }

  const steps = rows.filter((r) => isStep(r) && !r.free);
  const long = steps.map((r) => (r.text.match(LONG_NAME) || [])[1]);
  const longNames = long.filter(Boolean).length * 2 > steps.length && !steps.some((r) => FULL_WIDTH.test(r.text))
    && new Set(long.map((name, k) => name || steps[k].text)).size === steps.length;

  const items = [];
  if (marked) {
    for (const r of rows) {
      const last = items[items.length - 1];
      if (isStep(r)) {
        const [, name, detail] = (!r.free && (r.text.match(NAME) || (longNames && r.text.match(LONG_NAME)))) || [];
        items.push({ ...r, listed: r.kind === marked, ...(name ? { text: name, sub: detail } : { text: r.text.replace(/[:：]$/, "") }), under: [] });
      } else if (last && r.kind !== "heading" && (r.kind === "bullet" || r.kind === "number" || r.indent > depth || under.has(r))) last.under.push(r);
      else skipped++;
    }
    for (const item of items) {
      const ways = item.under.map((r) => branchOf(r.text));
      if (ways.length > 1 && ways.every(Boolean) && (item.under.every((r) => STEP_ARROW.test(r.text)) || ASKS.test(item.text) || ways.every((w) => ANSWER.test(w.label)))) {
        item.branches = ways;
        continue;
      }
      for (const r of item.under) {
        if ((item.sub || "").length + r.text.length <= 40) item.sub = [item.sub, r.text.replace(/[。；;]$/, "")].filter(Boolean).join("、");
        else skipped++;
      }
    }
  } else {
    let end = rows.length;
    for (let i = Math.max(1, rows.length - 3); i < rows.length; i++) if (SIGNOFF.test(rows[i].text)) { end = i; break; }
    rows.forEach((r, i) => {
      const chat = statements.length > 2 && ((i < 2 && GREETING.test(r.text)) || ((i === 0 || i === end - 1) && SMALL_TALK.test(r.text)));
      const last = items[items.length - 1];
      if (i >= end || chat || r.kind === "heading") skipped++;
      else if (under.has(r) && last && (under.has(rows[i + 1]) || last.branches)) (last.branches = last.branches || []).push(branchOf(r.text));
      else items.push(r);
    });
    const levels = [...new Set(items.map((r) => r.indent))];
    if (levels.length > 2 && items[0].indent === Math.min(...levels) && !items.some((r) => r.free || r.branches || ASKS.test(r.text))) {
      items.forEach((r, i) => { r.next = items.slice(i + 1, items.findIndex((x, k) => k > i && x.indent <= r.indent) + 1 || undefined).filter((x, k, all) => x.indent > r.indent && x.indent === all[0].indent).map((x) => x.text); });
    }
    if (levels.length === 2 && !items.some((r) => r.free || r.branches || ASKS.test(r.text) || r.next)) {
      const top = Math.min(...levels);
      const heads = items.filter((r) => r.indent === top);
      const below = (r) => { const at = items.indexOf(r) + 1; const end = items.findIndex((x, k) => k >= at && x.indent === top); return items.slice(at, end < 0 ? undefined : end); };
      const full = heads.filter((r) => below(r).length > 1);
      if (full.length > 1 && full.length >= heads.length - 1 && !PROCESS.test(title) && items[0].indent === top) {
        const root = title || (below(items[0]).length ? "" : heads.shift().text);
        for (const r of heads) r.next = below(r).map((x) => x.text);
        for (const r of items) if (!r.next) r.next = [];
        if (title) items.unshift({ ...items[0], text: title });
        if (root) items[0].next = heads.map((r) => r.text);
        return { title: "", items, skipped };
      }
    }
    if (items.length === 1 && !items[0].free) {
      const words = items[0].text.split(/\s+/);
      if (words.length > 2 && words.every((w) => /^[\u3400-\u9fff]{1,6}$/.test(w))) return { title, items: words.map((text) => ({ ...items[0], text })), skipped };
      items[0].alone = true;
    }
  }
  return { title, items: items.length ? items : rows, skipped };
}
