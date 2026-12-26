import { WIDE } from "../text.js";
import { ParseError } from "./error.js";
import { cleanLabel } from "./label.js";

export const ROLES = ["core", "service", "input", "ext", "opt", "sandbox", "store"];

const CLASS_ROLES = {
  hero: "core", external: "ext", optional: "opt", sandboxed: "sandbox", user: "input", client: "input",
  db: "store", database: "store", datastore: "store", storage: "store", cache: "store",
};

const SHAPES = [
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
const headOf = (link) => (/>$/.test(link) ? "arrow" : (link.match(/[xo]$/) || [""])[0]);
const tailOf = (mark) => (mark === "<" ? "arrow" : mark);
const IGNORED = /^(?:accTitle|accDescr|(?:classDef|style|linkStyle|click|direction)(?!\s*(?:[[({>@&<]|--|==|-\.|~~~|:::)|[-.][\p{L}\p{N}]))\b/u;

export function readFlow(statements) {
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
        const swallowed = !quoted && /(?:--+|==+|-\.+-)>\s*[\p{L}\p{N}_-]+\s*[[({]/u.test(body.slice(0, end));
        if (end < 0 || swallowed) throw new ParseError(st.line, "unclosed", (id + rest).slice(0, 40));
        if (node) {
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
    if (/^[\w-]+@\{[^}]*\b(?:animate|animation|curve)\s*:[^}]*\}$/.test(st.text)) { ignored++; continue; }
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

  const chain = (c) => (c === null ? [] : [c, ...chain(clusters[c].parent)]);
  const holds = (c, n) => chain(n.cluster).includes(c.index);
  for (const c of clusters) {
    const early = nodes.get(c.id);
    if (early && !holds(c, early)) nodes.delete(c.id);
  }
  const isFilled = (c) => [...nodes.values()].some((n) => holds(c, n));
  const boxInstead = (c) => {
    if (nodes.has(c.id)) return;
    const home = chain(c.parent).find((i) => !clusters[i].empty) ?? null;
    nodes.set(c.id, { id: c.id, lines: [c.title || c.id], shape: "box", role: "service", explicitRole: false, cluster: home });
  };
  for (const c of clusters.slice().reverse()) {
    if (isFilled(c)) continue;
    c.empty = true;
    if (!c.names) boxInstead(c);
  }
  const endOf = (ref, passed = []) => {
    if (nodes.has(ref.node)) return { node: nodes.get(ref.node) };
    const named = clusters.filter((c) => (ref.node === undefined ? c.index === ref.cluster : c.id === ref.node));
    const group = named.find((c) => !c.empty);
    if (group) return { group };
    const empty = named.find((c) => !passed.includes(c));
    return empty ? endOf({ node: empty.names || empty.id }, [...passed, empty]) : null;
  };
  for (const c of clusters) if (c.empty && !endOf({ cluster: c.index })) boxInstead(c);
  const nodeList = [...nodes.values()];

  const flatEdges = edges.map((e) => {
    const [from, to] = [endOf(e.from), endOf(e.to)];
    const member = ({ group, node }) => (group ? nodeList.find((n) => holds(group, n)) : node).id;
    const around = ({ group }, other) => group && (other.group ? chain(other.group.index).includes(group.index) : holds(group, other.node));
    const outer = around(from, to) ? from.group : around(to, from) ? to.group : null;
    if (outer) throw new ParseError(e.line, "inside", outer.title);
    return { ...e, from: member(from), to: member(to), ...(from.group && { fromGroup: from.group.index }), ...(to.group && { toGroup: to.group.index }) };
  });

  return {
    nodes: nodeList,
    clusters: clusters.filter((c) => !c.empty),
    edges: flatEdges,
    ignored,
  };
}
