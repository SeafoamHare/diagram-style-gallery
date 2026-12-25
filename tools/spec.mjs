/* Reads a specimen and describes how it is drawn: node roles, connectors, type and SVG defs.
   Everything is measured from the drawing itself, so a spec can never disagree with it. */

const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));

// Every architecture specimen draws the same eight nodes at the same places.
const ROLES = [
  ["focal", 332, 268, "主焦點（全圖唯一）", "Focal node (exactly one)"],
  ["service", 332, 132, "一般服務", "Service"],
  ["input", 52, 132, "使用者／輸入端", "User or input"],
  ["external", 704, 56, "外部系統", "External system"],
  ["optional", 704, 164, "選用元件", "Optional component"],
  ["sandbox", 704, 280, "隔離沙箱", "Isolated / sandboxed"],
  ["store", 704, 412, "儲存", "Data store"],
];

export function readSpecimen(html) {
  const css = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join("\n");
  const h1 = (css.match(/\bh1\s*\{([^}]*)\}/) || [, ""])[1];
  const prop = (block, name) => (block.match(new RegExp(`${name}:\\s*([^;]+);`)) || [, ""])[1].trim();
  const svg = (html.match(/<svg\b[\s\S]*?<\/svg>/) || [""])[0].replace(/<!--[\s\S]*?-->/g, "");
  const drawn = svg.replace(/<defs>[\s\S]*?<\/defs>/, "");
  const defs = (svg.match(/<defs>[\s\S]*?<\/defs>/) || [""])[0];
  const viewBox = (svg.match(/viewBox="([^"]+)"/) || [, "0 0 960 600"])[1];

  const texts = [...drawn.matchAll(/<text\b([^>]*)>([^<]*)</g)].map((m) => ({ ...attrs(m[1]), text: m[2].trim() }));
  const rects = [...drawn.matchAll(/<rect\b[^>]*>/g)].map((m) => attrs(m[0]));
  const nodes = [];
  for (const [role, x, y, zh, en] of ROLES) {
    const here = rects.filter((r) => Number(r.x) === x && Number(r.y) === y && Number(r.width) > 100);
    const face = here.filter((r) => r.stroke && r.stroke !== "none").at(-1) || here.at(-1);
    if (!face) continue;
    // Where each line of text sits, measured down from the node's top edge.
    const inside = texts.filter((t) => Number(t.x) > x && Number(t.x) < x + Number(face.width) && Number(t.y) > y && Number(t.y) < y + Number(face.height));
    const lineAt = (small, large) => inside.filter((t) => Number(t["font-size"]) >= small && Number(t["font-size"]) <= large).map((t) => Number(t.y) - y);
    nodes.push({
      tag: (inside.find((t) => Number(t["font-size"]) <= 7.5) || {}).text || "",
      textAt: [...lineAt(11, 20).slice(0, 1), ...lineAt(8, 10.5).slice(-1)].join(" / "),
      role, zh, en, w: face.width, h: face.height, rx: face.rx || "0", fill: face.fill, stroke: face.stroke || "none",
      width: face["stroke-width"] || "1", dash: face["stroke-dasharray"] || "", filter: (here.find((r) => r.filter) || {}).filter || "",
    });
  }

  const connectors = new Map();
  for (const m of drawn.matchAll(/<(?:line|path)\b[^>]*marker-end="[^"]*"[^>]*>/g)) {
    const a = attrs(m[0]);
    const key = [a.stroke, a["stroke-width"], a["stroke-dasharray"] || ""].join("|");
    connectors.set(key, { stroke: a.stroke, width: a["stroke-width"], dash: a["stroke-dasharray"] || "", count: (connectors.get(key)?.count || 0) + 1 });
  }

  const type = new Map();
  for (const m of drawn.matchAll(/<text\b([^>]*)>([^<]*)</g)) {
    const a = attrs(m[1]);
    const family = /mono/i.test(a["font-family"] || "") ? "mono" : /serif/i.test((a["font-family"] || "").replace(/sans-serif/g, "")) ? "serif" : "sans";
    const key = [family, a["font-size"], a["font-weight"] || "400"].join("|");
    const seen = type.get(key) || { family, size: a["font-size"], weight: a["font-weight"] || "400", spacing: a["letter-spacing"] || "", fills: new Set(), samples: [] };
    if (a.fill) seen.fills.add(a.fill);
    const sample = m[2].trim().replace(/&amp;/g, "&");
    if (seen.samples.length < 3 && sample && !seen.samples.includes(sample)) seen.samples.push(sample);
    type.set(key, seen);
  }

  // Backdrop: whatever is painted before the first zone. Excerpt: gateway, focal node and their link.
  const elements = [...drawn.replace(/<svg[^>]*>|<\/svg>|<title[\s\S]*?<\/title>|<desc[\s\S]*?<\/desc>/g, "").matchAll(/<text\b[\s\S]*?<\/text>|<[a-z][^>]*\/>|<g\b[^>]*>|<\/g>/g)].map((m) => m[0].replace(/\s+/g, " "));
  const firstZone = elements.findIndex((e) => e.startsWith("<rect") && Number(attrs(e).x) === 40 && Number(attrs(e).y) === 92);
  const backdrop = firstZone > 0 ? elements.slice(0, firstZone).filter((e) => !/^<\/?g/.test(e)) : [];
  const zone = firstZone >= 0 ? elements.slice(firstZone, firstZone + 3).filter((e) => /^<(rect|text)/.test(e)) : [];
  const legendAt = elements.findIndex((e) => />LEGEND/.test(e));
  const legend = legendAt > 0 ? elements.slice(legendAt - 1).filter((e) => /^<(rect|text|line|path|polygon)/.test(e)) : [];
  const within = (e) => {
    const a = attrs(e);
    const num = (v) => (v === undefined ? NaN : Number(v));
    const x = num(a.x ?? a.x1 ?? a.cx);
    const y = num(a.y ?? a.y1 ?? a.cy);
    return x >= 330 && x <= 534 && y >= 130 && y <= 366;
  };
  const excerpt = elements.filter((e) => /^<(rect|text|line|circle|polygon)/.test(e) && within(e));

  // Page furniture outside the SVG: header bars, badges and frames.
  const body = html.slice(html.indexOf("<body"), html.indexOf("<svg")).replace(/<!--[\s\S]*?-->/g, "");
  const furniture = [...css.matchAll(/(?:^|\n)\s*(\.[\w-][^{}]*)\{([^{}]*)\}/g)]
    .map((m) => [m[1].trim(), m[2].trim().replace(/\s+/g, " ")])
    .filter(([sel]) => !/^\.(frame|diagram-container|eyebrow)$/.test(sel) && sel.split(",").some((one) => {
      const cls = (one.match(/\.([\w-]+)/) || [])[1];
      return cls && new RegExp(`class="[^"]*\\b${cls}\\b`).test(body);
    }));

  const rule = (sel) => (css.match(new RegExp(`(?:^|\\n)\\s*${sel.replace(".", "\\.")}\\s*\\{[^}]*\\}`)) || [""])[0].trim().replace(/\s+/g, " ");
  const page = ["body", ".frame", ".eyebrow", "h1", ".diagram-container", "svg"].map(rule).filter(Boolean);
  const fonts = (html.match(/https:\/\/fonts\.googleapis\.com\/css2[^"]*/) || [""])[0].replace(/&amp;/g, "&");
  const eyebrow = (html.match(/class="eyebrow"[^>]*>([^<]*)</) || [, ""])[1].trim();
  const vars = [...css.matchAll(/(--font-[\w-]+):\s*([^;]+);/g)].map((m) => `${m[1]}: ${m[2].trim()};`);

  return {
    page, fonts, eyebrow, vars, legend,
    viewBox, defs, nodes, connectors: [...connectors.values()].sort((a, b) => b.count - a.count),
    type: [...type.values()].map((t) => ({ ...t, fills: [...t.fills] })).sort((a, b) => Number(b.size) - Number(a.size)),
    title: { font: prop(h1, "font-family"), size: prop(h1, "font-size"), weight: prop(h1, "font-weight"), spacing: prop(h1, "letter-spacing") },
    backdrop, zone, excerpt, furniture, interactive: /<script/.test(html),
  };
}

const firstFont = (stack) => (stack.startsWith("var(--font-mono") ? "Geist Mono" : stack.startsWith("var(") || !stack ? "Geist" : stack.split(",")[0].replace(/['"]/g, ""));

// The few measurements a short prompt cannot do without.
export function promptDetails(sp, lang) {
  const focal = sp.nodes.find((n) => n.role === "focal");
  const service = sp.nodes.find((n) => n.role === "service");
  if (!focal || !service) return [];
  const main = sp.connectors.slice(0, 4).map((c) => `${c.stroke} ${c.width}px${c.dash ? (lang === "en" ? ` dashed ${c.dash}` : ` 虛線 ${c.dash}`) : ""}`).join(lang === "en" ? ", " : "、");
  const nodeTitle = sp.type.find((t) => t.weight === "600") || sp.type[0];
  const face = (n) => `${n.fill.startsWith("url(") ? (lang === "en" ? "patterned fill" : "紋理填色") : n.fill}, ${n.stroke} ${n.width}px`;
  if (lang === "en") {
    return [
      `- Nodes: ${service.w}×${service.h}px, corner radius ${service.rx}px (service: ${face(service)}). One focal node, ${focal.w}×${focal.h}px: ${face(focal)}.`,
      `- Connectors: ${main}; 8px rounded corners, 8×6px solid arrowheads.`,
      `- Type: page title in ${firstFont(sp.title.font)} ${sp.title.weight || ""}; node titles ${nodeTitle.size}px/${nodeTitle.weight}; subtitles, tags and link labels in Geist Mono 7–9px on a ${sp.viewBox.split(" ").slice(2).join("×")} canvas. Scale all type up together if the drawing will be shown small.`,
      `- Structure: small uppercase caption and title above the drawing, a tag in each node's top-left corner, a one-line legend at the bottom.`,
    ];
  }
  return [
    `- 節點：${service.w}×${service.h}px、圓角 ${service.rx}px（一般服務：${face(service)}）。全圖只有一個主焦點 ${focal.w}×${focal.h}px：${face(focal)}。`,
    `- 連線：${main}；轉角圓弧 8px，箭頭為 8×6px 實心三角。`,
    `- 字體：頁面標題 ${firstFont(sp.title.font)} ${sp.title.weight || ""}；節點主字 ${nodeTitle.size}px／${nodeTitle.weight}；副標、角標與線上標籤用 Geist Mono 7–9px（英數），以 ${sp.viewBox.split(" ").slice(2).join("×")} 畫布為準。圖會縮小顯示時，全部字級等比放大。`,
    `- 結構：圖上方有大寫小標與標題，每個節點左上角有角標，底部一行圖例。`,
  ];
}

// The start, decision and highlighted step of a flowchart, as the gallery itself draws them.
function flowExcerpt(s, defs) {
  const { DiagramEngine: Engine, DrawKit: Draw } = globalThis;
  const { plan } = Draw.planOf("flowchart TD\nstart([Start]) --> check{In stock?}\ncheck -->|yes| ship[Ship it]:::core");
  const { text } = Draw.standaloneSVG(Engine.renderDiagramSVG("mine", Draw.recipeOf(s.id, s), "x", { plan, title: "" }));
  const known = (id) => defs.includes(`id="${id}"`);
  const arrow = (defs.match(/<marker\b[^>]*\bid="([^"]+)"/) || [])[1];
  return text.slice(text.indexOf('<g transform="translate(')).replace("</svg>", "").replace(/^[ ]{8}/gm, "").replace(/\n\s*\n/g, "\n").trim()
    .replace(/ (filter|marker-end|fill)="url\(#x-([\w-]+)\)"/g, (m, name, id) => (known(id) ? ` ${name}="url(#${id})"` : name === "marker-end" && arrow ? ` marker-end="url(#${arrow})"` : name === "fill" ? ' fill="none"' : ""))
    .replace(/(\d+\.\d{2})\d+/g, "$1");
}

export function specMarkdown(s, lang, site) {
  const en = lang === "en";
  const sp = s.specimen;
  const T = (zh, eng) => (en ? eng : zh);
  const row = (...cells) => `| ${cells.join(" | ")} |`;
  const code = (v) => (v ? `\`${v}\`` : "");
  const out = [];
  out.push(`# ${en ? s.enName : `${s.name}（${s.enName}）`}`, "");
  out.push(en ? s.en.summary : s.summary, "");
  out.push(T(
    "照這份規格畫圖時：保留使用者的內容，只套用這裡的外觀。所有數值都量自官方標本。",
    "When drawing from this spec, keep the user's content and apply only the look described here. Every number is measured from the official specimen.",
  ), "");
  out.push(`- ${T("靈感", "Inspiration")}: ${en ? s.en.inspiration : s.inspiration}`);
  out.push(`- ${T("適合", "Best for")}: ${en ? s.en.bestFor : s.bestFor}`);
  out.push(`- ${T("明暗", "Tone")}: ${s.mode}`);
  out.push(`- ${T("官方標本", "Specimens")}: ${s.diagrams.map((d) => `${site}${s.files[d]}`).join(" · ")}`);
  if (s.source) out.push(`- ${T("來源", "Credit")}: ${T("改作自", "adapted from")} [${s.source.name}](${s.source.url}), ${s.source.copyright}, [MIT](${site}${s.source.license})`);
  out.push("");
  const drawable = !globalThis.DrawKit.NOT_FOR_PICTURES.includes(s.id);
  if (drawable) {
    const [first, ...rest] = globalThis.DrawKit.agentShortcut(s.id, lang).split("\n");
    out.push(`## ${T("最快的做法：讓圖鑑排版", "Fastest way: let the gallery draw it")}`, "", first.replace(/^[^:：]+[:：]\s*/, "").replace(/^./, (c) => c.toUpperCase()), "", ...rest, "");
    out.push(T("只有需要自己安排版面時，才照下面的數值手繪。", "Draw by hand from the numbers below only when the diagram needs a layout of its own."), "");
  }
  out.push(`## ${T("視覺工藝", "Craft")}`, "", s.spec[lang], "");

  out.push(`## ${T("色彩", "Colour")}`, "", row(T("名稱", "Name"), "Hex"), row("---", "---"));
  s.swatches.forEach((w, i) => out.push(row(en ? s.en.swatches[i] : w.name, code(w.hex))));
  const listed = new Set(s.swatches.map((w) => w.hex.toLowerCase()));
  const shades = [...new Set(sp.type.flatMap((t) => t.fills).filter((c) => /^#/.test(c) && !listed.has(c.toLowerCase())))];
  if (shades.length) out.push("", `${T("文字另外用到的深淺", "Extra text shades")}: ${shades.map(code).join(" ")}`);
  out.push("", `## ${T("頁面骨架", "Page skeleton")}`, "");
  if (sp.fonts) out.push(`${T("字型", "Fonts")}: ${sp.fonts}`, "");
  if (sp.eyebrow) out.push(`${T("標題上方有一行大寫小標（class \"eyebrow\"），標本寫的是", "A small uppercase caption (class \"eyebrow\") sits above the title. The specimen reads")} "${sp.eyebrow}"`, "");
  out.push("```css", ":root {", ...Object.entries(s.cssVars).map(([k, v]) => `  ${k}: ${v};`), ...sp.vars.map((v) => `  ${v}`), "}", ...sp.page, "```", "");

  out.push(`## ${T("版面", "Layout")}`, "");
  out.push(`- ${T("畫布", "Canvas")}: \`viewBox="${sp.viewBox}"\`${T("，外圍留白 40px，座標對齊 4px 網格", ", 40px outer margin, coordinates on a 4px grid")}`);
  out.push(`- ${T("繪製順序：底牆 → 分區 → 連線 → 線上標籤 → 節點 → 圖例", "Paint order: backdrop → zones → connectors → link labels → nodes → legend")}`);
  out.push(`- ${T("連線一律正交，轉角用 8px 圓弧；同一側有多條線時錯開接點", "Connectors are orthogonal with 8px rounded corners; spread the ports when several share a side")}`);
  out.push(`- ${T("線上標籤墊一塊與背景同色、高 12px 的矩形", "Link labels sit on a 12px-high rectangle in the background colour")}`, "");

  out.push(`## ${T("方塊超過 12 個時", "More than about 12 boxes")}`, "");
  for (const [zh, english] of [
    ["把 `viewBox` 放大，不要縮小文字。底牆、外框和邊緣裝飾沿著新的畫布邊緣重畫；只交付一個 SVG 時，用 CSS 做的裝飾也改畫成圖形。", "Enlarge the `viewBox` instead of shrinking the text. Redraw backdrop, frame and edge marks along the new canvas. In a single SVG file, draw the CSS furniture as shapes too."],
    ["方塊相距至少 30px，分區相距至少 34px，平行的線相距 13px，箭頭前保留 20px 直線。", "Leave at least 30px between boxes, 34px between zones, 13px between parallel lines, and a straight 20px before each arrowhead."],
    ["分區可以一層包一層：每層內縮 18px，標籤那一側 34px。連到整個分區的線停在分區框上。", "Zones can be nested: inset each level by 18px, and by 34px on the side with the label. A link to a whole zone stops at its frame."],
    ["非同步或可有可無的線用副文字色加虛線 `4,3`。關鍵路徑用主焦點的外框色，線再粗 0.3px；主焦點仍然只有一個。", "Draw asynchronous or optional links in the muted text colour with a `4,3` dash. Draw a critical path in the focal node's outline colour, 0.3px thicker; there is still one focal node."],
    ["佇列或匯流排畫成一般節點，主題列在副標。圖例列出這張圖用到的每一種線。", "Draw a queue or bus as an ordinary node with its topics in the subtitle. List every kind of line you used in the legend."],
    ["完成後檢查：沒有線穿過方塊、文字沒有超出方塊、標籤都在自己的線上。", "Check at the end: no line runs through a box, no text leaves its box, every label sits on its own line."],
  ]) out.push(`- ${T(zh, english)}`);
  out.push("");

  if (sp.nodes.length) {
    out.push(`## ${T("節點", "Nodes")}`, "");
    out.push(row(T("角色", "Role"), T("尺寸", "Size"), T("填色", "Fill"), T("外框", "Outline"), T("圓角", "Radius"), T("虛線", "Dash"), T("濾鏡", "Filter"), T("角標", "Tag"), T("主字／副標的 y", "Title / subtitle y")), row(...Array(9).fill("---")));
    for (const n of sp.nodes) out.push(row(en ? n.en : n.zh, `${n.w}×${n.h}`, code(n.fill), `${code(n.stroke)} ${n.width}px`, `${n.rx}px`, code(n.dash), code(n.filter), n.tag, n.textAt));
    out.push("", T("y 從節點上緣量起，文字水平置中。角標在節點內左上 8px 處，高 12px。寬度可依內容調整，同一欄保持一致。", "y is measured from the node's top edge; text is centred. The tag sits 8px inside the top-left corner and is 12px high. Widths may follow the content, but keep one width per column."), "");
  }
  if (sp.connectors.length) {
    out.push(`## ${T("連線", "Connectors")}`, "", row(T("顏色", "Colour"), T("線寬", "Width"), T("虛線", "Dash"), T("標本中的數量", "Used")), row("---", "---", "---", "---"));
    for (const c of sp.connectors) out.push(row(code(c.stroke), `${c.width}px`, code(c.dash), `${c.count}×`));
    out.push("", T("各顏色代表什麼，見文末圖例。箭頭用與線同色的 marker。", "The legend at the end shows what each colour means. Use the marker whose colour matches the line."), "");
  }
  out.push(`## ${T("字體", "Type")}`, "");
  out.push(`- ${T("頁面標題", "Page title")}: ${sp.title.font || "—"}${sp.title.size ? `; ${sp.title.size}` : ""}${sp.title.weight ? `; weight ${sp.title.weight}` : ""}${sp.title.spacing ? `; letter-spacing ${sp.title.spacing}` : ""}`);
  out.push("- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`", "");
  if (sp.type.some((t) => t.size)) {
    out.push(row(T("字族", "Family"), T("字級", "Size"), T("字重", "Weight"), T("字距", "Spacing"), T("顏色", "Colours"), T("用在", "Used for")), row("---", "---", "---", "---", "---", "---"));
    for (const t of sp.type.filter((x) => x.size)) out.push(row(t.family, `${t.size}px`, t.weight, t.spacing, t.fills.slice(0, 5).map(code).join(" "), t.samples.map((x) => x.replace(/\|/g, "\\|")).join(", ")));
    out.push("", T("標本的英數小字為 7–9px，適合全寬顯示。圖會縮小（例如放進 README）時，請把所有字級一起放大到至少 11px。", "Small Latin text is 7–9px, which suits full-width display. If the drawing will be shown smaller (in a README, for example), scale all type up together to at least 11px."), "");
  }

  if (sp.furniture.length) {
    out.push(`## ${T("圖框外的裝飾（CSS）", "Page furniture around the drawing (CSS)")}`, "", "```css", ...sp.furniture.map(([sel, body]) => `${sel} { ${body} }`), "```", "");
  }
  if (sp.defs) out.push(`## ${T("可直接貼用的 SVG 定義", "Paste-ready SVG defs")}`, "", "```svg", sp.defs.replace(/^ {8}/gm, ""), "```", "");
  if (sp.backdrop.length || sp.zone.length) {
    out.push(`## ${T("底牆、分區與分區標籤", "Backdrop, zone and zone label")}`, "", T("分區框比內容大：左右各 12px、上方 40px（含標籤）、下方至少 28px。", "A zone is larger than its content: 12px left and right, 40px above (including the label), at least 28px below."), "", "```svg", ...sp.backdrop.slice(0, 60), ...sp.zone, "```", "");
  }
  if (sp.excerpt.length) {
    out.push(`## ${T("節錄：一般節點、核心連線與主焦點", "Excerpt: a service node, the core link and the focal node")}`, "", "```svg", ...sp.excerpt, "```", "");
  }
  if (drawable) {
    out.push(`## ${T("節錄：流程圖的起點、判斷與重點步驟", "Excerpt: start, decision and highlighted step of a flowchart")}`, "", "```svg", flowExcerpt(s, sp.defs), "```", "");
  }
  if (sp.legend.length) {
    out.push(`## ${T("圖例", "Legend")}`, "", "```svg", ...sp.legend, "```", "");
  }
  if (sp.interactive) out.push(T("> 這套風格的重點是互動行為，請直接參考官方標本的原始碼。", "> The point of this style is its interaction. Read the specimen source for the script."), "");
  return `${out.join("\n").trimEnd()}\n`;
}
