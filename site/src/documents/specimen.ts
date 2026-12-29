type Attributes = Record<string, string | undefined>;
type Role = "focal" | "service" | "input" | "external" | "optional" | "sandbox" | "store";

export interface SpecimenNode {
  role: Role; zh: string; en: string; tag: string; textAt: string;
  w: string; h: string; rx: string; fill: string; stroke: string; width: string; dash: string; filter: string;
}
interface Connector { stroke: string; width: string; dash: string; count: number }
interface TypeStyle { family: string; size: string; weight: string; spacing: string; fills: string[]; samples: string[] }
export interface Specimen {
  viewBox: string; defs: string; skyline: string; interactive: boolean;
  nodes: SpecimenNode[]; connectors: Connector[]; type: TypeStyle[];
  title: { font: string; size: string; weight: string; spacing: string };
  css: string[]; fontVars: string[]; fonts: string; eyebrow: string; furniture: string[];
  backdrop: string[]; zone: string[]; excerpt: string[]; legend: string[];
}

const ROLES: [Role, number, number, string, string][] = [
  ["focal", 332, 268, "主焦點（可以不只一個）", "Focal node (may be more than one)"],
  ["service", 332, 132, "一般服務", "Service"],
  ["input", 52, 132, "使用者／輸入端", "User or input"],
  ["external", 704, 56, "外部系統", "External system"],
  ["optional", 704, 164, "選用元件", "Optional component"],
  ["sandbox", 704, 280, "隔離沙箱", "Isolated / sandboxed"],
  ["store", 704, 412, "儲存", "Data store"],
];

const attributesOf = (tag: string): Attributes => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const first = (text: string, pattern: RegExp, group = 0) => text.match(pattern)?.[group] ?? "";
const oneLine = (text: string) => text.trim().replace(/\s+/g, " ");

function readNodes(drawn: string): SpecimenNode[] {
  const texts = [...drawn.matchAll(/<text\b([^>]*)>([^<]*)</g)].map((m) => {
    const a = attributesOf(m[1]);
    return { x: Number(a.x), y: Number(a.y), size: Number(a["font-size"]), text: m[2].trim() };
  });
  const rects = [...drawn.matchAll(/<rect\b[^>]*>/g)].map((m) => attributesOf(m[0]));
  return ROLES.flatMap(([role, x, y, zh, en]) => {
    const here = rects.filter((r) => Number(r.x) === x && Number(r.y) === y && Number(r.width) > 100);
    const face = here.filter((r) => r.stroke && r.stroke !== "none").at(-1) ?? here.at(-1);
    if (!face?.width || !face.height) return [];
    const [right, bottom] = [x + Number(face.width), y + Number(face.height)];
    const inside = texts.filter((t) => t.x > x && t.x < right && t.y > y && t.y < bottom);
    const lineAt = (small: number, large: number) => inside.filter((t) => t.size >= small && t.size <= large).map((t) => t.y - y);
    return [{
      role, zh, en,
      tag: inside.find((t) => t.size <= 7.5)?.text ?? "",
      textAt: [...lineAt(11, 20).slice(0, 1), ...lineAt(8, 10.5).slice(-1)].join(" / "),
      w: face.width, h: face.height, rx: face.rx || "0", fill: face.fill ?? "", stroke: face.stroke || "none",
      width: face["stroke-width"] || "1", dash: face["stroke-dasharray"] ?? "", filter: here.find((r) => r.filter)?.filter ?? "",
    }];
  });
}

function readConnectors(drawn: string): Connector[] {
  const seen = new Map<string, Connector>();
  for (const [tag] of drawn.matchAll(/<(?:line|path)\b[^>]*marker-end="[^"]*"[^>]*>/g)) {
    const a = attributesOf(tag);
    const line = { stroke: a.stroke ?? "", width: String(a["stroke-width"]), dash: a["stroke-dasharray"] ?? "" };
    const key = Object.values(line).join("|");
    seen.set(key, { ...line, count: (seen.get(key)?.count ?? 0) + 1 });
  }
  return [...seen.values()].sort((a, b) => b.count - a.count);
}

function familyOf(stack = "") {
  if (/mono/i.test(stack)) return "mono";
  return /serif/i.test(stack.replace(/sans-serif/g, "")) ? "serif" : "sans";
}

function readType(drawn: string): TypeStyle[] {
  const seen = new Map<string, TypeStyle>();
  for (const m of drawn.matchAll(/<text\b([^>]*)>([^<]*)</g)) {
    const a = attributesOf(m[1]);
    const face = { family: familyOf(a["font-family"]), size: a["font-size"] ?? "", weight: a["font-weight"] || "400" };
    const key = Object.values(face).join("|");
    const own = seen.get(key) ?? { ...face, spacing: a["letter-spacing"] ?? "", fills: [], samples: [] };
    if (a.fill && !own.fills.includes(a.fill)) own.fills.push(a.fill);
    const sample = m[2].trim().replace(/&amp;/g, "&");
    if (own.samples.length < 3 && sample && !own.samples.includes(sample)) own.samples.push(sample);
    seen.set(key, own);
  }
  return [...seen.values()].sort((a, b) => Number(b.size) - Number(a.size));
}

function readExcerpts(drawn: string) {
  const elements = [...drawn.replace(/<svg[^>]*>|<\/svg>|<title[\s\S]*?<\/title>|<desc[\s\S]*?<\/desc>/g, "").matchAll(/<text\b[\s\S]*?<\/text>|<[a-z][^>]*\/>|<g\b[^>]*>|<\/g>/g)].map((m) => m[0].replace(/\s+/g, " "));
  const firstZone = elements.findIndex((e) => e.startsWith("<rect") && Number(attributesOf(e).x) === 40 && Number(attributesOf(e).y) === 92);
  const legendAt = elements.findIndex((e) => />LEGEND/.test(e));
  const nearFocal = (e: string) => {
    const a = attributesOf(e);
    const [x, y] = [Number(a.x ?? a.x1 ?? a.cx), Number(a.y ?? a.y1 ?? a.cy)];
    return x >= 330 && x <= 534 && y >= 130 && y <= 366;
  };
  return {
    backdrop: firstZone > 0 ? elements.slice(0, firstZone).filter((e) => !/^<\/?g/.test(e)) : [],
    zone: firstZone >= 0 ? elements.slice(firstZone, firstZone + 3).filter((e) => /^<(rect|text)/.test(e)) : [],
    legend: legendAt > 0 ? elements.slice(legendAt - 1).filter((e) => /^<(rect|text|line|path|polygon)/.test(e)) : [],
    excerpt: elements.filter((e) => /^<(rect|text|line|circle|polygon)/.test(e) && nearFocal(e)),
  };
}

function readPage(html: string) {
  const css = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join("\n");
  const heading = first(css, /\bh1\s*\{([^}]*)\}/, 1);
  const drawnTitle = [...first(html, /<h1\b[\s\S]*?<\/h1>/).matchAll(/<text\b[^>]*>/g)].map(([tag]) => attributesOf(tag))
    .sort((a, b) => Number(b["font-size"]) - Number(a["font-size"]))[0] ?? {};
  const property = (name: string) => first(heading, new RegExp(`${name}:\\s*([^;]+);`), 1).trim() || (drawnTitle[name] ?? "");
  const body = html.slice(html.indexOf("<body"), html.indexOf("<svg")).replace(/<!--[\s\S]*?-->/g, "");
  const isUsed = (selector: string) => {
    const name = first(selector, /\.([\w-]+)/, 1);
    return Boolean(name) && new RegExp(`class="[^"]*\\b${name}\\b`).test(body);
  };
  const rule = (selector: string) => oneLine(first(css, new RegExp(`(?:^|\\n)\\s*${selector.replace(".", "\\.")}\\s*\\{[^}]*\\}`)));
  return {
    title: { font: property("font-family"), size: property("font-size").replace(/^\d+$/, "$&px"), weight: property("font-weight"), spacing: property("letter-spacing") },
    css: ["body", ".frame", ".eyebrow", "h1", ".diagram-container", "svg"].map(rule).filter(Boolean),
    fontVars: [...css.matchAll(/(--font-[\w-]+):\s*([^;]+);/g)].map((m) => `${m[1]}: ${m[2].trim()};`),
    fonts: first(html, /https:\/\/fonts\.googleapis\.com\/css2[^"]*/).replace(/&amp;/g, "&"),
    eyebrow: first(html, /class="eyebrow"[^>]*>([^<]*)</, 1).trim(),
    furniture: [...css.matchAll(/(?:^|\n)\s*(\.[\w-][^{}]*)\{([^{}]*)\}/g)]
      .map((m) => ({ selector: m[1].trim(), body: oneLine(m[2]) }))
      .filter(({ selector }) => !/^\.(frame|diagram-container|eyebrow)$/.test(selector) && selector.split(",").some(isUsed))
      .map(({ selector, body: rules }) => `${selector} { ${rules} }`),
  };
}

export function readSpecimen(html: string): Specimen {
  const pictures = html.match(/<svg\b[\s\S]*?<\/svg>/g) ?? [""];
  const svg = pictures.reduce((a, b) => (b.length > a.length ? b : a)).replace(/<!--[\s\S]*?-->/g, "");
  const drawn = svg.replace(/<defs>[\s\S]*?<\/defs>/, "").replace(/<g id="[^"]*-skyline">[\s\S]*?<rect[^>]*><\/g>/, "");
  return {
    viewBox: first(svg, /viewBox="([^"]+)"/, 1) || "0 0 960 600",
    defs: first(svg, /<defs>[\s\S]*?<\/defs>/),
    skyline: first(svg, /<g id="([^"]*-skyline)">/, 1),
    interactive: /<script/.test(html),
    nodes: readNodes(drawn), connectors: readConnectors(drawn), type: readType(drawn),
    ...readPage(html), ...readExcerpts(drawn),
  };
}
