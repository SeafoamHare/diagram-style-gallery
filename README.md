# Diagram Style Gallery

[English](README.en.md) · **[開啟網站](https://seafoamhare.github.io/diagram-style-gallery/)**

打幾行步驟或貼上 Mermaid，挑一套風格，下載好看的流程圖。共 35 套風格，也能交給 AI 照著畫。免費、免登入、零依賴。

[![同一段 Mermaid 換上四套風格](assets/restyle.webp)](https://seafoamhare.github.io/diagram-style-gallery/#composer/mine/mondrian)

## 最快的用法

打開[畫我的圖](https://seafoamhare.github.io/diagram-style-gallery/#composer)，貼上文字，按「下載 PNG」。不會 Mermaid 也可以，一行一個步驟：

```text
客戶下單 -> 有庫存？
有庫存？ -> 出貨：有
有庫存？ -> 通知客戶：沒有
```

結尾是「？」的步驟會變成判斷，「：」後面的字會寫在線上。編號清單、Excel 表格、整段 AI 回覆都可以直接貼，「如果…就…，否則…」會畫成兩條路。不像步驟的文字會略過，並告訴你略過幾行。

## 可以做什麼

- **[挑風格](https://seafoamhare.github.io/diagram-style-gallery/)**：35 套風格各有架構圖、流程圖、時序圖，內容相同，方便比較。可搜尋、收藏、並排或疊圖對比。
- **[畫你的圖](https://seafoamhare.github.io/diagram-style-gallery/#composer)**：自動排版並套用風格，下載 PNG、SVG 或 HTML，也能直接複製圖片貼到簡報。內容只留在你的瀏覽器，除非你主動分享連結。
- **換成公司的顏色**：選一個主色就好。想改得更細，「進階設定」可以分五層更換底牆、光影、玻璃、方框與配色。
- **分享**：每套風格有自己的網址，你改過的風格與你的圖會編進連結，對方打開就是同一套。
- **交給 AI**：每套風格都有完整規格，含尺寸、字級、線寬與可貼用的 SVG 定義。

## 給 AI agent

把這句話貼給你的 agent，風格代號可在 [llms.txt](https://seafoamhare.github.io/diagram-style-gallery/llms.txt) 查到：

```text
請先閱讀 https://seafoamhare.github.io/diagram-style-gallery/profiles/risograph.md，再依照其中規格繪製我的圖表。
```

## 投稿你的風格

在「畫我的圖」改出一套喜歡的，按「更多」裡的「投稿到圖鑑」，取個名字，就會開啟已填好的 GitHub 投稿單。不用 fork，也不用寫程式。收錄後卡片會標上你的帳號。細節見 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 限制

- 自動排版支援純文字步驟與 Mermaid 的 `flowchart`／`graph`，單張上限 80 個節點、160 條連線。其他圖種（sequence、class、ER 等）還不支援。
- Mermaid 的 `style`、`classDef` 會略過，外觀由風格決定；`class` 名稱若是 `external`、`db`、`cache`、`user` 等，會對應到圖鑑的節點角色。subgraph 可以一層包一層，線也可以直接連到整個 subgraph。
- 套到你的圖時，風格是用五層材質重組的，頁首飾條與特殊邊框可能和圖鑑裡的示範圖略有不同。
- 匯出的 SVG 不內嵌字型，檢視端沒有安裝 Geist 時會改用系統字型。PNG 會內嵌。

## 在本機執行

直接開啟 `index.html` 就能用。英文標本、複製完整規格與下載標本需要透過網址讀檔，請開一個靜態伺服器：

```bash
python3 -m http.server 8080
```

## 專案結構

```text
index.html  styles.css  app.js     圖鑑、檢視窗、對比、網址路由
composer.js                        「畫我的圖」頁：文字、風格、主色、進階設定
flow-layout.js                     步驟文字與 Mermaid flowchart 的解析、自動排版
templates.js                       由配方產生 SVG、HTML 與 Prompt
share.js                           分享連結、投稿連結、SVG／PNG 匯出
i18n.js  i18n/                     介面、風格與圖中文字的英文版
catalog.json  profiles/*.json      風格資料（來源）
community/*.json                   社群投稿的風格（來源）
specimens/  thumbs/                標本與縮圖
tools/build.mjs                    產生 catalog.js、styles/、profiles/*.md、llms.txt、sitemap.xml
```

改過來源檔後執行 `node tools/build.mjs`，並把產生的檔案一起提交。

[MIT](LICENSE)
