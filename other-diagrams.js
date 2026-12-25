/* ==========================================================================
   Diagram Style Gallery — Mermaid sequence and state diagrams
   Pure data in, pure data out (no DOM). Loaded after flow-layout.js, which hands
   over the statements of these two kinds of diagram.
   ========================================================================== */
(function () {
  "use strict";

  const Flow = globalThis.FlowLayout;
  const { ParseError, cleanLabel, textWidth, CJK } = Flow.kit;
  const { wrapText, FONT, LINE } = Flow;

  const IGNORED = /^(?:classDef|class|style|click|links?|properties|details|hide\s+empty|scale)\b/i;

  /* ========================================================================
     State diagrams become flowcharts: a state is a rounded box, [*] is where it starts or ends
     ======================================================================== */
  function stateToFlow(statements) {
    const cjk = statements.some((s) => CJK.test(s.text));
    const words = cjk ? { start: "開始", end: "結束" } : { start: "Start", end: "End" };
    const names = new Map(); // id -> its text, where it differs from the id
    const special = new Map(); // id -> choice, fork or join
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
    const key = (id) => id.replace(/[\s.-]+/g, "_");

    // Names first: a state may be described after it was used.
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
      } else if (/^direction\b/.test(text)) {
        const way = text.match(/^direction\s+(TB|TD|BT|LR|RL)$/);
        if (way && !rows.some((r) => r.open)) direction = way[1] === "TB" ? "TD" : way[1];
      } else if (/^-{2,}$/.test(text) || IGNORED.test(text)) {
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
      return `${id}("${quote((names.get(id) || [id]).join("<br>"))}")`;
    };
    const end = (raw, which) => (raw === "[*]" ? `__${which}_${scopes[scopes.length - 1]}(["${words[which]}"])` : box(key(raw)));
    for (const r of rows) {
      const say = (text) => out.push({ line: r.st.line, text });
      if (r.open) {
        say(`subgraph ${r.id} ["${quote((names.get(r.id) || [r.id]).join(" "))}"]`);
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

  /* ========================================================================
     Sequence diagrams
     ======================================================================== */
  const MAX_ACTORS = 16;
  const MAX_EVENTS = 160;
  const BLOCKS = /^(loop|alt|opt|par|critical|break|rect)\b\s*(.*)$/i;
  const PARTS = /^(else|and|option)\b\s*(.*)$/i;
  const COLOUR = /^(?:rgba?\([^)]*\)|hsla?\([^)]*\)|#[\da-f]{3,8}|transparent|aqua|black|blue|brown|coral|crimson|cyan|gold|gr[ae]y|green|indigo|ivory|khaki|lavender|lime|magenta|maroon|navy|olive|orange|orchid|pink|plum|purple|red|salmon|silver|tan|teal|tomato|violet|wheat|white|yellow|(?:light|dark|medium|pale|deep|hot|sky|steel|royal|dodger|forest|sea|spring|slate|alice|ghost|honey|mint|misty|old|peach|powder|rosy|sandy|snow|thistle)\w+)(?=\s|$)\s*/i;
  // Arrows with a clear head first: "a-xray->>b" is not a cross.
  const ARROWS = [/^(.+?)\s*(<<-->>|<<->>|-->>|->>|-->|->)\s*([+-]?)\s*(.+)$/, /^(.+?)\s*(--x|-x|--\)|-\))\s*([+-]?)\s*(.+)$/];
  const TYPES = { actor: ["pill", "input"], database: ["store", "store"], collections: ["store", "store"], queue: ["store", "store"] };

  function parseSequence(statements) {
    const actors = new Map();
    const events = [];
    const groups = []; // participants inside "box ... end"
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
      const declared = text.match(/^(?:create\s+)?(participant|actor)\s+(.+?)(?:\s+as\s+(.+))?$/i);
      if (declared) {
        const modern = declared[2].match(/^(.+?)@\{(.*)\}$/);
        const type = modern && (modern[2].match(/["']?type["']?\s*:\s*["']?(\w+)/) || [])[1];
        const alias = modern && (modern[2].match(/["']?alias["']?\s*:\s*["']([^"']+)/) || [])[1];
        const name = declared[3] || alias;
        touch(modern ? modern[1] : declared[2], name ? cleanLabel(name) : null, type || declared[1].toLowerCase());
        continue;
      }
      const block = text.match(BLOCKS);
      if (block) {
        const kind = block[1].toLowerCase();
        open.push({ line, kind });
        events.push({ type: "open", kind, label: kind === "rect" ? "" : cleanLabel(block[2]).join(" ") });
        continue;
      }
      const boxed = text.match(/^box\b\s*(.*)$/i);
      if (boxed) {
        const group = { title: cleanLabel(boxed[1].replace(COLOUR, "")).join(" "), members: [] };
        groups.push(group);
        open.push({ line, kind: "box", box: group });
        continue;
      }
      const part = text.match(PARTS);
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
      const auto = text.match(/^autonumber\b\s*(off|\d+)?\s*(\d+)?/i);
      if (auto) {
        step = auto[1] === "off" ? 0 : Number(auto[2] || 1);
        if (step) number = Number(auto[1] || 1) - step;
        continue;
      }
      const lit = text.match(/^(activate|deactivate|destroy)\s+(.+)$/i);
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
      const named = text.match(/^title\b\s*[:：]?\s*(.+)$/i);
      if (named) { title = cleanLabel(named[1]).join(" "); continue; }
      if (IGNORED.test(text)) { ignored++; continue; }

      const colon = text.search(/[:：]/);
      const head = colon < 0 ? text : text.slice(0, colon);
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

  /* ---- Layout: one column for each participant, one row for each event ---- */
  const MARGIN = 36;
  const TEXT = { size: FONT.label, em: 0.6, line: 15 };
  const LOOP = { w: 34, h: 20 }; // a message to oneself
  const BAR = 5; // half width of an activation bar

  const widest = (lines) => Math.max(0, ...lines.map((l) => textWidth(l, TEXT.size, TEXT.em)));
  const wrapAll = (lines, max) => lines.flatMap((l) => wrapText(l, TEXT.size, TEXT.em, max));

  function layoutSequence(graph) {
    const column = new Map(graph.nodes.map((n, i) => [n.id, i]));
    const boxes = graph.nodes.map((n) => {
      const titleLines = wrapText(n.lines[0], FONT.title, 0.58, 150);
      const subLines = n.lines.slice(1).flatMap((l) => wrapText(l, FONT.sub, 0.6, 160));
      const tw = Math.max(...titleLines.map((l) => textWidth(l, FONT.title, 0.58)), ...subLines.map((l) => textWidth(l, FONT.sub, 0.6)));
      const th = titleLines.length * LINE.title + subLines.length * LINE.sub;
      return { ...n, titleLines, subLines, w: Math.ceil(Math.max(112, tw + (n.shape === "pill" ? 52 : 36)) / 4) * 4, h: Math.max(48, th + 26) + (n.shape === "store" ? Flow.CYL_RY * 2 : 0) };
    });
    const boxH = Math.max(...boxes.map((b) => b.h));

    const events = graph.events.map((e) => {
      if (e.type === "message") {
        const text = e.lines.length ? wrapAll(e.lines, 210) : [];
        const lines = e.number === undefined ? text : [`${e.number}. ${text[0] || ""}`.trim(), ...text.slice(1)];
        return { ...e, lines, w: widest(lines), a: column.get(e.from), b: column.get(e.to) };
      }
      if (e.type === "note") {
        const lines = wrapAll(e.lines, 190);
        return { ...e, lines, w: Math.max(72, widest(lines) + 22), h: lines.length * TEXT.line + 14, a: column.get(e.from), b: column.get(e.to) };
      }
      return e;
    });

    // Columns stand far enough apart for every word written between them.
    const gaps = []; // [left column, right column, distance]
    let [before, after] = [0, 0]; // room needed outside the first and last column
    boxes.forEach((b, i) => { if (i) gaps.push([i - 1, i, (boxes[i - 1].w + b.w) / 2 + 28]); });
    const beside = (i, need) => { if (i + 1 < boxes.length) gaps.push([i, i + 1, need]); else after = Math.max(after, need); };
    for (const e of events) {
      if (e.type === "message") {
        const [lo, hi] = [Math.min(e.a, e.b), Math.max(e.a, e.b)];
        if (lo === hi) beside(lo, LOOP.w + e.w + 26);
        else gaps.push([lo, hi, e.w + 44]);
      } else if (e.type === "note") {
        const [lo, hi] = [Math.min(e.a, e.b), Math.max(e.a, e.b)];
        if (e.side === "right") beside(lo, e.w + 28);
        else if (e.side === "left") { if (lo) gaps.push([lo - 1, lo, e.w + 28]); else before = Math.max(before, e.w + 28); }
        else if (lo === hi) {
          beside(lo, e.w / 2 + 18);
          if (lo) gaps.push([lo - 1, lo, e.w / 2 + 18]); else before = Math.max(before, e.w / 2 + 10);
        } else gaps.push([lo, hi, e.w - 44]);
      }
    }
    const x = boxes.map(() => 0);
    for (let i = 1; i < x.length; i++) x[i] = Math.max(...gaps.filter(([, hi]) => hi === i).map(([lo, , need]) => x[lo] + need));

    let y = boxH;
    let last = y; // where the latest message was drawn; activations start and end there
    const messages = [];
    const notes = [];
    const blocks = [];
    const bars = [];
    const ends = new Map(); // participants that were destroyed
    const stack = [];
    const active = boxes.map(() => []);
    const reach = (lo, hi) => { for (const b of stack) { b.lo = Math.min(b.lo, lo); b.hi = Math.max(b.hi, hi); } };
    y += 12;
    for (const e of events) {
      if (e.type === "message") {
        const own = e.a === e.b;
        y += (own ? 6 : e.lines.length * TEXT.line) + 14;
        const left = Math.min(x[e.a], x[e.b]);
        const labelH = e.lines.length * TEXT.line;
        messages.push({ ...e, y, own, label: e.lines.length ? (own
          ? { x: x[e.a] + LOOP.w + 10, y: y + LOOP.h / 2 - labelH / 2, w: e.w + 8, h: labelH, start: true }
          : { x: (x[e.a] + x[e.b]) / 2 - e.w / 2 - 4, y: y - labelH - 5, w: e.w + 8, h: labelH }) : null });
        reach(left - 24, own ? x[e.a] + LOOP.w + e.w + 26 : Math.max(x[e.a], x[e.b]) + 24);
        last = y;
        if (own) { y += Math.max(LOOP.h, labelH / 2 + 10); last = y; }
        y += 8;
      } else if (e.type === "note") {
        const [lo, hi] = [Math.min(e.a, e.b), Math.max(e.a, e.b)];
        const w = e.side === "over" && lo !== hi ? Math.max(e.w, x[hi] - x[lo] + 44) : e.w;
        const nx = e.side === "right" ? x[lo] + 14 : e.side === "left" ? x[lo] - 14 - w : (x[lo] + x[hi]) / 2 - w / 2;
        y += 10;
        notes.push({ x: nx, y, w, h: e.h, lines: e.lines });
        reach(nx - 12, nx + w + 12);
        y += e.h + 4;
        last = y;
      } else if (e.type === "open") {
        y += 12;
        stack.push({ kind: e.kind, label: e.label, y, parts: [], lo: Infinity, hi: -Infinity, depth: stack.length });
        y += e.kind === "rect" ? 4 : 24;
      } else if (e.type === "part") {
        y += 12;
        stack[stack.length - 1].parts.push({ y, label: e.label });
        y += 20;
      } else if (e.type === "close") {
        const b = stack.pop();
        y += 12;
        if (b.lo > b.hi) [b.lo, b.hi] = [x[0] - 24, x[x.length - 1] + 24];
        // The heading and every condition fit on one line.
        const tab = b.kind === "rect" ? 0 : textWidth(b.kind, 9, 0.75) + 18;
        b.hi = Math.max(b.hi, b.lo + tab + widest([b.label]) + 28, ...b.parts.map((q) => b.lo + widest([q.label]) + 32));
        blocks.push({ kind: b.kind, label: b.label, parts: b.parts, depth: b.depth, tab, x: b.lo, y: b.y, w: b.hi - b.lo, h: y - b.y });
        reach(b.lo - 10, b.hi + 10);
        y += 6;
      } else if (e.type === "on") {
        active[column.get(e.id)].push(last);
      } else if (e.type === "off") {
        const i = column.get(e.id);
        const from = active[i].pop();
        if (from !== undefined) bars.push({ i, from, to: Math.max(last, from + 12), level: active[i].length });
      } else if (e.type === "destroy") {
        ends.set(column.get(e.id), y + 6);
      }
    }
    y += 16;
    active.forEach((list, i) => list.forEach((from, level) => bars.push({ i, from, to: y - 6, level })));

    // Long ones repeat the names at the foot, so nobody has to scroll back up.
    const repeat = y - boxH > 520;
    const foot = repeat ? y : null;
    const height = repeat ? y + boxH : y;
    const groups = graph.groups.map((g) => {
      const at = g.members.map((id) => column.get(id));
      const [lo, hi] = [Math.min(...at), Math.max(...at)];
      return { title: g.title, x: x[lo] - boxes[lo].w / 2 - 10, w: x[hi] - x[lo] + (boxes[lo].w + boxes[hi].w) / 2 + 20 };
    });
    const headroom = groups.length ? 34 : 0;

    const left = Math.min(-before, x[0] - boxes[0].w / 2, ...blocks.map((b) => b.x), ...groups.map((g) => g.x));
    const right = Math.max(x[x.length - 1] + after, x[x.length - 1] + boxes[boxes.length - 1].w / 2, ...blocks.map((b) => b.x + b.w), ...groups.map((g) => g.x + g.w));
    const dx = MARGIN - left;
    const dy = MARGIN + headroom;
    const round = (v) => Math.round(v * 10) / 10;
    const move = (o) => ({ ...o, x: round(o.x + dx), y: round(o.y + dy) });
    const place = (row) => boxes.map((b, i) => ({ ...b, x: round(x[i] - b.w / 2 + dx), y: round(row + (boxH - b.h) / 2 + dy) }));
    const lineOf = (i) => round(x[i] + dx);
    return {
      kind: "sequence",
      width: Math.ceil(right - left + MARGIN * 2),
      height: Math.ceil(height + headroom + (groups.length ? 10 : 0) + MARGIN * 2),
      horizontal: false,
      nodes: place(0),
      foot: repeat ? place(foot).filter((b, i) => !ends.has(i)) : [],
      lifelines: boxes.map((b, i) => ({ x: lineOf(i), y1: round(boxH + dy - (boxH - b.h) / 2), y2: round((ends.get(i) || (repeat ? foot + (boxH - b.h) / 2 : height)) + dy), cut: ends.has(i) })),
      bars: bars.map((b) => ({ x: round(lineOf(b.i) - BAR + b.level * 4), y: round(b.from + dy), w: BAR * 2, h: round(b.to - b.from) })),
      groups: groups.map((g) => ({ title: g.title, x: round(g.x + dx), y: MARGIN - 4, w: round(g.w), h: round(height + headroom + 14) })),
      blocks: blocks.sort((a, b) => a.depth - b.depth).map((b) => ({ ...move(b), w: round(b.w), h: round(b.h), parts: b.parts.map((q) => ({ ...q, y: round(q.y + dy) })) })),
      notes: notes.map((n) => ({ ...move(n), w: round(n.w) })),
      messages: messages.map((m) => {
        const [xa, xb] = [lineOf(m.a), lineOf(m.b)];
        const at = round(m.y + dy);
        // Arrows stop at the edge of an activation bar.
        const barAt = (i) => bars.filter((b) => b.i === i && m.y >= b.from - 0.5 && m.y <= b.to + 0.5);
        const side = (i, way) => { const on = barAt(i); return on.length ? way * BAR + (way > 0 ? Math.max(...on.map((b) => b.level)) * 4 : 0) : 0; };
        const way = Math.sign(xb - xa);
        const points = m.own
          ? [[xa + side(m.a, 1), at], [xa + LOOP.w, at], [xa + LOOP.w, at + LOOP.h], [xa + side(m.a, 1), at + LOOP.h]]
          : [[xa + side(m.a, way), at], [xb + side(m.b, -way), at]];
        return { points, kind: m.kind, head: m.head, tail: m.tail, lines: m.lines, label: m.label && { ...move(m.label), w: round(m.label.w) } };
      }),
      clusters: [],
      edges: [],
    };
  }

  Object.assign(Flow.kinds, {
    sequenceDiagram: { parse: parseSequence, layout: layoutSequence },
    stateDiagram: { toFlow: stateToFlow },
  });
})();
