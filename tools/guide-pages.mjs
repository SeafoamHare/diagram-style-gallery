/* Pages that answer one question people search for. Read by tools/build.mjs (guides/<id>.html, en/guides/<id>.html).
     sections  { h, p, list, code }; text between backticks is set as code
   "{n}" is the number of styles. */
export const GUIDES = {
  "mermaid-to-image": {
    style: "blueprint",
    zh: {
      title: "ChatGPT 給的 Mermaid 怎麼變成圖片？貼上就能放進 PPT、Word",
      heading: "把 Mermaid 變成圖片",
      lead: "ChatGPT、Claude、Gemini 常常給你一段 Mermaid 程式碼，而不是圖。把整段回覆貼在這裡，就會變成好看的流程圖，可以下載 PNG 或 SVG。免費、免登入。",
      box: "貼上 AI 給你的整段回覆", go: "畫成圖片",
      placeholder: "flowchart TD\n  A[客戶下單] --> B{有現貨？}\n  B -->|有| C[包裝出貨]\n  B -->|沒有| D[通知客戶]",
      text: `把 AI 給的流程圖變成圖片：
請 AI 用 Mermaid 寫流程 -> 複製整段回覆 -> 貼進「畫我的圖」 -> 圖有畫出來？
圖有畫出來？ -> 挑一套風格：有
圖有畫出來？ -> 請 AI 改寫成步驟：沒有
請 AI 改寫成步驟 -> 複製整段回覆
挑一套風格 -> 下載 PNG 放進簡報`,
      sections: [
        { h: "放進簡報和文件", list: [
          "PowerPoint、Keynote、Google 簡報：在「版面」選「簡報 16:9」，下載 PNG，插入後剛好一頁。",
          "Word、Google 文件：選「A4 直式」，太長的流程會自動折成兩欄，字不會縮到看不見。",
          "想直接貼上：按「複製圖片」，到簡報裡貼上就好。",
          "網頁、Figma、要放大印刷：下載 SVG，怎麼放大都清楚。",
        ] },
        { h: "還沒有 Mermaid？這樣請 AI 寫", p: "把這句話和你的流程一起貼給 AI：", code: "請把下面的流程寫成 Mermaid flowchart。每一格不超過 10 個字，判斷用菱形並寫出每條線的答案，只回覆程式碼。" },
        { h: "圖沒有畫出來的時候", list: [
          "支援流程圖、時序圖（`sequenceDiagram`）和狀態圖（`stateDiagram-v2`）。甘特圖、圓餅圖、ER 圖、類別圖畫不了。",
          "讀不懂的那一行會標出來。按「把錯誤複製給 AI」，它會照著改好。",
          "也可以不用 Mermaid。一行一個步驟，或用 `->` 連起來，一樣畫得出來。",
        ] },
        { h: "我的內容會被看到嗎？", p: "不會。圖在你的瀏覽器裡畫，文字不會傳到伺服器。只有你自己按「分享連結」時，內容才會放進那個連結。" },
      ],
    },
    en: {
      title: "Turn ChatGPT's Mermaid code into a picture for PowerPoint or Word",
      heading: "Turn Mermaid into a picture",
      lead: "ChatGPT, Claude and Gemini often answer with Mermaid code instead of a picture. Paste the whole answer here and get a good-looking flowchart as PNG or SVG. Free, no sign-up.",
      box: "Paste the whole answer from your AI", go: "Draw it",
      placeholder: "flowchart TD\n  A[Customer orders] --> B{In stock?}\n  B -->|yes| C[Pack and ship]\n  B -->|no| D[Tell the customer]",
      text: `From AI answer to slide:
Ask the AI for a Mermaid flowchart -> Copy the whole answer -> Paste it here -> Does it draw?
Does it draw? -> Pick a style: yes
Does it draw? -> Ask the AI for plain steps: no
Ask the AI for plain steps -> Copy the whole answer
Pick a style -> Put the PNG on the slide`,
      sections: [
        { h: "Put it in slides and documents", list: [
          "PowerPoint, Keynote, Google Slides: choose “Slide 16:9” under “Page”, download the PNG, and it fills one slide.",
          "Word and Google Docs: choose “A4 portrait”. A long process folds into two columns, so the words stay readable.",
          "To paste it straight in, press “Copy image” and paste it on the slide.",
          "For web pages, Figma or large prints, download the SVG. It stays sharp at any size.",
        ] },
        { h: "No Mermaid yet? Ask for it like this", p: "Send this to your AI together with your process:", code: "Write the process below as a Mermaid flowchart. At most 5 words in each box, diamonds for decisions with the answer on every line. Reply with the code only." },
        { h: "When nothing is drawn", list: [
          "Flowcharts, sequence diagrams (`sequenceDiagram`) and state diagrams (`stateDiagram-v2`) work. Gantt, pie, ER and class diagrams do not.",
          "The line that cannot be read is named. Press “Copy the error for your AI” and it can fix the code.",
          "You can also do without Mermaid. Write one step per line, or join them with `->`.",
        ] },
        { h: "Can anyone see my text?", p: "No. The picture is drawn in your browser and the text is not sent to a server. It only goes into a link when you press “Share link” yourself." },
      ],
    },
  },
  "mermaid-themes": {
    themes: true, style: "memphis",
    zh: {
      title: "Mermaid 主題與美化：同一張流程圖，{n} 種樣子並排看",
      heading: "Mermaid 主題比較",
      lead: "同一張流程圖用 {n} 種風格畫出來，方便並排挑選。喜歡哪一套，可以直接套用下載，也可以把顏色複製成 Mermaid 主題，貼進 GitHub、Notion 或 Obsidian。",
      sections: [
        { h: "Mermaid 內建的主題", p: "官方文件列出 `default`、`neutral`、`dark`、`forest` 和 `base`，較新的版本還有 `neo` 和 `redux` 系列。圖直接寫在 GitHub 或 Notion 裡的話，用內建主題最省事。要自己改顏色只能用 `base`，寫法是在圖的最前面加上這一行：", code: `%%{init: {"theme": "base", "themeVariables": {"primaryColor": "#ffd9e8", "primaryBorderColor": "#161616", "lineColor": "#0b7f80"}}}%%` },
        { h: "什麼時候該改用圖片", list: [
          "主題只能換顏色。紙紋、外框、陰影、重點方塊的樣子換不了。",
          "放在簡報、文件或貼文裡，本來就需要圖片。",
          "想讓 README 的淺色和深色模式各有一張圖，可以用指令一次畫好兩張。",
        ] },
      ],
      copy: "複製成 Mermaid 主題", use: "用這套畫我的圖", see: "看主題程式碼", all: "{n} 種風格",
    },
    en: {
      title: "Mermaid themes: the same flowchart in {n} styles, side by side",
      heading: "Mermaid themes compared",
      lead: "One flowchart drawn in {n} styles, so you can compare them fairly. Use a style for your own diagram, or copy its colours as a Mermaid theme for GitHub, Notion or Obsidian.",
      sections: [
        { h: "The themes Mermaid comes with", p: "Its documentation lists `default`, `neutral`, `dark`, `forest` and `base`, and newer versions add the `neo` and `redux` families. If the diagram lives inside GitHub or Notion, a built-in theme is the least work. Only `base` lets you change colours. Put this line before the diagram:", code: `%%{init: {"theme": "base", "themeVariables": {"primaryColor": "#ffd9e8", "primaryBorderColor": "#161616", "lineColor": "#0b7f80"}}}%%` },
        { h: "When a picture is the better choice", list: [
          "A theme changes colours only. Paper texture, frames, shadows and the look of the key box stay the same.",
          "Slides, documents and posts need a picture anyway.",
          "For a README with one picture for light mode and one for dark, a single command draws both.",
        ] },
      ],
      copy: "Copy as a Mermaid theme", use: "Use this for my diagram", see: "Show the theme", all: "{n} styles",
    },
  },
};
