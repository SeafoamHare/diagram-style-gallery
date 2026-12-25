# Diagram Style Gallery

[English](README.en.md) · **[開啟網站](https://seafoamhare.github.io/diagram-style-gallery/)**

打幾行步驟或貼上 Mermaid，從 33 套風格挑一套，下載好看的流程圖。也能交給 AI 或用指令出圖。免費、免登入、無浮水印。

[![同一段 Mermaid 換上四套風格](assets/restyle.webp)](https://seafoamhare.github.io/diagram-style-gallery/#composer/mine/mondrian)

## 最快的用法

打開[畫我的圖](https://seafoamhare.github.io/diagram-style-gallery/#composer)，貼上文字，按「下載 PNG」。也可以從[範本](https://seafoamhare.github.io/diagram-style-gallery/templates.html)改起：請假、退貨、客訴、報到、採購等 13 份。不會 Mermaid 也可以，一行一個步驟：

```text
客戶下單 -> 有庫存？
有庫存？ -> 出貨：有
有庫存？ -> 通知客戶：沒有
```

結尾是「？」的步驟會變成判斷，「：」後面的字會寫在線上。編號清單、Excel 表格、整段 AI 回覆都可以直接貼，「如果…就…，否則…」會畫成兩條路。不像步驟的文字會略過，並告訴你略過幾行。

## 裝進你的 AI 工具

```bash
npx skills add SeafoamHare/diagram-style-gallery
```

支援 Claude Code、Cursor、Codex 等能用 skill 的工具。裝好後說「幫我畫退貨流程圖」，它就會挑風格並產生 SVG。只能聊天的 AI 請看[給 AI agent](#給-ai-agent)。

## 可以做什麼

- **[挑風格](https://seafoamhare.github.io/diagram-style-gallery/)**：每套風格畫的都是同一張流程，方便比較。可以用「可愛」「商務」「日式」這類字搜尋，或依用途篩選（簡報、報告、手冊、列印…），也能收藏、並排或疊圖對比。
- **[畫你的圖](https://seafoamhare.github.io/diagram-style-gallery/#composer)**：自動排版並套用風格，下載 PNG、SVG 或 HTML，也能直接複製圖片貼到簡報。內容只留在你的瀏覽器，除非你主動分享連結。
- **換成公司的顏色**：選一個主色或直接輸入色碼。想改得更細，「進階設定」可以分五層更換底牆、光影、玻璃、方框與配色。
- **分享**：每套風格有自己的網址，你改過的風格與你的圖會編進連結，對方打開就是同一套。
- **交給 AI**：AI 只要寫出 Mermaid，就能用指令或一條連結給你畫好的圖。每套風格也有完整規格，含尺寸、字級、線寬與可貼用的 SVG 定義。

## 用指令出圖

不開網頁也能畫，適合一次處理很多張圖。需要 Node 20 以上，不會安裝其他套件：

```bash
npx --yes github:SeafoamHare/diagram-style-gallery docs --style blueprint
```

這會找出 `docs` 裡所有的 `.mmd`，在旁邊各產生一個 SVG，和網站畫的一樣。直接指定 `.md` 檔時，裡面每一段 Mermaid 各畫成一張，例如 `README-1.svg`。純文字步驟請存成 `.txt` 並直接指定檔名。

| 選項 | 作用 |
|---|---|
| `--style` | 風格代號（用 `--list` 查），或網站複製出來的配方 `.json`、網站的分享連結 |
| `--dark blueprint-dark` | 另外畫一份深色版，並列出隨讀者明暗模式切換的 `<picture>`，可以直接貼進 README |
| `--color 00857c` | 換成公司的主色 |
| `--out 資料夾` | SVG 改放別處 |
| `--link` | 列出每張圖在網站上手動調整的連結，也可以從那裡下載 PNG |
| `--check` | 不寫檔，只檢查 SVG 是不是最新的 |
| `--json` | 用 JSON 回報，給程式或 AI agent 讀 |

有圖畫不出來時會指出檔名和行號，結束代碼為 1。資料夾裡還不支援的圖種（class、ER 等）會略過。

想在原始檔改動後自動更新，把這個檔案放進你的 GitHub 專案：

```yaml
# .github/workflows/diagrams.yml
name: diagrams
on:
  push:
    branches: ["**"]
    paths: ["docs/**.mmd"]
permissions:
  contents: write
jobs:
  draw:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: npx --yes github:SeafoamHare/diagram-style-gallery docs --style blueprint
      - run: |
          git config user.name "github-actions[bot]"
          git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
          git add docs
          git diff --cached --quiet || git commit -m "Update diagrams"
          git push
```

想固定外觀、不隨圖鑑更新而變，在套件名稱後面加上版本，例如 `github:SeafoamHare/diagram-style-gallery#<commit>`。

## 給 AI agent

把這句話貼給你的 AI：

```text
請先閱讀 https://seafoamhare.github.io/diagram-style-gallery/llms.txt，挑一套適合的風格，幫我把這個流程畫成圖：
```

- 能執行指令的 agent 會直接產生 SVG。只能聊天的 AI 會給你一條連結，打開就是畫好的圖。
- 連結的寫法是 `https://seafoamhare.github.io/diagram-style-gallery/#draw/<風格代號>/<編碼後的 Mermaid>`，內容只在連結裡，不會傳到伺服器。
- 支援 skill 的工具不用每次貼，照[上面的指令](#裝進你的-ai-工具)裝一次就好。內容在 [`skills/styled-diagrams`](skills/styled-diagrams/SKILL.md)。

## 投稿你的風格

在「畫我的圖」改出一套喜歡的，按「更多」裡的「投稿到圖鑑」，取個名字，就會開啟已填好的 GitHub 投稿單。不用 fork，也不用寫程式。收錄後卡片會標上你的帳號，並有一個寫著你名字的專屬頁和徽章，指令也能用它的代號出圖。細節見 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 限制

- 自動排版支援純文字步驟與 Mermaid 的 `flowchart`、`sequenceDiagram`、`stateDiagram`，單張上限 80 個節點、160 條連線。其他圖種（class、ER、gantt 等）還不支援。
- Mermaid 的 `style`、`classDef` 會略過，外觀由風格決定；`class` 名稱若是 `external`、`db`、`cache`、`user` 等，會對應到圖鑑的節點角色。subgraph 可以一層包一層，線也可以直接連到整個 subgraph。
- 「互動點擊展開」與「動態流動演示」是示範頁，不能套到你的圖上，所以可用的風格是 33 套。
- 匯出的 SVG 不內嵌字型，檢視端沒有安裝 Geist 時會改用系統字型。PNG 會內嵌。
- 匯出的 SVG 原始碼裡有一行註解寫著本站網址，圖上看不到，可以刪掉。

## 網站統計

官方網站用 [GoatCounter](https://www.goatcounter.com) 匿名統計頁面人次、來源網站，以及「畫圖、用範本、下載、複製、分享、點 GitHub」的次數。不用 cookie，也不會送出你的圖、文字，或網址 `#` 後面的內容。全部寫在 [`visits.js`](visits.js)，自己架設的版本和指令都不會送出任何統計。

## 在本機執行

直接開啟 `index.html` 就能用。英文標本、複製完整規格與下載標本需要透過網址讀檔，請開一個靜態伺服器：

```bash
python3 -m http.server 8080
```

## 專案結構

```text
index.html  styles.css  app.js     圖鑑、檢視窗、對比、網址路由
composer.js                        「畫我的圖」頁：文字、風格、主色、進階設定
visits.js                          匿名統計人次與按鈕使用次數
samples.js                         範本與示範圖的文字（來源）
flow-layout.js                     步驟文字與 Mermaid flowchart 的解析、自動排版
other-diagrams.js                  Mermaid 時序圖與狀態圖的解析、排版
templates.js                       由配方產生 SVG、HTML 與 Prompt
draw.js                            風格配方、從文字到成品的流程，網頁與指令共用
share.js                           分享連結、投稿連結、SVG／PNG 匯出
i18n.js  i18n/                     介面、風格與圖中文字的英文版，搜尋用詞與用途（search.json）
catalog.json  profiles/*.json      風格資料（來源）
community/*.json                   社群投稿的風格（來源）
specimens/  thumbs/                標本與縮圖
styles/  templates.html  templates/  en/   每套風格與每份範本的頁面、英文版頁面（產生的檔案）
skills/                            給 AI agent 的 skill（產生的檔案）
LICENSES/                          改作來源的授權條款
tools/draw.mjs                     出圖指令
tools/build.mjs  tools/spec.mjs    產生 catalog.js、styles/、en/、profiles/*.md、llms.txt 等
tools/template-pages.mjs           每份範本獨立頁的說明與變化版（來源）
tools/thumbs.mjs                   重拍縮圖
tests/  tests/browser/             單元測試與瀏覽器測試
```

改過來源檔後執行 `node tools/build.mjs`，並把產生的檔案一起提交。

## 來源與授權

這 13 套風格改作自 Cathryn Lavery 的 [diagram-design](https://github.com/cathrynlavery/diagram-design)，依 [MIT 授權](LICENSES/diagram-design-MIT.txt)使用（Copyright (c) 2025 Cathryn Lavery）：

- 編輯部、工程藍圖、黑白印刷、石墨銅色，各有深淺兩套
- 滿版點陣工作紙、手繪白板風、終端機
- 動態流動演示、互動點擊展開

取用的部分包括配色、版面，以及後兩套的動畫與互動程式。其他標本的頁面外框也參考了它的範本。

本專案以 [MIT](LICENSE) 授權釋出。
