<!--
標題會成為 main 上的 commit 標題，格式是 <類型>(<範圍>): <摘要>，用英文。內文中英文都可以。
The title becomes the commit title on main: <type>(<scope>): <summary>, in English. The text can be in English or Chinese.
-->

## 原因 Why

<!-- 解決什麼問題。有相關的 issue 就寫 Closes #編號。 The problem this solves. If there is an issue, write Closes #number. -->

## 改動 What changed

<!-- 使用者或維護者會注意到的不同。畫面或圖有變，請附前後對照。 What users or maintainers will notice. If a page or a picture looks different, show it before and after. -->

## 版本影響 Release

<!-- 只留一項。 Keep one. -->

- 不用發版 No release
- 修正錯誤，原本正確的圖不變 A fix that leaves correct pictures as they were
- 新功能、新風格，或同一份輸入畫出來的圖會變 A new feature or style, or the same input gives a different picture
- 現有用法會壞，標題已加 `!`，做法寫在下面 Existing use breaks: the title has a `!`, and what to do instead is below

## 檢查 Checks

<!-- 不適用的刪掉。沒跑的留空，並說明原因。 Delete what does not apply. Leave what you did not run unticked, and say why. -->

- [ ] 照 [CONTRIBUTING](../blob/main/CONTRIBUTING.md) 的規範 Follows [CONTRIBUTING](../blob/main/CONTRIBUTING.md)
- [ ] `npm test`
- [ ] `npm run check --prefix site`、`npm run build --prefix site`、`npm run test:contract`
- [ ] 改了網站：`npm test --prefix site`，並在手機和電腦的寬度看過 The site changed: ran `npm test --prefix site` and looked at it at phone and computer widths
- [ ] 改了文字：中英文都更新了 Text changed: updated in both languages
