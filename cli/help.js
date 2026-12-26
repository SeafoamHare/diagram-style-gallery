import { PAPERS } from "../core/paper.js";
import { COMMAND } from "../core/project.js";
import { say } from "./language.js";
import { DEFAULT_STYLE } from "./styles.js";

export const HELP = say(`用法：${COMMAND} <檔案或資料夾…> [選項]

  把 Mermaid 流程圖、時序圖、狀態圖（.mmd、.mermaid）或純文字步驟（.txt）畫成 SVG，放在原始檔旁邊。
  指定 .md 檔時，裡面每一段 \`\`\`mermaid 各畫成一張：README.md 會產生 README-1.svg、README-2.svg。
  資料夾會連同子資料夾一起找 .mmd 和 .mermaid。用 - 代表從標準輸入讀取，SVG 會寫到標準輸出。

  -s, --style <風格>   風格代號（預設 ${DEFAULT_STYLE}）、網站複製出來的配方檔 .json，或網站的分享連結
  -d, --dark <風格>    另外用這套深色風格畫一份 <檔名>-dark.svg，並列出隨讀者明暗模式切換的 HTML
  -c, --color <色碼>   換成你的主色，例如 00857c
  -p, --page <版面>    排成一頁的形狀，太長會自動折成幾欄：${Object.keys(PAPERS).join("、")}
  -o, --out <資料夾>   SVG 改放到這個資料夾
      --link           一併列出可在網站上手動調整的連結（圖的內容就在連結裡）
      --write          只用在 .md：把每段 \`\`\`mermaid 換成畫好的圖，原始碼收在圖的下面，點圖可以打開來改。
                       之後改了原始碼，再執行一次就會更新，圖的檔名不會變
      --check          不寫檔，只檢查 SVG 是不是最新的（加上 --write 時也檢查 .md）
      --json           用 JSON 回報結果
      --list           列出所有風格
  -h, --help           顯示這份說明

  結束代碼：0 成功，1 有圖畫不出來或不是最新，2 指令寫錯`, `Usage: ${COMMAND} <files or folders...> [options]

  Draws Mermaid flowcharts, sequence and state diagrams (.mmd, .mermaid) and plain steps (.txt) as SVG
  files next to their sources. In a .md file named directly, every \`\`\`mermaid block becomes a picture:
  README.md gives README-1.svg, README-2.svg and so on. Folders are searched for .mmd and .mermaid
  files, subfolders included. Use - to read from standard input and write the SVG to standard output.

  -s, --style <style>  a style id (default ${DEFAULT_STYLE}), a recipe .json copied from the site, or a share link
  -d, --dark <style>   also draw <name>-dark.svg in this style, and print the HTML that shows
                       each reader the one for their light or dark mode
  -c, --color <hex>    your main colour, such as 00857c
  -p, --page <shape>   fill a page of this shape, folding long diagrams into columns:
                       ${Object.keys(PAPERS).join(", ")}
  -o, --out <folder>   put the SVG files in this folder instead
      --link           also print links for changing each diagram by hand (the link contains the diagram)
      --write          for .md files: put each picture where its \`\`\`mermaid block is and fold the source away
                       under it. The picture links to a copy the reader can change. Run it again after
                       changing a source; file names stay the same
      --check          write nothing, only check that the SVG files are up to date (with --write, the .md too)
      --json           report as JSON
      --list           list all styles
  -h, --help           show this text

  Exit code: 0 done, 1 a diagram failed or is out of date, 2 wrong usage`);
