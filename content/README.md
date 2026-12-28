# content

[中文](#內容)

What the site and the command draw with. Written by hand, one place for each fact, and no code.

| File | What it holds |
|---|---|
| `gallery.json` | the order of styles, templates and guides, the categories, and whose work the styles are adapted from |
| `styles/<id>/style.json` | a style: its texts in both languages, its colours, and its `recipe`, the settings it is drawn with |
| `style.schema.json` | what a `style.json` may hold, as [JSON Schema](https://json-schema.org). `colour.schema.json` is the form of a colour |
| `recipe/<part>/` | what a `recipe` may hold, one folder for each part of the picture: `schema.json` has its fields and limits, and `<field>.json` the options of a field with their names in both languages. `menu` is a shorter name for the menu of the site, and `look` what a glass starts with |
| `maker/<part>.json` | the colours and sizes that the site suggests for that part, under the same name as in `recipe/` |
| `maker/tone.json`, `maker/shuffle.json` | what changes along when the wall turns light or dark, and what a shuffle may draw. Write a choice twice to draw it more often |
| `decorations.json` | the names of the decorations, which are chosen for a picture and are not part of a style |
| `styles/<id>/specimens/` | the sample diagrams of the style |
| `styles/<id>/story.json` | optional: why the style looks the way it does, one paragraph in each item, and the sources of its facts, shown on its page |
| `templates/<id>.json` | a flowchart template: the steps, the text of its page and a second version |
| `guides/<id>.json` | a guide. `workflow.yml` is the GitHub workflow that a guide shows |
| `community/<id>.json` | a style that someone submitted |
| `search.json` | which styles suit a use or a mood, best first |
| `example.json` | the process that every style is shown with |
| `i18n/` | English for the interface and for the sample diagrams, by the Chinese text |

- To add a style, make its folder and put its id in `gallery.json`. If it suits a use or a mood, add it to `search.json`.
- To find a setting of a style, look for the file or field with its name: `"nodeStyle": "shelf"` is in `recipe/node/nodeStyle.json`.
- To add an option to a `recipe`, put it in the file of its field, run `npm run generate` and draw it in `core/draw/`. The menus of the site list it by themselves. A wall or a glass also needs a preview in `site/src/css/home/materials.css`. A shuffle only draws what is in `maker/shuffle.json`.
- A text of several lines is a list with one line in each item.
- A style without a `recipe` is only shown and cannot be drawn in.
- `cssVars` is only there when it differs from the four colours in the `recipe`.
- The prompt for AI, the list of diagrams and the totals are not here, because they follow from the rest.

`npm test` checks all of this.

## 內容

網站和指令要用的內容。全部手寫，每件事只寫在一個地方，不放程式。

| 檔案 | 放什麼 |
|---|---|
| `gallery.json` | 風格、範本、教學的順序，分類，以及改作風格的來源 |
| `styles/<代號>/style.json` | 一套風格：中英文說明、顏色，以及畫圖用的設定 `recipe` |
| `style.schema.json` | `style.json` 可以寫什麼，用 [JSON Schema](https://json-schema.org) 表示。`colour.schema.json` 是顏色的格式 |
| `recipe/<部位>/` | `recipe` 可以寫什麼，圖上的每個部位一個資料夾：`schema.json` 是欄位和上下限，`<欄位>.json` 是該欄位的選項和中英文名稱。`menu` 是網站選單用的短名稱，`look` 是選了這種玻璃時的預設外觀 |
| `maker/<部位>.json` | 網站為這個部位建議的顏色和尺寸，檔名和 `recipe/` 的資料夾相同 |
| `maker/tone.json`、`maker/shuffle.json` | 牆面換成淺色或深色時要跟著換的顏色，以及「混搭」可以抽到的選項。同一個選項寫兩次，抽到的機會就比較高 |
| `decorations.json` | 裝飾的名稱。裝飾是每張圖各自選的，不屬於風格 |
| `styles/<代號>/specimens/` | 這套風格的樣本圖 |
| `styles/<代號>/story.json` | 選填：這套風格的設計理念，一項一段，加上背景資料的來源，顯示在它的頁面上 |
| `templates/<代號>.json` | 一份流程圖範本：步驟、頁面文字和另一個版本 |
| `guides/<代號>.json` | 一篇教學。`workflow.yml` 是教學裡示範的 GitHub 流程 |
| `community/<代號>.json` | 別人投稿的風格 |
| `search.json` | 哪些風格適合某種用途或氣氛，最適合的排最前面 |
| `example.json` | 每套風格都用來展示的那個流程 |
| `i18n/` | 介面和樣本圖的英文，用中文原文對照 |

- 新增風格時，建立它的資料夾，再把代號加進 `gallery.json`。適合某種用途或氣氛的話，也加進 `search.json`。
- 要找風格的某個設定，就找同名的檔案或欄位：`"nodeStyle": "shelf"` 在 `recipe/node/nodeStyle.json`。
- 為 `recipe` 新增選項時，先寫進該欄位的檔案，執行 `npm run generate`，再到 `core/draw/` 寫畫法。網站的選單會自動列出它。牆面和玻璃還要在 `site/src/css/home/materials.css` 加上預覽圖樣。「混搭」只會抽到 `maker/shuffle.json` 裡的選項。
- 多行文字寫成清單，一項一行。
- 沒有 `recipe` 的風格只供展示，不能拿來畫圖。
- `cssVars` 只有在和 `recipe` 的四個顏色不同時才寫。
- 給 AI 的說明、圖的清單和總數不寫在這裡，因為都能從其他內容得出。

以上都由 `npm test` 檢查。
