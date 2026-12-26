# Contributing

[中文](CONTRIBUTING.zh-TW.md)

## Submit a style (no code)

1. Open [Make my diagram](https://seafoamhare.github.io/diagram-style-gallery/en/#composer) and change a style. Materials are under "Advanced settings".
2. If "Some text is hard to read" appears below the picture, press it to fix the contrast.
3. Choose "Submit to gallery" under "More", give it a name and one sentence about what inspired it, then submit the issue on GitHub. Without a GitHub account, the same window copies a link to your style that anyone can use.

We accept styles that look clearly different from the existing ones, name their inspiration, and keep all text at a contrast of 4.5:1 or more. Submissions are released under the MIT licence.

You can also open a PR: save the recipe as `community/<id>.json` (see [`community/_template.json`](community/_template.json); get `recipe` from "Copy JSON" under "Advanced settings"), then run `node tools/build.mjs`. It checks the fields and contrast, updates `catalog.js` and writes a page for the style.

Maintainers: save the JSON from the issue as `community/<id>.json`, add `"author"` with the submitter's GitHub handle unless they prefer not to be named, run the same command and commit everything that changed. The preview link in the issue shows the style. For a link preview of its own, run `node tools/thumbs.mjs <id> --everyday` and build once more. Then tell the submitter about their page, `styles/<id>.html`, which has a badge at the bottom.

## Change the code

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

## What must not break

Merging into `main` publishes the site, and the command and the GitHub Action in the README run from `main` too. These are already in other people's links, READMEs and scripts.

**Must always work:**

- Share links: `#r/…`, `#draw/<style id>/…` and every other address on the site that starts with `#`.
- Style ids and template ids. Do not rename or remove one, or give it to another style.
- Public pages and documents: `styles/`, `templates/`, `guides/`, `en/`, `profiles/*.md`, `llms.txt`.
- `assets/badge.svg`, which submitters show in their READMEs.

**May change, if the PR says so under "Before merging":** the command's options, exit codes and `--json` fields, the inputs of `action.yml`, and how the same source is drawn.

**Not promised:** the addresses of pictures in `thumbs/`, and functions inside the code.

## Branches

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

## PRs and commits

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

## Generated files and pictures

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

## Languages

- English: branch names, PR titles, commits.
- Both English and Chinese, updated in the same PR: interface text, pages (templates and guides included), both files of `README` and of `CONTRIBUTING`.
- Either: PR descriptions, issues, comments.

## Using other people's work

If a style is only inspired by something, name it in `inspiration`. If it reuses someone's code, layout or whole palette, it is an adaptation, and the same PR must:

1. List the source under `sources` in `catalog.json`, and put its name in the style's `basedOn`.
2. Add the full licence to `LICENSES/`.
3. Keep the copyright notice in every specimen. `node tools/build.mjs --check` checks this.
4. Update the credits at the end of the README.

We do not accept work whose licence is unknown or does not allow release under MIT.
