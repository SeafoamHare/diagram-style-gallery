import type { Lang } from "./addresses";

export const NAME = "Diagram Style Gallery";
export const LANGUAGE_NAME: Record<Lang, string> = { zh: "中文", en: "English" };

const zh = {
  copy: "複製", share: "分享", copied: "已複製", copyFailed: "複製失敗，請手動選取",
  home: {
    title: "免費流程圖產生器｜打字就能畫，53 套風格，免登入",
    description: "打幾行步驟或貼上 Mermaid，自動排成流程圖，套用藍圖、蒙德里安、清水模等 53 套風格，下載 PNG 或 SVG。免費、免登入。",
    card: { title: "幾行字，變成好看的流程圖", description: "打幾行步驟或貼上 Mermaid，從 53 套風格挑一套，下載 PNG 或 SVG。免費、免登入、無浮水印。" },
  },
  style: {
    title: "{0}流程圖風格｜貼上文字就能套用", described: "用「{0}」風格畫流程圖：貼上文字或 Mermaid 就能套用，下載 PNG 或 SVG。",
    picture: "{0}：{1}", from: "靈感：", draw: "用這套畫我的圖", open: "在圖鑑開啟", spec: "完整規格",
    story: "設計理念", sources: "參考來源", palette: "色票", copyHex: "複製 {0}", prompt: "給 AI 的說明", theme: "Mermaid 主題",
    themeText: "GitHub、Notion 這類直接顯示 Mermaid 的地方，把這一行貼在圖的最前面，就會換成這套的顏色。", credit: "來源",
  },
  diagrams: { everyday: "日常流程圖", architecture: "系統架構圖", flowchart: "流程圖", sequence: "時序圖" },
  templates: {
    title: "流程圖範本：請假、退貨、客訴、報到、採購等 {0} 份，免費改成自己的", heading: "流程圖範本", kind: "{0}流程圖",
    lead: "{0} 份常用流程，每一份都附上原本的文字。按「改成我的」就能換成你的內容、換風格，再下載 PNG 或 SVG。免費、免登入。",
    use: "改成我的", style: "這張的風格：", more: "怎麼改、還有哪種版本 →",
    download: "下載 PNG", copy: "複製文字", decide: "改之前，先想好這幾件事", others: "其他範本", all: "看全部 {0} 份範本",
  },
  guides: { themed: "「{0}」風格的流程圖" },
};

const en: typeof zh = {
  copy: "Copy", share: "Share", copied: "Copied", copyFailed: "Copying failed. Select the text by hand.",
  home: {
    title: "Free flowchart maker with 53 Mermaid styles, no sign-up",
    description: "Turn plain steps or Mermaid flowcharts into styled diagrams: blueprint, Bauhaus, risograph and 30 more. Download PNG or SVG. Free, no account.",
    card: { title: "Turn a few lines of text into a polished flowchart", description: "Type steps or paste Mermaid, pick one of 53 styles, download PNG or SVG. Free, no sign-up, no watermark." },
  },
  style: {
    title: "{0} flowchart style for text or Mermaid", described: "Draw flowcharts in the {0} style from plain text or Mermaid. Download as PNG or SVG. ",
    picture: "{0}: {1}", from: "Inspired by: ", draw: "Use this for my diagram", open: "Open in gallery", spec: "Full spec",
    story: "Design notes", sources: "Sources", palette: "Palette", copyHex: "Copy {0}", prompt: "Prompt for your AI", theme: "Mermaid theme",
    themeText: "Where Mermaid is shown as it is, such as GitHub and Notion, put this line before the diagram to give it the colours of this style.", credit: "Credit",
  },
  diagrams: { everyday: "Everyday process", architecture: "Architecture", flowchart: "Flowchart", sequence: "Sequence" },
  templates: {
    title: "{0} free flowchart templates you can edit as text", heading: "Flowchart templates", kind: "{0} flowchart",
    lead: "{0} everyday processes, each with the text it is made from. Press “Make it mine” to change the words and the style, then download a PNG or SVG. Free, no sign-up.",
    use: "Make it mine", style: "Style: ", more: "How to adapt it, and another version →",
    download: "Download PNG", copy: "Copy the text", decide: "Settle these before you use it", others: "Other templates", all: "See all {0} templates",
  },
  guides: { themed: "The flowchart in the {0} style" },
};

export const TEXTS: Record<Lang, typeof zh> = { zh, en };
export const SUBMIT_GUIDE = {
  zh: {
    heading: "怎麼投稿",
    steps: [
      "在「畫我的圖」挑一套風格，改成你喜歡的樣子。",
      "按「{0}」裡的「{1}」，取個名字，寫一句靈感來源，再到 GitHub 送出。",
    ],
    accepted: "我們會收錄和現有風格明顯不同、文字清楚的作品，並以 MIT 授權釋出。",
    account: "投稿需要 GitHub 帳號。還沒有的話，可以先{0}。你改的風格隨時可能會消失，註冊前先按「分享連結」留一份。",
    signUp: "免費註冊",
  },
  en: {
    heading: "How to submit a style",
    steps: [
      "Pick a style under “Make my diagram” and change it until you like it.",
      "Choose “{1}” under “{0}”, give it a name and one sentence about what inspired it, then send it on GitHub.",
    ],
    accepted: "We accept styles that look clearly different from the ones here and are easy to read. They are released under the MIT licence.",
    account: "You need a GitHub account to submit. If you do not have one yet, {0}. Your style could disappear at any time, so press “Share link” and keep a copy first.",
    signUp: "sign up for free",
  },
};
export const fill = (text: string, ...values: (string | number)[]) => text.replace(/\{(\d)\}/g, (_, i) => String(values[i]));
