# CLAUDE.md

Before you start, read [`CONTRIBUTING.md`](CONTRIBUTING.md#change-the-code) from "Change the code" to the end. Those rules are for everyone. This file adds what only the maintainer and AI assistants need. For what the key files do, see [`README.md`](README.md#files).

## Ask the maintainer first

- Pushing any commit. Say what changed and which branch it goes to.
- Removing or renaming an option of the command.
- Adding any dependency.
- Changing the version number, creating a release or publishing to npm.
- Retaking every thumbnail.
- Changing GitHub settings or protection rules, or deleting a branch.

Tell the maintainer about other problems you come across. Do not fix them in the same change.

## Branches

- `main` is the only branch that stays. Start every other branch from the latest `main`.
- Before you push, make sure the branch's PR has not been merged. If it has, start a new branch and a new PR: commits pushed to the old branch never reach `main`.
- Name a branch `<type>/<topic>`, in lower case with hyphens, such as `feat/er-diagram`. The types are `feat/`, `fix/`, `gallery/` (adding or changing a style), `docs/` and `chore/` (CI, tools, settings). Do not use `style/`, which would be mistaken for a visual style. Names that a tool made up, such as `claude/…`, may stay.

## PRs

- Open one only when the maintainer asks, and write the description in English.
- Do not merge it yourself or turn on auto-merge. Merging means the review is done, so the maintainer does it.
- Keep `Co-Authored-By` on commits that an AI helped with.
- GitHub lets a PR into `main` only when `check` and `browser` pass, the branch is up to date and every conversation is resolved. Urgent fixes are no exception. Only when the checks themselves are broken may the maintainer turn the rules off, and back on once they are fixed.

## When a merge breaks something

Everyone uses `main`, so undo the change first and look for the cause later.

1. The maintainer presses "Revert" on the merged PR, and GitHub opens a new PR that undoes it. If GitHub cannot, because later changes overlap, run `git revert <commit>` on a new `fix/` branch instead.
2. Say in the title what works again. The PR needs the same checks as any other.
3. Once it is merged, open the site to see that it is back. All of this takes about three minutes.
4. Fix the cause in another PR, with a test that would have caught it.

## Languages

- English: branch names, PR titles, commits and this file.
- Both English and Chinese, updated in the same PR: interface text, pages (templates and guides included), `README`, `CONTRIBUTING`, `docs/`, issue forms and the PR template.

## Generated files and pictures

- When `tools/build.mjs` starts to write a new file, add it to `.gitattributes`, so that GitHub folds it in PRs.
- Pictures are WebP. Only link previews and pictures offered for download are PNG or JPG. No new file is larger than 500 KB.
- Pictures stay in the git history for good, so retake only those that changed. Retake them first and then run `node tools/build.mjs`. This needs Playwright, installed as for the browser tests.

| What changed | Command |
|---|---|
| a specimen in `specimens/` | `node tools/thumbs.mjs <id>` |
| how pictures are drawn, such as `templates.js` | `node tools/thumbs.mjs --everyday` |
| a new template, or the text or heading of one | `node tools/thumbs.mjs --templates` |

## Accepting a submitted style

1. Save the JSON from the issue as `community/<id>.json`. Add `"author"` with the submitter's GitHub handle, unless they prefer not to be named. The preview link in the issue shows the style.
2. Run `node tools/build.mjs` and commit everything that changed.
3. For a link preview of its own, run `node tools/thumbs.mjs <id> --everyday` and build once more.
4. Once it is merged, draft a reply that thanks the submitter and links to their page, `https://seafoamhare.github.io/diagram-style-gallery/styles/<id>.html`, which has a badge at the bottom.

## Adding adapted work

A style that reuses someone's code, layout or whole palette is an adaptation. In the same PR:

1. List the source under `sources` in `catalog.json`, and put its name in the style's `basedOn`.
2. Add the full licence to `LICENSES/`.
3. Keep the copyright notice in every specimen. `node tools/build.mjs --check` checks this.
4. Update the credits at the end of both READMEs.
