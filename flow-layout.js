/* ==========================================================================
   Diagram Style Gallery — Mermaid flowchart parser & layered auto-layout
   Pure data in, pure data out (no DOM), so it also runs under `node --test`.

   parse(source)  -> { ok, graph } | { ok: false, error: { line, code, detail } }
   layout(graph)  -> { width, height, nodes, clusters, edges }

   Geometry is computed on two abstract axes: `main` (the direction layers advance)
   and `cross` (the direction siblings spread). LR/RL/TD/BT are only a final mapping.
   ========================================================================== */
(function () {
  "use strict";

  const MAX_NODES = 80;
  const MAX_EDGES = 160;
  const ROLES = ["core", "service", "input", "ext", "opt", "sandbox", "store"];

  // Class names people already use in their own diagrams, so those keep their meaning.
  const CLASS_ROLES = {
    hero: "core", external: "ext", optional: "opt", sandboxed: "sandbox", user: "input", client: "input",
    db: "store", database: "store", datastore: "store", storage: "store", cache: "store",
  };

  const FONT = { title: 13, sub: 11, label: 11 };
  const LINE = { title: 18, sub: 15 };

  /* ---- Text measuring (deterministic estimate; CJK is full width) ---- */
  const WIDE = /[\u1100-\u115f\u2e80-\ua4cf\uac00-\ud7a3\uf900-\ufaff\ufe30-\ufe4f\uff00-\uff60\uffe0-\uffe6]/;
  function textWidth(text, size, latinEm) {
    let em = 0;
    for (const ch of text) em += WIDE.test(ch) || ch.codePointAt(0) > 0xffff ? 1.02 : latinEm;
    return em * size;
  }

  function wrapText(text, size, latinEm, maxWidth) {
    // Break on spaces, or between any two CJK characters.
    const pieces = text.match(/[\u2e80-\ua4cf\uac00-\ud7a3\uf900-\ufaff\uff00-\uff60]|[^\s\u2e80-\ua4cf\uac00-\ud7a3\uf900-\ufaff\uff00-\uff60]+|\s+/g) || [];
    const lines = [];
    let cur = "";
    for (const piece of pieces) {
      if (cur.trim() && textWidth(cur + piece, size, latinEm) > maxWidth) {
        lines.push(cur.trim());
        cur = piece.trim() ? piece : "";
      } else {
        cur += piece;
      }
    }
    if (cur.trim()) lines.push(cur.trim());
    return lines.length ? lines : [""];
  }

  /* ========================================================================
     Parser
     ======================================================================== */
  const SHAPES = [
    // [open, closers, shape, default role]
    ["(((", [")))"], "pill", "input"],
    ["([", ["])"], "pill", "input"],
    ["[(", [")]"], "store", "store"],
    ["[[", ["]]"], "box", "service"],
    ["((", ["))"], "pill", "input"],
    ["{{", ["}}"], "hex", "service"],
    ["[/", ["/]", "\\]"], "box", "input"],
    ["[\\", ["\\]", "/]"], "box", "input"],
    ["[", ["]"], "box", "service"],
    ["(", [")"], "round", "service"],
    ["{", ["}"], "diamond", "service"],
    [">", ["]"], "box", "ext"],
  ];

  const ID = /^[\p{L}\p{N}_]+(?:[-.](?![-.=>])[\p{L}\p{N}_]+)*/u;
  const PLAIN_LINK = /^\s*([<xo]?)(--+>|--+[xo](?=[\s|])|---+|==+>|==+[xo](?=[\s|])|===+|-\.+->|-\.+-[xo](?=[\s|])|-\.+-|~~~+)/;
  const TEXT_LINK = [
    [/^\s*([<xo]?)--\s*("[^"]*"|[^\s-](?:.*?[^\s-])?)\s*(--+>|--+[xo](?=\s)|---*)/, "solid"],
    [/^\s*([<xo]?)==\s*("[^"]*"|[^\s=](?:.*?[^\s=])?)\s*(==+>|==+[xo](?=\s)|===*)/, "thick"],
    [/^\s*([<xo]?)-\.\s*("[^"]*"|[^\s.](?:.*?[^\s.])?)\s*(\.+->|\.+-[xo](?=\s)|\.+-)/, "dashed"],
  ];
  // "arrow", "x" (cross), "o" (circle) or "" for a bare line end.
  const headOf = (link) => (/>$/.test(link) ? "arrow" : (link.match(/[xo]$/) || [""])[0]);
  const tailOf = (mark) => (mark === "<" ? "arrow" : mark);
  const IGNORED = /^(?:classDef|style|linkStyle|click|accTitle|accDescr|direction)\b/;
  const OTHER_DIAGRAM = /^(sequenceDiagram|classDiagram|stateDiagram(?:-v2)?|erDiagram|gantt|pie|journey|gitGraph|mindmap|timeline|quadrantChart|requirementDiagram|C4\w+|sankey-beta|xychart-beta|block-beta|architecture-beta|packet-beta|kanban)\b/;

  function decodeEntities(s) {
    return s
      .replace(/#quot;|&quot;/g, '"').replace(/#lt;|&lt;/g, "<").replace(/#gt;|&gt;/g, ">")
      .replace(/#35;/g, "#").replace(/&amp;|#amp;/g, "&");
  }

  function cleanLabel(raw) {
    let s = raw.trim();
    if (s.length >= 2 && s.startsWith('"') && s.endsWith('"')) s = s.slice(1, -1);
    s = s.replace(/^`|`$/g, "");
    return s
      .split(/<br\s*\/?>|\\n|\n/i)
      .map((line) => decodeEntities(line.replace(/<\/?[a-z][^>]*>/gi, "").replace(/\*\*(.+?)\*\*/g, "$1")).trim())
      .filter(Boolean);
  }

  class ParseError extends Error {
    constructor(line, code, detail) {
      super(code);
      this.line = line;
      this.code = code;
      this.detail = detail || "";
    }
  }

  // Statements end at a newline or `;`, except inside quotes or brackets.
  function splitStatements(source) {
    const out = [];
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
        if (ch === ";" && !quoted && depth === 0) {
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

  /* ---- Forgiving input ----
     People paste a whole chat answer, type `A -> B`, use full-width punctuation, or just list steps. */
  const HEADER = /^\s*(?:flowchart(?:-elk)?|graph)\b/;

  // Keeps only the diagram out of a longer text. `skipped` keeps line numbers in errors right.
  function extractDiagram(source) {
    const lines = source.replace(/\r\n?/g, "\n").split("\n");
    const fences = lines.flatMap((l, i) => (/^\s*```/.test(l) ? [i] : []));
    for (let k = 0; k < fences.length; k += 2) {
      const body = lines.slice(fences[k] + 1, fences[k + 1]);
      if (/```\s*mermaid/i.test(lines[fences[k]]) || body.some((l) => HEADER.test(l))) return { text: body.join("\n"), skipped: fences[k] + 1 };
    }
    const head = lines.findIndex((l) => HEADER.test(l) && !/[，。：,:]/.test(l));
    // A closing remark under a diagram: a sentence, without anything Mermaid would use.
    while (head >= 0 && lines.length > head + 2 && (!lines[lines.length - 1].trim() || (/[。！？.!?：:]\s*$/.test(lines[lines.length - 1]) && !/--|==|-\.|[[\]{}|]|:::/.test(lines[lines.length - 1])))) lines.pop();
    if (head > 0 && lines[0].trim() !== "---" && lines.slice(0, head).some((l) => l.trim() && !/^\s*%%/.test(l))) {
      return { text: lines.slice(head).join("\n"), skipped: head };
    }
    return { text: lines.join("\n"), skipped: 0 };
  }

  // Full-width punctuation and one-dash arrows, left alone inside quotes, brackets and |labels|.
  const WIDE_MARKS = { "［": "[", "］": "]", "｛": "{", "｝": "}", "｜": "|", "（": "(", "）": ")" };
  function normalizeMarks(text) {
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

  // `A -yes-> B` means `A -- yes --> B`.
  const oneDash = (text) => text.replace(/(^|[\s\])}])-\s*([^-.=<>\s|[\](){}"][^-<>|[\](){}"]*?)\s*->/g, "$1-- $2 -->");

  const STEP_ARROW = /\s*(<?[-－—–]+[>＞]+|<?[-－]\.+[-－][>＞]|<?[=＝]+[>＞]|[→⟶➔➜➝⇒▶►➤]|\s[>＞](?=\s))\s*/;
  const OPEN_END = new RegExp(`(?:${STEP_ARROW.source})$`);
  const OPEN_START = new RegExp(`^(?:${STEP_ARROW.source})`);

  /* ---- Plain steps ----
     Reads what people actually paste: numbered answers with small talk around them, sub-items,
     spreadsheet rows, and "if ... otherwise ...". What is left out is counted, never hidden. */
  const NUM = "[一二三四五六七八九十]{1,3}";
  const NUMBERED = new RegExp(`^(?:\\d+\\s*[.)、．](?!\\d)|[（(](?:\\d+|${NUM})[)）]|${NUM}\\s*[、.．]|[①-⑳]|第.{1,3}步\\s*[:：、]?|步驟\\s*(?:\\d+|${NUM})\\s*[:：.、]?|step\\s*\\d+\\s*[:：.]?)\\s*`, "i");
  const BULLET = /^(?:[*•·・‧▪◦●○■□☐☑✅]|[-－–—](?![-－–—=＝>＞.]))\s*/;
  const GREETING = /^(?:hi|hello|hey|dear|嗨|哈囉|您好|你好|大家好|各位)(?=$|[\s,，!！:：、~～])/i;
  const SIGNOFF = /^(?:謝謝|感謝|多謝|謝啦|祝好|敬上|thanks|thank you|best(?: regards)?|regards|cheers)(?=$|[\s,，!！。.~～]|大家|各位|[您你])/i;
  const SMALL_TALK = /^(?:好的|當然|沒問題|以下[是為]|希望(?:這|能|對)|如(?:果)?(?:有|需要)(?:任何|其他|需要|更)|sure\b|of course\b|certainly\b|here(?:'s| is| are)\b|let me know\b|(?:i )?hope\b)/i;
  const OTHERWISE = /^(?:否則|不然|若否|反之|otherwise\b|else\b)\s*(?:的話)?\s*[，,:：]?\s*(?:就|則)?\s*/i;
  const IF_AT = /(?:^|[，。；、,]\s*)(?=(?:如果|若是|若|假如|要是)\S|if\s)/i;
  const IF = /^(?:如果|若是|若|假如|要是|if\s)\s*(.+?)\s*(?:[，,]\s*(?:那?就|則|便|then\s)?|就|則|\sthen\s)\s*(.+)$/i;
  const CONNECTIVE = /^(?:首先|然後|接著|接下來|最後|(?:first|then|next|finally)\b)[，,:：]?\s*(?=\S{2})/i;
  const CJK = /[\u3040-\u30ff\u3400-\u9fff]/;

  // Spreadsheet cells arrive separated by tabs, tables in chat answers as | a | b |.
  const TABLE_HEAD = /^(?:步驟|流程|項目|工作|作業|負責.*|人員|部門|單位|時間|期限|日期|說明|備註|名稱|編號|序號|從|到|起點|終點|來源|目的地?|目標|下一步|條件|標籤|steps?|tasks?|names?|owner|who|from|to|source|target|next|label|condition|no\.?|#|id|time|dates?|notes?|description)$/i;
  function readTable(source) {
    const lines = source.replace(/\r\n?/g, "\n").split("\n");
    const piped = lines.filter((l) => /^\s*\|.*\|\s*$/.test(l)).length > 1;
    const rows = [];
    let others = 0;
    lines.forEach((text, i) => {
      if (piped ? !/^\s*\|.*\|\s*$/.test(text) : !text.trim().includes("\t")) { if (text.trim()) others++; return; }
      if (piped && /^[\s|:-]+$/.test(text)) return;
      const cells = (piped ? text.trim().slice(1, -1).split("|") : text.split("\t")).map((c) => c.trim());
      rows.push({ line: i + 1, cells });
    });
    if (rows.length < 2 || others > rows.length) return null;
    const known = rows[0].cells.filter((c) => TABLE_HEAD.test(c)).length;
    const head = piped || known * 2 >= rows[0].cells.length ? rows.shift().cells : [];
    const links = /^(?:從|起點|來源|from|source)$/i.test(head[0]) && head.length > 1;
    const numbered = rows.every((r) => /^\d*$/.test(r.cells[0])) && rows.some((r) => r.cells[1]);
    const items = rows.map(({ line, cells }) => {
      if (links) return { line, text: `${cells[0]} --> ${cells[1]}${cells[2] ? `: ${cells[2]}` : ""}` };
      const [text, ...rest] = cells.slice(numbered ? 1 : 0).filter(Boolean);
      return { line, text: text || "", sub: rest.join(" · "), whole: true };
    }).filter((r) => r.text);
    return items.length ? { title: "", items, skipped: others } : null;
  }

  // Sorts lines into the title, the steps, details that belong to a step, and small talk.
  function pickSteps(statements) {
    let title = "";
    let skipped = 0;
    const rows = statements.map((s) => {
      const heading = /^#{1,6}\s/.test(s.text);
      const text = s.text.replace(/^#{1,6}\s+/, "").replace(/\*\*|`/g, "");
      const bullet = !heading && BULLET.test(text);
      const inner = (bullet ? text.replace(BULLET, "") : text).replace(/^\[[ xX]?\]\s*/, "");
      const kind = NUMBERED.test(inner) && inner.replace(NUMBERED, "") ? "number" : heading ? "heading" : bullet ? "bullet" : "plain";
      const bare = kind === "number" ? inner.replace(NUMBERED, "") : inner;
      return { ...s, kind, text: bare, free: STEP_ARROW.test(bare) || IF.test(bare) || OTHERWISE.test(bare) };
    });
    const count = (kind) => rows.filter((r) => r.kind === kind).length;
    const parents = rows.filter((r, i) => /plain|heading/.test(r.kind) && rows[i + 1] && rows[i + 1].kind === "bullet");
    let marked = count("number") > 1 ? "number" : parents.length > 1 ? "parent" : count("bullet") > 1 ? "bullet" : "";
    const depth = Math.min(...rows.filter((r) => r.kind === marked).map((r) => r.indent));
    const isStep = (r) => (marked === "parent" ? parents.includes(r) : r.kind === marked && r.indent <= depth + 1) || (r.free && r.kind !== "bullet");

    // A first line such as "Onboarding:" names the diagram.
    const first = rows[0];
    if (rows.length > 2 && !isStep(first) && first.text.length <= 40 && (first.kind === "heading" || /[:：]$/.test(first.text))) {
      rows.shift();
      if (first.kind === "heading" || !(SMALL_TALK.test(first.text) || /[，。！!]/.test(first.text))) title = first.text.replace(/[:：]$/, "").trim();
      else skipped++;
    }

    const items = [];
    if (marked) {
      for (const r of rows) {
        const last = items[items.length - 1];
        if (isStep(r)) {
          // "1. Pay: enter your card" is a step with a short explanation.
          const [, name, detail] = (!r.free && r.text.match(/^(.{1,16}?)\s*[:：](?!\d)\s*(.{2,40})$/)) || [];
          items.push(name ? { ...r, text: name, sub: detail } : { ...r });
        }
        else if (last && r.kind !== "heading" && (r.kind === "bullet" || r.indent > depth) && (last.sub || "").length + r.text.length <= 40) last.sub = [last.sub, r.text].filter(Boolean).join("、");
        else skipped++;
      }
    } else {
      let end = rows.length;
      for (let i = Math.max(1, rows.length - 3); i < rows.length; i++) if (SIGNOFF.test(rows[i].text)) { end = i; break; }
      rows.forEach((r, i) => {
        const chat = rows.length > 2 && ((i < 2 && GREETING.test(r.text)) || ((i === 0 || i === end - 1) && SMALL_TALK.test(r.text)));
        if (i >= end || chat || r.kind === "heading") skipped++;
        else items.push(r);
      });
    }
    return { title, items: items.length ? items : rows, skipped };
  }

  function parseSteps({ title, items, skipped }, direction) {
    const nodes = new Map();
    const edges = [];
    const touch = (label, sub) => {
      const lines = cleanLabel(label);
      const key = lines.join("\n");
      if (!key) return null;
      if (!nodes.has(key)) {
        const asks = /[?？]$/.test(key);
        nodes.set(key, { id: key, lines: sub ? [...lines, sub] : lines, shape: asks ? "diamond" : "box", role: "service", explicitRole: false, cluster: null });
      }
      return key;
    };
    const link = (from, to, label, kind, line) => {
      if (from && to) edges.push({ from, to, kind, label: label || "", head: "arrow", tail: "", line });
    };
    // An arrow left at the end or start of a line continues to the line next to it.
    const joined = [];
    for (const s of items) {
      const last = joined[joined.length - 1];
      if (last && (OPEN_END.test(last.text) || OPEN_START.test(s.text)) && s.text.replace(OPEN_START, "").trim()) {
        last.text = `${last.text.replace(OPEN_END, "")} -> ${s.text.replace(OPEN_START, "")}`;
      } else joined.push({ ...s });
    }

    let longest = 0;
    let previous = null;
    let before = null; // the step ahead of `previous`
    let asked = null; // the decision an "otherwise" belongs to
    let answer = ""; // label for the next link, when it leaves that decision
    const step = (text, line, sub) => {
      const to = touch(text, sub);
      if (!to) return;
      link(previous, to, answer, "solid", line);
      answer = "";
      before = previous;
      previous = to;
      if (nodes.get(to).shape === "diamond") asked = to;
    };
    const say = (yes) => (CJK.test(asked) ? (yes ? "是" : "否") : yes ? "yes" : "no");
    const otherwise = (text, line) => {
      const to = touch(text.replace(OTHERWISE, "") || text);
      link(asked, to, say(false), "solid", line);
      const yes = edges.find((e) => e.from === asked && e.to !== to);
      if (yes) yes.label = yes.label || say(true);
      else answer = say(true);
      asked = null; // the main path goes on from the "yes" side
    };
    const plain = (text, line) => {
      for (const part of text.replace(/(否則|不然|若否|反之|otherwise|else)\s*[，,]/gi, "$1 ").split(/[，。；;、]|,(?!\d)/)) {
        const bare = part.trim().replace(CONNECTIVE, "");
        if (OTHERWISE.test(bare) && asked) otherwise(bare, line);
        else if (OTHERWISE.test(bare) && before) { // no question asked: both ways leave the step before
          previous = before;
          step(bare, line);
        }
        else step(bare, line);
      }
    };
    const condition = (text, line) => {
      const [, when, then] = text.match(IF) || [];
      if (!when) { plain(text, line); return; }
      step(`${when.replace(/[?？]$/, "")}${CJK.test(when) ? "？" : "?"}`, line);
      answer = say(true);
      plain(then, line);
    };

    for (const { text, line, sub, whole } of joined) {
      const parts = text.split(STEP_ARROW);
      if (parts.length > 1) {
        // `A -> B: yes` names the link, as in PlantUML and D2.
        const named = parts[parts.length - 1].match(/^(.+?)\s*(?:：\s*|:\s+)(.+)$/);
        if (named) parts[parts.length - 1] = named[1];
        let from = touch(parts[0]);
        for (let i = 2; i < parts.length; i += 2) {
          const to = touch(parts[i]);
          const mark = parts[i - 1];
          const kind = mark.includes(".") ? "dashed" : /[=＝]{2}/.test(mark) ? "thick" : "solid";
          link(from, to, named && i === parts.length - 1 ? named[2] : "", kind, line);
          if (to) from = to;
        }
        previous = before = asked = null; // the next plain line starts a chain of its own
        answer = "";
        longest = Math.max(longest, (parts.length + 1) / 2);
        continue;
      }
      const at = text.search(IF_AT);
      if (whole) step(text, line, sub);
      else if (at >= 0 && IF.test(text.slice(at).replace(/^[，。；、,]\s*/, ""))) {
        if (at > 0) plain(text.slice(0, at), line);
        const [rule, ...after] = text.slice(at).replace(/^[，。；、,]\s*/, "").split("。");
        condition(rule, line);
        if (after.join("").trim()) plain(after.join("。"), line);
      } else if (OTHERWISE.test(text) && asked) plain(text, line);
      else if (sub) step(text, line, sub);
      else plain(text, line);
      longest = Math.max(longest, nodes.size);
    }
    // The step everything starts from gets the rounded start shape people expect.
    for (const n of nodes.values()) {
      if (n.shape === "box" && !edges.some((e) => e.to === n.id) && edges.some((e) => e.from === n.id)) Object.assign(n, { shape: "pill", role: "input" });
    }
    return { title, auto: !direction, direction: direction || (longest > 6 ? "TD" : "LR"), nodes: [...nodes.values()], clusters: [], edges, ignored: 0, skipped, nested: false, steps: true };
  }

  function parse(source) {
    try {
      return { ok: true, graph: finish(parseGraph(String(source))) };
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
      if (t) title = t[1].trim().replace(/^["']|["']$/g, "");
      lineOffset += front[0].split("\n").length - 1;
      source = source.slice(front[0].length);
    }

    const table = readTable(source);
    if (table) return { ...parseSteps(table), title };

    const typed = splitStatements(source).map((s) => ({ ...s, line: s.line + lineOffset }));
    if (!typed.length) throw new ParseError(1, "empty");
    const statements = typed.map((s) => ({ ...s, text: normalizeMarks(oneDash(s.text)) }));

    const first = statements[0];
    const other = first.text.match(OTHER_DIAGRAM);
    if (other) throw new ParseError(first.line, "unsupported", other[1]);
    const head = first.text.match(/^(?:flowchart(?:-elk)?|graph)\b\s*(TB|TD|BT|LR|RL)?\s*(.*)$/);
    const direction = !head ? null : head[1] === "TB" || !head[1] ? "TD" : head[1];
    if (head) {
      if (head[2]) typed[0] = { ...first, text: (first.text = head[2]) };
      else { statements.shift(); typed.shift(); }
    }
    // Brackets, |labels| and keywords mean Mermaid. Anything else reads as plain steps.
    const linked = statements.some((s) => /--|==|-\.|~~~|^\w[\w-]*\s*[[({]/.test(s.text));
    const mermaid = statements.some((s) => /^(?:subgraph|class|classDef|style|linkStyle)\s|:::/.test(s.text) || ((head || linked) && /[[{|]|\s&\s|--[^->\s]|--\s+\S.*--|~~~/.test(s.text)));
    if (!mermaid && (!head || statements.some((s) => !/[-=.]{2,}/.test(s.text) || /[-=.]>\s*[^\s>-]+\s+[^\s<=.-]/.test(s.text)))) {
      if (!typed.length) throw new ParseError(first.line, "empty");
      const steps = parseSteps(pickSteps(typed), direction);
      return { ...steps, title: title || steps.title };
    }

    const nodes = new Map();
    const clusters = [];
    const edges = [];
    const pendingRoles = [];
    const stack = [];
    let ignored = 0;

    const touchNode = (id) => {
      if (!nodes.has(id)) {
        nodes.set(id, { id, lines: [id], shape: "box", role: "service", explicitRole: false, cluster: null });
      }
      const node = nodes.get(id);
      // Nested subgraphs are flattened into the outermost one.
      if (stack.length && node.cluster === null) node.cluster = stack[0].index;
      return node;
    };

    const setRole = (node, name) => {
      const role = CLASS_ROLES[name.toLowerCase()] || name;
      if (!ROLES.includes(role)) return false;
      node.role = role;
      node.explicitRole = true;
      return true;
    };

    const parseNode = (st, text) => {
      // 「[下單] --> [出貨]」 has no ids: the text names the box.
      const nameless = text.match(/^(?=\[([^[\]()/\\]+)\])/);
      const m = nameless ? [nameless[1].trim()] : text.match(ID);
      if (!m) throw new ParseError(st.line, "syntax", text.slice(0, 40) || st.text.slice(0, 40));
      const id = m[0];
      let rest = text.slice(nameless ? 0 : id.length);
      const asCluster = clusters.find((c) => c.id === id);
      const node = asCluster ? null : touchNode(id);

      const modern = rest.match(/^@\{([^}]*)\}/);
      if (modern) {
        const label = modern[1].match(/label:\s*("[^"]*"|[^,]+)/);
        const shape = (modern[1].match(/shape:\s*([\w-]+)/) || [])[1] || "";
        if (node && label) node.lines = cleanLabel(label[1]);
        if (node && /^(?:cyl|db|database|cylinder|das|lin-cyl)/.test(shape)) Object.assign(node, { shape: "store", role: "store" });
        else if (node && /^(?:diam|diamond|decision|question)/.test(shape)) node.shape = "diamond";
        else if (node && /^(?:hex|hexagon|prepare)/.test(shape)) node.shape = "hex";
        else if (node && /^(?:stadium|pill|terminal|circ|circle)/.test(shape)) Object.assign(node, { shape: "pill", role: "input" });
        rest = rest.slice(modern[0].length);
      } else {
        const def = SHAPES.find(([open]) => rest.startsWith(open));
        if (def) {
          const [open, closers, shape, role] = def;
          const body = rest.slice(open.length);
          const quoted = body.match(/^\s*"[^"]*"\s*/);
          let end = -1;
          let closer = "";
          for (const c of closers) {
            const at = quoted ? (body.startsWith(c, quoted[0].length) ? quoted[0].length : -1) : body.indexOf(c);
            if (at >= 0 && (end < 0 || at < end)) { end = at; closer = c; }
          }
          if (end < 0) throw new ParseError(st.line, "unclosed", (id + rest).slice(0, 40));
          if (node) {
            // In 「出貨(黑貓)」 the brackets are part of the name; Mermaid would keep only the inside.
            const spoken = open === "(" && !quoted && WIDE.test(id);
            const lines = cleanLabel(spoken ? `${id}(${body.slice(0, end)})` : body.slice(0, end));
            node.lines = lines.length ? lines : [id];
            if (spoken) { rest = body.slice(end + closer.length); return { ref: { node: id }, rest }; }
            node.shape = shape;
            if (!node.explicitRole) node.role = role;
          }
          rest = body.slice(end + closer.length);
        }
      }
      const cls = rest.match(/^:::([\w-]+)/);
      if (cls) {
        if (node) setRole(node, cls[1]);
        rest = rest.slice(cls[0].length);
      }
      return { ref: asCluster ? { cluster: asCluster.index } : { node: id }, rest };
    };

    const parseGroup = (st, text) => {
      const refs = [];
      let rest = text;
      for (;;) {
        const r = parseNode(st, rest.trimStart());
        refs.push(r.ref);
        rest = r.rest;
        const amp = rest.match(/^\s*&\s*/);
        if (!amp) return { refs, rest };
        rest = rest.slice(amp[0].length);
      }
    };

    const parseLink = (st, text) => {
      // `A -- text --> B` must be tried before `A --- B` only when text follows the dashes.
      const plain = text.match(PLAIN_LINK);
      if (plain) {
        const body = plain[2];
        let rest = text.slice(plain[0].length);
        let label = "";
        const pipe = rest.match(/^\s*\|((?:"[^"]*"|[^|])*)\|/);
        if (pipe) {
          label = cleanLabel(pipe[1]).join(" ");
          rest = rest.slice(pipe[0].length);
        }
        const kind = body.startsWith("~") ? "hidden" : body.startsWith("=") ? "thick" : body.includes(".") ? "dashed" : "solid";
        return { link: { kind, label, head: headOf(body), tail: tailOf(plain[1]) }, rest };
      }
      for (const [re, kind] of TEXT_LINK) {
        const m = text.match(re);
        if (m) {
          return {
            link: { kind, label: cleanLabel(m[2]).join(" "), head: headOf(m[3]), tail: tailOf(m[1]) },
            rest: text.slice(m[0].length),
          };
        }
      }
      throw new ParseError(st.line, "syntax", text.trim().slice(0, 40));
    };

    for (const st of statements) {
      const sub = st.text.match(/^subgraph\b\s*(.*)$/);
      if (sub) {
        const m = sub[1].match(/^([\p{L}\p{N}_.-]+)\s*\[(.*)\]\s*$/u);
        const index = clusters.length;
        const label = (m ? cleanLabel(m[2]) : cleanLabel(sub[1])).join(" ");
        const id = m ? m[1] : sub[1].trim().replace(/^"|"$/g, "") || `subgraph-${index + 1}`;
        clusters.push({ index, id, title: label, parent: stack.length ? stack[0].index : null });
        stack.push(clusters[index]);
        continue;
      }
      if (/^end$/.test(st.text)) {
        if (!stack.length) throw new ParseError(st.line, "end");
        stack.pop();
        continue;
      }
      const cls = st.text.match(/^class\s+([\w,\s.-]+?)\s+([\w-]+)$/);
      if (cls) {
        const name = cls[2].toLowerCase();
        if (CLASS_ROLES[name] || ROLES.includes(name)) pendingRoles.push([cls[1].split(",").map((x) => x.trim()), name]);
        else ignored++;
        continue;
      }
      if (IGNORED.test(st.text)) { ignored++; continue; }

      let { refs, rest } = parseGroup(st, st.text);
      while (rest.trim()) {
        const { link, rest: afterLink } = parseLink(st, rest);
        if (!afterLink.trim()) throw new ParseError(st.line, "dangling", st.text.slice(-40));
        const next = parseGroup(st, afterLink);
        for (const from of refs) for (const to of next.refs) edges.push({ from, to, ...link, line: st.line });
        refs = next.refs;
        rest = next.rest;
      }
    }
    if (stack.length) throw new ParseError(statements[statements.length - 1].line, "noend", stack[stack.length - 1].title);

    for (const [ids, name] of pendingRoles) for (const id of ids) if (nodes.has(id)) setRole(nodes.get(id), name);

    // An edge that names a subgraph attaches to that subgraph's first node.
    const nodeList = [...nodes.values()];
    const rootOf = (i) => (clusters[i].parent === null ? i : clusters[i].parent);
    const resolve = (ref) => {
      if (ref.node !== undefined) return ref.node;
      const member = nodeList.find((n) => n.cluster === rootOf(ref.cluster));
      return member ? member.id : null;
    };
    const flatEdges = edges
      .map((e) => ({ ...e, from: resolve(e.from), to: resolve(e.to) }))
      .filter((e) => e.from !== null && e.to !== null);

    return {
      title,
      auto: !direction,
      direction: direction || "LR",
      nodes: nodeList,
      clusters: clusters.filter((c) => c.parent === null && nodeList.some((n) => n.cluster === c.index)),
      edges: flatEdges,
      ignored,
      nested: clusters.some((c) => c.parent !== null),
    };
  }

  // True when the text is a diagram on its own, so pasting it should replace what was there.
  const isWholeDiagram = (text) => /```\s*mermaid/i.test(text) || text.split("\n").some((l) => HEADER.test(l) && !/[，。：,:]/.test(l));

  function finish(graph) {
    const { nodes, edges } = graph;
    if (!nodes.length) throw new ParseError(1, "empty");
    if (nodes.length > MAX_NODES) throw new ParseError(1, "toobig", `${nodes.length} / ${MAX_NODES}`);
    if (edges.length > MAX_EDGES) throw new ParseError(1, "toobig", `${edges.length} / ${MAX_EDGES}`);

    // Unless the author picked a focal node, the best-connected one without a role becomes it.
    if (!nodes.some((n) => n.explicitRole && n.role === "core")) {
      const degree = new Map(nodes.map((n) => [n.id, 0]));
      for (const e of edges) {
        degree.set(e.from, degree.get(e.from) + 1);
        degree.set(e.to, degree.get(e.to) + 1);
      }
      const busiest = (shapes) => nodes
        .filter((n) => !n.explicitRole && shapes.includes(n.shape) && degree.get(n.id) >= 3)
        .reduce((best, n) => (!best || degree.get(n.id) > degree.get(best.id) ? n : best), null);
      const top = busiest(["box", "round"]) || busiest(["diamond"]);
      if (top) top.role = "core";
    }

    return graph;
  }

  /* ========================================================================
     Layout
     ======================================================================== */
  const GAP = { node: 30, dummy: 16, cluster: 34 };
  const PAD = 18;          // cluster padding
  const TITLE_PAD = 34;    // cluster padding on the side that carries its title
  const TRACK = 13;        // distance between parallel edge runs
  const ARROW = 20;        // straight run kept free in front of a node
  const MARGIN = 36;
  const CYL_RY = 6;        // half height of a cylinder's lid
  const HEX_INSET = 16;    // how far a hexagon's side points stick out

  function measure(node, horizontal, inLabels, outCount) {
    const maxW = node.shape === "diamond" ? 150 : 230;
    const titleLines = wrapText(node.lines[0], FONT.title, 0.58, maxW);
    const subLines = node.lines.slice(1).flatMap((l) => wrapText(l, FONT.sub, 0.6, maxW + 10));
    const tw = Math.max(
      ...titleLines.map((l) => textWidth(l, FONT.title, 0.58)),
      ...subLines.map((l) => textWidth(l, FONT.sub, 0.6)),
    );
    const th = titleLines.length * LINE.title + subLines.length * LINE.sub;
    let w;
    let h;
    if (node.shape === "diamond") {
      w = Math.max(132, tw * 1.35 + 56);
      h = Math.max(72, th * 1.5 + 40);
    } else {
      w = Math.max(132, tw + 40);
      h = Math.max(52, th + 30);
      if (node.shape === "pill") w = Math.max(w, tw + h);
      if (node.shape === "store") h += CYL_RY * 2;
      if (node.shape === "hex") w = Math.max(w, tw + 24 + HEX_INSET * 2);
    }

    // Leave room on each side for every port, and for labels sitting on incoming edges.
    const slots = horizontal ? inLabels.map(() => 20) : inLabels.map((lw) => Math.max(22, lw + 12));
    const inNeed = slots.reduce((a, b) => a + b, 0) + 16;
    const outNeed = outCount * (horizontal ? 20 : 24) + 16;
    const need = Math.max(inNeed, outNeed) * (node.shape === "diamond" ? 1.35 : 1);
    if (horizontal) h = Math.max(h, need);
    else w = Math.max(w, need);
    return { w: Math.ceil(w / 4) * 4, h: Math.ceil(h / 4) * 4, titleLines, subLines };
  }

  function breakCycles(n, edges) {
    const out = Array.from({ length: n }, () => []);
    edges.forEach((e, i) => { if (e.a !== e.b) out[e.a].push(i); });
    const mark = new Array(n).fill(0);
    for (let root = 0; root < n; root++) {
      if (mark[root]) continue;
      const stack = [[root, 0]];
      mark[root] = 1;
      while (stack.length) {
        const top = stack[stack.length - 1];
        const [v, k] = top;
        if (k >= out[v].length) { mark[v] = 2; stack.pop(); continue; }
        top[1]++;
        const e = edges[out[v][k]];
        if (mark[e.b] === 1) e.reversed = true;
        else if (mark[e.b] === 0) { mark[e.b] = 1; stack.push([e.b, 0]); }
      }
    }
    for (const e of edges) if (e.reversed) [e.a, e.b] = [e.b, e.a];
  }

  function assignLayers(n, edges) {
    const layer = new Array(n).fill(0);
    const real = edges.filter((e) => e.a !== e.b);
    const indeg = new Array(n).fill(0);
    real.forEach((e) => indeg[e.b]++);
    const order = [];
    const queue = [];
    for (let i = 0; i < n; i++) if (!indeg[i]) queue.push(i);
    while (queue.length) {
      const v = queue.shift();
      order.push(v);
      for (const e of real) {
        if (e.a !== v) continue;
        layer[e.b] = Math.max(layer[e.b], layer[v] + 1);
        if (--indeg[e.b] === 0) queue.push(e.b);
      }
    }
    // Pull sources next to their nearest successor so edges stay short.
    for (const v of order.slice().reverse()) {
      if (real.some((e) => e.b === v)) continue;
      const succ = real.filter((e) => e.a === v).map((e) => layer[e.b]);
      if (succ.length) layer[v] = Math.min(...succ) - 1;
    }
    const lo = Math.min(...layer);
    return layer.map((l) => l - lo);
  }

  /* Place items on the cross axis near their desired centers. Items conflict when their layer
     ranges overlap. The result averages a forward and a backward pass that share one ordering,
     so every separation constraint holds in the average as well. */
  function placeItems(items, gapOf) {
    const order = items.slice().sort((p, q) => p.want - q.want || p.pos - q.pos || p.seq - q.seq);
    const clash = (p, q) => p.lo <= q.hi && q.lo <= p.hi;
    const fwd = new Map();
    const bwd = new Map();
    for (let i = 0; i < order.length; i++) {
      const it = order[i];
      let x = it.want;
      for (let j = 0; j < i; j++) {
        const o = order[j];
        if (clash(it, o)) x = Math.max(x, fwd.get(o) + o.after + gapOf(it, o) + it.before);
      }
      fwd.set(it, x);
    }
    for (let i = order.length - 1; i >= 0; i--) {
      const it = order[i];
      let x = it.want;
      for (let j = order.length - 1; j > i; j--) {
        const o = order[j];
        if (clash(it, o)) x = Math.min(x, bwd.get(o) - o.before - gapOf(it, o) - it.after);
      }
      bwd.set(it, x);
    }
    for (const it of order) it.pos = (fwd.get(it) + bwd.get(it)) / 2;
  }

  function layout(graph) {
    const horizontal = graph.direction === "LR" || graph.direction === "RL";
    const mirrored = graph.direction === "RL" || graph.direction === "BT";
    const index = new Map(graph.nodes.map((n, i) => [n.id, i]));
    const n = graph.nodes.length;

    const edges = graph.edges.map((e, i) => ({
      id: i, src: e, a: index.get(e.from), b: index.get(e.to), reversed: false,
      labelW: e.label && e.kind !== "hidden" ? textWidth(e.label, FONT.label, 0.6) + 12 : 0,
    }));
    const loops = edges.filter((e) => e.a === e.b);
    breakCycles(n, edges);
    const layerOf = assignLayers(n, edges);
    const flow = edges.filter((e) => e.a !== e.b);
    const layerCount = Math.max(...layerOf) + 1;

    /* ---- Items: real nodes, then one dummy per layer an edge passes through ---- */
    const items = graph.nodes.map((node, i) => {
      const incoming = flow.filter((e) => e.b === i);
      const size = measure(node, horizontal, incoming.map((e) => e.labelW), flow.filter((e) => e.a === i).length);
      const cross = horizontal ? size.h : size.w;
      const hasLoop = loops.some((e) => e.a === i);
      return {
        seq: i, node, size, dummy: false, cluster: node.cluster, layer: layerOf[i], lo: layerOf[i], hi: layerOf[i],
        before: cross / 2, after: cross / 2 + (hasLoop ? 30 : 0), half: cross / 2,
        main: horizontal ? size.w : size.h, links: [], pos: 0, want: 0,
      };
    });
    const segments = [];
    for (const e of flow) {
      const same = items[e.a].cluster !== null && items[e.a].cluster === items[e.b].cluster;
      let prev = items[e.a];
      e.chain = [prev];
      for (let l = layerOf[e.a] + 1; l < layerOf[e.b]; l++) {
        const d = {
          seq: items.length, dummy: true, cluster: same ? items[e.a].cluster : null, layer: l, lo: l, hi: l,
          before: 4, after: 4, half: 4, main: 0, links: [], pos: 0, want: 0,
        };
        items.push(d);
        segments.push({ e, from: prev, to: d });
        e.chain.push(d);
        prev = d;
      }
      segments.push({ e, from: prev, to: items[e.b], last: true });
      e.chain.push(items[e.b]);
    }
    for (const s of segments) {
      const weight = s.from.dummy && s.to.dummy ? 4 : s.from.dummy || s.to.dummy ? 2 : 1;
      s.from.links.push({ to: s.to, weight, down: true });
      s.to.links.push({ to: s.from, weight, down: false });
    }

    /* ---- Blocks move as one: a cluster, a node outside any cluster, or the whole run of a long edge.
       Keeping a run rigid makes long edges straight and stops them from cutting through clusters. ---- */
    const blocks = [];
    const addBlock = (members, cluster) => {
      const b = {
        seq: members[0].seq, cluster, members, pos: 0, want: 0,
        lo: Math.min(...members.map((m) => m.layer)), hi: Math.max(...members.map((m) => m.layer)),
      };
      const inside = new Set(members);
      b.links = members.flatMap((m) => m.links.filter((l) => !inside.has(l.to)).map((l) => ({ m, ...l })));
      blocks.push(b);
    };
    for (const c of graph.clusters) addBlock(items.filter((it) => it.cluster === c.index), c);
    for (const it of items) if (it.cluster === null && !it.dummy) addBlock([it], null);
    for (const e of flow) {
      const run = e.chain.filter((it) => it.dummy && it.cluster === null);
      if (run.length) addBlock(run, null);
    }
    const itemGap = (p, q) => (p.dummy || q.dummy ? GAP.dummy : GAP.node);
    const blockGap = (p, q) => (p.cluster || q.cluster ? GAP.cluster : itemGap(p.members[0], q.members[0]));
    const crossPadStart = horizontal ? TITLE_PAD : PAD;

    const refreshBlock = (b) => {
      if (!b.cluster) {
        const [first] = b.members;
        Object.assign(b, { pos: first.pos, before: first.before, after: first.after });
        for (const m of b.members) m.pos = first.pos;
        return;
      }
      const lo = Math.min(...b.members.map((m) => m.pos - m.before));
      const hi = Math.max(...b.members.map((m) => m.pos + m.after));
      const titleW = horizontal ? 0 : textWidth(b.cluster.title, FONT.label, 0.68) + 24;
      const slack = Math.max(0, titleW - (hi - lo) - PAD * 2);
      b.pos = (lo + hi) / 2;
      b.before = (hi - lo) / 2 + crossPadStart + slack / 2;
      b.after = (hi - lo) / 2 + PAD + slack / 2;
    };

    const average = (links, at, fallback) => {
      const total = links.reduce((sum, l) => sum + l.weight, 0);
      return total ? links.reduce((sum, l) => sum + at(l) * l.weight, 0) / total : fallback;
    };
    const settle = (pickLinks) => {
      const picked = (links) => { const some = links.filter(pickLinks); return some.length ? some : links; };
      for (const b of blocks) {
        if (!b.cluster) { b.want = average(picked(b.links), (l) => l.to.pos, b.members[0].pos); continue; }
        for (const m of b.members) m.want = average(picked(m.links), (l) => l.to.pos, m.pos);
      }
      for (const b of blocks) {
        if (b.cluster) placeItems(b.members, itemGap);
        refreshBlock(b);
        if (b.cluster) b.want = b.pos;
      }
      const before = new Map(blocks.map((b) => [b, b.pos]));
      placeItems(blocks, blockGap);
      for (const b of blocks) for (const m of b.members) m.pos += b.pos - before.get(b);
    };

    const cost = () => {
      let c = 0;
      for (let i = 0; i < segments.length; i++) {
        const s = segments[i];
        c += Math.abs(s.from.pos - s.to.pos) * (s.from.dummy || s.to.dummy ? 0.6 : 0.4);
        for (let j = i + 1; j < segments.length; j++) {
          const t = segments[j];
          if (s.from.layer !== t.from.layer) continue;
          if ((s.from.pos - t.from.pos) * (s.to.pos - t.to.pos) < 0) c += 160;
        }
      }
      return c;
    };

    /* Averaging leaves slack. Keeping the order, slide each piece toward the weighted median of its
       neighbours as far as the pieces beside it allow, so short links become straight. */
    const slide = (piece, pulls, rivals, gapOf, lo, hi) => {
      if (!pulls.length) return 0;
      pulls.sort((p, q) => p.at - q.at);
      const half = pulls.reduce((sum, l) => sum + l.weight, 0) / 2;
      let sum = 0;
      let k = 0;
      while (sum + pulls[k].weight < half) sum += pulls[k++].weight;
      const want = sum + pulls[k].weight === half ? (pulls[k].at + pulls[k + 1].at) / 2 : pulls[k].at;
      for (const o of rivals) {
        if (o === piece || o.lo > piece.hi || piece.lo > o.hi) continue;
        if (o.pos < piece.pos) lo = Math.max(lo, o.pos + o.after + gapOf(o, piece) + piece.before);
        else hi = Math.min(hi, o.pos - o.before - gapOf(piece, o) - piece.after);
      }
      return lo > hi ? 0 : Math.max(lo, Math.min(hi, want)) - piece.pos;
    };
    const straighten = () => {
      for (let round = 0; round < 16; round++) {
        const inOrder = (list) => list.slice().sort((p, q) => (round % 2 ? q.pos - p.pos : p.pos - q.pos) || p.seq - q.seq);
        for (const b of inOrder(blocks)) {
          const move = slide(b, b.links.map((l) => ({ at: b.pos + l.to.pos - l.m.pos, weight: l.weight })), blocks, blockGap, -Infinity, Infinity);
          b.pos += move;
          for (const m of b.members) m.pos += move;
          if (!b.cluster) continue;
          // Members may close up but never push the frame outward into its neighbours.
          const start = Math.min(...b.members.map((m) => m.pos - m.before));
          const stop = Math.max(...b.members.map((m) => m.pos + m.after));
          for (const m of inOrder(b.members)) {
            m.pos += slide(m, m.links.map((l) => ({ at: l.to.pos, weight: l.weight })), b.members, itemGap, start + m.before, stop - m.after);
          }
          const { pos, before, after } = b;
          refreshBlock(b);
          // A frame widened for its title is centred on its members, so it can drift past its old edges.
          if (b.pos - b.before < pos - before - 0.01 || b.pos + b.after > pos + after + 0.01) {
            const shift = Math.max(pos - before - (b.pos - b.before), Math.min(0, pos + after - (b.pos + b.after)));
            b.pos += shift;
            for (const m of b.members) m.pos += shift;
          }
        }
      }
    };

    // Start from input order, forward and backward, alternate sweeps and keep the best arrangement seen.
    let best = null;
    const sweeps = [(l) => !l.down, (l) => l.down, () => true, () => true];
    for (const sign of [1, -1]) {
      const perLayer = new Array(layerCount).fill(0);
      for (const it of items) { it.pos = perLayer[it.layer] * sign; perLayer[it.layer] += 160; }
      for (let round = 0; round < 28; round++) {
        settle(sweeps[round % sweeps.length]);
        const rough = items.map((it) => it.pos);
        blocks.forEach(refreshBlock);
        straighten();
        const c = cost();
        if (!best || c < best.c - 0.01) best = { c, pos: items.map((it) => it.pos) };
        items.forEach((it, i) => { it.pos = rough[i]; });
      }
    }
    items.forEach((it, i) => { it.pos = best.pos[i]; });
    blocks.forEach(refreshBlock);

    /* ---- Ports: spread edges along each node side, ordered by where they go ---- */
    for (const it of items) {
      if (it.dummy) continue;
      for (const [side, mine, other, seg] of [
        ["in", "to", "from", segments.filter((s) => s.to === it)],
        ["out", "from", "to", segments.filter((s) => s.from === it)],
      ]) {
        seg.sort((p, q) => p[other].pos - q[other].pos || p.e.id - q.e.id);
        const room = seg.map((s) => (side === "in" && !horizontal && s.last && s.e.labelW ? s.e.labelW + 12 : horizontal ? 20 : 24));
        const total = room.reduce((a, b) => a + b, 0);
        let at = it.pos - total / 2;
        seg.forEach((s, i) => {
          s[`${mine}Port`] = at + room[i] / 2;
          s[`${mine}Solo`] = seg.length === 1;
          at += room[i];
        });
      }
    }
    for (const s of segments) {
      if (s.from.dummy) { s.fromPort = s.from.pos; s.fromSolo = false; }
      if (s.to.dummy) { s.toPort = s.to.pos; s.toSolo = false; }
    }
    // Remove tiny jogs: a lone port may slide along its side to meet the other end.
    for (const s of segments) {
      const d = s.toPort - s.fromPort;
      if (!d || Math.abs(d) > 26) continue;
      const fits = (it, v) => !it.dummy && it.node.shape !== "diamond" && Math.abs(v - it.pos) <= it.half - 14;
      if (s.toSolo && fits(s.to, s.fromPort) && !(s.last && s.e.labelW && !horizontal)) s.toPort = s.fromPort;
      else if (s.fromSolo && fits(s.from, s.toPort)) s.fromPort = s.toPort;
    }

    // Sub-pixel differences would draw as slanted lines; carry one value down the whole chain instead.
    segments.forEach((s, i) => {
      if (Math.abs(s.toPort - s.fromPort) > 0.5) return;
      s.toPort = s.fromPort;
      if (s.to.dummy) segments[i + 1].fromPort = s.toPort;
    });

    /* ---- Tracks: overlapping cross-axis runs in one gap never share a line ---- */
    const gaps = Array.from({ length: Math.max(0, layerCount - 1) }, () => []);
    for (const s of segments) if (Math.abs(s.toPort - s.fromPort) > 0.5) gaps[s.from.layer].push(s);
    const within = (v, s) => v > Math.min(s.fromPort, s.toPort) - 1 && v < Math.max(s.fromPort, s.toPort) + 1;
    const near = (u, v) => Math.abs(u - v) < 7;
    // Crossings (and, much worse, collinear overlaps) caused by putting p on an earlier track than q.
    const penalty = (p, q) =>
      (within(p.toPort, q) ? 1 : 0) + (within(q.fromPort, p) ? 1 : 0) + (near(p.toPort, q.fromPort) ? 50 : 0);
    const trackCount = gaps.map((list) => {
      const order = [];
      for (const s of list) {
        let bestAt = 0;
        let bestCost = Infinity;
        for (let at = 0; at <= order.length; at++) {
          let c = 0;
          order.forEach((o, i) => { c += i < at ? penalty(o, s) : penalty(s, o); });
          if (c < bestCost) { bestCost = c; bestAt = at; }
        }
        order.splice(bestAt, 0, s);
      }
      let used = 0;
      order.forEach((s, i) => {
        s.track = 0;
        const lo = Math.min(s.fromPort, s.toPort) - 9;
        const hi = Math.max(s.fromPort, s.toPort) + 9;
        for (let j = 0; j < i; j++) {
          const o = order[j];
          if (Math.min(o.fromPort, o.toPort) < hi && Math.max(o.fromPort, o.toPort) > lo) s.track = Math.max(s.track, o.track + 1);
        }
        used = Math.max(used, s.track + 1);
      });
      return used;
    });

    /* ---- Main axis: each gap holds [cluster end][tracks][labels][cluster start][arrow] ---- */
    const titleAtStart = !horizontal && !mirrored;
    const titleAtEnd = !horizontal && mirrored;
    const thick = Array.from({ length: layerCount }, (_, l) => Math.max(0, ...items.filter((it) => it.layer === l).map((it) => it.main)));
    const clusterBlocks = blocks.filter((b) => b.cluster);
    const startPad = (l) => (clusterBlocks.some((b) => b.lo === l) ? (titleAtStart ? TITLE_PAD : PAD) : 0);
    const endPad = (l) => (clusterBlocks.some((b) => b.hi === l) ? (titleAtEnd ? TITLE_PAD : PAD) : 0);
    const layerStart = [];
    const trackBase = [];
    const labelZone = [];
    let main = startPad(0);
    for (let l = 0; l < layerCount; l++) {
      layerStart[l] = main;
      main += thick[l];
      if (l === layerCount - 1) break;
      const labels = segments.filter((s) => s.last && s.to.layer === l + 1 && s.e.labelW);
      labelZone[l + 1] = labels.length ? (horizontal ? Math.max(...labels.map((s) => s.e.labelW)) + 6 : 20) : 0;
      main += endPad(l) + 14;
      trackBase[l] = main;
      main += Math.max(0, trackCount[l] - 1) * TRACK + 12 + labelZone[l + 1] + startPad(l + 1) + ARROW;
    }
    const mainSize = main + endPad(layerCount - 1);

    /* ---- Emit geometry on abstract axes ---- */
    const centerMain = (it) => layerStart[it.layer] + thick[it.layer] / 2;
    // Distance from a node's center line to its outline at a given cross offset.
    const outline = (it, v) => {
      if (it.dummy) return 0;
      const half = it.main / 2;
      const off = Math.min(Math.abs(v - it.pos), it.half);
      if (it.node.shape === "diamond") return half * (1 - off / it.half);
      if (it.node.shape === "store" && !horizontal) return half - CYL_RY * (1 - Math.sqrt(1 - (off / it.half) ** 2));
      if (it.node.shape === "hex") {
        if (horizontal) return half - HEX_INSET * (off / it.half);
        return off > it.half - HEX_INSET ? half * ((it.half - off) / HEX_INSET) : half;
      }
      if (it.node.shape === "pill") {
        const r = Math.min(half, it.half);
        const into = off - (it.half - r);
        return into > 0 ? half - r + Math.sqrt(Math.max(0, r * r - into * into)) : half;
      }
      return half;
    };

    const crossLo = Math.min(...blocks.map((b) => b.pos - b.before));
    const crossHi = Math.max(...blocks.map((b) => b.pos + b.after));
    const crossSize = crossHi - crossLo;
    const point = (m, c) => {
      const mm = (mirrored ? mainSize - m : m) + MARGIN;
      const cc = c - crossLo + MARGIN;
      return horizontal ? [mm, cc] : [cc, mm];
    };
    const rect = (m0, m1, c0, c1) => {
      const [x0, y0] = point(m0, c0);
      const [x1, y1] = point(m1, c1);
      return { x: Math.min(x0, x1), y: Math.min(y0, y1), w: Math.abs(x1 - x0), h: Math.abs(y1 - y0) };
    };

    const outNodes = items.filter((it) => !it.dummy).map((it) => {
      const m = centerMain(it);
      return {
        ...rect(m - it.main / 2, m + it.main / 2, it.pos - it.half, it.pos + it.half),
        id: it.node.id, shape: it.node.shape, role: it.node.role,
        titleLines: it.size.titleLines, subLines: it.size.subLines,
      };
    });
    const outClusters = clusterBlocks.map((b) => ({
      ...rect(
        layerStart[b.lo] - (titleAtStart ? TITLE_PAD : PAD),
        layerStart[b.hi] + thick[b.hi] + (titleAtEnd ? TITLE_PAD : PAD),
        b.pos - b.before, b.pos + b.after,
      ),
      title: b.cluster.title,
    }));

    const outEdges = [];
    for (const e of flow) {
      if (e.src.kind === "hidden") continue;
      const segs = segments.filter((s) => s.e === e);
      const pts = [];
      for (const s of segs) {
        if (!s.from.dummy) pts.push([centerMain(s.from) + outline(s.from, s.fromPort), s.fromPort]);
        if (s.track !== undefined) {
          const t = trackBase[s.from.layer] + s.track * TRACK;
          pts.push([t, s.fromPort], [t, s.toPort]);
        }
        if (!s.to.dummy) pts.push([centerMain(s.to) - outline(s.to, s.toPort), s.toPort]);
      }
      let label = null;
      if (e.labelW) {
        const lastSeg = segs[segs.length - 1];
        const l = lastSeg.to.layer;
        const zoneEnd = layerStart[l] - ARROW - startPad(l);
        const [cx, cy] = point(zoneEnd - labelZone[l] / 2, lastSeg.toPort);
        label = { text: e.src.label, x: cx - e.labelW / 2, y: cy - 9, w: e.labelW, h: 18 };
      }
      const points = pts.map(([m, c]) => point(m, c));
      if (e.reversed) points.reverse();
      outEdges.push({ points, kind: e.src.kind, head: e.src.head, tail: e.src.tail, label, from: e.src.from, to: e.src.to });
    }
    for (const e of loops) {
      if (e.src.kind === "hidden") continue;
      const it = items[e.a];
      const m = centerMain(it);
      const reach = Math.min(16, it.main / 4);
      const edge = it.pos + it.half;
      outEdges.push({
        points: [[m - reach, edge], [m - reach, edge + 20], [m + reach, edge + 20], [m + reach, edge]].map(([a, b]) => point(a, b)),
        kind: e.src.kind, head: e.src.head, tail: e.src.tail, label: null, from: e.src.from, to: e.src.to,
      });
    }

    return {
      width: Math.ceil((horizontal ? mainSize : crossSize) + MARGIN * 2),
      height: Math.ceil((horizontal ? crossSize : mainSize) + MARGIN * 2),
      horizontal,
      nodes: outNodes,
      clusters: outClusters,
      edges: outEdges,
    };
  }

  globalThis.FlowLayout = { parse, layout, isWholeDiagram, wrapText, FONT, LINE, ROLES, CYL_RY, HEX_INSET };
})();
