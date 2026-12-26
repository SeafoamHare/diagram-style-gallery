# 參與貢獻

[English](CONTRIBUTING.md)

這個專案由 [SeafoamHare](https://github.com/SeafoamHare) 維護，風格要不要收錄、PR 要不要合併，都由維護者決定。

## 投稿一套風格（不用寫程式）

1. 在[畫我的圖](https://seafoamhare.github.io/diagram-style-gallery/#composer)挑一套風格來改。材質在「進階設定」裡。
2. 圖下方若出現「有些字看不清楚」，按一下就會修正。
3. 按「更多」裡的「投稿到圖鑑」，取個名字、寫一句靈感來源，再到 GitHub 按送出。沒有 GitHub 帳號的話，同一個視窗可以複製風格連結，傳給別人直接用。

收錄標準：和現有風格看得出差別、靈感說得出來源、所有文字對比度至少 4.5:1。投稿以 MIT 授權收錄。

想直接發 PR 也可以：把配方存成 `community/<代號>.json`（格式見 [`community/_template.json`](community/_template.json)，`recipe` 的內容用「進階設定」裡的「複製 JSON」取得），再執行：

```bash
node tools/build.mjs
```

它會檢查欄位與對比度，並產生 `catalog.js`、這套風格自己的頁面 `styles/<代號>.html` 等檔案。

## 改程式

直接開啟 `index.html` 就能用。英文標本、複製完整規格與下載標本需要透過網址讀檔，請執行下面的指令，再打開 `http://localhost:8080`：

```bash
python3 -m http.server 8080
```

主要檔案的用途見[專案結構](README.zh-TW.md#專案結構)。

- 網站不用打包，也沒有執行期依賴，直接開啟 `index.html` 必須能用。
- 不要寫任何註解。用命名表達意思，為什麼這樣改寫在 commit 內文。授權聲明和 `<!-- build:… -->` 這類程式會讀取的標記不算註解，必須保留。
- 介面文字以中文寫在程式裡，英文寫在 `i18n.js`，兩邊都要改。
- `draw.js`、`flow-layout.js`、`other-diagrams.js`、`templates.js`、`home-parts.js`、`samples.js` 也會在瀏覽器以外執行，不能用到 DOM。
- `share.js` 的 `LINK_KEYS` 只能在最後面加新欄位。`#r/…` 分享連結照這個順序存放風格的設定值，順序一改，舊連結的設定就會對錯。
- 不要手改產生檔（清單在 `.gitattributes`），也不要改 `index.html` 裡 `<!-- build:… -->` 之間的內容。請改 `tools/build.mjs` 讀取的來源，再執行 `node tools/build.mjs`，把結果一起提交。
- 有變動的圖片由維護者重拍。缺圖時，`node tools/build.mjs --check` 會告訴你要執行哪個指令。
- 送出前執行：

```bash
node --test "tests/*.test.mjs"
```

```bash
node tools/build.mjs --check
```

改了畫面、操作或指令，再跑瀏覽器測試（約半分鐘，第一次要先安裝，需要 Python 3）：

```bash
npm install --no-save playwright@1.63.0 && npx playwright install chromium
```

```bash
npx playwright test -c tests/browser
```

## 不能弄壞的東西

網站、指令和 GitHub Action 都直接使用 `main` 的內容，PR 一合併，所有人馬上用到新版。所以別人已經在用的東西不能失效。

**不能改名、移除或失效：**

- 分享連結。別人存下來或貼出去的網址，包括 `#` 後面的部分，以後都要打得開。
- 風格和範本的代號，例如 `blueprint`。連結和指令都靠它找到風格，所以舊代號也不能拿給另一套用。
- 公開的頁面和文件：`styles/`、`templates/`、`guides/`、`en/`、`profiles/*.md`、`llms.txt`。
- `assets/badge.svg`，投稿者放在自己 README 裡的徽章。

**可以改，但要在 PR 的「合併前請留意」寫清楚：** 指令的選項和輸出、GitHub Action 的設定欄位，以及圖畫出來的樣子。

## 發 PR

- 一個 PR 只做一件事。標題要用「和」或逗號才寫得完，就拆成幾個 PR。
- 手寫的改動以 500 行為參考上限，不含產生檔和圖片。超過就在說明裡寫為什麼不能拆。
- 標題用英文，動詞開頭，65 個字元以內，寫使用者會感受到的改變，例如 `Split longer English step names like Chinese ones`。不加 `feat:` 這類前綴。
- 一個 PR 會變成 `main` 上的一個 commit，用的是 PR 的標題和各個 commit 的訊息。commit 訊息也用英文，寫為什麼要改，不要留下 `fix typo` 這類訊息。
- 先開草稿，照範本填寫，中英文皆可。檢查都做完，再改成可以合併。

## 用到別人的作品

只取靈感的，在風格的 `inspiration` 寫出來源就好。沿用了別人的程式、版面或整組配色，請在 PR 裡寫明來源和授權，並保留版權聲明。來源說明由維護者補上。

查不到授權，或授權不允許以 MIT 再散布的，不收。
