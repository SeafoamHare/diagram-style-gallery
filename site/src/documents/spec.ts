import { renderUserDiagram } from "../../../core/draw/diagram.js";
import { standaloneSVG } from "../../../core/draw/file.js";
import { planOf } from "../../../core/plan.js";
import { SITE } from "../../../core/project.js";
import { agentShortcut } from "../../../core/style/prompt.js";
import type { Recipe } from "../../../core/types";
import { type Lang, specimenPath } from "../addresses";
import { specimenHtml } from "../gallery";
import type { Style } from "../styles";
import { specimenIn } from "./prompt";
import { type Specimen, readSpecimen } from "./specimen";

type Say = (zh: string, en: string) => string;
type Section = (style: Style, specimen: Specimen, say: Say, lang: Lang) => string[];

const row = (...cells: string[]) => `| ${cells.join(" | ")} |`;
const table = (...head: string[]) => [row(...head), row(...head.map(() => "---"))];
const code = (value: string) => (value ? `\`${value}\`` : "");
const block = (kind: string, lines: string[]) => [`\`\`\`${kind}`, ...lines, "```", ""];

const about: Section = (style, _, say, lang) => [
  `# ${lang === "en" ? style.name.en : `${style.name.zh}（${style.name.en}）`}`, "",
  style.summary[lang], "",
  say(
    "照這份規格畫圖時：保留使用者的內容，只套用這裡的外觀。所有數值都量自官方標本。",
    "When drawing from this spec, keep the user's content and apply only the look described here. Every number is measured from the official specimen.",
  ), "",
  `- ${say("靈感", "Inspiration")}: ${style.inspiration[lang]}`,
  `- ${say("適合", "Best for")}: ${style.bestFor[lang]}`,
  `- ${say("明暗", "Tone")}: ${style.mode}`,
  `- ${say("官方標本", "Specimens")}: ${style.specimens.map((diagram) => `${SITE}${specimenPath(style.id, diagram)}`).join(" · ")}`,
  ...(style.source ? [`- ${say("來源", "Credit")}: ${say("改作自", "adapted from")} [${style.source.name}](${style.source.url}), ${style.source.copyright}, [MIT](${SITE}${style.source.license})`] : []),
  "",
];

const fastestWay: Section = (style, _, say, lang) => {
  if (!style.recipe) return [];
  const [way, ...steps] = agentShortcut(style.id, lang).split("\n");
  return [
    `## ${say("最快的做法：讓圖鑑排版", "Fastest way: let the gallery draw it")}`, "",
    way.replace(/^[^:：]+[:：]\s*/, "").replace(/^./, (c) => c.toUpperCase()), "", ...steps, "",
    say("只有需要自己安排版面時，才照下面的數值手繪。", "Draw by hand from the numbers below only when the diagram needs a layout of its own."), "",
  ];
};

const craft: Section = (style, _, say, lang) => [`## ${say("視覺工藝", "Craft")}`, "", style.spec[lang], ""];

const colour: Section = (style, specimen, say, lang) => {
  const listed = new Set(style.swatches.map((s) => s.hex.toLowerCase()));
  const shades = [...new Set(specimen.type.flatMap((t) => t.fills).filter((c) => c.startsWith("#") && !listed.has(c.toLowerCase())))];
  return [
    `## ${say("色彩", "Colour")}`, "", ...table(say("名稱", "Name"), "Hex"), ...style.swatches.map((s) => row(s[lang], code(s.hex))),
    ...(shades.length ? ["", `${say("文字另外用到的深淺", "Extra text shades")}: ${shades.map(code).join(" ")}`] : []),
    "",
  ];
};

const skeleton: Section = (style, specimen, say) => [
  `## ${say("頁面骨架", "Page skeleton")}`, "",
  ...(specimen.fonts ? [`${say("字型", "Fonts")}: ${specimen.fonts}`, ""] : []),
  ...(specimen.eyebrow ? [`${say("標題上方有一行大寫小標（class \"eyebrow\"），標本寫的是", "A small uppercase caption (class \"eyebrow\") sits above the title. The specimen reads")} "${specimen.eyebrow}"`, ""] : []),
  ...block("css", [":root {", ...Object.entries(style.colours).map(([name, value]) => `  ${name}: ${value};`), ...specimen.fontVars.map((v) => `  ${v}`), "}", ...specimen.css]),
];

const layout: Section = (_, specimen, say) => [
  `## ${say("版面", "Layout")}`, "",
  `- ${say("畫布", "Canvas")}: \`viewBox="${specimen.viewBox}"\`${say("，外圍留白 40px，座標對齊 4px 網格", ", 40px outer margin, coordinates on a 4px grid")}`,
  `- ${say("繪製順序：底牆 → 分區 → 連線 → 線上標籤 → 節點 → 圖例", "Paint order: backdrop → zones → connectors → link labels → nodes → legend")}`,
  `- ${say("連線一律正交，轉角用 8px 圓弧；同一側有多條線時錯開接點", "Connectors are orthogonal with 8px rounded corners; spread the ports when several share a side")}`,
  `- ${say("線上標籤墊一塊與背景同色、高 12px 的矩形", "Link labels sit on a 12px-high rectangle in the background colour")}`, "",
];

const manyBoxes: Section = (_style, _specimen, say) => [
  `## ${say("方塊超過 12 個時", "More than about 12 boxes")}`, "",
  `- ${say("把 `viewBox` 放大，不要縮小文字。底牆、外框和邊緣裝飾沿著新的畫布邊緣重畫；只交付一個 SVG 時，用 CSS 做的裝飾也改畫成圖形。", "Enlarge the `viewBox` instead of shrinking the text. Redraw backdrop, frame and edge marks along the new canvas. In a single SVG file, draw the CSS furniture as shapes too.")}`,
  `- ${say("方塊相距至少 30px，分區相距至少 34px，平行的線相距 13px，箭頭前保留 20px 直線。", "Leave at least 30px between boxes, 34px between zones, 13px between parallel lines, and a straight 20px before each arrowhead.")}`,
  `- ${say("分區可以一層包一層：每層內縮 18px，標籤那一側 34px。連到整個分區的線停在分區框上。", "Zones can be nested: inset each level by 18px, and by 34px on the side with the label. A link to a whole zone stops at its frame.")}`,
  `- ${say("非同步或可有可無的線用副文字色加虛線 `4,3`。關鍵路徑用主焦點的外框色，線再粗 0.3px；主焦點仍然只有一個。", "Draw asynchronous or optional links in the muted text colour with a `4,3` dash. Draw a critical path in the focal node's outline colour, 0.3px thicker; there is still one focal node.")}`,
  `- ${say("佇列或匯流排畫成一般節點，主題列在副標。圖例列出這張圖用到的每一種線。", "Draw a queue or bus as an ordinary node with its topics in the subtitle. List every kind of line you used in the legend.")}`,
  `- ${say("完成後檢查：沒有線穿過方塊、文字沒有超出方塊、標籤都在自己的線上。", "Check at the end: no line runs through a box, no text leaves its box, every label sits on its own line.")}`,
  "",
];

const nodes: Section = (_, specimen, say, lang) => (!specimen.nodes.length ? [] : [
  `## ${say("節點", "Nodes")}`, "",
  ...table(say("角色", "Role"), say("尺寸", "Size"), say("填色", "Fill"), say("外框", "Outline"), say("圓角", "Radius"), say("虛線", "Dash"), say("濾鏡", "Filter"), say("角標", "Tag"), say("主字／副標的 y", "Title / subtitle y")),
  ...specimen.nodes.map((n) => row(n[lang], `${n.w}×${n.h}`, code(n.fill), `${code(n.stroke)} ${n.width}px`, `${n.rx}px`, code(n.dash), code(n.filter), n.tag, n.textAt)),
  "", say("y 從節點上緣量起，文字水平置中。角標在節點內左上 8px 處，高 12px。寬度可依內容調整，同一欄保持一致。", "y is measured from the node's top edge; text is centred. The tag sits 8px inside the top-left corner and is 12px high. Widths may follow the content, but keep one width per column."), "",
]);

const connectors: Section = (_, specimen, say) => (!specimen.connectors.length ? [] : [
  `## ${say("連線", "Connectors")}`, "",
  ...table(say("顏色", "Colour"), say("線寬", "Width"), say("虛線", "Dash"), say("標本中的數量", "Used")),
  ...specimen.connectors.map((c) => row(code(c.stroke), `${c.width}px`, code(c.dash), `${c.count}×`)),
  "", say("各顏色代表什麼，見文末圖例。箭頭用與線同色的 marker。", "The legend at the end shows what each colour means. Use the marker whose colour matches the line."), "",
]);

const type: Section = (_, { title, type: all }, say) => {
  const sized = all.filter((t) => t.size);
  return [
    `## ${say("字體", "Type")}`, "",
    `- ${say("頁面標題", "Page title")}: ${[title.font || "—", title.size, title.weight && `weight ${title.weight}`, title.spacing && `letter-spacing ${title.spacing}`].filter(Boolean).join("; ")}`,
    "- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`", "",
    ...(!sized.length ? [] : [
      ...table(say("字族", "Family"), say("字級", "Size"), say("字重", "Weight"), say("字距", "Spacing"), say("顏色", "Colours"), say("用在", "Used for")),
      ...sized.map((t) => row(t.family, `${t.size}px`, t.weight, t.spacing, t.fills.slice(0, 5).map(code).join(" "), t.samples.map((x) => x.replace(/\|/g, "\\|")).join(", "))),
      "", say("標本的英數小字為 7–9px，適合全寬顯示。圖會縮小（例如放進 README）時，請把所有字級一起放大到至少 11px。", "Small Latin text is 7–9px, which suits full-width display. If the drawing will be shown smaller (in a README, for example), scale all type up together to at least 11px."), "",
    ]),
  ];
};

const EXAMPLE = "flowchart TD\nstart([Start]) --> check{In stock?}\ncheck -->|yes| ship[Ship it]:::core";
function flowExcerpt(recipe: Recipe, defs: string) {
  const { text } = standaloneSVG(renderUserDiagram({ ...recipe, wallTexture: "none" }, "x", { plan: planOf(EXAMPLE).plan, title: "" }));
  const arrow = defs.match(/<marker\b[^>]*\bid="([^"]+)"/)?.[1];
  const pointAt = (whole: string, name: string, id: string) => {
    if (defs.includes(`id="${id}"`)) return ` ${name}="url(#${id})"`;
    if (name === "marker-end" && arrow) return ` marker-end="url(#${arrow})"`;
    return name === "fill" ? ' fill="none"' : "";
  };
  return text.slice(text.indexOf('<g transform="translate(')).replace("</svg>", "").replace(/^[ ]{8}/gm, "").replace(/\n\s*\n/g, "\n").trim()
    .replace(/ (filter|marker-end|fill)="url\(#x-([\w-]+)\)"/g, pointAt)
    .replace(/(\d+\.\d{2})\d+/g, "$1");
}

const skyline: Section = (style, specimen, say) => (!specimen.skyline ? [] : [
  `## ${say("天際線", "Skyline")}`, "",
  say(
    `從[標本的原始碼](${SITE}${specimenPath(style.id, style.specimens[0])})整段複製 \`<g id="${specimen.skyline}">\`，不要自己重畫。它寬 960px，貼齊畫布底邊，畫在底牆之後、其他東西之前，上面留給流程圖。畫布更寬時，把地標平均分開，後排房子和地面接到滿。`,
    `Copy the whole \`<g id="${specimen.skyline}">\` from [the source of the specimen](${SITE}${specimenPath(style.id, style.specimens[0])}) instead of redrawing it. It is 960px wide and sits on the bottom edge of the canvas, drawn right after the wall, with the diagram above it. On a wider canvas, space the landmarks evenly and continue the back row and the ground to both edges.`,
  ), "",
]);

const snippets: Section = (style, specimen, say) => [
  ...(specimen.furniture.length ? [`## ${say("圖框外的裝飾（CSS）", "Page furniture around the drawing (CSS)")}`, "", ...block("css", specimen.furniture)] : []),
  ...(specimen.defs ? [`## ${say("可直接貼用的 SVG 定義", "Paste-ready SVG defs")}`, "", ...block("svg", [specimen.defs.replace(/^ {8}/gm, "")])] : []),
  ...(specimen.backdrop.length || specimen.zone.length ? [
    `## ${say("底牆、分區與分區標籤", "Backdrop, zone and zone label")}`, "",
    say("分區框比內容大：左右各 12px、上方 40px（含標籤）、下方至少 28px。", "A zone is larger than its content: 12px left and right, 40px above (including the label), at least 28px below."), "",
    ...block("svg", [...specimen.backdrop.slice(0, 60), ...specimen.zone]),
  ] : []),
  ...(specimen.excerpt.length ? [`## ${say("節錄：一般節點、核心連線與主焦點", "Excerpt: a service node, the core link and the focal node")}`, "", ...block("svg", specimen.excerpt)] : []),
  ...(style.recipe ? [`## ${say("節錄：流程圖的起點、判斷與重點步驟", "Excerpt: start, decision and highlighted step of a flowchart")}`, "", ...block("svg", [flowExcerpt(style.recipe, specimen.defs)])] : []),
  ...(specimen.legend.length ? [`## ${say("圖例", "Legend")}`, "", ...block("svg", specimen.legend)] : []),
  ...(specimen.interactive ? [say("> 這套風格的重點是互動行為，請直接參考官方標本的原始碼。", "> The point of this style is its interaction. Read the specimen source for the script."), ""] : []),
];

const SECTIONS = [about, fastestWay, craft, colour, skeleton, layout, manyBoxes, nodes, connectors, type, skyline, snippets];

export function specMarkdown(style: Style, lang: Lang) {
  const specimen = readSpecimen(specimenIn(specimenHtml(style), lang, style));
  const say: Say = (zh, en) => (lang === "en" ? en : zh);
  return `${SECTIONS.flatMap((section) => section(style, specimen, say, lang)).join("\n").trimEnd()}\n`;
}
