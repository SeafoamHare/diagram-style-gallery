# 參與貢獻

[English](CONTRIBUTING.md)

這個專案由 [SeafoamHare](https://github.com/SeafoamHare) 維護，風格要不要收錄、PR 要不要合併，都由維護者決定。重建期間要投稿風格，請照 [`main` 上的說明](https://github.com/SeafoamHare/diagram-style-gallery/blob/main/CONTRIBUTING.zh-TW.md#投稿一套風格不用寫程式)。

## 執行

需要 [`.nvmrc`](.nvmrc) 裡的 Node 版本。

```bash
npm ci --prefix site
```

```bash
npm run dev --prefix site
```

指令不用安裝任何東西：

```bash
node cli/index.js --help
```

## 東西放哪裡

| 資料夾 | 放什麼 | 可以引用 |
|---|---|---|
| `core/` | 網站和指令都需要的邏輯 | `core/` |
| `cli/` | 讀選項和檔案、寫出圖 | `core/`、`content/`、Node |
| `content/` | 不寫程式也能改的內容 | 無，這裡不放程式 |
| `site/` | 需要瀏覽器的東西，以及所有頁面 | `core/`、`content/`、套件 |

最後一欄由 `tests/unit/structure.test.js` 檢查。

- `core/` 和 `cli/` 用 JavaScript 寫，不經建置直接在 Node 20 以上執行。`npx` 會把它們放進 `node_modules`，而 Node 不會執行那裡的 TypeScript。型別寫成 JSDoc。`site/` 用 TypeScript。
- `core/` 不用 DOM，也不用 Node 的功能。語言和風格一律當參數傳入，不從全域變數讀取。
- 根目錄的 `package.json` 不能有相依套件、`workspaces`，也不能有 `build`、`prepare` 或安裝類的 script。只要有其中一項，每個從 GitHub 執行指令的人都會先裝完整個網站的套件。
- `site/src/scripts/` 是在訪客瀏覽器裡執行的程式。其中 `gallery/`（圖鑑）和 `maker/`（畫我的圖）不互相引用，旁邊的檔案也不引用這兩個資料夾：`router.ts` 寫明它需要兩邊提供什麼，由首頁交給它。這裡的程式不能連到 `site/src/gallery.ts`，因為裡面有 2.7 MB 的範例圖。這些也由 `structure.test.js` 檢查。
- 每個頁面都用 `site/src/layouts/Page.astro`，只有這裡會寫 `<head>`。
- 不要寫任何註解。用命名表達意思，為什麼這樣改寫在 commit 內文。授權聲明和 JSDoc 型別這類程式會讀取的標記不算註解。
- 建置出來的檔案不提交，由 GitHub 建置。唯一的例外是 `skills/styled-diagrams/SKILL.md`，因為 AI 工具會直接從 repo 安裝它。內容有變時，建置後從 `site/dist/` 複製過來。`npm run test:contract` 會提醒你。

## 發 PR 之前

```bash
npm test
```

```bash
npm run check --prefix site && npm run build --prefix site
```

```bash
npm run test:contract
```

改了頁面，再跑瀏覽器測試。第一次要先在 `site/` 執行 `npx playwright install chromium`。

```bash
npm test --prefix site
```

## 不能弄壞的東西

已經有人在用這些連結、頁面和指令，所以不能失效。

**不能改名、移除或失效：**

- 分享連結。別人存下來或貼出去的網址，包括 `#` 後面的部分，以後都要打得開。
- 風格和範本的代號，例如 `blueprint`。連結和指令都靠它找到風格，所以舊代號也不能拿給另一套用。
- 公開的頁面和文件：`styles/`、`templates/`、`guides/`、`en/`、`profiles/*.md`、`llms.txt`。
- `assets/badge.svg`，投稿者放在自己 README 裡的徽章。
- 訪客存在自己瀏覽器裡的東西。

`tests/contract/*.json` 記錄了重建之前的樣子，不要為了讓測試通過而修改這些檔案。

**可以改，但要在 PR 的「合併前請留意」寫清楚：** 指令的選項和輸出、GitHub Action 的設定欄位，以及圖畫出來的樣子。

## 發 PR

- 一個 PR 只做一件事。標題要用「和」或逗號才寫得完，就拆成幾個 PR。
- 手寫的改動以 500 行為參考上限，不含產生檔和圖片。超過就在說明裡寫為什麼不能拆。
- 標題用英文，動詞開頭，65 個字元以內，寫使用者會感受到的改變，例如 `Split longer English step names like Chinese ones`。不加 `feat:` 這類前綴。
- 一個 PR 會變成 `main` 上的一個 commit，用的是 PR 的標題和各個 commit 的訊息。commit 訊息也用英文，寫為什麼要改，不要留下 `fix typo` 這類訊息。
- 先開草稿，照範本填寫，中英文皆可。檢查都做完，再改成可以合併。

## 用到別人的作品

只取靈感的，寫出靈感來源就好。沿用了別人的程式、版面或整組配色，請在 PR 裡寫明來源和授權，並保留版權聲明。來源說明由維護者補上。

查不到授權，或授權不允許以 MIT 再散布的，不收。
