import { parse } from "./parse/index.js";
import { STEP_ARROW } from "./parse/wording.js";
import { CJK } from "./text.js";

const read = (source) => { const res = parse(source); return res.ok ? res.graph : null; };
const oneLine = (text) => String(text).replace(/\s+/g, " ").trim();

const LEFT = "(?<=^|[\\s>＞→:：.．,，、。;；)）\\]】}|\"'`(（\\[{/\\\\*_-])";
const RIGHT = "(?=$|[\\s\\-－–—=＝<>＞→~:：,，、。;；(（\\[【{|\"'`)）\\]}/\\\\*_&])";
const WIDE = { "?": "?？", "!": "!！", "(": "(（", ")": ")）", ",": ",，", ":": ":：" };
const literal = (ch) => ch.replace(/[\\^$.*+?()[\]{}|/-]/, "\\$&");
const literalText = (text) => [...text].map(literal).join("");

function finder(name) {
  const chars = [...name.replace(/\s+/g, "")].map((ch) => {
    const plain = ch.normalize("NFKC");
    return WIDE[plain] ? `[${[...WIDE[plain]].map(literal).join("")}]` : literal(ch);
  });
  return new RegExp(`${LEFT}${chars.join("[ \\t]*")}${RIGHT}`, "gim");
}

function onlyRenamed(a, b, at, name) {
  const place = (g) => new Map(g.nodes.map((n, i) => [n.id, i]));
  const [p, q] = [place(a), place(b)];
  const flows = (g, where) => g.edges.map((e) => [where.get(e.from), where.get(e.to), e.label || (e.lines || []).join(" "), e.kind].join()).join(";");
  return a.nodes.length === b.nodes.length && a.edges.length === b.edges.length && flows(a, p) === flows(b, q) && a.title === b.title
    && a.nodes.every((n, i) => (i === at ? oneLine(b.nodes[i].lines[0]) === name : n.lines.join("\n") === b.nodes[i].lines.join("\n")));
}

export function rename(source, id, wanted) {
  const before = read(source);
  const name = oneLine(wanted);
  const at = before ? before.nodes.findIndex((n) => n.id === id) : -1;
  if (at < 0 || !name) return null;
  const old = oneLine(before.nodes[at].lines[0] || "");
  if (old === name) return { source, id };

  const quoted = `"${name.replace(/"/g, "#quot;")}"`;
  /** @type {[number, number][]} */
  const all = [...source.matchAll(finder(old || id))].map((m) => [m.index, m.index + m[0].length]);
  const put = (spots, text) => {
    let out = "";
    let from = 0;
    for (const [start, end] of spots) { out += source.slice(from, start) + text; from = end; }
    return out + source.slice(from);
  };
  /** @param {number[]} spot */
  const inQuotes = ([start]) => source[start - 1] === '"';
  const wholeLabel = ([start, end]) => {
    const rest = (/[[({]/.test(source[start - 1] || "") && source.slice(end).match(/^[^\])}|"\n]*/)) || [""];
    return put([[start, end + rest[0].length]], `${quoted.slice(0, -1)}${rest[0]}"`);
  };
  const bare = !before.steps && old === id;
  const tries = [
    ...(bare ? [
      ...all.map((spot) => () => put([spot], `${source.slice(...spot)}${/["|()[\]{}<>]/.test(name) ? `[${quoted}]` : `[${name}]`}`)),
      () => source.replace(new RegExp(`^([ \\t]*(?:participant|actor)[ \\t]+${literalText(id)})[ \\t]*$`, "m"), (m, head) => `${head} as ${name}`),
      () => `${source.replace(/\s+$/, "")}\n  state ${quoted} as ${id}`,
    ] : []),
    () => put(all, name),
    ...all.flatMap((spot) => [() => put([spot], name), () => (inQuotes(spot) ? put([spot], quoted.slice(1, -1)) : wholeLabel(spot))]),
  ];
  for (const attempt of tries) {
    const text = attempt();
    const after = read(text);
    if (after && onlyRenamed(before, after, at, name)) return { source: text, id: after.nodes[at].id };
  }
  if (before.steps) {
    const other = before.nodes.find((n) => oneLine(n.lines[0]) === name);
    const after = other && read(put(all, name));
    if (after && after.nodes.length === before.nodes.length - 1) return { source: put(all, name), id: other.id, merged: true };
  }
  return null;
}

const freeName = (graph, wanted) => {
  const taken = new Set(graph.nodes.map((n) => oneLine(n.lines[0])));
  let name = oneLine(wanted);
  for (let k = 2; taken.has(name); k++) name = `${oneLine(wanted)} ${k}`;
  return name;
};
const freeKey = (graph) => {
  let key = "";
  for (let k = graph.nodes.length + 1; !key || graph.nodes.some((n) => n.id === key); k++) key = `step${k}`;
  return key;
};
const modeOf = (graph) => (graph.steps ? "steps" : graph.kind === "state" ? "state" : "flow");
const labelOf = (edge) => edge.label || (edge.lines || []).join(" ");
const nodeKey = (n) => `${n.id}\u0000${n.lines.join("\n")}`;
const edgeKey = (e) => `${e.from}\u0000${e.to}\u0000${labelOf(e)}\u0000${e.kind}`;
const sameBag = (a, b) => a.length === b.length && [...a].sort().join("\u0001") === [...b].sort().join("\u0001");
const sameNodes = (after, nodes) => sameBag(after.nodes.map(nodeKey), nodes.map(nodeKey));

function edgesFit(after, kept, added) {
  if (after.length !== kept.length + added.length) return false;
  const rest = [...after];
  for (const want of added) {
    const at = rest.findIndex((e) => e.from === want.from && e.to === want.to && want.labels.includes(labelOf(e)));
    if (at < 0) return false;
    rest.splice(at, 1);
  }
  return sameBag(rest.map(edgeKey), kept.map(edgeKey));
}

const OPEN = { "[": "]", "(": ")", "{": "}" };
function mask(text) {
  const closers = [];
  let quoted = false;
  let out = "";
  for (const ch of text.split("")) {
    const inside = quoted || closers.length > 0;
    if (quoted) {
      if (ch === '"') quoted = false;
      out += ch === '"' && !closers.length ? ch : "\u0001";
    } else if (ch === '"') {
      quoted = true;
      out += closers.length ? "\u0001" : ch;
    } else if (OPEN[ch]) {
      out += inside ? "\u0001" : ch;
      closers.push(OPEN[ch]);
    } else if (closers.length && ch === closers[closers.length - 1]) {
      closers.pop();
      out += closers.length ? "\u0001" : ch;
    } else out += inside ? "\u0001" : ch;
  }
  return out;
}

const FLOW_LINK = /\s*[<xo]?(?:--+>|--+[xo](?=[\s|])|---+|==+>|==+[xo](?=[\s|])|===+|-\.+->|-\.+-[xo](?=[\s|])|-\.+-|~~~+|--\s*(?:"[^"]*"|[^\s-](?:.*?[^\s-])?)\s*(?:--+>|--+[xo](?=\s)|---*)|==\s*(?:"[^"]*"|[^\s=](?:.*?[^\s=])?)\s*(?:==+>|==+[xo](?=\s)|===*)|-\.\s*(?:"[^"]*"|[^\s.](?:.*?[^\s.])?)\s*(?:\.+->|\.+-[xo](?=\s)|\.+-))(?:\s*\|(?:"[^"]*"|[^|])*\|)?\s*/g;
const linkPattern = (mode) => (mode === "steps" ? new RegExp(STEP_ARROW.source, "g") : new RegExp(FLOW_LINK.source, "g"));

function partsOf(line, mode) {
  const masked = mask(line);
  const segs = [];
  const links = [];
  let from = 0;
  for (const m of masked.matchAll(linkPattern(mode))) {
    if (!m[0].trim() || m.index === 0) continue;
    segs.push({ start: from, end: m.index });
    links.push({ start: m.index, end: m.index + m[0].length });
    from = m.index + m[0].length;
  }
  segs.push({ start: from, end: line.length });
  const text = ({ start, end }) => line.slice(start, end);
  return { segs: segs.map((x) => ({ ...x, text: text(x) })), links: links.map((x) => ({ ...x, text: text(x) })) };
}

const BOUND = "[\\p{L}\\p{N}_-]";
const idPattern = (id) => new RegExp(`(?<!${BOUND})${id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?!${BOUND})`, "u");
const nameOf = (node) => oneLine(node.lines[0] || node.id);
const labelStart = (text) => mask(text).search(/[:：]/);
const namePart = (text) => (labelStart(text) < 0 ? text : text.slice(0, labelStart(text)));
function mentions(text, node, mode) {
  if (mode === "state" && /^__(?:start|end)_/.test(node.id)) return /\[\*\]/.test(text);
  if (mode === "steps") return new RegExp(finder(nameOf(node)).source, "im").test(namePart(text));
  return idPattern(node.id).test(mask(mode === "state" ? namePart(text) : text));
}
const isLone = (text) => text.trim() === "";

function* combos(options, most = 3000) {
  const all = [[]];
  for (const choices of options) {
    const next = [];
    for (const head of all) for (let k = 0; k < choices.length && next.length < most; k++) next.push([...head, k]);
    all.splice(0, all.length, ...next);
  }
  const cost = (picked) => picked.reduce((sum, k) => sum + k, 0);
  yield* all.sort((a, b) => cost(a) - cost(b));
}

const NUMBER = /^(\s*)([（(]?)(\d+)(\s*[.)、．）])/;
function renumbered(original, text) {
  const groupOf = (m) => `${m[1]}|${m[2]}|${m[4]}`;
  const runs = new Map();
  for (const line of original.split("\n")) {
    const m = line.match(NUMBER);
    if (!m) continue;
    const run = runs.get(groupOf(m)) ?? { first: Number(m[3]), next: Number(m[3]), steady: true };
    run.steady &&= Number(m[3]) === run.next;
    run.next = Number(m[3]) + 1;
    runs.set(groupOf(m), run);
  }
  const counting = new Map();
  return text.split("\n").map((line) => {
    const m = line.match(NUMBER);
    const run = m && runs.get(groupOf(m));
    if (!run || !run.steady) return line;
    const n = counting.get(groupOf(m)) ?? run.first;
    counting.set(groupOf(m), n + 1);
    return `${m[1]}${m[2]}${n}${m[4]}${line.slice(m[0].length)}`;
  }).join("\n");
}
function firstFitting(source, candidates, fits) {
  for (const text of candidates) {
    const after = text === source ? null : read(text);
    if (after && fits(after)) {
      const tidy = renumbered(source, text);
      const kept = tidy !== text && read(tidy);
      return kept && fits(kept) ? { source: tidy, graph: kept } : { source: text, graph: after };
    }
  }
  return null;
}

const separatorFor = (label) => (CJK.test(label) ? "：" : ": ");
const quotedLabel = (label) => (/[|"[\](){}]/.test(label) ? `"${label.replace(/"/g, "#quot;")}"` : label);
function edgeLine(graph, from, to, label) {
  const mode = modeOf(graph);
  const node = (id) => graph.nodes.find((n) => n.id === id);
  if (mode === "steps") return `${nameOf(node(from))} -> ${nameOf(node(to))}${label ? `${separatorFor(label)}${label}` : ""}`;
  if (mode === "state") return `  ${from} --> ${to}${label ? ` : ${label}` : ""}`;
  return `  ${from} -->${label ? `|${quotedLabel(label)}|` : ""} ${to}`;
}
const withLine = (source, line) => `${source.replace(/\s+$/, "")}\n${line}`;

export function addAfter(source, id, wanted, label = "") {
  const before = read(source);
  const from = before && before.nodes.find((n) => n.id === id);
  if (!from || before.kind) return null;
  const name = freeName(before, wanted);
  const key = freeKey(before);
  const said = oneLine(label);
  const line = before.steps ? `${oneLine(from.lines[0])} -> ${name}${said ? `${separatorFor(said)}${said}` : ""}` : `  ${id} -->${said ? `|${quotedLabel(said)}|` : ""} ${key}["${name}"]`;
  const text = withLine(source, line);
  const after = read(text);
  if (!after || after.nodes.length !== before.nodes.length + 1 || after.edges.length !== before.edges.length + 1) return null;
  const made = after.nodes.find((n) => oneLine(n.lines[0]) === name);
  return made && after.edges.some((e) => e.to === made.id && e.from === id && labelOf(e) === said) ? { source: text, id: made.id } : null;
}

export function insertOn(source, index, wanted) {
  const before = read(source);
  const edge = before && !before.kind ? before.edges[index] : null;
  if (!edge || edge.fromGroup !== undefined || edge.toGroup !== undefined) return null;
  const id = edge.from;
  const from = before.nodes.find((n) => n.id === id);
  const to = before.nodes.find((n) => n.id === edge.to);
  const mode = modeOf(before);
  const name = freeName(before, wanted);
  const kept = before.edges.filter((e) => e !== edge);
  const label = labelOf(edge);
  const fits = (after) => {
    const made = after.nodes.find((n) => oneLine(n.lines[0]) === name && !before.nodes.some((o) => o.id === n.id));
    if (!made || !sameNodes({ nodes: after.nodes.filter((n) => n !== made) }, before.nodes)) return false;
    return edgesFit(after.edges, kept, [{ from: id, to: made.id, labels: [label] }, { from: made.id, to: edge.to, labels: [""] }]);
  };
  const lines = source.split("\n");
  const candidates = [];
  const at = edge.line - 1;
  const line = lines[at] ?? "";
  const { segs, links } = partsOf(line, mode);
  links.forEach((link, j) => {
    if (!mentions(segs[j].text, from, mode) || !mentions(segs[j + 1].text, to, mode)) return;
    const target = segs[j + 1];
    if (mode === "steps" && label && j + 2 === segs.length && labelStart(target.text) >= 0) {
      const split = [`${line.slice(0, link.end)} ${name}${separatorFor(label)}${label}`, `${name} ${link.text.trim()} ${namePart(target.text).trim()}`];
      candidates.push([...lines.slice(0, at), ...split, ...lines.slice(at + 1)].join("\n"));
    }
    const added = mode === "steps" ? `${name} ${link.text.trim()} ` : `${freeKey(before)}["${name}"] --> `;
    candidates.push(lines.map((x, i) => (i === at ? line.slice(0, link.end) + added + line.slice(segs[j + 1].start) : x)).join("\n"));
  });
  if (mode === "steps" && !links.length) {
    const prefix = (text) => text.match(/^\s*(?:[（(]?\d+\s*[.)、．）]\s*|[-*•]\s+)?/)[0];
    candidates.push([...lines.slice(0, at), `${prefix(line)}${name}`, ...lines.slice(at)].join("\n"));
    const last = lines.findLastIndex((x, i) => i < at && mentions(x, from, mode));
    if (last >= 0) candidates.push([...lines.slice(0, last + 1), `${prefix(lines[last])}${name}`, ...lines.slice(last + 1)].join("\n"));
  }
  const found = firstFitting(source, candidates, fits);
  if (!found) return null;
  const made = found.graph.nodes.find((n) => oneLine(n.lines[0]) === name && !before.nodes.some((o) => o.id === n.id));
  return { source: found.source, id: made.id };
}

function lineWithout(line, node, mode) {
  const { segs, links } = partsOf(line, mode);
  const lead = line.match(/^\s*/)[0];
  const out = [];
  segs.forEach((seg, k) => {
    if (!mentions(seg.text, node, mode)) return;
    if (mode === "flow") {
      const refs = mask(seg.text).split("&");
      if (refs.length > 1) {
        let start = seg.start;
        const spans = refs.map((ref) => { const span = [start, start + ref.length]; start += ref.length + 1; return span; });
        spans.forEach(([s, e], r) => {
          if (!idPattern(node.id).test(line.slice(s, e))) return;
          out.push(r > 0 ? line.slice(0, spans[r - 1][1]).replace(/\s+$/, "") + line.slice(e) : line.slice(0, s) + line.slice(s, e).match(/^\s*/)[0] + line.slice(spans[1][0]).trimStart());
        });
        return;
      }
    }
    if (!links.length) return;
    const cut = k > 0 ? [links[k - 1].start, seg.end] : [seg.start, links[0].end];
    const rest = line.slice(0, cut[0]) + line.slice(cut[1]);
    out.push(k > 0 ? rest : lead + rest.trimStart());
  });
  const kept = out.filter((x) => !isLone(x));
  const linked = kept.filter((x) => partsOf(x, mode).links.length);
  return [...linked, null, ...kept.filter((x) => !linked.includes(x))];
}

function healedLines(lines, node, heal, mode) {
  const [into, out] = heal.edges;
  if (into.line === out.line) return null;
  const [at, from] = [into.line - 1, out.line - 1];
  const one = partsOf(lines[at] ?? "", mode);
  const two = partsOf(lines[from] ?? "", mode);
  const j = one.links.findIndex((_, k) => mentions(one.segs[k + 1].text, node, mode));
  const k = two.links.findIndex((_, i) => mentions(two.segs[i].text, node, mode));
  if (j < 0 || k < 0) return null;
  const seg = one.segs[j + 1];
  const after = two.segs[k + 1].text.trim();
  const text = lines[at].slice(0, seg.start) + after + seg.text.match(/\s*$/)[0] + lines[at].slice(seg.end);
  return new Map([[at, [text]], [from, lineWithout(lines[from], node, mode).filter((x) => x !== lines[from] && (x === null || partsOf(x, mode).links.length))]]);
}

export function removeBox(source, id) {
  const before = read(source);
  const node = before && before.nodes.find((n) => n.id === id);
  if (!node || before.kind === "sequence" || /^__/.test(id) || before.nodes.length < 2) return null;
  const mode = modeOf(before);
  const ins = before.edges.filter((e) => e.to === id && e.from !== id);
  const outs = before.edges.filter((e) => e.from === id && e.to !== id);
  const kept = before.edges.filter((e) => e.from !== id && e.to !== id);
  const nodes = before.nodes.filter((n) => n.id !== id);
  const heal = ins.length === 1 && outs.length === 1 && ins[0].from !== outs[0].to && !kept.some((e) => e.from === ins[0].from && e.to === outs[0].to)
    ? { from: ins[0].from, to: outs[0].to, labels: [...new Set([labelOf(ins[0]), labelOf(outs[0])])], edges: [ins[0], outs[0]] } : null;
  const fits = (withHeal) => (after) => sameNodes(after, nodes) && edgesFit(after.edges, kept, withHeal && heal ? [heal] : []);
  const lines = source.split("\n");
  const touched = lines.map((_, i) => i).filter((i) => mentions(lines[i], node, mode)).slice(0, 8);
  if (!touched.length) return null;
  const texts = function* (fixed = new Map()) {
    const at = [...new Set([...fixed.keys(), ...touched])];
    const options = at.map((i) => fixed.get(i) ?? [...lineWithout(lines[i], node, mode), lines[i]]);
    for (const picked of combos(options)) {
      const chosen = new Map(at.map((i, k) => [i, options[k][picked[k]]]));
      yield lines.flatMap((x, i) => (chosen.has(i) ? (chosen.get(i) === null ? [] : [chosen.get(i)]) : [x])).join("\n");
    }
  };
  const joined = heal && healedLines(lines, node, heal, mode);
  for (const tries of heal ? [joined && texts(joined), texts()] : []) {
    const healed = tries && firstFitting(source, tries, fits(true));
    if (healed) return { source: healed.source };
  }
  const plain = firstFitting(source, texts(), fits(false));
  if (!plain) return null;
  if (heal) {
    const label = labelOf(ins[0]) || labelOf(outs[0]);
    const healed = firstFitting(source, [withLine(plain.source, edgeLine(before, heal.from, heal.to, label))], fits(true));
    if (healed) return { source: healed.source };
  }
  return { source: plain.source };
}

function linkWithLabel(text, label) {
  const lead = text.match(/^\s*/)[0];
  const trail = text.match(/\s*$/)[0] || " ";
  let core = text.trim().replace(/\s*\|(?:"[^"]*"|[^|])*\|$/, "");
  const worded = core.match(/^([<xo]?)(--|==|-\.)\s*(?:"[^"]*"|.+?)\s*(--+>|--+[xo]|-+|==+>|==+[xo]|=+|\.+->|\.+-[xo]|\.+-)$/);
  if (worded) {
    const [, tail, open, close] = worded;
    core = tail + (open === "-." ? `-${close}` : /^[-=]+$/.test(close) && close.length < 3 ? open[0].repeat(3) : close);
  }
  return `${lead}${core}${label ? `|${quotedLabel(label)}|` : ""}${trail}`;
}
function edgeSpots(before, edge, mode) {
  const at = edge.line - 1;
  const lines = before.lines;
  const line = lines[at] ?? "";
  const { segs, links } = partsOf(line, mode);
  const node = (id) => before.graph.nodes.find((n) => n.id === id);
  return { at, line, segs, links, spots: links.map((_, j) => j).filter((j) => mentions(segs[j].text, node(edge.from), mode) && mentions(segs[j + 1].text, node(edge.to), mode)) };
}

export function relabel(source, index, wanted) {
  const graph = read(source);
  const edge = graph && graph.edges[index];
  if (!edge || graph.kind === "sequence") return null;
  const label = oneLine(wanted);
  if (labelOf(edge) === label) return { source };
  const mode = modeOf(graph);
  const lines = source.split("\n");
  const { at, line, segs, links, spots } = edgeSpots({ graph, lines }, edge, mode);
  const fits = (after) => sameNodes(after, graph.nodes) && edgesFit(after.edges, graph.edges.filter((e) => e !== edge), [{ from: edge.from, to: edge.to, labels: [label] }])
    && after.edges.some((e) => e.from === edge.from && e.to === edge.to && labelOf(e) === label && e.kind === edge.kind);
  const candidates = spots.map((j) => {
    if (mode === "flow") return line.slice(0, links[j].start) + linkWithLabel(links[j].text, label) + line.slice(links[j].end);
    const seg = segs[j + 1];
    const name = namePart(seg.text).replace(/\s+$/, "");
    const said = label ? (mode === "state" ? ` : ${label}` : `${separatorFor(label)}${label}`) : "";
    return line.slice(0, seg.start) + name + said + line.slice(seg.end).replace(/^\s*$/, "");
  }).map((text) => lines.map((x, i) => (i === at ? text : x)).join("\n"));
  if (mode === "steps") {
    const lead = line.match(/^\s*/)[0];
    for (const j of spots.filter((k) => k + 1 < links.length)) {
      const seg = segs[j + 1];
      const name = namePart(seg.text).trim();
      const said = label ? `${separatorFor(label)}${label}` : "";
      candidates.push(lines.flatMap((x, i) => (i === at ? [line.slice(0, seg.start) + name + said, lead + name + line.slice(seg.end)] : [x])).join("\n"));
    }
  }
  const found = firstFitting(source, candidates, fits);
  return found && { source: found.source };
}

export function unlink(source, index) {
  const graph = read(source);
  const edge = graph && graph.edges[index];
  if (!edge || graph.kind === "sequence") return null;
  const mode = modeOf(graph);
  const lines = source.split("\n");
  const { at, line, segs, links, spots } = edgeSpots({ graph, lines }, edge, mode);
  const lead = line.match(/^\s*/)[0];
  const fits = (after) => sameNodes(after, graph.nodes) && edgesFit(after.edges, graph.edges.filter((e) => e !== edge), []);
  const candidates = spots.flatMap((j) => {
    const left = line.slice(0, links[j].start);
    const after = line.slice(segs[j + 1].start);
    const right = lead + (mode === "flow" ? after : namePart(segs[j + 1].text).trim() + line.slice(segs[j + 1].end));
    return [[], [left], [right], [left, right]].map((kept) => lines.flatMap((x, i) => (i === at ? kept : [x])).join("\n"));
  });
  candidates.push(lines.filter((_, i) => i !== at).join("\n"));
  const found = firstFitting(source, candidates, fits);
  return found && { source: found.source };
}

export function connect(source, from, to, wanted = "") {
  const graph = read(source);
  if (!graph || graph.kind === "sequence" || from === to) return null;
  const isPlain = (id) => graph.nodes.some((n) => n.id === id) && !/^__/.test(id);
  const zone = isPlain(to) ? null : graph.clusters.find((c) => c.id === to);
  if (!isPlain(from) || (!zone && !isPlain(to))) return null;
  const label = oneLine(wanted);
  const text = withLine(source, zone ? `  ${from} --> ${to}` : edgeLine(graph, from, to, label));
  const after = read(text);
  if (!after || !sameNodes(after, graph.nodes)) return null;
  if (!zone) return edgesFit(after.edges, graph.edges, [{ from, to, labels: [label] }]) ? { source: text } : null;
  const made = after.edges.filter((e) => e.from === from && e.toGroup === zone.index && !label);
  return made.length === 1 && edgesFit(after.edges, graph.edges, [{ from, to: made[0].to, labels: [""] }]) ? { source: text } : null;
}
