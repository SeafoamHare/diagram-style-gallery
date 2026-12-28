# Contributing

[中文](#參與開發)

How to name branches, write commit messages, treat comments in code and release a version. Only one of these rules is checked automatically: `npm test` fails when the two version numbers differ.

## Types

Branches and commits share one set of types.

| Type | Use it for |
|---|---|
| `feat` | a new feature or a new diagram style |
| `fix` | a bug fix |
| `docs` | documentation only |
| `refactor` | code changes that keep the behaviour the same |
| `test` | tests only |
| `chore` | CI, dependencies and tools |

There is no `style` type, because it is easily confused with the diagram styles. Use `feat` or `fix` for those.

## Branches

```text
<type>/<short-description>
```

- Start from `main`.
- Write the description in English, in lower case, with hyphens between words.
- `claude/` is kept for branches that Claude Code names by itself.

For example, `feat/ukiyoe-dark` or `fix/nested-branch-labels`.

## Commit messages

```text
<type>(<scope>): <summary>

<why the change is needed, optional>
```

- The scope is optional: `core`, `cli`, `site`, `content`, `styles` (for `content/styles`) or `skills`.
- Write the summary in English. Say what the commit does, in about 50 characters, with no full stop at the end.
- Put one change in each commit.
- Use the body for the reason, not to repeat the diff. English and Chinese are both fine.
- Add `!` before the colon when the change breaks existing use, such as a renamed option of the command or input of `action.yml`. People call both directly from their own projects.

```text
feat(styles): add ukiyoe dark variant
fix(core): keep branch labels in nested steps
feat(cli)!: rename --out to --output
```

## Comments in code

Do not write comments that explain the code. Let names say what it does, and give the reason for a change in the body of the commit message.

These are not such comments, and stay:

- JSDoc types, such as `/** @type {string} */`. Write only the types, with no description.
- Marks that a program reads, such as `#!/usr/bin/env node` or `@ts-expect-error`.
- Copyright and licence notices. Never remove them.
- Comments in `content/styles/*/specimens/`, which show readers which part of the drawing is which.
- Comments in examples for users, such as the file name above a workflow in the README.

Put work that is left for later in an issue, not in a `TODO`.

## Releases

Versions follow [Semantic Versioning](https://semver.org) and start at `1.0.0`. The number is in `package.json` and `.claude-plugin/marketplace.json`, and both must be the same.

| Change | After `1.0.0` comes |
|---|---|
| Existing use breaks: an option, an input of `action.yml` or a style id is removed or renamed, or a newer Node is required | `2.0.0` |
| A new feature or style, or **the same input gives a different picture** | `1.1.0` |
| A bug fix that leaves correct pictures as they were | `1.0.1` |

- A changed picture is never a patch, even when the commit is a `fix`, because it makes `--check` fail in other people's projects.
- `docs`, `test` and `chore` commits usually need no release.
- The site has no version of its own. Links that people have shared must keep working.

To release:

1. Change both version numbers in one commit, `chore: release v1.1.0`, and merge it into `main`.
2. When the checks on `main` pass, tag that commit `v1.1.0`. Never move this tag.
3. Write a GitHub Release for the tag. Put breaking changes and changed pictures first. There is no `CHANGELOG.md`. Publishing the Release puts the version on npm (`.github/workflows/publish.yml`).
4. Move the tag `v1` to the new version, so that people who use `@v1` get it. After a breaking change, make a new tag, `v2`, and leave `v1` where it is.

## 參與開發

分支怎麼命名、commit 訊息怎麼寫、程式註解怎麼處理、版本怎麼發布。目前只有一條規則會自動檢查：兩處版本號不一致時，`npm test` 會失敗。

### 類型

分支和 commit 共用同一組類型。

| 類型 | 用途 |
|---|---|
| `feat` | 新功能、新圖表風格 |
| `fix` | 修正錯誤 |
| `docs` | 只改文件 |
| `refactor` | 不改變行為的重構 |
| `test` | 只改測試 |
| `chore` | CI、相依套件、工具 |

不設 `style` 類型，因為容易和圖表風格混淆。圖表風格的改動用 `feat` 或 `fix`。

### 分支

```text
<類型>/<簡短描述>
```

- 從 `main` 開分支。
- 描述用英文，全小寫，單字之間用連字號。
- `claude/` 保留給 Claude Code 自動命名的分支。

例如 `feat/ukiyoe-dark`、`fix/nested-branch-labels`。

### Commit 訊息

```text
<類型>(<範圍>): <摘要>

<為什麼要改，選填>
```

- 範圍選填：`core`、`cli`、`site`、`content`、`styles`（指 `content/styles`）、`skills`。
- 摘要用英文，寫這個 commit 做了什麼，50 字元左右，句尾不加句號。
- 一個 commit 只做一件事。
- 內文寫原因，不重述 diff，中英文都可以。
- 會破壞現有用法的改動，在冒號前加 `!`，例如更改指令的選項名稱或 `action.yml` 的輸入。別人的專案會直接呼叫這兩者。

```text
feat(styles): add ukiyoe dark variant
fix(core): keep branch labels in nested steps
feat(cli)!: rename --out to --output
```

### 程式註解

不寫解釋程式的註解。用命名說明程式在做什麼，修改的原因寫在 commit 內文。

以下不算這類註解，要保留：

- JSDoc 型別，例如 `/** @type {string} */`。只寫型別，不加說明文字。
- 給程式讀的標記，例如 `#!/usr/bin/env node`、`@ts-expect-error`。
- 版權和授權聲明，一律不能刪。
- `content/styles/*/specimens/` 裡的註解，用來告訴讀者哪一段是圖的哪個部分。
- 給使用者看的範例裡的註解，例如 README 中 workflow 上方的檔名。

留待以後處理的事開 issue，不寫 `TODO`。

### 版本發布

版本號依照[語意化版本](https://semver.org/lang/zh-TW/)，從 `1.0.0` 開始。版本號寫在 `package.json` 和 `.claude-plugin/marketplace.json`，兩處必須相同。

| 改動 | `1.0.0` 的下一版 |
|---|---|
| 現有用法會壞：移除或改名選項、`action.yml` 的輸入或風格代號，或需要更新的 Node | `2.0.0` |
| 新功能、新風格，或**同一份輸入畫出來的圖會變** | `1.1.0` |
| 修正錯誤，原本正確的圖不變 | `1.0.1` |

- 圖會變就不能只升修訂號，即使 commit 是 `fix`，因為別人專案裡的 `--check` 會因此失敗。
- `docs`、`test`、`chore` 通常不用發版。
- 網站沒有自己的版本號，但別人分享過的連結要一直能開。

發布步驟：

1. 用一個 commit `chore: release v1.1.0` 同時更新兩處版本號，合併到 `main`。
2. `main` 的檢查全過後，在該 commit 打上 tag `v1.1.0`。這個 tag 之後不再移動。
3. 為 tag 寫一份 GitHub Release，先列不相容的改動和圖的變化。不另外維護 `CHANGELOG.md`。Release 發布後會自動上傳到 npm（`.github/workflows/publish.yml`）。
4. 把 tag `v1` 移到新版本，讓使用 `@v1` 的人自動更新。有不相容的改動時改開新的 `v2`，`v1` 留在原地。
