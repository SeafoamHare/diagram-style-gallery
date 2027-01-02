# cli

[中文](#指令)

The command. It reads files and options, asks `core/` for the picture and writes the SVG. It may use `core/`, `content/`, `config.json` and Node's own modules, and nothing else. [`action.yml`](../action.yml) runs the same command on GitHub.

| File | What it does |
|---|---|
| `index.js` | starts the command and sets the exit code |
| `run.js` | the order of work, from options to report |
| `options.js`, `help.js` | the options, and the text of `--help` |
| `styles.js` | finds a style by id, recipe file or share link, and changes its main colour |
| `sources.js` | finds the diagrams in files, folders and documents |
| `picture.js` | draws one diagram and writes it, unless the file there is someone else's |
| `document.js` | puts pictures into a `.md` file |
| `report.js` | says what happened |
| `language.js`, `content.js` | texts in Chinese or English, and parsing the JSON of `content/` and `config.json` |
| `files.js` | the only file that reads the files of `content/` and `config.json` |

- When you add an option, put it in `options.js` and in both languages of `help.js`. If the action needs it too, add an input to `action.yml`.
- `files` in `package.json` lists what `npx` installs. When the command reads another file in `content/`, add it there.
- `npm run generate` packs the command and those files of `content/` into `skills/styled-diagrams/scripts/draw.mjs`, so the skill draws without a network. In the packed file, `files.js` is replaced by the files themselves. It can pack only `import { … } from "…"`, `export { … }`, and `export` before a `function`, `class` or `const`; `npm test` says so when something else is used.

## 指令

讀檔案和選項，請 `core/` 畫圖，再寫出 SVG。只能使用 `core/`、`content/`、`config.json` 和 Node 內建模組。GitHub 上的 [`action.yml`](../action.yml) 執行的也是這個指令。

| 檔案 | 做什麼 |
|---|---|
| `index.js` | 啟動指令，設定結束代碼 |
| `run.js` | 從讀選項到回報結果的執行順序 |
| `options.js`、`help.js` | 所有選項，以及 `--help` 的文字 |
| `styles.js` | 用代號、配方檔或分享連結找風格，並換成指定的主色 |
| `sources.js` | 從檔案、資料夾和文件裡找出圖的原始碼 |
| `picture.js` | 畫一張圖並寫入檔案，但不覆蓋別人的檔案 |
| `document.js` | 把圖放進 `.md` 檔 |
| `report.js` | 回報結果 |
| `language.js`、`content.js` | 中英文文字，以及解析 `content/` 和 `config.json` 的 JSON |
| `files.js` | 唯一讀取 `content/` 和 `config.json` 檔案的地方 |

- 新增選項時，寫進 `options.js` 和 `help.js` 的中英文說明。如果 Action 也要用，再到 `action.yml` 加一個輸入。
- `package.json` 的 `files` 列出 `npx` 會安裝的檔案。指令要讀 `content/` 的其他檔案時，記得加進去。
- `npm run generate` 會把指令和上面那些 `content/` 檔案打包成 `skills/styled-diagrams/scripts/draw.mjs`，讓 skill 不用連網就能畫圖。打包時，`files.js` 會換成檔案內容本身。打包只認得 `import { … } from "…"`，以及 `export { … }`，和接在 `function`、`class`、`const` 前面的 `export`；用了別的寫法，`npm test` 會提醒。
