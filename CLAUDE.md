# CLAUDE.md

用文字和一套風格畫出圖表。`core/` 畫圖，`cli/` 是指令，`site/` 是網站，`content/` 是資料。各資料夾的 README 說明裡面放什麼。

## 指令

- `npm test`：單元測試
- `npm run test:contract`：和舊版的輸出比對
- `npm run generate`：從 `content/` 的資料重寫 `core/style/generated.js` 和 `core/paper.js`，再把指令打包成 skill 裡的 `skills/styled-diagrams/scripts/draw.mjs`。這三個檔案不要手改。資料、`core/` 或 `cli/` 改了卻沒重跑，`npm test` 會提醒。
- `npm run check --prefix site`、`npm run build --prefix site`
- `npm test --prefix site -- --trace off`：瀏覽器測試。不要和 `npm test` 同時跑，`flow.test.js` 的計時測試會逾時。

## 原則

- 每件事只寫一次。資料放在 `content/` 的 JSON，程式只放邏輯。加資料前，先找找看是不是已經寫在別處。
- `core/` 不讀檔、不 import JSON、沒有相依套件。它要的資料由 `npm run generate` 寫成 JS，或由呼叫的程式傳入。
- 看得到的文字都要有中英文。資料裡的文字，同一筆寫 `zh` 和 `en`。介面上的中文寫在頁面裡，英文寫在 `content/i18n/interface.en.json`，用中文原句對照。
- 刪掉或改名風格代號、版面代號，別人分享過的連結就會壞掉，這屬於不相容的改動。

## 不能改變的東西

- 重構不能改變任何看得到的文字和圖。`tests/contract/*.json` 記錄的是舊版的輸出，不要為了讓測試通過而改它。圖或文字需要改變時，先問使用者，並寫在 PR 說明裡。
- 改了網站，就拿 `main` 建出的網站逐頁比對。中英文都要看，切換語言之後也要看。

## 規範

commit、註解和版本號的規則寫在 CONTRIBUTING.md，commit 前先讀。
