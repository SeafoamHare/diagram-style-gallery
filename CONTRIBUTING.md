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
- 不要寫任何註解。用命名表達意思，為什麼這樣改寫在 commit 內文。授權聲明和 `<!-- build:… -->` 這類程式會讀取的標記不算註解，必須保留。
- 介面文字以中文寫在程式裡，英文加在 `i18n.js`。
- `draw.js`、`flow-layout.js`、`other-diagrams.js`、`templates.js` 由網頁和 `tools/draw.mjs` 共用，`home-parts.js`、`samples.js` 由網頁和 `tools/build.mjs` 共用，都不能用到 DOM。
- `index.html` 裡 `<!-- build:… -->` 之間的內容是產生的，請改 `home-parts.js`。
- 說明頁寫在 `tools/guide-pages.mjs`。
- 範本寫在 `samples.js`，它的獨立頁寫在 `tools/template-pages.mjs`。
- 搜尋用詞和用途寫在 `i18n/search.json`。
- `share.js` 的 `LINK_KEYS` 只能在最後面加新欄位，改順序會讓舊的分享連結失效。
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

測試在 `tests/browser/`，按使用情境分檔。

## 不能弄壞的東西

合併進 `main` 就會上線，README 教人用的指令和 GitHub Action 也直接取自 `main`。下面這些已經寫在別人的連結、README 和程式裡。

**永遠要能用：**

- 分享連結，也就是 `#r/…`、`#draw/<風格代號>/…` 和網站上其他 `#` 開頭的網址。
- 風格代號和範本代號。不改名、不移除，也不拿給另一套用。
- 公開的頁面和文件：`styles/`、`templates/`、`guides/`、`en/`、`profiles/*.md`、`llms.txt`。
- `assets/badge.svg`，投稿者的 README 會引用它。

**可以改，但要寫在 PR 的「合併前請留意」：** 指令的選項、結束代碼、`--json` 的欄位、`action.yml` 的輸入欄位，以及同一份原始檔畫出來的樣子。

**不保證：** `thumbs/` 裡的圖檔網址，以及程式內部的函式。

## 分支

`main` 是唯一長期存在的分支。其他分支都從最新的 `main` 開，PR 合併後就刪除。還有要改的，再開新分支和新 PR，推到舊分支的 commit 不會進 `main`。

名稱用 `<類型>/<英文主題>`，全部小寫，用連字號連接：

| 類型 | 用途 | 例子 |
|---|---|---|
| `feat/` | 新功能 | `feat/er-diagram` |
| `fix/` | 修正 | `fix/share-link` |
| `gallery/` | 新增或修改圖鑑裡的風格 | `gallery/ukiyo-e` |
| `docs/` | 文件 | `docs/branch-rules` |
| `chore/` | CI、工具、設定 | `chore/deploy-after-tests` |

不用 `style/`，因為在這裡會和視覺風格混淆。工具自動取的名稱（例如 `claude/…`）可以不改。

## PR 與 commit

**合併的條件**，GitHub 會強制執行，維護者也沒有例外：

- `main` 只透過 PR 更新，一律用 squash，所以一個 PR 在 `main` 上就是一個 commit。
- `check` 和 `browser` 兩項檢查都通過，分支跟上最新的 `main`，留言都已解決。
- 緊急修正也走 PR。只有檢查本身壞掉時，維護者才能暫時停用規則，修好就開回來。

**一個 PR 只做一件事：**

- 標題要用「和」或逗號才寫得完，就拆成幾個 PR。
- 手寫的改動以 500 行為參考上限，不含產生檔和圖片。超過就在說明裡寫為什麼不能拆。

**標題和 commit：**

- 動詞開頭，65 個字元以內，寫使用者會感受到的改變，例如 `Split longer English step names like Chinese ones`。不加 `feat:` 這類前綴。
- PR 標題會成為 `main` 上的 commit 標題，PR 裡的 commit 訊息會成為它的內文。內文寫為什麼要改，不要留下 `fix typo` 這類訊息。
- 有 AI 參與的 commit，保留 `Co-Authored-By`。

**流程：**

1. 先開草稿 PR，照範本寫說明。
2. 檢查都做完，再改成可以合併。
3. 維護者看過標題、「合併前請留意」和畫面後合併。這裡不要求另一個人核准，所以按下合併就代表審查通過。

## 產生檔與圖片

- 不要手改產生檔，清單在 `.gitattributes`。改來源，再執行 `node tools/build.mjs`，把結果一起提交。
- GitHub 會依這份清單在 PR 裡收合產生的頁面。`tools/build.mjs` 開始產生新的檔案時，也要加進去。
- 圖檔用 WebP，只有分享預覽圖和給人下載的圖用 PNG 或 JPG。新增的圖單檔不超過 500 KB。
- 圖檔會永久留在 git 歷史裡，所以只重拍有變的，不要順手全部重拍。

下面這些改動要先重拍圖片，再執行 `node tools/build.mjs`。重拍需要 Playwright，安裝方式和瀏覽器測試相同。

| 改了什麼 | 重拍的指令 |
|---|---|
| `specimens/` 裡的標本 | `node tools/thumbs.mjs <代號>` |
| 畫圖的方式，例如 `templates.js` | `node tools/thumbs.mjs --everyday` |
| 新增範本，或改了範本的文字或頁面標題 | `node tools/thumbs.mjs --templates` |

## 語言

- 英文：分支名稱、PR 標題、commit。
- 中英文都要，而且在同一個 PR 更新：介面文字、頁面（包括範本和說明頁）、README、這份文件。
- 都可以：PR 說明、issue、留言。

## 用到別人的作品

只取靈感的，在風格的 `inspiration` 寫出來源就好。沿用了別人的程式、版面或整組配色，就算改作，要在同一個 PR 裡：

1. 在 `catalog.json` 的 `sources` 登記來源，並在風格的 `basedOn` 寫上它的名稱。
2. 把授權全文放進 `LICENSES/`。
3. 在每張標本裡保留版權聲明。`node tools/build.mjs --check` 會檢查這一項。
4. 更新 README 最下面的來源說明。

查不到授權，或授權不允許以 MIT 再散布的，不收。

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
- Do not write any comments. Let names carry the meaning, and say why in the commit message. Licence notices and marks that a program reads, such as `<!-- build:… -->`, are not comments and must stay.
- Interface text is written in Chinese in the code. Add the English to `i18n.js`.
- The page and `tools/draw.mjs` share `draw.js`, `flow-layout.js`, `other-diagrams.js` and `templates.js`; the page and `tools/build.mjs` share `home-parts.js` and `samples.js`. None of these may touch the DOM.
- What stands between `<!-- build:… -->` marks in `index.html` is generated. Change `home-parts.js` instead.
- The guides are written in `tools/guide-pages.mjs`.
- Templates live in `samples.js` and their own pages in `tools/template-pages.mjs`.
- Search words and uses live in `i18n/search.json`.
- `LINK_KEYS` in `share.js` is append-only. Reordering it breaks links people have already shared.
- Before you send a PR, run `node --test "tests/*.test.mjs"` and `node tools/build.mjs --check`.
- If you changed the page or the command, also run the browser tests (half a minute, needs Python 3): `npm install --no-save playwright@1.63.0 && npx playwright install chromium` once, then `npx playwright test -c tests/browser`.

### What must not break

Merging into `main` publishes the site, and the command and the GitHub Action in the README run from `main` too. These are already in other people's links, READMEs and scripts.

**Must always work:**

- Share links: `#r/…`, `#draw/<style id>/…` and every other address on the site that starts with `#`.
- Style ids and template ids. Do not rename or remove one, or give it to another style.
- Public pages and documents: `styles/`, `templates/`, `guides/`, `en/`, `profiles/*.md`, `llms.txt`.
- `assets/badge.svg`, which submitters show in their READMEs.

**May change, if the PR says so under "Before merging":** the command's options, exit codes and `--json` fields, the inputs of `action.yml`, and how the same source is drawn.

**Not promised:** the addresses of pictures in `thumbs/`, and functions inside the code.

### Branches

`main` is the only branch that stays. Start every other branch from the latest `main` and delete it once its PR is merged. For anything more, open a new branch and a new PR: commits pushed to the old branch never reach `main`.

Name a branch `<type>/<topic>`, in lower case with hyphens:

| Type | For | Example |
|---|---|---|
| `feat/` | new features | `feat/er-diagram` |
| `fix/` | fixes | `fix/share-link` |
| `gallery/` | adding or changing a style in the gallery | `gallery/ukiyo-e` |
| `docs/` | documents | `docs/branch-rules` |
| `chore/` | CI, tools, settings | `chore/deploy-after-tests` |

There is no `style/`, because here it would be mistaken for a visual style. Names that a tool made up, such as `claude/…`, may stay.

### PRs and commits

**What a merge needs.** GitHub enforces this, for maintainers too:

- `main` changes only through PRs, and they are always squashed, so one PR is one commit on `main`.
- Both checks, `check` and `browser`, pass, the branch is up to date with `main`, and every conversation is resolved.
- Urgent fixes go through a PR as well. Only when the checks themselves are broken may a maintainer turn the rules off, and back on once they are fixed.

**One PR does one thing:**

- If the title needs an "and" or a comma to cover everything, split the PR.
- Aim for at most 500 lines written by hand, not counting generated files and pictures. If there are more, say in the description why it cannot be split.

**Titles and commits:**

- Start with a verb, stay within 65 characters and say what changes for the user, such as `Split longer English step names like Chinese ones`. Do not add a prefix like `feat:`.
- The PR title becomes the title of the commit on `main`, and the commit messages in the PR become its text. Say why the change is needed, and leave no messages like `fix typo`.
- Keep `Co-Authored-By` on commits that an AI helped with.

**Steps:**

1. Open a draft PR and fill in the template.
2. Mark it ready once every check is done.
3. A maintainer reads the title and "Before merging", looks at the result, and merges. No second person has to approve, so merging means the review is done.

### Generated files and pictures

- Do not edit generated files; `.gitattributes` lists them. Change the source, run `node tools/build.mjs` and commit the result with it.
- GitHub uses that list to fold generated pages in PRs. When `tools/build.mjs` starts to write a new file, add it there.
- Pictures are WebP. Only link previews and pictures offered for download are PNG or JPG. No new file is larger than 500 KB.
- Pictures stay in the git history for good, so retake only those that changed.

After these changes, retake the pictures first and then run `node tools/build.mjs`. This needs Playwright, installed as for the browser tests.

| What changed | Command |
|---|---|
| a specimen in `specimens/` | `node tools/thumbs.mjs <id>` |
| how pictures are drawn, such as `templates.js` | `node tools/thumbs.mjs --everyday` |
| a new template, or the text or heading of one | `node tools/thumbs.mjs --templates` |

### Languages

- English: branch names, PR titles, commits.
- Both English and Chinese, updated in the same PR: interface text, pages (templates and guides included), the README, this document.
- Either: PR descriptions, issues, comments.

### Using other people's work

If a style is only inspired by something, name it in `inspiration`. If it reuses someone's code, layout or whole palette, it is an adaptation, and the same PR must:

1. List the source under `sources` in `catalog.json`, and put its name in the style's `basedOn`.
2. Add the full licence to `LICENSES/`.
3. Keep the copyright notice in every specimen. `node tools/build.mjs --check` checks this.
4. Update the credits at the end of the README.

We do not accept work whose licence is unknown or does not allow release under MIT.
