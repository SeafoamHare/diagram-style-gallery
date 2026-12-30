# core

[中文](#核心)

Turns text and a style into a picture. The site and the command both use it, so it touches neither the browser nor files, and has no dependencies.

`parse` reads the text, `layout` decides where everything goes, `draw` writes the SVG.

| Path | What it does |
|---|---|
| `parse/` | reads Mermaid, tables and plain steps. `index.js` decides which it is |
| `layout/` | places nodes and lines. `flow.js` lists the steps of a flowchart in order, one file each. `adjust.js` moves the boxes that someone dragged and draws their lines again |
| `plan.js` | text in, placed nodes and lines out: `parse` and `layout` together, with page shapes and the key step |
| `paper.js` | the page shapes, written by `npm run generate` from `content/papers.json` |
| `draw/` | draws a plan in a style. `file.js` makes it a file of its own, `examples/` has the three sample diagrams |
| `style/` | checks a recipe, mends its contrast, describes it to an AI, finds a style by a rough name. `generated.js` holds the options, limits, names and glass looks from `content/recipe/` and `content/decorations.json`; `npm run generate` writes it |
| `choose.js` | takes what `config.json` names, and fills up with others |
| `link.js` | share links. Links that people saved have to keep working |
| `edit.js` | renames or adds a node by changing the text |

Languages, texts and styles are passed in by the caller, who reads them from `content/`.

## 核心

把文字和風格變成圖。網站和指令都用它，所以不碰瀏覽器、不讀寫檔案，也沒有相依套件。

`parse` 讀懂文字，`layout` 決定位置，`draw` 寫出 SVG。

| 路徑 | 做什麼 |
|---|---|
| `parse/` | 讀 Mermaid、表格和一般步驟，由 `index.js` 判斷是哪一種 |
| `layout/` | 排節點和線。`flow.js` 依序列出流程圖的排版步驟，一步一個檔案。`adjust.js` 移動使用者拖過的節點，並重畫連到它們的線 |
| `plan.js` | 輸入文字，得到排好的節點和線：合併 `parse` 和 `layout`，並處理版面形狀和重點步驟 |
| `paper.js` | 版面形狀，由 `npm run generate` 從 `content/papers.json` 產生 |
| `draw/` | 用一套風格畫出排好的圖。`file.js` 做成獨立的檔案，`examples/` 是三張範例圖 |
| `style/` | 檢查風格設定、修正對比、寫成給 AI 的說明、用大概的名稱找風格。`generated.js` 是 `content/recipe/` 和 `content/decorations.json` 裡的選項、上下限、名稱和玻璃的預設外觀，由 `npm run generate` 產生 |
| `choose.js` | 先取 `config.json` 指定的，不夠再用其他的補滿 |
| `link.js` | 分享連結。別人存下來的連結必須一直能用 |
| `edit.js` | 改寫文字來替節點改名或新增節點 |

語言、文字和風格都由呼叫的程式傳入，它們從 `content/` 讀取。
