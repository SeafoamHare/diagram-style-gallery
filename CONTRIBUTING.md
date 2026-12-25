# 參與貢獻 Contributing

[English below](#english)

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

## 維護者：收錄投稿

把 issue 裡「配方」欄位的 JSON 存成 `community/<代號>.json`，加上一行 `"author": "<投稿者的 GitHub 帳號>"`，執行上面的指令，提交所有變動的檔案。投稿者不想署名就不加。issue 裡的「預覽」連結可以直接看到這套風格。

想讓分享連結有自己的預覽圖，再執行 `node tools/thumbs.mjs <代號> --everyday`（需要 Playwright）和一次 `node tools/build.mjs`。

收錄後回覆投稿者：

```markdown
謝謝投稿，已經收錄了！這是你的頁面，最下面有可以放在個人頁或 README 的徽章：
https://seafoamhare.github.io/diagram-style-gallery/styles/<代號>.html
```

## 改程式

- 網站不用打包，也沒有執行期依賴，直接開啟 `index.html` 必須能用。
- 介面文字以中文寫在程式裡，英文加在 `i18n.js`。
- `draw.js`、`flow-layout.js`、`other-diagrams.js`、`templates.js` 由網頁和 `tools/draw.mjs` 共用，`home-parts.js`、`samples.js` 由網頁和 `tools/build.mjs` 共用，都不能用到 DOM。
- `index.html` 裡 `<!-- build:… -->` 之間的內容是產生的，請改 `home-parts.js`。
- 說明頁寫在 `tools/guide-pages.mjs`，中英文都要有。
- 範本寫在 `samples.js`，它的獨立頁寫在 `tools/template-pages.mjs`，中英文都要有。新增範本，或改了範本的文字或頁面標題，先執行 `node tools/thumbs.mjs --templates` 重拍預覽圖（需要 Playwright）。
- 搜尋用詞和用途寫在 `i18n/search.json`。以上改完都要執行 `node tools/build.mjs`。
- `share.js` 的 `LINK_KEYS` 只能在最後面加新欄位，改順序會讓舊的分享連結失效。
- 送出前執行：

```bash
node --test "tests/*.test.mjs"
```

```bash
node tools/build.mjs --check
```

改了畫面或操作，再跑瀏覽器測試（約半分鐘，第一次要先安裝，需要 Python 3）：

```bash
npm install --no-save playwright@1.63.0 && npx playwright install chromium
```

```bash
npx playwright test -c tests/browser
```

測試在 `tests/browser/`，按使用情境分檔。GitHub 會在每個 PR 自動跑全部檢查。

改了 `specimens/` 之後，用 `node tools/thumbs.mjs <代號>` 重拍縮圖（需要 Playwright，說明在檔案開頭）。改了畫圖的方式（例如 `templates.js`），用 `node tools/thumbs.mjs --everyday` 重拍圖鑑首頁的圖。

---

## English

### Submit a style (no code)

1. Open [Make my diagram](https://seafoamhare.github.io/diagram-style-gallery/en/#composer) and change a style. Materials are under "Advanced settings".
2. If "Some text is hard to read" appears below the picture, press it to fix the contrast.
3. Choose "Submit to gallery" under "More", give it a name and one sentence about what inspired it, then submit the issue on GitHub. Without a GitHub account, the same window copies a link to your style that anyone can use.

We accept styles that look clearly different from the existing ones, name their inspiration, and keep all text at a contrast of 4.5:1 or more. Submissions are released under the MIT licence.

You can also open a PR: save the recipe as `community/<id>.json` (see [`community/_template.json`](community/_template.json); get `recipe` from "Copy JSON" under "Advanced settings"), then run `node tools/build.mjs`. It checks the fields and contrast, updates `catalog.js` and writes a page for the style.

Maintainers: save the JSON from the issue as `community/<id>.json`, add `"author"` with the submitter's GitHub handle unless they prefer not to be named, run the same command and commit everything that changed. The preview link in the issue shows the style. For a link preview of its own, run `node tools/thumbs.mjs <id> --everyday` and build once more. Then tell the submitter about their page, `styles/<id>.html`, which has a badge at the bottom.

### Change the code

- The site has no build step at runtime and no dependencies. Opening `index.html` directly must keep working.
- Interface text is written in Chinese in the code. Add the English to `i18n.js`.
- The page and `tools/draw.mjs` share `draw.js`, `flow-layout.js`, `other-diagrams.js` and `templates.js`; the page and `tools/build.mjs` share `home-parts.js` and `samples.js`. None of these may touch the DOM.
- What stands between `<!-- build:… -->` marks in `index.html` is generated. Change `home-parts.js` instead.
- The guides are written in `tools/guide-pages.mjs`, in two languages.
- Templates live in `samples.js` and their own pages in `tools/template-pages.mjs`, both in two languages. After adding one, or changing its text or heading, run `node tools/thumbs.mjs --templates` to redraw the link previews (needs Playwright).
- Search words and uses live in `i18n/search.json`. Run `node tools/build.mjs` after any of these.
- `LINK_KEYS` in `share.js` is append-only. Reordering it breaks links people have already shared.
- Before you send a PR, run `node --test "tests/*.test.mjs"` and `node tools/build.mjs --check`.
- If you changed the page, also run the browser tests (half a minute, needs Python 3): `npm install --no-save playwright@1.63.0 && npx playwright install chromium` once, then `npx playwright test -c tests/browser`. GitHub runs everything on each PR.
- After changing `specimens/`, retake thumbnails with `node tools/thumbs.mjs <id>` (needs Playwright; see the top of the file). After changing how pictures are drawn, run `node tools/thumbs.mjs --everyday`.
