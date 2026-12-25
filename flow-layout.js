/* ==========================================================================
   Diagram Style Gallery — Mermaid flowchart parser & layered auto-layout
   (sequence and state diagrams are in other-diagrams.js)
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
    if (/^`[\s\S]*`$/.test(s)) s = s.slice(1, -1).replace(/(^|\s)_(\S.*?)_(?=\s|$)/gm, "$1$2");
    return s
      .split(/<br\s*\/?>|\\n|\n/i)
      .map((line) => decodeEntities(line.replace(/<\/?[a-z][^>]*>/gi, "").replace(/\*\*(.+?)\*\*/g, "$1").replace(/(^|\s)fa[bklrs]?:fa-[\w-]+\s?/g, "$1")).trim())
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
  const HEADER = /^\s*(?:flowchart(?:-elk)?|graph|sequenceDiagram|stateDiagram(?:-v2)?)\b/;
  const kinds = {}; // other kinds of diagram register here

  // Keeps only the diagram out of a longer text. `skipped` keeps line numbers in errors right.
  function extractDiagram(source) {
    const lines = source.replace(/\r\n?/g, "\n").split("\n");
    const fences = lines.flatMap((l, i) => (/^\s*```/.test(l) ? [i] : []));
    const isDrawing = (k) => /```\s*mermaid/i.test(lines[fences[k]]) || lines.slice(fences[k] + 1, fences[k + 1]).some((l) => HEADER.test(l));
    for (let k = 0; k < fences.length; k += 2) {
      const body = lines.slice(fences[k] + 1, fences[k + 1]);
      if (isDrawing(k)) return { text: body.join("\n"), skipped: fences[k] + 1, others: fences.filter((f, i) => i > k && i % 2 === 0 && isDrawing(i)).length };
    }
    const head = lines.findIndex((l) => HEADER.test(l) && !/[，。：,:]/.test(l));
    // A closing remark under a diagram: a sentence, without anything Mermaid would use.
    while (head >= 0 && lines.length > head + 2 && (!lines[lines.length - 1].trim() || (/[。！？.!?：:]\s*$/.test(lines[lines.length - 1]) && !/--|==|-\.|-[>x)]|[[\]{}|]|:::|^\s*note\b/i.test(lines[lines.length - 1])))) lines.pop();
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
  const NUMBERED = new RegExp(`^(?:\\d\\ufe0f?\\u20e3|\\d+(?:\\.\\d+)+\\s|\\d+\\s*[.)、．](?!\\d)|[（(](?:\\d+|${NUM})[)）]|${NUM}\\s*[、.．]|[①-⑳]|第.{1,3}步\\s*[:：、]?|步驟\\s*(?:\\d+|${NUM})\\s*[:：.、]?|step\\s*\\d+\\s*[:：.]?)\\s*`, "i");
  const BULLET = /^(?:[*•·・‧▪◦●○■□☐☑✅]|[-－–—](?![-－–—=＝>＞.]))\s*/;
  const GREETING = /^(?:hi|hello|hey|dear|嗨|哈囉|您好|你好|大家好|各位)(?=$|[\s,，!！:：、~～])/i;
  const SIGNOFF = /^(?:謝謝|感謝|多謝|謝啦|祝好|敬上|thanks|thank you|best(?: regards)?|regards|cheers)(?=$|[\s,，!！。.~～]|大家|各位|[您你])/i;
  const SMALL_TALK = /^(?:好的|當然|沒問題|以下[是為]|希望(?:這|能|對)|(?:如果|如|若)(?:你|您)?(?:有|需要|想要?)(?:任何|其他|需要|更|的話|[，,]|我)|(?:需要|要不要)我|if you(?:'d| would)? (?:like|want|need)\b|feel free\b|sure\b|of course\b|certainly\b|here(?:'s| is| are)\b|let me know\b|(?:i )?hope\b)/i;
  const OTHERWISE = /^(?:否則|不然|若否|反之|(?:沒有|不是|不行|有|是)(?=的話|就)|otherwise\b|else\b)\s*(?:的話)?\s*[，,:：]?\s*(?:就|則)?\s*/i;
  const IF_AT = /(?:^|[，。；、,]\s*)(?=(?:如果|若是|若|假如|要是)\S|if\s)/i;
  const IF = /^(?:如果|若是|若|假如|要是|if\s)\s*(.+?)\s*(?:[，,]\s*(?:那?就|則|便|then\s)?|就|則|\sthen\s)\s*(.+)$/i;
  // "Next token" is a name; "Next, ship it" and "next pack the box" only connect.
  const CONNECTIVE = /^(?:首先|然後|接著|接下來|最後|(?:then|finally)\b|(?:first|next)\b(?=\s*[,:：，]|\s+\S+\s+\S))[，,:：]?\s*(?=\S{2})/i;
  const LEAVES = /不能|不可|不得|不予|不受理|無法|拒絕|婉拒|駁回|結束|終止|中止|停止|取消|放棄|作廢|退回|重新|重做|重試|重填|回到|返回|\b(?:end|stop|cancel|abort|exit|retry|re-?run|redo|repeat|return|go back|start over|refuse|reject|deny|decline)\b/i;
  const NOTE = /^(?:※|＊|\*(?=\S)(?!\*)|註\s*\d*\s*[:：]|[【［「[]?(?:備註|附註|注意事項|補充說明)|(?:notes?|remarks?)\s*:)/i;
  const NOTE_HEAD = /^[【［「[]?(?:注意事項|備註|附註|補充說明|notes?|remarks?)[】］」\]]?\s*[:：]?$/i;
  const PROCESS = /(?:流程圖?|步驟|程序|作業|SOP|process|workflow|steps|procedure)$/i;
  // Answers people write under a question, on their own or in front of ":" or an arrow.
  const ANSWER = /^(?:是的?|否|有的?|沒有?|無|對|錯|不對|不是|要|不要|可以?|不可以?|行|不行|能|不能|會|不會|(?:不|未|沒)?(?:同意|核准|通過|合格|完整|符合|足夠|成功|滿意|合理|及格|正確)|失敗|退件|超過|(?:沒|未|不)超過|懂了?|(?:還)?不懂|yes|no|y|n|true|false|ok|pass(?:ed)?|fail(?:ed)?|approved?|rejected?|valid|invalid|success|failure|found|not found)$/i;
  const ASKS = /[?？]$|是否|有沒有|有無|是不是|能不能|可不可以|能否|可否|要不要|會不會|夠不夠|\bwhether\b/i;
  const BRANCH = /^(.{1,14}?)\s*(?:[-－—–]+[>＞]|[=＝]+[>＞]|[→⟶➔➜➝⇒▶►➤]|[:：](?!\d))\s*(\S.*)$/;
  // "go to step 3" and "continue" name a place in the list instead of a step of their own.
  const JUMP = /^(?:請|則|就)?(?:(?:進入|進行|進到|執行|回到|返回|重回|退回到?|退至|退到|回|跳到?|跳至|前往|接續?|到|至|go (?:back )?to|back to|return to|jump to|continue (?:to|with)|proceed to)\s*)?(?:第\s*(\d+|[一二三四五六七八九十]{1,3})\s*[步項點]驟?|步驟\s*(\d+|[一二三四五六七八九十]{1,3})|step\s*(\d+)|(?<=[到至回])\s*[（(]?(\d+|[一二三四五六七八九十]{1,3})[）)]?)$/i;
  // "back to evaporation" names a step that is already there.
  const BACK_TO = /^(?:請|則|就|再|並)?(?:重新)?(?:回到|返回|退回到?|跳回|再?回去?|(?:go |jump |loop )?back to|return to)\s*[「『"“]?(.+?)[」』"”]?$/i;
  const GO_ON = /^(?:請|則|就)?(?:(?:進入|進行|進到|執行|前往|到)?下一步驟?|繼續(?:下一步|流程|往下)?|往下|continue|next step|go on|proceed)$/i;
  // The wording of a condition without its "not", so that a pair of opposites can be told apart from two questions.
  const bareCondition = (text) => text.replace(/沒有|不是|是否|的話|[沒未不無有是已了\s?？]|\b(?:not|no|is|are|do|does|doesn't|don't|isn't|aren't)\b/gi, "").toLowerCase();
  const NEGATIONS = /[沒未不無]|\bnot\b|n't\b|\bno\b/gi;
  const areOpposites = (a, b) => {
    const [x, y] = [bareCondition(a), bareCondition(b)];
    const negated = (t) => (t.replace(/是否|有沒有|是不是/g, "").match(NEGATIONS) || []).length % 2;
    return Math.min(x.length, y.length) > 1 && (x.includes(y) || y.includes(x)) && negated(a) !== negated(b);
  };
  const WISH = /^(?:請|麻煩)?(?:幫我|幫忙|可以|能不能|我想要?|我要)?.{0,6}(?:畫|做|產生|設計|製作)(?:一?[個張份])?.{0,20}(?:流程圖|圖表|圖)[。.!！?？]?$|^(?:please |can you |i want to |help me )*(?:draw|make|create|generate|design) .{0,40}(?:chart|diagram|flow|process)[.!?]?$/i;
  const CJK = /[\u3040-\u30ff\u3400-\u9fff]/;

  const untab = (text) => text.replace(new RegExp(`^([ \\t]*)(\\d+(?:\\.\\d+)*[.)、．]|\\d+(?:\\.\\d+)+|${NUM}[、.．]|[（(](?:\\d+|${NUM})[)）]|[*•·・‧▪◦●○■□○-])\\t+`, "gm"), "$1$2 ");

  // Spreadsheet cells arrive separated by tabs, tables in chat answers as | a | b |.
  const TABLE_HEAD = /^(?:步驟|流程|階段|項目|事項|活動|內容|工作|作業|(?:工作|作業|活動|流程|步驟)(?:內容|項目|流程|步驟|名稱|說明)|(?:負責|權責|承辦|經辦|執行|主辦|協辦).*|人員|部門|單位|.{0,2}(?:時間|時限|期限|日期)|天數|工時|說明|備註|注意事項|(?:使用|相關|應附)?(?:表單|文件|附件)|名稱|編號|序號|項次|從|到|起點|終點|來源|目的地?|目標|角色|系統|下一步驟?|後續|條件|判斷|結果|標籤|steps?|tasks?|names?|owner|who|role|team|department|from|to|source|target|next(?: steps?)?|label|condition|when|no\.?|#|id|time|dates?|notes?|description)$/i;
  const COLUMN = {
    name: /^(?:步驟|流程|項目|事項|活動|工作|作業|(?:工作|作業|活動|流程|步驟)(?:內容|項目|流程|步驟|名稱)|名稱|從|起點|來源|steps?|tasks?|activit(?:y|ies)|names?|from|source)$/i,
    next: /^(?:下一步驟?|後續|到|終點|目的地?|目標|next(?: steps?)?|to|target)$/i,
    label: /^(?:條件|判斷|結果|標籤|condition|when|label)$/i,
    number: /^(?:編號|序號|項次|no\.?|#|id)$/i,
  };
  const VERDICT = /^(?:有|沒有|無|是|否|可|不可|可以|不可以|支援|不支援|高|中|低|yes|no|high|low|medium|[✓✔✗✘×○●△▲oxvyn])$/i;
  function readTable(text) {
    // Word puts a tab after the number or bullet of a list. That is a list, not a table.
    const source = untab(text);
    const lines = source.replace(/\r\n?/g, "\n").split("\n");
    const piped = lines.filter((l) => /^\s*\|.*\|\s*$/.test(l)).length > 1;
    const rows = [];
    let others = 0;
    lines.forEach((text, i) => {
      if (piped ? !/^\s*\|.*\|\s*$/.test(text) : !/\S.*\t/.test(text)) { if (text.trim()) others++; return; }
      if (piped && /^[\s|:-]+$/.test(text)) return;
      const cells = (piped ? text.trim().slice(1, -1).split("|") : text.split("\t")).map((c) => c.trim());
      rows.push({ line: i + 1, cells });
    });
    if (rows.length < 2 || others > rows.length) return null;
    const known = rows[0].cells.filter((c) => TABLE_HEAD.test(c)).length;
    const verdicts = rows.slice(1).flatMap((r) => r.cells.slice(1)).filter(Boolean);
    if (!known && rows[0].cells.length > 2 && verdicts.filter((c) => VERDICT.test(c)).length * 2 > verdicts.length) throw new ParseError(rows[0].line, "compare");
    const head = piped || known * 2 >= rows[0].cells.length ? rows.shift().cells : [];
    const column = (kind) => head.findIndex((c) => COLUMN[kind].test(c));
    const next = column("next");
    const name = column("name");
    let items;
    if (next >= 0 && name >= 0) {
      // A "next step" column says where to go, by name or by number.
      const label = column("label") >= 0 ? column("label") : /^(?:從|起點|來源|from|source)$/i.test(head[name]) ? 2 : -1;
      const number = column("number");
      const byNumber = new Map(rows.map(({ cells }) => [cells[number], cells[name]]));
      const names = new Set(byNumber.values());
      rows.forEach(({ cells }) => names.add(cells[name]));
      const known = (c) => byNumber.has(c) || names.has(c);
      items = rows.map(({ line, cells }) => {
        const cell = /^(?:[-–—－/]|無|none|n\/a)?$/i.test(cells[next] || "") ? "" : cells[next];
        const several = cell.split(/\s*[、，,;；/]\s*/);
        return {
          line, text: cells[name] || "", label: cells[label] || "",
          sub: cells.filter((c, i) => c && ![name, next, label, number].includes(i)).join(" · "),
          next: (several.every(known) ? several : [cell]).filter(Boolean).map((c) => byNumber.get(c) || c),
        };
      });
    } else {
      const numbered = rows.every((r) => /^\d*$/.test(r.cells[0])) && rows.some((r) => r.cells[1]);
      const from = numbered ? 1 : 0;
      // "Before day one" three times over is a phase, not a step: the step is the column without repeats.
      const width = Math.max(...rows.map((r) => r.cells.length));
      const differs = (k) => rows.every((r) => r.cells[k]) && new Set(rows.map((r) => r.cells[k])).size === rows.length;
      const columns = Array.from({ length: width - from }, (_, k) => k + from);
      const main = name >= from ? name : differs(from) ? from : columns.find(differs) ?? from;
      items = rows.map(({ line, cells }) => {
        const rest = cells.filter((c, k) => c && k >= from && k !== main);
        const text = cells[main] || rest.shift() || "";
        return { line, text, sub: rest.join(" · "), whole: true };
      });
    }
    items = items.filter((r) => r.text);
    return items.length ? { title: "", items, skipped: others } : null;
  }

  /* ---- Steps written below each other with ↓ between them, or boxes drawn with ┌─┐ ----
     Chat assistants answer like this all the time. One column can be read; boxes side by side cannot. */
  const DOWN = /^[\s|│┃┆┊╎]*(?:[↓⬇▼▽⇩⇓🡓]\ufe0f?|(?!))[\s|│┃┆┊╎]*(?:[（(:：]?\s*([^\s|│┃（(:：].{0,30}?)\s*[)）]?)?$/u;
  const BAR = /^\s*[|│┃┆┊╎]\s*$/;
  const BOX_EDGE = /^[\s|│┃┌┐└┘├┤┬┴┼─━═╔╗╚╝╠╣╦╩║╭╮╰╯+=*-]*$/;
  const BOX_CORNER = /[┌┐└┘╔╗╚╝╭╮╰╯]|\+[-=]{3,}\+/;
  function readColumn(source) {
    const raw = source.replace(/\r\n?/g, "\n").split("\n");
    // In an answer with a code block, the drawing is what the block holds.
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

    const parts = []; // { block: [lines], line } and { arrow, label }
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
    // A block of several lines is a name with details; `A → B` inside it is a chain of its own.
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

  /* One line can hold several steps: 「1.申請2.簽核3.完成」 or 「報名>繳費>上課」. */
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

  // 「3.」「三、」「第三步」「⑶」 all say 3.
  const HAN = "一二三四五六七八九";
  const hanNumber = (text) => {
    const [, tens, ten, ones] = text.match(/^([一二三四五六七八九])?(十)?([一二三四五六七八九])?$/) || [];
    return ten ? (tens ? HAN.indexOf(tens) + 1 : 1) * 10 + (ones ? HAN.indexOf(ones) + 1 : 0) : tens ? HAN.indexOf(tens) + 1 : 0;
  };
  const numberOf = (mark) => {
    const circled = mark.match(/[①-⑳]/);
    if (circled) return circled[0].codePointAt(0) - 0x245f;
    return Number((mark.match(/\d+/) || [0])[0]) || hanNumber((mark.match(/[一二三四五六七八九十]+/) || [""])[0]);
  };

  const branchOf = (text) => {
    const [, label, to] = text.match(BRANCH) || [];
    if (label && !STEP_ARROW.test(label)) return { label: label.trim(), text: to.trim().replace(/[。；;]$/, "") };
    const [, answer, then] = text.match(/^(\S{1,4})[ \u3000]+(\S.*)$/) || [];
    return answer && CJK.test(answer) && ANSWER.test(answer) ? { label: answer, text: then.trim().replace(/[。；;]$/, "") } : null;
  };

  // "1. Pay: enter your card" is a step with a short explanation. 32 letters are as wide as 16 Chinese characters.
  const NAME = /^(.{1,16}?)\s*[:：](?!\d)\s*(.{2,40})$/;
  const LONG_NAME = /^(.{1,32}?)\s*[:：](?!\d|\/\/)\s*(.{1,39}[^?？])$/; // a question stays whole, it is a decision
  const FULL_WIDTH = /[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7a3]/;

  // Sorts lines into the title, the steps, details that belong to a step, and small talk.
  function pickSteps(statements) {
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
    // Offers of further help and footnotes come after the steps, whatever they look like.
    const notes = rows.filter((r, i) => i > 1 && (NOTE.test(r.text) || (i > rows.length - 3 && (SMALL_TALK.test(r.text) || SIGNOFF.test(r.text)))));
    // "Notes:" on a line of its own takes the list below it along, up to the next chapter.
    for (const n of notes.filter((r) => NOTE_HEAD.test(r.text))) {
      for (let k = rows.indexOf(n) + 1; k < rows.length && rows[k].kind !== "heading" && !(rows[k].style === "han" && n.style === "han"); k++) {
        if (rows[k].kind === "plain" && rows[k].free) break;
        if (!notes.includes(rows[k])) notes.push(rows[k]);
      }
    }
    const from = rows.indexOf(notes.find((n) => SMALL_TALK.test(n.text) || SIGNOFF.test(n.text)));
    for (const r of from > 0 ? [...new Set([...notes, ...rows.slice(from)])] : notes) { rows.splice(rows.indexOf(r), 1); skipped++; }

    // "一、目的 … 三、作業流程 1. 2. 3.": the longest unbroken 1, 2, 3 is the process, what is around it are chapters.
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

    // A first line such as "Onboarding:" names the diagram.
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

    // Latin names may be longer if most steps are written as "name: detail". A lone colon belongs to a sentence,
    // and two steps of the same name would become one box.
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
      // An outline of three levels or more, such as a list of departments, is a tree.
      const levels = [...new Set(items.map((r) => r.indent))];
      if (levels.length > 2 && items[0].indent === Math.min(...levels) && !items.some((r) => r.free || r.branches || ASKS.test(r.text))) {
        items.forEach((r, i) => { r.next = items.slice(i + 1, items.findIndex((x, k) => k > i && x.indent <= r.indent) + 1 || undefined).filter((x, k, all) => x.indent > r.indent && x.indent === all[0].indent).map((x) => x.text); });
      }
      // So is one of two levels when at least two headings have two or more lines of their own.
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
      // A single line of short words is a list of steps too.
      if (items.length === 1 && !items[0].free) {
        const words = items[0].text.split(/\s+/);
        if (words.length > 2 && words.every((w) => /^[\u3400-\u9fff]{1,6}$/.test(w))) return { title, items: words.map((text) => ({ ...items[0], text })), skipped };
        items[0].alone = true;
      }
    }
    return { title, items: items.length ? items : rows, skipped };
  }

  // 「超過 3 天？」 and 「超過3天?」 are one step. So are "Ship it" and "ship it".
  const sameName = (text) => {
    const plain = text.normalize("NFKC").replace(/[ \t]+/g, " ").replace(/ (?=[\u3000-\u9fff])|(?<=[\u3000-\u9fff]) /g, "");
    return plain.length > 3 ? plain.toLowerCase() : plain;
  };

  /* A step nothing leads to, next to one that is called almost the same, is mostly a name changed in
     one place and not in the other. Reported, never corrected: only the writer can know. */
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

  function parseSteps({ title, items, skipped }, direction) {
    const nodes = new Map();
    const names = new Map(); // spelling without spaces and width -> the name it was first written with
    const edges = [];
    const numbers = new Map(); // step number -> its box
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
    // An arrow left at the end or start of a line continues to the line next to it.
    const joined = [];
    for (const s of items) {
      const last = joined[joined.length - 1];
      if (last && !s.next && (OPEN_END.test(last.text) || OPEN_START.test(s.text)) && s.text.replace(OPEN_START, "").trim()) {
        last.text = `${last.text.replace(OPEN_END, "")} -> ${s.text.replace(OPEN_START, "")}`;
      } else joined.push({ ...s });
    }

    let longest = 0;
    let open = []; // where the next step continues from: { from, label }
    let before = null; // the step ahead of the last one
    let asked = null; // the decision an "otherwise" belongs to
    let condition = ""; // the wording of the last "if"
    const jumps = []; // links to a step by its number, drawn once every step is known
    const order = []; // the steps as listed, for lists without numbers
    const arrowed = joined.filter((s) => s.listed && STEP_ARROW.test(s.text)).length;
    const mostlyPlain = arrowed * 2 < joined.filter((s) => s.listed).length;
    const say = (yes) => (CJK.test(asked) ? (yes ? "是" : "否") : yes ? "yes" : "no");
    // A way that ends, refuses or goes back does not run on into the next step, unless nothing else does.
    const goingOn = () => {
      const on = open.filter((o) => o.label || !LEAVES.test(o.from));
      return on.length ? on : open.slice(0, 1);
    };
    const step = (text, line, sub) => {
      const to = touch(text, sub);
      if (!to) return null;
      // A way already led here by name, and now the list gets to that step: the other ways went elsewhere.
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
    // "、" lists things inside one step. It separates steps only in a line that is all there is.
    const SPLIT = items.length === 1 && items[0].alone && !/[，。；]/.test(items[0].text) ? /[，。；;、]|,(?!\d)/ : /[，。；;]|,(?!\d)/;
    const plain = (text, line) => {
      for (const part of text.replace(/(否則|不然|若否|反之|otherwise|else)\s*[，,]/gi, "$1 ").replace(/^((?:首先|然後|接著|接下來|最後|first|then|next|finally))\s*[，,:：]\s*/i, "").split(SPLIT)) {
        const bare = part.trim().replace(CONNECTIVE, "");
        if (OTHERWISE.test(bare) && asked) otherwise(bare, line);
        else if (OTHERWISE.test(bare) && before) { // no question asked: both ways leave the step before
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
      // "If it is broken, …; if it is not broken, …" is one question.
      if (asked && condition && areOpposites(condition, when)) { otherwise(then, line); return; }
      step(`${when.replace(/(?:的話)?[?？]?$/, "")}${CJK.test(when) ? "？" : "?"}`, line);
      const question = asked;
      condition = when;
      open = [{ from: question, label: say(true) }];
      const parts = then.split(/(?=[，,；;。]\s*(?:否則|不然|若否|反之|otherwise|else))/i);
      plain(parts[0], line);
      if (parts[1]) plain(parts.slice(1).join(""), line);
      // Without an "otherwise", those the condition does not apply to go straight on.
      else if (asked === question) open = [...open, { from: question, label: say(false) }];
    };
    // "If A, …; if not A, …" on one line.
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
      // Ways that name a step by number say themselves where they go on.
      if (jumps.some((j) => j.from === question)) open = open.filter((o) => o.label || !LEAVES.test(o.from));
      asked = null;
      condition = "";
    };

    // In `Sales: take order -> Stock: pick` the colon belongs to the names. A second one still names the link.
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
        // `A -> B: yes` names the link, as in PlantUML and D2.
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
          // In `In stock? -> yes -> Ship it` the middle word is an answer, not a step.
          if (i < parts.length - 1 && from && ASKS.test(from) && ANSWER.test(parts[i].trim())) { answer = parts[i].trim(); continue; }
          const to = touch(parts[i]);
          const mark = parts[i - 1];
          const kind = mark.includes(".") ? "dashed" : /[=＝]{2}/.test(mark) ? "thick" : "solid";
          link(from, to, named && i === parts.length - 1 ? named[2] : answer, kind, line);
          answer = "";
          if (to) from = to;
        }
        open = inList && from ? [{ from, label: "" }] : []; // elsewhere the next plain line starts a chain of its own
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
    // Without numbers in the list, "step 2" is the second one. A place that does not exist stays readable as a box.
    const placeOf = (no) => numbers.get(no) || (numbers.size ? null : order[no - 1]);
    for (const { from, label, no, line, text } of jumps) link(from, placeOf(Number(no) || hanNumber(no)) || touch(text), label, "solid", line);
    for (const n of [...nodes.values()]) {
      if (n.lines.length > 1 || edges.some((e) => e.from === n.id) || !edges.some((e) => e.to === n.id)) continue;
      const target = (text) => { const [, name] = text.match(BACK_TO) || []; return name && names.get(sameName(name)); };
      const [, first, then] = n.lines[0].match(/^(.{2,}?)(?:[，,；;]|\s+and\s+(?:then\s+)?)\s*(.+)$/i) || []; // "return the goods, back to ordering"
      const onward = first && !names.has(sameName(first)) && target(then);
      if (onward && onward !== n.id) { n.lines[0] = first; link(n.id, onward, "", "solid"); continue; }
      const back = target(n.lines[0]);
      if (!back || back === n.id) continue;
      for (const e of edges) if (e.to === n.id) e.to = back;
      nodes.delete(n.id);
    }
    // A step that branches on a condition is a decision, question mark or not.
    for (const n of nodes.values()) if (edges.filter((e) => e.from === n.id && e.label).length > 1) n.shape = "diamond";
    // The step everything starts from gets the rounded start shape people expect.
    for (const n of nodes.values()) {
      if (n.shape === "box" && !edges.some((e) => e.to === n.id) && edges.some((e) => e.from === n.id)) Object.assign(n, { shape: "pill", role: "input" });
    }
    const boxes = [...nodes.values()];
    return { title, auto: !direction, direction: direction || (longest > 6 ? "TD" : "LR"), nodes: boxes, clusters: [], edges, ignored: 0, skipped, steps: true, renamed: looksRenamed(boxes, edges) };
  }

  function parse(source) {
    try {
      const text = String(source);
      return { ok: true, graph: { ...finish(parseGraph(text)), others: extractDiagram(text).others || 0 } };
    } catch (err) {
      if (err instanceof ParseError) return { ok: false, error: { line: err.line, code: err.code, detail: err.detail } };
      throw err;
    }
  }

  const statementsNameOther = (source) => source.split("\n").some((l) => OTHER_DIAGRAM.test(l.trim()));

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

    // Mermaid's own accessibility lines describe the picture; they are not part of it.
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
    // Brackets, |labels| and keywords mean Mermaid. Anything else reads as plain steps.
    const linked = statements.some((s) => /--|==|-\.|~~~|^\w[\w-]*\s*[[({]/.test(s.text));
    const mermaid = statements.some((s) => /^(?:subgraph|class|classDef|style|linkStyle)\s|:::/.test(s.text) || ((head || linked) && /[[{|]|--[^->\s]|--\s+\S.*--|~~~|^end$/.test(s.text)))
      // In `Terms & conditions -> Sign` it is a word. Mermaid's own arrows have two dashes.
      || ((head || typed.some((s) => /--|==|-\./.test(s.text))) && linked && statements.some((s) => /\s&\s/.test(s.text)));
    if (!mermaid && !head && typed.length === 1 && WISH.test(typed[0].text) && !STEP_ARROW.test(typed[0].text)) throw new ParseError(1, "wish");
    if (!mermaid && (!head || statements.some((s) => !/[-=.]{2,}/.test(s.text) || /[-=.]>\s*[^\s>-]+\s+[^\s<=.-]/.test(s.text)))) {
      if (!typed.length) throw new ParseError(first.line, "empty");
      // Between the arrows of a flowchart, a line of plain words is a mistake to point out, not a step.
      const stray = head && statements.some((s) => STEP_ARROW.test(s.text)) && typed.find((s, i) => !STEP_ARROW.test(statements[i].text) && /\s/.test(s.text));
      if (stray) throw new ParseError(stray.line, "syntax", stray.text.slice(0, 40));
      const steps = parseSteps(pickSteps(typed), direction);
      return { ...steps, title: title || steps.title };
    }
    return { title, alt, auto: !direction, direction: direction || "LR", ...readFlow(statements) };
  }

  // Boxes, links and groups out of Mermaid statements.
  function readFlow(statements) {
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
      if (stack.length && node.cluster === null) node.cluster = stack[stack.length - 1].index;
      for (const c of stack) c.names = c.names || id;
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
      const asCluster = clusters.find((c) => c.id === id && !stack.includes(c));
      const node = asCluster ? null : touchNode(id);

      const modern = rest.match(/^@\{([^}]*)\}/);
      if (modern) {
        const label = modern[1].match(/label:\s*("[^"]*"|[^,]+)/);
        const shape = (modern[1].match(/shape:\s*([\w-]+)/) || [])[1] || "";
        if (node && label) node.lines = cleanLabel(label[1]);
        if (node && /^(?:cyl|db|database|cylinder|lin-cyl)/.test(shape)) Object.assign(node, { shape: "store", role: "store" });
        else if (node && /^(?:fork|join|choice)$/.test(shape)) Object.assign(node, { shape: shape === "choice" ? "diamond" : "bar", lines: [""] });
        else if (node && /^(?:diam|diamond|decision|question)/.test(shape)) node.shape = "diamond";
        else if (node && /^(?:hex|hexagon|prepare|das|h-cyl|horizontal-cylinder)/.test(shape)) node.shape = "hex";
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
          // `A[Start --> B[End]`: the first bracket was never closed and would swallow the arrow.
          const swallowed = !quoted && /(?:--+|==+|-\.+-)>\s*[\p{L}\p{N}_-]+\s*[[({]/u.test(body.slice(0, end));
          if (end < 0 || swallowed) throw new ParseError(st.line, "unclosed", (id + rest).slice(0, 40));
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
        clusters.push({ index, id, title: label, parent: stack.length ? stack[stack.length - 1].index : null, line: st.line });
        stack.push(clusters[index]);
        continue;
      }
      if (/^end$/.test(st.text)) {
        if (!stack.length) throw new ParseError(st.line, "end");
        stack.pop();
        continue;
      }
      if (/^[\w-]+@\{[^}]*\b(?:animate|animation|curve)\s*:[^}]*\}$/.test(st.text)) { ignored++; continue; } // settings of a named link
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

    // A link may name a group before the group is written, and a group without boxes is drawn as a box.
    const chain = (c) => (c === null ? [] : [c, ...chain(clusters[c].parent)]);
    const holds = (c, n) => chain(n.cluster).includes(c.index);
    for (const c of clusters) {
      const early = nodes.get(c.id);
      if (early && !holds(c, early)) nodes.delete(c.id);
    }
    const isFilled = (c) => [...nodes.values()].some((n) => holds(c, n));
    for (const c of clusters.slice().reverse()) {
      if (isFilled(c)) continue;
      c.empty = true;
      if (c.names) { c.id = c.names; continue; } // its boxes already belong to an earlier group
      nodes.set(c.id, { id: c.id, lines: [c.title || c.id], shape: "box", role: "service", explicitRole: false, cluster: c.parent });
    }
    const nodeList = [...nodes.values()];

    // `from` and `to` always name a box. A link to a whole group also says which group, so it can stop at the frame.
    const groupOf = (ref) => clusters.find((c) => !c.empty && (ref.node !== undefined ? c.id === ref.node && !nodes.has(ref.node) : c.index === ref.cluster));
    const flatEdges = edges.map((e) => {
      const [from, to] = [groupOf(e.from), groupOf(e.to)];
      const member = (group, ref) => (group ? nodeList.find((n) => holds(group, n)).id : ref.node === undefined ? clusters[ref.cluster].id : ref.node);
      const around = (group, other, ref) => group && (other ? chain(other.index).includes(group.index) : holds(group, nodes.get(member(null, ref))));
      const outer = around(from, to, e.to) ? from : around(to, from, e.from) ? to : null;
      if (outer) throw new ParseError(e.line, "inside", outer.title);
      return { ...e, from: member(from, e.from), to: member(to, e.to), ...(from && { fromGroup: from.index }), ...(to && { toGroup: to.index }) };
    });

    return {
      nodes: nodeList,
      clusters: clusters.filter((c) => !c.empty),
      edges: flatEdges,
      ignored,
    };
  }

  // True when the text is a diagram on its own, so pasting it should replace what was there.
  const isWholeDiagram = (text) => /```\s*mermaid/i.test(text) || text.split("\n").some((l) => HEADER.test(l) && !/[，。：,:]/.test(l));

  function finish(graph) {
    const { nodes, edges } = graph;
    if (!nodes.length) throw new ParseError(1, "empty");
    if (nodes.length > MAX_NODES) throw new ParseError(1, "toobig", `${nodes.length} / ${MAX_NODES}`);
    if (edges.length > MAX_EDGES) throw new ParseError(1, "toobig", `${edges.length} / ${MAX_EDGES}`);

    /* Unless the author picked a focal node, the one box that clearly holds an architecture together
       becomes it. In a process with decisions, readers would take a highlight for a statement. */
    if (!graph.kind && !nodes.some((n) => n.explicitRole && n.role === "core") && !nodes.some((n) => n.shape === "diamond")) {
      const degree = new Map(nodes.map((n) => [n, edges.filter((e) => (e.from === n.id && e.fromGroup === undefined) || (e.to === n.id && e.toGroup === undefined)).length]));
      const [top, second] = nodes.filter((n) => !n.explicitRole && /^(?:box|round)$/.test(n.shape)).sort((p, q) => degree.get(q) - degree.get(p));
      if (top && degree.get(top) >= 3 && (!second || degree.get(top) > degree.get(second))) top.role = "core";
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
  const tidy = (v) => Math.round(v * 100) / 100;
  const GUTTER = 30;       // between a folded column and the lines beside it
  const CYL_RY = 6;        // half height of a cylinder's lid
  const HOME = [1, 5];     // how much more a link inside a frame pulls than one that leaves it; both are tried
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
    if (node.shape === "bar") {
      [w, h] = horizontal ? [12, 64] : [96, 12];
    } else if (node.shape === "diamond" && !tw) {
      [w, h] = [72, 52];
    } else if (node.shape === "diamond") {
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

  // The words of a line cut short at a frame move to the part that is left, clear of boxes and other words.
  function backOnLine(label, points, taken) {
    const [cx, cy] = [label.x + label.w / 2, label.y + label.h / 2];
    const pairs = points.slice(1).map((q, i) => [points[i], q]);
    const on = ([[x0, y0], [x1, y1]]) => cx > Math.min(x0, x1) - 1 && cx < Math.max(x0, x1) + 1 && cy > Math.min(y0, y1) - 1 && cy < Math.max(y0, y1) + 1;
    if (pairs.some(on)) return label;
    const hits = (at) => taken.filter((o) => at.x < o.x + o.w && at.x + at.w > o.x && at.y < o.y + o.h && at.y + at.h > o.y).length;
    let best = null;
    for (const [[x0, y0], [x1, y1]] of pairs) {
      const long = Math.abs(x1 - x0) + Math.abs(y1 - y0);
      const room = long - (y0 === y1 ? label.w : label.h);
      for (const f of [0.5, 0.4, 0.6, 0.3, 0.7]) {
        const at = { ...label, x: x0 + (x1 - x0) * f - label.w / 2, y: y0 + (y1 - y0) * f - label.h / 2 };
        const bad = hits(at) * 1000 + Math.max(0, 16 - room) * 4 - Math.min(long, 200) / 10;
        if (!best || bad < best.bad) best = { bad, at };
      }
    }
    return best ? best.at : label;
  }

  const layout = (graph) => (graph.kind === "sequence" ? kinds.sequenceDiagram.layout(graph) : arrange(graph).emit());

  /* Places everything, then hands back ways to draw it: emit() in one piece, or emit(cuts) as columns
     (rows when it runs sideways) with a new one after each layer named in `cuts`. */
  function arrange(graph) {
    const horizontal = graph.direction === "LR" || graph.direction === "RL";
    const mirrored = graph.direction === "RL" || graph.direction === "BT";
    const index = new Map(graph.nodes.map((n, i) => [n.id, i]));
    const n = graph.nodes.length;
    const parentOf = new Map(graph.clusters.map((c) => [c.index, c.parent]));
    const framesOf = (c) => (c === null || c === undefined ? [] : [c, ...framesOf(parentOf.get(c))]);
    const inside = new Map(graph.clusters.map((c) => [c.index, []]));
    graph.nodes.forEach((node, i) => framesOf(node.cluster).forEach((c) => inside.get(c).push(i)));

    const edges = graph.edges.map((e, i) => ({
      id: i, src: e, a: index.get(e.from), b: index.get(e.to), reversed: false,
      labelW: e.label && e.kind !== "hidden" ? textWidth(e.label, FONT.label, 0.6) + 12 : 0,
    }));
    /* A link to a whole group puts everything in the group before or after the other end. It is then
       routed to the nearest box inside and cut off at the frame. */
    const grouped = edges.filter((e) => e.src.fromGroup !== undefined || e.src.toGroup !== undefined);
    const ends = (e) => {
      const from = e.src.fromGroup === undefined ? [e.a] : inside.get(e.src.fromGroup);
      const to = e.src.toGroup === undefined ? [e.b] : inside.get(e.src.toGroup);
      return [from.filter((i) => e.src.toGroup !== undefined || !to.includes(i)), to.filter((i) => e.src.fromGroup !== undefined || !from.includes(i))];
    };
    const plainEdges = edges.filter((e) => !grouped.includes(e));
    const order = plainEdges.slice();
    for (const e of grouped) {
      const [from, to] = ends(e);
      const last = from.filter((i) => !plainEdges.some((o) => o.a === i && o.b !== i && from.includes(o.b)));
      const first = to.filter((i) => !plainEdges.some((o) => o.b === i && o.a !== i && to.includes(o.a)));
      for (const a of last.length ? last : from) for (const b of first.length ? first : to) if (a !== b) order.push({ a, b, reversed: false });
    }
    const loops = plainEdges.filter((e) => e.a === e.b);
    breakCycles(n, order);
    const layerOf = assignLayers(n, order);
    for (const e of grouped) {
      const [from, to] = ends(e);
      let best = null;
      for (const a of from) for (const b of to) {
        const span = layerOf[b] - layerOf[a];
        if (span && (!best || (span > 0) > (best.span > 0) || ((span > 0) === (best.span > 0) && Math.abs(span) < Math.abs(best.span)))) best = { a, b, span };
      }
      if (!best) { e.a = e.b = -1; continue; } // both ends share one row: nothing sensible to draw
      e.reversed = best.span < 0;
      [e.a, e.b] = e.reversed ? [best.b, best.a] : [best.a, best.b];
    }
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
      // The smallest frame around both ends also holds the line between them.
      const around = framesOf(items[e.a].cluster).find((c) => framesOf(items[e.b].cluster).includes(c) && c !== e.src.fromGroup && c !== e.src.toGroup);
      let prev = items[e.a];
      e.chain = [prev];
      for (let l = layerOf[e.a] + 1; l < layerOf[e.b]; l++) {
        const d = {
          seq: items.length, dummy: true, cluster: around === undefined ? null : around, layer: l, lo: l, hi: l,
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
      const base = s.from.dummy && s.to.dummy ? 4 : s.from.dummy || s.to.dummy ? 2 : 1;
      const home = s.from.cluster !== null && s.from.cluster === s.to.cluster;
      s.from.links.push({ to: s.to, base, home, weight: base, down: true });
      s.to.links.push({ to: s.from, base, home, weight: base, down: false });
    }

    /* ---- Blocks move as one: a frame with everything in it, a single box, or the whole run of a long
       link. Keeping a run rigid makes long links straight and stops them from cutting through frames. ---- */
    const makeBlock = (cluster, children, members) => {
      const b = {
        seq: members[0].seq, cluster, children, members, pos: 0, want: 0,
        lo: Math.min(...members.map((m) => m.layer)), hi: Math.max(...members.map((m) => m.layer)),
      };
      const own = new Set(members);
      b.links = members.flatMap((m) => m.links.filter((l) => !own.has(l.to)).map((l) => ({ m, ...l })));
      return b;
    };
    const buildLevel = (c) => [
      ...graph.clusters.filter((k) => k.parent === c).map((k) => {
        const children = buildLevel(k.index);
        return makeBlock(k, children, children.flatMap((b) => b.members));
      }),
      ...items.filter((it) => it.cluster === c && !it.dummy).map((it) => makeBlock(null, null, [it])),
      ...flow.map((e) => e.chain.filter((it) => it.dummy && it.cluster === c)).filter((run) => run.length).map((run) => makeBlock(null, null, run)),
    ];
    const blocks = buildLevel(null);
    const everyBlock = (list) => list.flatMap((b) => (b.children ? [...everyBlock(b.children), b] : [b]));
    const allBlocks = everyBlock(blocks);
    const blockGap = (p, q) => (p.cluster || q.cluster ? GAP.cluster : p.members[0].dummy || q.members[0].dummy ? GAP.dummy : GAP.node);
    const crossPadStart = horizontal ? TITLE_PAD : PAD;

    // Takes a block's place and size from what is in it, inner frames first.
    const refreshBlock = (b) => {
      if (!b.cluster) {
        const [first] = b.members;
        Object.assign(b, { pos: first.pos, before: first.before, after: first.after });
        for (const m of b.members) m.pos = first.pos;
        return;
      }
      b.children.forEach(refreshBlock);
      const lo = Math.min(...b.children.map((m) => m.pos - m.before));
      const hi = Math.max(...b.children.map((m) => m.pos + m.after));
      const titleW = horizontal ? 0 : textWidth(b.cluster.title, FONT.label, 0.68) + 24;
      const slack = Math.max(0, titleW - (hi - lo) - PAD * 2);
      b.pos = (lo + hi) / 2;
      b.before = (hi - lo) / 2 + crossPadStart + slack / 2;
      b.after = (hi - lo) / 2 + PAD + slack / 2;
    };
    const moveBlock = (b, by) => {
      if (!by) return;
      b.pos += by;
      if (b.children) for (const c of b.children) moveBlock(c, by);
      else for (const m of b.members) m.pos += by;
    };

    const average = (links, at, fallback) => {
      const total = links.reduce((sum, l) => sum + l.weight, 0);
      return total ? links.reduce((sum, l) => sum + at(l) * l.weight, 0) / total : fallback;
    };
    const settle = (pickLinks) => {
      const picked = (links) => { const some = links.filter(pickLinks); return some.length ? some : links; };
      for (const b of allBlocks) if (!b.cluster) b.want = average(picked(b.links), (l) => l.to.pos, b.members[0].pos);
      const arrange = (list) => {
        for (const b of list) {
          if (b.children) arrange(b.children);
          refreshBlock(b);
          if (b.children) b.want = b.pos;
        }
        const before = list.map((b) => b.pos);
        placeItems(list, blockGap);
        list.forEach((b, i) => {
          const { pos } = b;
          b.pos = before[i];
          moveBlock(b, pos - before[i]);
        });
      };
      arrange(blocks);
    };

    const cost = () => {
      let c = Math.max(...blocks.map((b) => b.pos + b.after)) - Math.min(...blocks.map((b) => b.pos - b.before));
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
    const straightenLevel = (list, reverse, lo, hi) => {
      for (const b of list.slice().sort((p, q) => (reverse ? q.pos - p.pos : p.pos - q.pos) || p.seq - q.seq)) {
        moveBlock(b, slide(b, b.links.map((l) => ({ at: b.pos + l.to.pos - l.m.pos, weight: l.weight })), list, blockGap, lo + b.before, hi - b.after));
        if (!b.children) continue;
        // Members may close up but never push the frame outward into its neighbours.
        const start = Math.min(...b.children.map((m) => m.pos - m.before));
        const stop = Math.max(...b.children.map((m) => m.pos + m.after));
        const { pos, before, after } = b;
        straightenLevel(b.children, reverse, start, stop);
        refreshBlock(b);
        // A frame widened for its title is centred on its members, so it can drift past its old edges.
        moveBlock(b, Math.max(pos - before - (b.pos - b.before), Math.min(0, pos + after - (b.pos + b.after))));
      }
    };
    const straighten = () => {
      for (let round = 0; round < 16; round++) straightenLevel(blocks, round % 2 === 1, -Infinity, Infinity);
    };

    // Start from input order, forward and backward, alternate sweeps and keep the best arrangement seen.
    let best = null;
    const sweeps = [(l) => !l.down, (l) => l.down, () => true, () => true];
    for (const home of graph.clusters.length ? HOME : [1]) {
      for (const b of [...items, ...allBlocks]) for (const l of b.links) l.weight = l.base * (l.home ? home : 1);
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
    }
    items.forEach((it, i) => { it.pos = best.pos[i]; });
    blocks.forEach(refreshBlock);

    // Parts that have nothing to do with each other are stacked in the order they were written.
    const partOf = new Map();
    for (const b of blocks) {
      const mates = new Set([b, ...blocks.filter((o) => o.links.some((l) => b.members.includes(l.to)))]);
      const joined = [...mates].flatMap((o) => (partOf.has(o) ? partOf.get(o) : [o]));
      const part = [...new Set(joined)];
      part.forEach((o) => partOf.set(o, part));
    }
    const parts = [...new Set(partOf.values())];
    if (parts.length > 1) {
      let at = 0;
      const seq = (part) => Math.min(...part.map((b) => b.seq));
      for (const part of parts.sort((p, q) => seq(p) - seq(q))) {
        const lo = Math.min(...part.map((b) => b.pos - b.before));
        const hi = Math.max(...part.map((b) => b.pos + b.after));
        part.forEach((b) => moveBlock(b, at - lo));
        at += hi - lo + GAP.cluster;
      }
    }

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
    const clusterBlocks = allBlocks.filter((b) => b.cluster).sort((p, q) => framesOf(p.cluster.index).length - framesOf(q.cluster.index).length);
    // Frames that begin or end on the same row need room for each border.
    const nested = (b, side, own) => own + Math.max(0, ...b.children.filter((c) => c.cluster && c[side] === b[side]).map((c) => nested(c, side, own)));
    for (const b of clusterBlocks) {
      b.padLo = nested(b, "lo", titleAtStart ? TITLE_PAD : PAD);
      b.padHi = nested(b, "hi", titleAtEnd ? TITLE_PAD : PAD);
    }
    const startPad = (l) => Math.max(0, ...clusterBlocks.filter((b) => b.lo === l).map((b) => b.padLo));
    const endPad = (l) => Math.max(0, ...clusterBlocks.filter((b) => b.hi === l).map((b) => b.padHi));
    const labelZone = Array.from({ length: layerCount }, (_, l) => {
      const labels = segments.filter((s) => s.last && s.to.layer === l && s.e.labelW);
      return labels.length ? (horizontal ? Math.max(...labels.map((s) => s.e.labelW)) + 6 : 20) : 0;
    });
    const pads = thick.map((_, l) => ({ start: startPad(l), end: endPad(l) }));
    // Lines that go on from layer l to the next one.
    const across = thick.map((_, l) => segments.filter((s) => s.from.layer === l && s.e.src.kind !== "hidden").sort((p, q) => p.fromPort - q.fromPort || p.e.id - q.e.id));
    const run = (l) => Math.max(0, across[l].length - 1) * TRACK;
    // What each layer takes up beside the direction of reading, frames included.
    const reach = thick.map((_, l) => {
      const here = [...items.filter((it) => it.layer === l), ...clusterBlocks.filter((b) => b.lo <= l && l <= b.hi)];
      return [Math.min(...here.map((it) => it.pos - it.before)), Math.max(...here.map((it) => it.pos + it.after))];
    });

    /* Where everything goes with these cuts. A line that is cut leaves its column at the far end, goes back
       through the space between the two columns and enters the next one from the near end. */
    const sheet = (cuts) => {
      const layerStart = [];
      const trackBase = [];
      const bands = [{ from: 0 }];
      let main = pads[0].start;
      for (let l = 0; l < layerCount; l++) {
        const band = bands.at(-1);
        layerStart[l] = main;
        main += thick[l];
        if (l === layerCount - 1) { Object.assign(band, { to: l, end: main + pads[l].end }); break; }
        main += pads[l].end + 14;
        trackBase[l] = main;
        const ahead = labelZone[l + 1] + pads[l + 1].start + ARROW;
        if (cuts.includes(l)) {
          Object.assign(band, { to: l, end: main + run(l) + 2 });
          bands.push({ from: l + 1 });
          main = 2 + run(l) + 12 + ahead;
        } else main += Math.max(0, trackCount[l] - 1) * TRACK + 12 + ahead;
      }
      let at = 0;
      for (const band of bands) {
        const layers = reach.slice(band.from, band.to + 1);
        const lo = Math.min(...layers.map((r) => r[0]));
        band.shift = at - lo;
        band.edge = at + Math.max(...layers.map((r) => r[1])) - lo;
        at = band.edge + (band.to < layerCount - 1 ? GUTTER * 2 + run(band.to) : 0);
      }
      return { layerStart, trackBase, bands, mainSize: Math.max(...bands.map((b) => b.end)), crossSize: at };
    };
    const outer = ({ mainSize, crossSize }) => ({
      width: Math.ceil((horizontal ? mainSize : crossSize) + MARGIN * 2),
      height: Math.ceil((horizontal ? crossSize : mainSize) + MARGIN * 2),
    });

    const emit = (cuts = []) => {
    const { layerStart, trackBase, bands, mainSize, crossSize } = sheet(cuts);
    const bandOf = (l) => bands.find((b) => l <= b.to);
    const beside = (l, c) => c + bandOf(l).shift;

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

    const point = (m, c) => {
      const mm = (mirrored ? mainSize - m : m) + MARGIN;
      const cc = c + MARGIN;
      return horizontal ? [tidy(mm), tidy(cc)] : [tidy(cc), tidy(mm)];
    };
    const rect = (m0, m1, c0, c1) => {
      const [x0, y0] = point(m0, c0);
      const [x1, y1] = point(m1, c1);
      return { x: Math.min(x0, x1), y: Math.min(y0, y1), w: tidy(Math.abs(x1 - x0)), h: tidy(Math.abs(y1 - y0)) };
    };

    const outNodes = items.filter((it) => !it.dummy).map((it) => {
      const m = centerMain(it);
      const c = beside(it.layer, it.pos);
      return {
        ...rect(m - it.main / 2, m + it.main / 2, c - it.half, c + it.half),
        id: it.node.id, shape: it.node.shape, role: it.node.role,
        titleLines: it.size.titleLines, subLines: it.size.subLines,
      };
    });
    const outClusters = clusterBlocks.map((b) => ({
      ...rect(
        layerStart[b.lo] - b.padLo,
        layerStart[b.hi] + thick[b.hi] + b.padHi,
        beside(b.lo, b.pos - b.before), beside(b.lo, b.pos + b.after),
      ),
      title: b.cluster.title,
    }));
    const frameRect = new Map(clusterBlocks.map((b, i) => [b.cluster.index, outClusters[i]]));
    // Drops the part of a line that lies inside a frame, reading from the end that is in it.
    const cutAtFrame = (points, f) => {
      const within = ([x, y]) => x > f.x - 0.5 && x < f.x + f.w + 0.5 && y > f.y - 0.5 && y < f.y + f.h + 0.5;
      let i = points.length - 1;
      while (i >= 0 && within(points[i])) i--;
      if (i < 0 || i === points.length - 1) return points;
      const [[x0, y0], [x1, y1]] = [points[i], points[i + 1]];
      const edge = Math.abs(y0 - y1) < Math.abs(x0 - x1) ? [x0 < x1 ? f.x : f.x + f.w, y0] : [x0, y0 < y1 ? f.y : f.y + f.h];
      return [...points.slice(0, i + 1), edge];
    };

    const outEdges = [];
    for (const e of flow) {
      if (e.src.kind === "hidden") continue;
      const segs = segments.filter((s) => s.e === e);
      const pts = [];
      for (const s of segs) {
        const l = s.from.layer;
        const [from, to] = [beside(l, s.fromPort), beside(l + 1, s.toPort)];
        if (!s.from.dummy) pts.push([centerMain(s.from) + outline(s.from, s.fromPort), from]);
        if (cuts.includes(l)) { // the line furthest from the next column takes the outermost way round, so none cross
          const lane = (across[l].length - 1 - across[l].indexOf(s)) * TRACK;
          const aside = bandOf(l).edge + GUTTER + lane;
          pts.push([trackBase[l] + lane, from], [trackBase[l] + lane, aside], [2 + lane, aside], [2 + lane, to]);
        } else if (s.track !== undefined) {
          const t = trackBase[l] + s.track * TRACK;
          pts.push([t, from], [t, to]);
        }
        if (!s.to.dummy) pts.push([centerMain(s.to) - outline(s.to, s.toPort), to]);
      }
      let label = null;
      if (e.labelW) {
        const lastSeg = segs[segs.length - 1];
        const l = lastSeg.to.layer;
        const zoneEnd = layerStart[l] - ARROW - startPad(l);
        const [cx, cy] = point(zoneEnd - labelZone[l] / 2, beside(l, lastSeg.toPort));
        label = { text: e.src.label, x: cx - e.labelW / 2, y: cy - 9, w: e.labelW, h: 18 };
      }
      let points = pts.map(([m, c]) => point(m, c));
      if (e.reversed) points.reverse();
      const uncut = points;
      if (e.src.toGroup !== undefined) points = cutAtFrame(points, frameRect.get(e.src.toGroup));
      if (e.src.fromGroup !== undefined) points = cutAtFrame(points.reverse(), frameRect.get(e.src.fromGroup)).reverse();
      if (label && points !== uncut) label = backOnLine(label, points, [...outNodes, ...outEdges.map((o) => o.label).filter(Boolean)]);
      outEdges.push({ points, kind: e.src.kind, head: e.src.head, tail: e.src.tail, label, from: e.src.from, to: e.src.to });
    }
    for (const e of loops) {
      if (e.src.kind === "hidden") continue;
      const it = items[e.a];
      const m = centerMain(it);
      const reach = Math.min(16, it.main / 4);
      const edge = beside(it.layer, it.pos + it.half);
      outEdges.push({
        points: [[m - reach, edge], [m - reach, edge + 20], [m + reach, edge + 20], [m + reach, edge]].map(([a, b]) => point(a, b)),
        kind: e.src.kind, head: e.src.head, tail: e.src.tail, label: null, from: e.src.from, to: e.src.to,
      });
    }

    return { ...outer({ mainSize, crossSize }), horizontal, nodes: outNodes, clusters: outClusters, edges: outEdges };
    };

    // Never through a frame, and not where a whole bundle of lines would have to go round.
    const cuttable = mirrored ? [] : thick.slice(1).map((_, l) => l).filter((l) => across[l].length <= 4 && !clusterBlocks.some((b) => b.lo <= l && l < b.hi));
    return { emit, size: (cuts) => outer(sheet(cuts)), lines: (l) => across[l].length, cuttable };
  }

  /* The arrangement that shows the diagram largest on a page of this shape: which way it runs, and into how
     many columns or rows it is folded. `least`: the width below which nothing needs to grow any more.
     `top`: height taken by the heading. */
  function fit(graph, { ratio, least = 0, top = 0, directions = [graph.direction] }) {
    if (graph.kind === "sequence") return layout(graph);
    let best = null;
    for (const direction of directions) {
      const made = arrange({ ...graph, direction });
      const most = made.cuttable.length > 24 ? 2 : made.cuttable.length > 14 ? 3 : 4;
      const consider = (cuts, from) => {
        const { width, height } = made.size(cuts);
        const [wide, tall] = [ratio / width, 1 / (height + top)];
        const seen = Math.min(wide, tall, least ? ratio / least : Infinity);
        const even = least && seen === ratio / least ? 1 : 1 + 0.03 * Math.min(2, Math.max(wide, tall) / seen); // of two equally large ones, columns of about the same length
        const score = seen * even * 0.94 ** cuts.length * 0.97 ** cuts.reduce((sum, l) => sum + made.lines(l), 0); // going round costs the reader something
        if (!best || score > best.score * 1.0001) best = { score, made, cuts, direction };
        if (cuts.length < most) for (let i = from; i < made.cuttable.length; i++) consider([...cuts, made.cuttable[i]], i + 1);
      };
      consider([], 0);
    }
    return { ...best.made.emit(best.cuts), direction: best.direction, folds: best.cuts.length };
  }

  globalThis.FlowLayout = {
    parse, layout, arrange, fit, isWholeDiagram, wrapText, FONT, LINE, ROLES, CYL_RY, HEX_INSET,
    kinds, kit: { ParseError, cleanLabel, textWidth, CJK },
  };
})();
