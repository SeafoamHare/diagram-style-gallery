/* Pages that answer one question people search for. Read by tools/build.mjs (guides/<id>.html, en/guides/<id>.html).
     box, go, placeholder   a box to paste into, when the page has one
     text      the diagram drawn at the top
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
  "draw-with-ai": {
    style: "macaron",
    zh: {
      title: "讓 ChatGPT、Claude 畫出好看的流程圖：貼一句話就行",
      heading: "讓 AI 幫你畫流程圖",
      lead: "跟 AI 說你的流程，它會給你一個連結，打開就是畫好的圖，有 {n} 種風格可以換，也能下載 PNG。免費、免登入。",
      text: `讓 AI 畫流程圖：
說出你的流程 -> AI 挑一套風格 -> AI 能執行指令？
AI 能執行指令？ -> 直接給你 SVG 檔：能
AI 能執行指令？ -> 給你一個連結：不能
給你一個連結 -> 打開就是畫好的圖 -> 下載 PNG 或自己改字`,
      sections: [
        { h: "貼這句話給任何 AI", p: "在後面接著寫你的流程。AI 要能開網頁，才讀得到說明。", code: "請讀 {site}llms.txt ，挑一套適合的風格，幫我把這個流程畫成圖：" },
        { h: "AI 不能開網頁的話", p: "請它只寫 Mermaid，再把整段回覆貼到「畫我的圖」：", code: "請把下面的流程寫成 Mermaid flowchart，只回覆程式碼：" },
        { h: "裝進 Claude Code、Cursor、Codex", p: "裝一次，之後說「幫我畫退貨流程圖」就會用。", code: "npx skills add SeafoamHare/diagram-style-gallery" },
        { h: "怎麼說，結果會更好", list: [
          "說出感覺：「可愛一點」「正式一點」「復古」。AI 看得懂這些詞對應哪幾套風格。",
          "說出要放哪裡：「放進 16:9 簡報」或「印成 A4」，圖會排成那個形狀。",
          "說出哪一步最重要，那一格會用重點色標出來。",
          "超過 12 步的流程，請 AI 拆成兩張，或分成幾個階段。",
        ] },
        { h: "內容會傳到哪裡？", p: "你跟 AI 說的話由那家 AI 處理。連結裡 `#` 後面的文字只留在你的瀏覽器，不會傳到這個網站的伺服器。拿到連結的人都看得到圖，機密內容請不要轉傳連結。" },
      ],
    },
    en: {
      title: "Get good-looking flowcharts from ChatGPT or Claude with one sentence",
      heading: "Let your AI draw the flowchart",
      lead: "Tell your AI about the process and it answers with a link. The link opens the finished picture in one of {n} styles, ready to change or download as PNG. Free, no sign-up.",
      text: `Let your AI draw it:
Describe your process -> The AI picks a style -> Can it run commands?
Can it run commands? -> You get an SVG file: yes
Can it run commands? -> You get a link: no
You get a link -> It opens the finished picture -> Download a PNG or edit the words`,
      sections: [
        { h: "Send this sentence to any AI", p: "Write your process after it. The AI has to be able to open web pages to read the guide.", code: "Read {site}llms.txt , pick a style that fits, and draw this process for me:" },
        { h: "If your AI cannot open web pages", p: "Ask for Mermaid only, then paste the whole answer under “Make my diagram”:", code: "Write the process below as a Mermaid flowchart. Reply with the code only:" },
        { h: "Add it to Claude Code, Cursor or Codex", p: "Install it once. After that, “draw our returns process” is enough.", code: "npx skills add SeafoamHare/diagram-style-gallery" },
        { h: "What to say for a better picture", list: [
          "Name the mood: “cute”, “formal”, “retro”. The guide tells the AI which styles those words mean.",
          "Name the place: “for a 16:9 slide” or “to print on A4”, and the picture takes that shape.",
          "Name the step that matters most. That box gets the accent colour.",
          "For more than 12 steps, ask for two pictures, or for the steps to be grouped into stages.",
        ] },
        { h: "Where does my text go?", p: "What you tell the AI is handled by the company that runs it. In the link, everything after `#` stays in your browser and is not sent to this site's server. Anyone who has the link can see the diagram, so do not pass on links to confidential ones." },
      ],
    },
  },
  "mermaid-in-readme": {
    style: "blueprint",
    zh: {
      title: "把 README 的 Mermaid 換成好看的 SVG：一行指令，GitHub Action 自動更新",
      heading: "README 裡的 Mermaid，換成好看的圖",
      lead: "一行指令把 Markdown 裡的 Mermaid 畫成 SVG，換到原本的位置，原始碼收在圖下面。有淺色和深色版，不用安裝 Chromium。",
      text: `README 的圖怎麼保持最新：
改 README 裡的 Mermaid -> 推上 GitHub -> 圖有變嗎？
圖有變嗎？ -> Action 重新畫 SVG：有
圖有變嗎？ -> 什麼都不做：沒有
Action 重新畫 SVG -> 自動提交`,
      sections: [
        { h: "一行指令", p: "需要 Node 20 以上。`--write` 會改寫 README：放上圖、收好原始碼。之後改了原始碼，再跑一次就會更新，檔名不變。", code: "npx --yes github:SeafoamHare/diagram-style-gallery README.md --style blueprint --dark blueprint-dark --write" },
        { h: "推上 GitHub 就自動更新", p: "存成 `.github/workflows/diagrams.yml`：", code: "{workflow}" },
        { h: "只想在 CI 檢查圖有沒有過期", p: "加上 `--check`。它不改任何檔案，有圖過期就以 1 結束。", code: "npx --yes github:SeafoamHare/diagram-style-gallery README.md --style blueprint --dark blueprint-dark --write --check" },
        { h: "常用的選項", list: [
          "`--color 00857c`：換成你們的品牌色。",
          "`--page 16:9`：排成簡報的形狀，太長的圖會折成幾欄。",
          "`docs`：給資料夾，就畫裡面所有的 `.mmd` 檔。",
          "`--json`：用 JSON 回報，方便腳本和 AI agent 讀。",
        ] },
        { h: "先知道這些限制", list: [
          "支援 `flowchart`、`sequenceDiagram`、`stateDiagram`。類別圖、ER 圖、甘特圖還不行。",
          "上限是 80 個節點、160 條線。",
          "SVG 不內嵌字型，讀者沒有的字型會換成系統字型。",
        ] },
      ],
    },
    en: {
      title: "Turn the Mermaid in your README into good-looking SVG, with a GitHub Action",
      heading: "Better pictures for the Mermaid in your README",
      lead: "One command draws the Mermaid in a Markdown file as SVG, puts it in place and folds the source away under it. Light and dark versions, no Chromium to install.",
      text: `Keeping a README up to date:
Change the Mermaid -> Push to GitHub -> Did a diagram change?
Did a diagram change? -> The action draws the SVG: yes
Did a diagram change? -> Nothing to do: no
The action draws the SVG -> It commits the result`,
      sections: [
        { h: "One command", p: "It needs Node 20 or later. `--write` changes the README: the picture goes in, the source is folded away. After changing the source, run it again. File names stay the same.", code: "npx --yes github:SeafoamHare/diagram-style-gallery README.md --style blueprint --dark blueprint-dark --write" },
        { h: "Update on every push", p: "Save this as `.github/workflows/diagrams.yml`:", code: "{workflow}" },
        { h: "Only check in CI", p: "Add `--check`. It changes nothing and exits with 1 when a picture is out of date.", code: "npx --yes github:SeafoamHare/diagram-style-gallery README.md --style blueprint --dark blueprint-dark --write --check" },
        { h: "Options you may want", list: [
          "`--color 00857c` uses your brand colour.",
          "`--page 16:9` gives the picture the shape of a slide and folds long diagrams into columns.",
          "`docs` instead of a file draws every `.mmd` in that folder.",
          "`--json` reports as JSON, for scripts and AI agents.",
        ] },
        { h: "Limits to know first", list: [
          "`flowchart`, `sequenceDiagram` and `stateDiagram` work. Class, ER and Gantt diagrams do not yet.",
          "Up to 80 nodes and 160 links.",
          "The SVG does not embed fonts. Readers without them see their system font.",
        ] },
      ],
    },
  },
};

// Also in the READMEs; tests/docs.test.mjs keeps them the same.
export const WORKFLOW = `name: diagrams
on:
  push:
    branches: [main]
    paths: ["README.md"]
permissions:
  contents: write
jobs:
  draw:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: SeafoamHare/diagram-style-gallery@main
        with:
          files: README.md
          style: blueprint
          dark: blueprint-dark
          write: true
      - run: |
          git config user.name "github-actions[bot]"
          git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
          git add -A
          git diff --cached --quiet || git commit -m "Update diagrams"
          git push`;
