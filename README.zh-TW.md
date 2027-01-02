# Diagram Style Gallery

<a href="https://seafoamhare.github.io/diagram-style-gallery/">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="site/public/assets/og-dark.png">
  <img alt="幾行字，變成好看的流程圖" src="site/public/assets/og.png">
</picture>
</a>

[English](README.md) · **[開啟網站](https://seafoamhare.github.io/diagram-style-gallery/)**

打幾行步驟或貼上 Mermaid，從 54 套風格挑一套，下載好看的流程圖。免費、免登入、無浮水印。

- **[在網站上畫](#在網站上畫)**：貼上文字，下載 PNG，不用安裝任何東西。
- **[交給你的 AI](#交給你的-ai)**：貼一句話給聊天的 AI，或讓寫程式的 AI 工具裝一次 skill。
- **[放進你的 repo](#放進你的-repo)**：一行指令把 README 裡的 Mermaid 換成圖，也能每次推上去時自動更新。

## 在網站上畫

[![同一段 Mermaid 換上四套風格](site/public/assets/restyle.webp)](https://seafoamhare.github.io/diagram-style-gallery/#composer/mine/mondrian)

打開[畫我的圖](https://seafoamhare.github.io/diagram-style-gallery/#composer)，貼上文字，按「下載 PNG」。也可以從[範本](https://seafoamhare.github.io/diagram-style-gallery/templates.html)改起：請假、退貨、報到、論文研究、實驗步驟、PR 審查等 21 份。不會 Mermaid 也可以，一行一個步驟：

```text
客戶下單 -> 有庫存？
有庫存？ -> 出貨：有
有庫存？ -> 通知客戶：沒有
```

結尾是「？」的步驟會變成判斷，「：」後面的字會寫在線上。編號清單、Excel 表格、整段 AI 回覆都可以直接貼，「如果…就…，否則…」會畫成兩條路。不像步驟的文字會略過，並告訴你略過幾行。畫好後點圖上的節點，可以直接改字、標重點、加下一步。

- **[挑風格](https://seafoamhare.github.io/diagram-style-gallery/)**：每套風格畫的都是同一張流程，方便比較。可以用「可愛」「商務」「日式」這類字搜尋，或依用途篩選（簡報、報告、手冊、列印…），也能收藏、並排或疊圖對比。
- **[畫你的圖](https://seafoamhare.github.io/diagram-style-gallery/#composer)**：自動排版並套用風格，下載 PNG、SVG 或 HTML，也能直接複製圖片貼到簡報。
- **排成要用的版面**：簡報 16:9、A4、方形貼文、限時動態 9:16，太長的圖會自動折成幾欄，字不會縮到看不見。
- **換成公司的顏色**：選一個主色或直接輸入色碼。想改得更細，「進階設定」可以分五層更換底牆、光影、玻璃、方框與配色。
- **分享**：每套風格有自己的網址，你改過的風格與你的圖會編進連結，對方打開就是同一套。

## 交給你的 AI

**聊天的 AI**，例如 ChatGPT、Claude、Gemini：貼上這句話，後面接著寫你的流程。

```text
請讀 https://seafoamhare.github.io/diagram-style-gallery/llms.txt ，挑一套適合的風格，給我一個打開就是畫好的圖的連結，不要自己寫 SVG。讀不到的話，把流程寫成 Mermaid，照 encodeURIComponent 編碼，接在 https://seafoamhare.github.io/diagram-style-gallery/#draw/<風格>/ 後面給我。<風格> 換成一個描述感覺的英文字，例如 cute、formal、retro。我的流程：
```

AI 會給你一條連結，打開就是畫好的圖，可以再改、也能下載。連結的寫法是 `https://seafoamhare.github.io/diagram-style-gallery/#draw/<風格代號>/<編碼後的 Mermaid>`，寫成 `#draw/<風格代號>@16:9/…` 可以指定版面。[讓 AI 幫你畫流程圖](https://seafoamhare.github.io/diagram-style-gallery/guides/draw-with-ai.html)有讓結果更好的說法。

**寫程式的 AI 工具**，例如 Claude Code、Cursor、Codex 等能用 skill 的工具：裝一次 skill 就好。

```bash
npx skills add SeafoamHare/diagram-style-gallery
```

Claude Code 也可以裝成 plugin：`/plugin install styled-diagrams --marketplace SeafoamHare/diagram-style-gallery`。裝好後說「幫我畫退貨流程圖」，它就會挑風格、執行下面的指令並產生 SVG。內容在 [`skills/styled-diagrams`](skills/styled-diagrams/SKILL.md)。

## 放進你的 repo

不開網頁也能畫，只需要 Node 20 以上，不用安裝 Chromium。這行指令把 README 裡的 Mermaid 換成淺色和深色兩版圖，原始碼收在圖下面：

```bash
npx --yes --allow-git=root github:SeafoamHare/diagram-style-gallery README.md --style blueprint --dark blueprint-dark --write
```

`--allow-git=root` 讓 npm 12 以上可以從 GitHub 下載這個指令，否則會被擋下；舊版 npm 加了也沒問題。

改了原始碼就再跑一次，檔名不會變。整個資料夾的圖也能一次畫完：

```bash
npx --yes --allow-git=root github:SeafoamHare/diagram-style-gallery docs --style blueprint
```

這會找出 `docs` 裡所有的 `.mmd`，在旁邊各產生一個 SVG，和網站畫的一樣。直接指定 `.md` 檔時，裡面每一段 Mermaid 各畫成一張，例如 `README-1.svg`。純文字步驟請存成 `.txt` 並直接指定檔名。

有圖畫不出來時會指出檔名和行號，結束代碼為 1。資料夾裡還不支援的圖種（class、ER 等）會略過。

<details>
<summary>所有選項</summary>

| 選項 | 作用 |
|---|---|
| `--style` | 風格代號（用 `--list` 查），或網站複製出來的配方 `.json`、網站的分享連結 |
| `--dark blueprint-dark` | 另外畫一份深色版，並列出隨讀者明暗模式切換的 `<picture>`，可以直接貼進 README |
| `--write` | 用在 `.md` 檔：把圖放到每段 Mermaid 原本的位置。讀者點圖可以打開一份自己改 |
| `--color 00857c` | 換成公司的主色 |
| `--page 16:9` | 排成這個形狀（`16:9`、`a4`、`a4-wide`、`1:1`、`9:16`），太長的圖折成幾欄 |
| `--out 資料夾` | SVG 改放別處 |
| `--link` | 列出每張圖在網站上手動調整的連結，也可以從那裡下載 PNG |
| `--check` | 不寫檔，只檢查 SVG 是不是最新的（加上 `--write` 時連 `.md` 一起檢查） |
| `--json` | 用 JSON 回報，給程式或 AI agent 讀 |

</details>

想在每次推上去時自動更新，在你的 GitHub 專案加一個 workflow。可以設定的有 `files`、`style`、`dark`、`page`、`out`、`write`、`check`：

<details>
<summary>.github/workflows/diagrams.yml</summary>

```yaml
# .github/workflows/diagrams.yml
name: diagrams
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
          git push
```

</details>

想固定外觀、不隨圖鑑更新而變，就指定 commit：指令用 `github:SeafoamHare/diagram-style-gallery#<commit>`，Action 用 `SeafoamHare/diagram-style-gallery@<commit>`。

## 限制

- 自動排版支援純文字步驟與 Mermaid 的 `flowchart`、`sequenceDiagram`、`stateDiagram`，單張上限 80 個節點、160 條連線。其他圖種（class、ER、gantt 等）還不支援。
- Mermaid 的 `style`、`classDef` 會略過，外觀由風格決定；`class` 名稱若是 `external`、`db`、`cache`、`user` 等，會對應到圖鑑的節點角色。subgraph 可以一層包一層，線也可以直接連到整個 subgraph。
- 「互動點擊展開」與「動態流動演示」是示範頁，不能套到你的圖上，所以可用的風格是 54 套。
- 匯出的 SVG 不內嵌字型，檢視端沒有安裝 Geist 時會改用系統字型。PNG 會內嵌。
- 匯出的 SVG 原始碼裡有一行註解寫著本站網址，圖上看不到，可以刪掉。

## 隱私

- 你在網站上打的字只留在你的瀏覽器。分享連結會把圖編在網址 `#` 後面，這部分不會傳到伺服器，但拿到連結的人都看得到圖。
- 你跟 AI 說的話由那家 AI 處理。
- 官方網站用 [GoatCounter](https://www.goatcounter.com) 匿名統計頁面人次、來源網站，以及「畫圖、用範本、下載、複製、分享、點 GitHub」的次數。不用 cookie，也不會送出你的圖、文字，或網址 `#` 後面的內容。全部寫在 [`visits.ts`](site/src/scripts/visits.ts)，自己架設的版本和指令都不會送出任何統計。

## 參與

- **發現問題**：[回報問題](https://github.com/SeafoamHare/diagram-style-gallery/issues/new/choose)。表單很短，不懂程式也能填。
- **改出一套喜歡的風格**：打開[畫我的圖](https://seafoamhare.github.io/diagram-style-gallery/#composer)，在「更多」裡按「投稿到圖鑑」。收錄後會有自己的一頁，並標上你的 GitHub 帳號。
- **想改程式**：請先看 [CONTRIBUTING.md](CONTRIBUTING.md#參與開發)。

各資料夾放什麼：

```text
core/       把文字和風格變成圖。沒有相依套件，不碰瀏覽器，也不讀寫檔案
cli/        指令，建立在 core/ 之上
config.json 首頁展示哪些風格和範本，以及其他挑選
content/    風格、範本、教學、投稿和翻譯
site/       用 Astro 建置的網站，只有這個資料夾有相依套件
skills/     給 AI 工具安裝的 skill，由網站產生
tests/      unit/ 測程式和內容，contract/ 確認不能變的東西沒變
scripts/    維護者用的工具
```

## 來源與授權

這 13 套風格改作自 Cathryn Lavery 的 [diagram-design](https://github.com/cathrynlavery/diagram-design)，依 [MIT 授權](LICENSES/diagram-design-MIT.txt)使用（Copyright (c) 2025 Cathryn Lavery）：

- 編輯部、工程藍圖、黑白印刷、石墨銅色，各有深淺兩套
- 滿版點陣工作紙、手繪白板風、終端機
- 動態流動演示、互動點擊展開

取用的部分包括配色、版面，以及後兩套的動畫與互動程式。其他標本的頁面外框也參考了它的範本。

本專案以 [MIT](LICENSE) 授權釋出。
