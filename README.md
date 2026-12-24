# Diagram Style Gallery

[English](README.en.md) · **[開啟網站](https://seafoamhare.github.io/diagram-style-gallery/)**

35 套技術圖表的視覺風格。貼上 Mermaid 就能換上，也能複製規格交給 AI 照著畫。免費、免登入、零依賴。

[![同一段 Mermaid 換上四套風格](assets/restyle.webp)](https://seafoamhare.github.io/diagram-style-gallery/#composer/mine/mondrian)

## 可以做什麼

- **[挑風格](https://seafoamhare.github.io/diagram-style-gallery/)**：35 套風格各有架構圖、流程圖、時序圖，內容相同，方便比較。可搜尋、收藏、並排或疊圖對比。
- **[畫你的圖](https://seafoamhare.github.io/diagram-style-gallery/#composer/mine)**：貼上 Mermaid flowchart，自動排版並套用風格，匯出 SVG、PNG 或 HTML。內容只留在你的瀏覽器，除非你主動分享連結。
- **[調出自己的風格](https://seafoamhare.github.io/diagram-style-gallery/#composer)**：分五層更換底牆、光影、玻璃、方框與配色，隨時檢查文字對比度。
- **分享**：每套風格有自己的網址，自訂配方與你的圖會編進連結，對方打開就是同一套。
- **交給 AI**：每套風格都有完整規格，含尺寸、字級、線寬與可貼用的 SVG 定義。

## 給 AI agent

把這句話貼給你的 agent，風格代號可在 [llms.txt](https://seafoamhare.github.io/diagram-style-gallery/llms.txt) 查到：

```text
請先閱讀 https://seafoamhare.github.io/diagram-style-gallery/profiles/risograph.md，再依照其中規格繪製我的圖表。
```

## 投稿你的風格

在材質工坊調好一套，按「投稿到圖鑑」，會開啟已填好的 GitHub 投稿單。不用 fork，也不用寫程式。收錄後卡片會標上你的帳號。細節見 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 限制

- 自動排版支援 Mermaid 的 `flowchart`／`graph`，單張上限 80 個節點、160 條連線。其他圖種（sequence、class、ER 等）還不支援。
- Mermaid 的 `style`、`classDef` 會略過，外觀由風格決定；`class` 名稱若是 `external`、`db`、`cache`、`user` 等，會對應到圖鑑的節點角色。巢狀 subgraph 會併入最外層。
- 內建風格帶進工坊時是用五層材質重組，頁首飾條與特殊邊框可能和原始標本略有不同。
- 匯出的 SVG 不內嵌字型，檢視端沒有安裝 Geist 時會改用系統字型。PNG 會內嵌。

## 在本機執行

直接開啟 `index.html` 就能用。英文標本、複製完整規格與下載標本需要透過網址讀檔，請開一個靜態伺服器：

```bash
python3 -m http.server 8080
```

## 專案結構

```text
index.html  styles.css  app.js     圖鑑、檢視窗、對比、網址路由
composer.js                        材質工坊與「我的圖」
flow-layout.js                     Mermaid flowchart 解析與自動排版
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
