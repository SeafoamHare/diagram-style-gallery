import { CJK } from "../text.js";
import { cleanLabel } from "./label.js";
import { ANSWER, ASKS, BACK_TO, CONNECTIVE, GO_ON, IF, IF_AT, JUMP, LEAVES, OPEN_END, OPEN_START, OTHERWISE, STEP_ARROW, areOpposites, hanNumber, sameName } from "./wording.js";

function looksRenamed(nodes, edges) {
  const near = (a, b) => {
    const [x, y] = [sameName(a), sameName(b)].map((t) => [...t.replace(/[?.!。]$/, "")]);
    const [short, long] = x.length < y.length ? [x, y] : [y, x];
    if (short.length < 2) return false;
    if (long.length - short.length <= Math.max(1, short.length / 2) && long.join("").includes(short.join(""))) return true;
    if (short.length < 4) return false;
    let row = Array.from({ length: short.length + 1 }, (_, i) => i);
    long.forEach((ch, i) => { const next = [i + 1]; short.forEach((c, j) => next.push(Math.min(row[j + 1] + 1, next[j] + 1, row[j] + (c === ch ? 0 : 1)))); row = next; });
    return row[short.length] <= Math.floor(short.length / 4);
  };
  const joined = (a, b) => edges.some((e) => (e.from === a.id && e.to === b.id) || (e.from === b.id && e.to === a.id));
  return nodes.slice(1).filter((n) => !edges.some((e) => e.to === n.id)).flatMap((n) => {
    const like = nodes.find((o) => o !== n && !joined(o, n) && !edges.some((e) => e.from === o.id) && near(o.lines[0], n.lines[0]));
    return like ? [{ lost: n.id, like: like.id }] : [];
  });
}

export function parseSteps({ title, items, skipped }, direction) {
  const nodes = new Map();
  const names = new Map();
  const edges = [];
  const numbers = new Map();
  const touch = (label, sub) => {
    const lines = cleanLabel(label);
    const spelled = lines.join("\n");
    if (!spelled) return null;
    if (!names.has(sameName(spelled))) names.set(sameName(spelled), spelled);
    const key = names.get(sameName(spelled));
    if (!nodes.has(key)) {
      const asks = /[?？]$/.test(key);
      nodes.set(key, { id: key, lines, shape: asks ? "diamond" : "box", role: "service", explicitRole: false, cluster: null });
    }
    const node = nodes.get(key);
    if (sub && node.lines.length === lines.length) node.lines = [...node.lines, sub];
    return key;
  };
  const link = (from, to, label, kind, line) => {
    if (from && to) edges.push({ from, to, kind, label: label || "", head: "arrow", tail: "", line });
  };
  const joined = [];
  for (const s of items) {
    const last = joined[joined.length - 1];
    if (last && !s.next && (OPEN_END.test(last.text) || OPEN_START.test(s.text)) && s.text.replace(OPEN_START, "").trim()) {
      last.text = `${last.text.replace(OPEN_END, "")} -> ${s.text.replace(OPEN_START, "")}`;
    } else joined.push({ ...s });
  }

  let longest = 0;
  let open = [];
  let before = null;
  let asked = null;
  let condition = "";
  const jumps = [];
  const order = [];
  const arrowed = joined.filter((s) => s.listed && STEP_ARROW.test(s.text)).length;
  const mostlyPlain = arrowed * 2 < joined.filter((s) => s.listed).length;
  const say = (yes) => (CJK.test(asked) ? (yes ? "是" : "否") : yes ? "yes" : "no");
  const goingOn = () => {
    const on = open.filter((o) => o.label || !LEAVES.test(o.from));
    return on.length ? on : open.slice(0, 1);
  };
  const step = (text, line, sub) => {
    const to = touch(text, sub);
    if (!to) return null;
    const came = open.some((o) => o.from === to) ? [] : open.length > 1 ? goingOn() : open;
    for (const o of came) link(o.from, to, o.label, "solid", line);
    before = came.length ? came[0].from : null;
    open = [{ from: to, label: "" }];
    if (nodes.get(to).shape === "diamond") asked = to;
    return to;
  };
  const otherwise = (text, line) => {
    const to = touch(text.replace(OTHERWISE, "") || text);
    link(asked, to, say(false), "solid", line);
    const yes = edges.find((e) => e.from === asked && e.to !== to);
    open = open.filter((o) => o.from !== asked);
    if (yes) {
      yes.label = yes.label || say(true);
      open.push({ from: to, label: "" });
    } else open = [{ from: asked, label: say(true) }];
    asked = null;
    condition = "";
  };
  const SPLIT = items.length === 1 && items[0].alone && !/[，。；]/.test(items[0].text) ? /[，。；;、]|,(?!\d)/ : /[，。；;]|,(?!\d)/;
  const plain = (text, line) => {
    for (const part of text.replace(/(否則|不然|若否|反之|otherwise|else)\s*[，,]/gi, "$1 ").replace(/^((?:首先|然後|接著|接下來|最後|first|then|next|finally))\s*[，,:：]\s*/i, "").split(SPLIT)) {
      const bare = part.trim().replace(CONNECTIVE, "");
      if (OTHERWISE.test(bare) && asked) otherwise(bare, line);
      else if (OTHERWISE.test(bare) && before) {
        const main = open;
        open = [{ from: before, label: "" }];
        step(bare, line);
        open = [...open, ...main];
      }
      else step(bare, line);
    }
  };
  const conditional = (text, line) => {
    const [, when, then] = text.match(IF) || [];
    if (!when) { plain(text, line); return; }
    if (asked && condition && areOpposites(condition, when)) { otherwise(then, line); return; }
    step(`${when.replace(/(?:的話)?[?？]?$/, "")}${CJK.test(when) ? "？" : "?"}`, line);
    const question = asked;
    condition = when;
    open = [{ from: question, label: say(true) }];
    const parts = then.split(/(?=[，,；;。]\s*(?:否則|不然|若否|反之|otherwise|else))/i);
    plain(parts[0], line);
    if (parts[1]) plain(parts.slice(1).join(""), line);
    else if (asked === question) open = [...open, { from: question, label: say(false) }];
  };
  const conditions = (text, line) => {
    for (const one of text.split(/[；;，,]\s*(?=(?:如果|若是|若(?!否)|假如|要是|if\s))/i)) conditional(one, line);
  };
  const branch = (question, ways, line) => {
    nodes.get(question).shape = "diamond";
    open = [];
    for (const way of ways) {
      const at = (way.text.match(JUMP) || []).slice(1).find(Boolean);
      if (GO_ON.test(way.text)) { open.push({ from: question, label: way.label }); continue; }
      if (at) { jumps.push({ from: question, label: way.label, no: at, line, text: way.text }); continue; }
      const [name, ...then] = way.text.split(STEP_ARROW).filter((x, i) => i % 2 === 0);
      let end = touch(name);
      link(question, end, way.label, "solid", line);
      for (const more of then) { const to = touch(more); link(end, to, "", "solid", line); end = to || end; }
      if (end) open.push({ from: end, label: "" });
    }
    if (jumps.some((j) => j.from === question)) open = open.filter((o) => o.label || !LEAVES.test(o.from));
    asked = null;
    condition = "";
  };

  const owned = joined.some(({ text }) => STEP_ARROW.test(text) && /(?:：|:\s)\s*\S/.test(text.split(STEP_ARROW)[0]));
  const NAMED = owned ? /^(.+?(?:：|:\s).+?)\s*(?:：\s*|:\s+)(.+)$/ : /^(.+?)\s*(?:：\s*|:\s+)(.+)$/;
  for (const { text, line, sub, whole, listed, next, label, branches, no } of joined) {
    if (next) {
      const from = touch(text, sub);
      for (const to of next) link(from, touch(to), label, "solid", line);
      longest = Math.max(longest, nodes.size);
      continue;
    }
    if (branches) {
      const question = step(text, line, sub);
      order.push(question);
      if (no) numbers.set(no, question);
      if (question) branch(question, branches, line);
      longest = Math.max(longest, nodes.size);
      continue;
    }
    const parts = text.split(STEP_ARROW);
    if (parts.length > 1) {
      const named = parts[parts.length - 1].match(NAMED);
      if (named) parts[parts.length - 1] = named[1];
      const inList = listed && mostlyPlain;
      const known = nodes.size;
      let from = touch(parts[0]);
      if (inList && nodes.size > known) {
        for (const o of open.length > 1 ? goingOn() : open) link(o.from, from, o.label, "solid", line);
      }
      if (no) numbers.set(no, from);
      order.push(from);
      let answer = "";
      let rule = "";
      for (let i = 2; i < parts.length; i += 2) {
        if (i === parts.length - 1 && !named && IF.test(parts[i])) { rule = parts[i]; break; }
        if (i < parts.length - 1 && from && ASKS.test(from) && ANSWER.test(parts[i].trim())) { answer = parts[i].trim(); continue; }
        const to = touch(parts[i]);
        const mark = parts[i - 1];
        const kind = mark.includes(".") ? "dashed" : /[=＝]{2}/.test(mark) ? "thick" : "solid";
        link(from, to, named && i === parts.length - 1 ? named[2] : answer, kind, line);
        answer = "";
        if (to) from = to;
      }
      open = inList && from ? [{ from, label: "" }] : [];
      before = asked = null;
      condition = "";
      if (rule) { open = [{ from, label: answer }]; conditions(rule, line); }
      longest = Math.max(longest, (parts.length + 1) / 2);
      continue;
    }
    const at = text.search(IF_AT);
    const was = nodes.size;
    if (whole) step(text, line, sub);
    else if (at >= 0 && IF.test(text.slice(at).replace(/^[，。；、,]\s*/, ""))) {
      if (at > 0) plain(text.slice(0, at), line);
      const [rule, ...after] = text.slice(at).replace(/^[，。；、,]\s*/, "").split("。");
      conditions(rule, line);
      if (after.join("").trim()) plain(after.join("。"), line);
    } else if (OTHERWISE.test(text) && asked) plain(text, line);
    else if (sub || (listed && !OTHERWISE.test(text))) step(text.replace(/[。；;]$/, ""), line, sub);
    else plain(text, line);
    const here = [...nodes.keys()][was] || (open[0] && open[0].from);
    order.push(here);
    if (no) numbers.set(no, here);
    longest = Math.max(longest, nodes.size);
  }
  const placeOf = (no) => numbers.get(no) || (numbers.size ? null : order[no - 1]);
  for (const { from, label, no, line, text } of jumps) link(from, placeOf(Number(no) || hanNumber(no)) || touch(text), label, "solid", line);
  for (const n of [...nodes.values()]) {
    if (n.lines.length > 1 || edges.some((e) => e.from === n.id) || !edges.some((e) => e.to === n.id)) continue;
    const target = (text) => { const [, name] = text.match(BACK_TO) || []; return name && names.get(sameName(name)); };
    const [, first, then] = n.lines[0].match(/^(.{2,}?)(?:[，,；;]|\s+and\s+(?:then\s+)?)\s*(.+)$/i) || [];
    const onward = first && !names.has(sameName(first)) && target(then);
    if (onward && onward !== n.id) { n.lines[0] = first; link(n.id, onward, "", "solid"); continue; }
    const back = target(n.lines[0]);
    if (!back || back === n.id) continue;
    for (const e of edges) if (e.to === n.id) e.to = back;
    nodes.delete(n.id);
  }
  for (const n of nodes.values()) if (edges.filter((e) => e.from === n.id && e.label).length > 1) n.shape = "diamond";
  for (const n of nodes.values()) {
    if (n.shape === "box" && !edges.some((e) => e.to === n.id) && edges.some((e) => e.from === n.id)) Object.assign(n, { shape: "pill", role: "input" });
  }
  const boxes = [...nodes.values()];
  return { title, auto: !direction, direction: direction || (longest > 6 ? "TD" : "LR"), nodes: boxes, clusters: [], edges, ignored: 0, skipped, steps: true, renamed: looksRenamed(boxes, edges) };
}
