/* ==========================================================================
   Diagram Style Gallery — changes made on the picture, written back into its text
   The text stays the only source: every change is tried on it, read again, and kept only when the
   diagram differs in nothing but that change. No DOM in here.
   ========================================================================== */
(function () {
  "use strict";

  const Flow = globalThis.FlowLayout;
  const read = (source) => { const res = Flow.parse(source); return res.ok ? res.graph : null; };
  const oneLine = (text) => String(text).replace(/\s+/g, " ").trim();

  // What a name may touch on either side: the start or end of a line, a space, an arrow, a bracket, a mark.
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

  // Same boxes, same lines, same words, apart from the box at `at`.
  function onlyRenamed(a, b, at, name) {
    const place = (g) => new Map(g.nodes.map((n, i) => [n.id, i]));
    const [p, q] = [place(a), place(b)];
    const flows = (g, where) => g.edges.map((e) => [where.get(e.from), where.get(e.to), e.label || (e.lines || []).join(" "), e.kind].join()).join(";");
    return a.nodes.length === b.nodes.length && a.edges.length === b.edges.length && flows(a, p) === flows(b, q) && a.title === b.title
      && a.nodes.every((n, i) => (i === at ? oneLine(b.nodes[i].lines[0]) === name : n.lines.join("\n") === b.nodes[i].lines.join("\n")));
  }

  /* Gives the box `id` another name. Returns { source, id } with the id the box has now,
     or null when that cannot be done without changing something else. */
  function rename(source, id, wanted) {
    const before = read(source);
    const name = oneLine(wanted);
    const at = before ? before.nodes.findIndex((n) => n.id === id) : -1;
    if (at < 0 || !name) return null;
    const old = oneLine(before.nodes[at].lines[0] || "");
    if (old === name) return { source, id };

    const quoted = `"${name.replace(/"/g, "#quot;")}"`;
    const all = [...source.matchAll(finder(old || id))].map((m) => [m.index, m.index + m[0].length]);
    const put = (spots, text) => {
      let out = "";
      let from = 0;
      for (const [start, end] of spots) { out += source.slice(from, start) + text; from = end; }
      return out + source.slice(from);
    };
    // Marks such as ( or " need quotes around the whole label, which may go on after the first line.
    const inQuotes = ([start]) => source[start - 1] === '"';
    const wholeLabel = ([start, end]) => {
      const rest = (/[[({]/.test(source[start - 1] || "") && source.slice(end).match(/^[^\])}|"\n]*/)) || [""];
      return put([[start, end + rest[0].length]], `${quoted.slice(0, -1)}${rest[0]}"`);
    };
    const bare = !before.steps && old === id; // a box that is only an id so far gets a name beside it
    const tries = [
      ...(bare ? [
        ...all.map((spot) => () => put([spot], `${source.slice(...spot)}${/["|()[\]{}<>]/.test(name) ? `[${quoted}]` : `[${name}]`}`)),
        () => source.replace(new RegExp(`^([ \\t]*(?:participant|actor)[ \\t]+${literalText(id)})[ \\t]*$`, "m"), (m, head) => `${head} as ${name}`),
        () => `${source.replace(/\s+$/, "")}\n  state ${quoted} as ${id}`,
      ] : []),
      () => put(all, name),
      // In Mermaid the same words can also name something else, so only one place may be the right one.
      ...all.flatMap((spot) => [() => put([spot], name), () => (inQuotes(spot) ? put([spot], quoted.slice(1, -1)) : wholeLabel(spot))]),
    ];
    for (const attempt of tries) {
      const text = attempt();
      const after = read(text);
      if (after && onlyRenamed(before, after, at, name)) return { source: text, id: after.nodes[at].id };
    }
    // Calling a step by the name of another one makes them one step, which is how a slip is mended.
    if (before.steps) {
      const other = before.nodes.find((n) => oneLine(n.lines[0]) === name);
      const after = other && read(put(all, name));
      if (after && after.nodes.length === before.nodes.length - 1) return { source: put(all, name), id: other.id };
    }
    return null;
  }

  /* Adds a box after `id`. Returns { source, id } of the new box, or null. */
  function addAfter(source, id, wanted) {
    const before = read(source);
    const from = before && before.nodes.find((n) => n.id === id);
    if (!from || before.kind) return null;
    const taken = new Set(before.nodes.map((n) => oneLine(n.lines[0])));
    let name = oneLine(wanted);
    for (let k = 2; taken.has(name); k++) name = `${oneLine(wanted)} ${k}`;
    let key = "";
    for (let k = before.nodes.length + 1; !key || before.nodes.some((n) => n.id === key); k++) key = `step${k}`;
    const line = before.steps ? `${oneLine(from.lines[0])} -> ${name}` : `  ${id} --> ${key}["${name}"]`;
    const text = `${source.replace(/\s+$/, "")}\n${line}`;
    const after = read(text);
    if (!after || after.nodes.length !== before.nodes.length + 1 || after.edges.length !== before.edges.length + 1) return null;
    const made = after.nodes.find((n) => oneLine(n.lines[0]) === name);
    return made && after.edges.some((e) => e.to === made.id) ? { source: text, id: made.id } : null;
  }

  globalThis.TextEdit = { rename, addAfter };
})();
