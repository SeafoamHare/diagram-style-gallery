# CLAUDE.md

Before you start, read [`CONTRIBUTING.md`](CONTRIBUTING.md#where-things-go) from "Where things go" to the end. Those rules are for everyone. This file adds what only the maintainer and AI assistants need.

## Rebuild

`chore/rebuild` started empty and shares no history with `main`, which keeps serving the site until stage 7. The old code and the full comparison with it are on `chore/rebuild-contract`. Do not read the commit history of `main`.

| Stage | What | Done when |
|---|---|---|
| 0 ✓ | Record what the old site does | the old code passes `tests/contract` |
| 1 ✓ | Scaffold | the empty site builds in CI |
| 2 ✓ | Move the data to `content/`, with a converter that can be run again | the old site can be built from it, unchanged |
| 3 ✓ | Move the logic to `core/`, unchanged first, then split the large files | `drawings.json` and `links.json` match |
| 4 ✓ | The command and the GitHub Action | `commands.json` matches |
| 5 ✓ | Style, template and guide pages, `llms.txt`, sitemap, `SKILL.md` | all of `addresses.json` matches |
| 6 ✓ | The gallery, then "Make my diagram" | `opened.json`, `saved-data.json` and the old browser tests pass |
| 7 | Switch over | old links open on the live site |
| 8 | Remove what is left of the old site | |

- `tests/contract/core.test.js` compares what `core/` draws. `extra.json` was recorded from the old code in stage 3, for results that no picture shows. If `main` changes how something is drawn or read, bring the change over by hand.
- `tests/contract/commands.test.js` compares the command. Only its name in `--help` differs, because `tools/draw.mjs` is gone: it now shows the `npx` command from the README.
- `site/tests/contract.spec.ts` opens every address in `opened.json` and compares what it shows and draws, and starts from `saved-data.json`. The other browser tests come from the old site. One was left out: the new site no longer works when `index.html` is opened from a folder, because browsers do not load modules from there. Use `npm run dev --prefix site`.
- `site/public/assets/page.js` is no longer used by any page. It stays until stage 8, because it is one of the addresses in `addresses.json`.
- The template page `pull-request` still tells readers to run `node tools/draw.mjs`. Change that text to the `npx` command on `main` before stage 7 and import it.
- `tests/contract/pages.test.js` compares every address of the old site: the texts, links and tags in the head of a page, and whole text files. For pictures, JSON, CSS and scripts it only checks that they exist.
- `profiles/explore.md` says `undefinedpx`, as on the old site. Fix it after the switch, when the files no longer have to match.
- The tool that takes the thumbnails, `tools/thumbs.mjs`, is still only on `main`. Bring it over before stage 7. The pictures themselves are in `site/public/thumbs/`.
- Until stage 7, styles and texts are still changed on `main`. To bring them over, run `node scripts/old-site/import.js <folder with main>`, which rewrites `content/` except for its README. Do not edit `content/` by hand before then.
- `node scripts/old-site/restore.js <copy of the old site>` puts `content/` back into the old files. CI does this with `chore/rebuild-contract` and builds the old site from it, which shows that nothing was lost. When `main` has new styles, merge it into `chore/rebuild-contract` and record again. `scripts/old-site/` goes away in stage 8.
- GitHub does not open a PR between branches without shared history. For stage 7, start a branch from `main`, replace all of its files with these, and open the PR from there. The old history stays, so commits that people named in their workflows keep working.
- The issue forms, the PR template and the rules for accepting styles come back in stage 7, because GitHub reads them from `main`.

## Two folders called scripts

`scripts/` holds tools that the maintainer runs. `site/src/scripts/` runs in the visitor's browser.

## Ask the maintainer first

- Pushing any commit. Say what changed and which branch it goes to.
- Removing or renaming an option of the command.
- Adding any dependency.
- Changing the version number, creating a release or publishing to npm.
- Retaking every thumbnail.
- Changing GitHub settings or protection rules, or deleting a branch.

Tell the maintainer about other problems you come across. Do not fix them in the same change.

## Branches

- Name a branch `<type>/<topic>`, in lower case with hyphens, such as `feat/er-diagram`. The types are `feat/`, `fix/`, `gallery/` (adding or changing a style), `docs/` and `chore/` (CI, tools, settings). Do not use `style/`, which would be mistaken for a visual style. Names that a tool made up, such as `claude/…`, may stay.
- Before you push, make sure the branch's PR has not been merged. If it has, start a new branch and a new PR.

## PRs

- Open one only when the maintainer asks, and write the description in English.
- Do not merge it yourself or turn on auto-merge. Merging means the review is done, so the maintainer does it.
- Keep `Co-Authored-By` on commits that an AI helped with.
- GitHub lets a PR into `main` only when the jobs named `check` and `browser` pass, so keep those names.

## Languages

- English: branch names, PR titles, commits and this file.
- Both English and Chinese, updated in the same PR: interface text, pages, `README`, `CONTRIBUTING`, issue forms and the PR template.

## Pictures

Pictures are WebP. Only link previews and pictures offered for download are PNG or JPG. No new file is larger than 500 KB. They stay in the git history for good, so retake only those that changed.
