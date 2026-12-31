# content

[中文](#內容)

What the site and the command draw with. Written by hand, one place for each fact, and no code.

| File | What it holds |
|---|---|
| `gallery.json` | the order of styles, templates and guides, the categories, the names of the four sample diagrams, and whose work the styles are adapted from |
| `styles/<id>/style.json` | a style: its texts in both languages, its colours, and its `recipe`, the settings it is drawn with |
| `base-recipe.json` | the settings that complete a `recipe` with gaps, such as one from an old link. Changing it changes pictures that people have shared |
| `style.schema.json` | what a `style.json` may hold, as [JSON Schema](https://json-schema.org). `colour.schema.json` is the form of a colour |
| `recipe/<part>/` | what a `recipe` may hold, one folder for each part of the picture: `schema.json` has its fields and limits, and `<field>.json` the options of a field with their names in both languages. `menu` is a shorter name for the menu of the site, and `look` what a glass starts with |
| `maker/<part>.json` | the colours and sizes that the site suggests for that part, under the same name as in `recipe/`. `menuGroups` sorts the edges and fills of a node into named groups in its panel |
| `maker/tone.json`, `maker/shuffle.json` | what changes along when the wall turns light or dark, and what a shuffle may draw. Write a choice twice to draw it more often |
| `decorations.json` | the names of the decorations, which are chosen for a picture and are not part of a style |
| `papers.json` | the page shapes, such as a 16:9 slide: their sides, least width and names. `print` is the width in points of one that is printed, and `media` when to warn that its words are too small. Their ids are in links that people have shared |
| `styles/<id>/specimens/` | the sample diagrams of the style |
| `styles/<id>/story.json` | optional: why the style looks the way it does, one paragraph in each item, and the sources of its facts, shown on its page |
| `templates/<id>.json` | a flowchart template: the steps, the text of its page and a second version |
| `guides/<id>.json` | a guide. `workflow.yml` is the GitHub workflow that a guide shows |
| `community/<id>.json` | a style that someone submitted |
| `search.json` | which styles suit a use or a mood, best first |
| `example.json` | the process that every style is shown with. `decorations` puts other decorations on it for some styles, by the Chinese name of the step; the English step in the same place gets the same one |
| `i18n/pages.json` | the texts of the pages in both languages. Those of the home page are also shown when it is shared. `card` is the text of a share picture, where a line break starts a new line, and `tags` are the short labels under it. `{0}` is filled in, such as the number of styles, and `{0-3}` is that number less 3 |
| `i18n/errors.json` | why a text cannot be drawn, in both languages, by the code that `core/parse/` gives. `{0}` is the part of the text in question |
| `i18n/*.en.json` | English for the interface and for the sample diagrams, by the Chinese text |

- To add a style, make its folder and put its id in `gallery.json`. If it suits a use or a mood, add it to `search.json`.
- To remove a style, delete its folder and its line in `gallery.json`. `npm test` lists every file that still names it.
- To find a setting of a style, look for the file or field with its name: `"nodeStyle": "shelf"` is in `recipe/node/nodeStyle.json`.
- To add an option to a `recipe`, put it in the file of its field, run `npm run generate` and draw it in `core/draw/`. The menus of the site list it by themselves, except that an edge or a fill of a node also goes into a group of `menuGroups` in `maker/node.json`. A wall or a glass also needs a preview in `site/src/css/home/materials.css`. A shuffle only draws what is in `maker/shuffle.json`.
- A text of several lines is a list with one line in each item.
- A style without a `recipe` is only shown and cannot be drawn in.
- `cssVars` is only there when it differs from the four colours in the `recipe`.
- The prompt for AI, the list of diagrams and the totals are not here, because they follow from the rest.

`npm test` checks all of this.

## Settings

[`config.json`](../config.json) in the main folder holds choices, not content. Every one of them may be left out.

| Setting | What it chooses | Without it |
|---|---|---|
| `defaultStyle` | the style used when none is given, in the command and on the site | the first style |
| `home.styles` | the styles to try on the home page, the first one shown at the start | the first 5 |
| `home.templates` | the templates on the home page | the first 6 |
| `home.kinds` | the template shown as the example of `architecture`, `sequence` and `state` when that kind is chosen on the home page. A flowchart uses `example.json`. `npm test` checks that each is written as its kind | no button for that kind |
| `gallery.cardsAtATime` | how many style cards the home page shows at first, and how many more each press of the button below them adds | all of them |
| `gallery.mix` | which category has its turn when styles of all categories are listed. Write one twice to show it more often | each has one turn |
| `gallery.boards` | the style cards on the home page mounted on corrugated board, with a kraft paper mat and a BOARD tag numbered in this order | none |
| `gallery.kraft` | the style cards on the home page with a kraft paper mat behind the picture | none |
| `gallery.tape` | the style cards on the home page with a strip of paper tape on top | none |
| `shareCard.styles` | the 4 styles in the picture that a shared link shows: the left column from the bottom up, then the right one. The first draws the everyday flowchart, the others the templates of `shareCard.templates` | the first 4 |
| `shareCard.dark` | the same for the dark version of that picture, which the READMEs show in dark mode | the first 4 dark ones |
| `shareCard.templates` | the 3 templates on the second to fourth card of that picture, in the same order | the everyday flowchart |

- "The first" takes one from each category or group in turn, so that they are not all alike.
- When a style or template is removed, another takes its place. `npm test` mentions an id that is gone, but does not fail.
- After a change to `shareCard.styles`, `shareCard.dark`, `shareCard.templates` or to `home.card` in `i18n/pages.json`, take the share picture again: `node scripts/thumbs.js --everyday`.

## 內容

網站和指令要用的內容。全部手寫，每件事只寫在一個地方，不放程式。

| 檔案 | 放什麼 |
|---|---|
| `gallery.json` | 風格、範本、教學的順序，分類，四種樣本圖的名稱，以及改作風格的來源 |
| `styles/<代號>/style.json` | 一套風格：中英文說明、顏色，以及畫圖用的設定 `recipe` |
| `base-recipe.json` | 用來補齊 `recipe` 缺少的設定，例如舊連結。改了它，別人分享過的圖就會變樣 |
| `style.schema.json` | `style.json` 可以寫什麼，用 [JSON Schema](https://json-schema.org) 表示。`colour.schema.json` 是顏色的格式 |
| `recipe/<部位>/` | `recipe` 可以寫什麼，圖上的每個部位一個資料夾：`schema.json` 是欄位和上下限，`<欄位>.json` 是該欄位的選項和中英文名稱。`menu` 是網站選單用的短名稱，`look` 是選了這種玻璃時的預設外觀 |
| `maker/<部位>.json` | 網站為這個部位建議的顏色和尺寸，檔名和 `recipe/` 的資料夾相同。`menuGroups` 把節點的邊框和底色分成有名稱的幾組，顯示在設定面板裡 |
| `maker/tone.json`、`maker/shuffle.json` | 牆面換成淺色或深色時要跟著換的顏色，以及「混搭」可以抽到的選項。同一個選項寫兩次，抽到的機會就比較高 |
| `decorations.json` | 裝飾的名稱。裝飾是每張圖各自選的，不屬於風格 |
| `papers.json` | 版面，例如 16:9 簡報：長寬比例、最窄寬度和名稱。`print` 是印出來的版面寬幾點，`media` 是字小到多少要提醒。代號寫在別人分享過的連結裡 |
| `styles/<代號>/specimens/` | 這套風格的樣本圖 |
| `styles/<代號>/story.json` | 選填：這套風格的設計理念，一項一段，加上背景資料的來源，顯示在它的頁面上 |
| `templates/<代號>.json` | 一份流程圖範本：步驟、頁面文字和另一個版本 |
| `guides/<代號>.json` | 一篇教學。`workflow.yml` 是教學裡示範的 GitHub 流程 |
| `community/<代號>.json` | 別人投稿的風格 |
| `search.json` | 哪些風格適合某種用途或氣氛，最適合的排最前面 |
| `example.json` | 每套風格都用來展示的那個流程。`decorations` 讓某些風格在這張圖上放別的裝飾，用步驟的中文名稱寫；英文圖上同一個位置的步驟也放同一個 |
| `i18n/pages.json` | 各頁的中英文文字。首頁的標題和說明也用在分享資訊。`card` 是分享預覽圖上的文字，換行就是圖上的換行，`tags` 是下面的小標籤。`{0}` 會自動填入，例如風格的數量；`{0-3}` 是這個數字減 3 |
| `i18n/errors.json` | 文字畫不出來的原因，中英文都有，用 `core/parse/` 回報的代號對照。`{0}` 是出問題的那段文字 |
| `i18n/*.en.json` | 介面和樣本圖的英文，用中文原文對照 |

- 新增風格時，建立它的資料夾，再把代號加進 `gallery.json`。適合某種用途或氣氛的話，也加進 `search.json`。
- 移除風格時，刪掉它的資料夾和 `gallery.json` 裡的那一行。`npm test` 會列出還寫著它的所有檔案。
- 要找風格的某個設定，就找同名的檔案或欄位：`"nodeStyle": "shelf"` 在 `recipe/node/nodeStyle.json`。
- 為 `recipe` 新增選項時，先寫進該欄位的檔案，執行 `npm run generate`，再到 `core/draw/` 寫畫法。網站的選單會自動列出它，只有節點的邊框和底色還要加進 `maker/node.json` 的 `menuGroups` 裡的一組。牆面和玻璃還要在 `site/src/css/home/materials.css` 加上預覽圖樣。「混搭」只會抽到 `maker/shuffle.json` 裡的選項。
- 多行文字寫成清單，一項一行。
- 沒有 `recipe` 的風格只供展示，不能拿來畫圖。
- `cssVars` 只有在和 `recipe` 的四個顏色不同時才寫。
- 給 AI 的說明、圖的清單和總數不寫在這裡，因為都能從其他內容得出。

以上都由 `npm test` 檢查。

### 設定

最外層的 [`config.json`](../config.json) 放的是挑選結果，不是內容。每一項都可以不寫。

| 設定 | 選什麼 | 不寫的話 |
|---|---|---|
| `defaultStyle` | 沒有指定風格時用哪一套，指令和網站共用 | 第一套 |
| `home.styles` | 首頁可以試的風格，第一套就是一開始顯示的 | 前 5 套 |
| `home.templates` | 首頁列出的範本 | 前 6 份 |
| `home.kinds` | 首頁選了架構圖（`architecture`）、時序圖（`sequence`）或狀態圖（`state`）時，當範例的範本。流程圖用 `example.json`。`npm test` 會檢查每一份都是那種圖的寫法 | 沒有那種圖的按鈕 |
| `gallery.cardsAtATime` | 首頁的風格卡片一開始放幾張，底下的按鈕每按一次再多放幾張 | 全部 |
| `gallery.mix` | 一起列出所有分類的風格時，各分類輪流的順序。寫兩次就會出現得比較頻繁 | 每類輪一次 |
| `gallery.boards` | 首頁哪些風格卡片裱在瓦楞紙板上，圖底下墊牛皮紙，並照這個順序標上 BOARD 編號 | 沒有 |
| `gallery.kraft` | 首頁哪些風格卡片的圖底下墊一張牛皮紙 | 沒有 |
| `gallery.tape` | 首頁哪些風格卡片上面貼一段紙膠帶 | 沒有 |
| `shareCard.styles` | 分享連結時顯示的圖片要放哪 4 套風格：先排左欄，由下往上，再排右欄。第一張畫日常流程圖，其他張畫 `shareCard.templates` 的範本 | 前 4 套 |
| `shareCard.dark` | 那張圖的深色版，規則相同，README 在深色模式下會顯示它 | 前 4 套深色的 |
| `shareCard.templates` | 那張圖第二到第四張卡片畫哪 3 份範本，順序同上 | 日常流程圖 |

- 「前幾個」是從各分類輪流取，所以不會都是同一類。
- 移除風格或範本後，會由其他的補上。`npm test` 會提醒哪個代號已經不存在，但不會失敗。
- 改了 `shareCard.styles`、`shareCard.dark`、`shareCard.templates` 或 `i18n/pages.json` 的 `home.card` 後，要重拍分享預覽圖：`node scripts/thumbs.js --everyday`。
