# Diagram Style Gallery

[English](README.md) · **[打開網站](https://seafoamhare.github.io/diagram-style-gallery/)**

打幾行步驟或貼上 Mermaid，從 43 套風格挑一套，下載好看的流程圖。

**這個分支正在重建。** 網站、指令和 GitHub Action 目前仍由 [`main`](https://github.com/SeafoamHare/diagram-style-gallery/tree/main) 提供，使用說明也請看那裡。重建進度寫在 [CLAUDE.md](CLAUDE.md#rebuild)。

## 專案結構

```text
core/       把文字和風格變成圖。沒有相依套件，不碰瀏覽器，也不讀寫檔案
cli/        指令，建立在 core/ 之上
content/    風格、範本、教學、投稿和翻譯
site/       用 Astro 建置的網站，只有這個資料夾有相依套件
skills/     給 AI 工具安裝的 skill，由網站產生
tests/      unit/ 測程式和內容，contract/ 確認不能變的東西沒變
scripts/    維護者用的工具
```

怎麼執行和修改：[CONTRIBUTING.zh-TW.md](CONTRIBUTING.zh-TW.md)。

## 授權

[MIT](LICENSE)。其中 13 套風格改作自 Cathryn Lavery 的 [diagram-design](https://github.com/cathrynlavery/diagram-design)，依 [MIT 授權](LICENSES/diagram-design-MIT.txt)使用（Copyright (c) 2025 Cathryn Lavery）。
