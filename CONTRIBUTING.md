# 參與貢獻 Contributing

[English below](#english)

## 投稿一套風格（不用寫程式）

1. 在[材質工坊](https://seafoamhare.github.io/diagram-style-gallery/#composer)調出你的風格。
2. 確認右上角的 WCAG 標記是綠色。橘色時點一下就會自動修正對比度。
3. 按「投稿到圖鑑」，填名稱、靈感與 GitHub 帳號，再到 GitHub 按送出。

收錄標準：和現有風格看得出差別、靈感說得出來源、所有文字對比度至少 4.5:1。投稿以 MIT 授權收錄。

想直接發 PR 也可以：把配方存成 `community/<代號>.json`（格式見 [`community/_template.json`](community/_template.json)，`recipe` 的內容用工坊的「複製 JSON」取得），再執行：

```bash
node tools/build.mjs
```

它會檢查欄位與對比度，並更新 `catalog.js`。

## 維護者：收錄投稿

把 issue 裡「配方」欄位的 JSON 存成 `community/<代號>.json`，執行上面的指令，提交兩個檔案。

## 改程式

- 網站不用打包，也沒有執行期依賴，直接開啟 `index.html` 必須能用。
- 介面文字以中文寫在程式裡，英文加在 `i18n.js`。
- `share.js` 的 `LINK_KEYS` 只能在最後面加新欄位，改順序會讓舊的分享連結失效。
- 送出前執行：

```bash
node --test "tests/*.test.mjs"
```

```bash
node tools/build.mjs --check
```

改了 `specimens/` 之後，用 `node tools/thumbs.mjs <代號>` 重拍縮圖（需要 Playwright，說明在檔案開頭）。

---

## English

### Submit a style (no code)

1. Make your style in the [Composer](https://seafoamhare.github.io/diagram-style-gallery/?lang=en#composer).
2. Check that the WCAG badge at the top right is green. If it is orange, press it to fix the contrast.
3. Press "Submit to gallery", add a name, the inspiration and your GitHub handle, then submit the issue on GitHub.

We accept styles that look clearly different from the existing ones, name their inspiration, and keep all text at a contrast of 4.5:1 or more. Submissions are released under the MIT licence.

You can also open a PR: save the recipe as `community/<id>.json` (see [`community/_template.json`](community/_template.json); get `recipe` from "Copy JSON" in the Composer), then run `node tools/build.mjs`. It checks the fields and contrast and updates `catalog.js`.

### Change the code

- The site has no build step at runtime and no dependencies. Opening `index.html` directly must keep working.
- Interface text is written in Chinese in the code. Add the English to `i18n.js`.
- `LINK_KEYS` in `share.js` is append-only. Reordering it breaks links people have already shared.
- Before you send a PR, run `node --test "tests/*.test.mjs"` and `node tools/build.mjs --check`.
- After changing `specimens/`, retake thumbnails with `node tools/thumbs.mjs <id>` (needs Playwright; see the top of the file).
