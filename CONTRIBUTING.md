# Contributing

[中文](CONTRIBUTING.zh-TW.md)

[SeafoamHare](https://github.com/SeafoamHare) maintains this project, and decides which styles are accepted and which PRs are merged.

## Submit a style (no code)

1. Open [Make my diagram](https://seafoamhare.github.io/diagram-style-gallery/en/#composer) and change a style. Materials are under "Advanced settings".
2. If "Some text is hard to read" appears below the picture, press it to fix the contrast.
3. Choose "Submit to gallery" under "More", give it a name and one sentence about what inspired it, then submit the issue on GitHub. Without a GitHub account, the same window copies a link to your style that anyone can use.

We accept styles that look clearly different from the existing ones, name their inspiration, and keep all text at a contrast of 4.5:1 or more. Submissions are released under the MIT licence.

You can also open a PR: save the recipe as `community/<id>.json` (see [`community/_template.json`](community/_template.json); get `recipe` from "Copy JSON" under "Advanced settings"), then run `node tools/build.mjs`. It checks the fields and contrast, updates `catalog.js` and writes a page for the style.

## Change the code

Open `index.html` to run the site. English specimens, "Copy full spec" and specimen downloads read files over HTTP, so for those run `python3 -m http.server 8080` and open `http://localhost:8080`. For what the key files do, see [Files](README.md#files).

- The site has no build step at runtime and no dependencies. Opening `index.html` directly must keep working.
- Do not write any comments. Let names carry the meaning, and say why in the commit message. Licence notices and marks that a program reads, such as `<!-- build:… -->`, are not comments and must stay.
- Interface text is written in Chinese in the code, with the English in `i18n.js`. Change both.
- `draw.js`, `flow-layout.js`, `other-diagrams.js`, `templates.js`, `home-parts.js` and `samples.js` also run outside the browser, so they may not touch the DOM.
- Add new fields to `LINK_KEYS` in `share.js` only at the end. `#r/…` links store the settings of a style in that order, so a new order would open old links with the wrong settings.
- Do not edit generated files, which `.gitattributes` lists, or what stands between `<!-- build:… -->` marks in `index.html`. Change the source that `tools/build.mjs` reads, run `node tools/build.mjs` and commit the result with it.
- The maintainer retakes pictures that change. If one is missing, `node tools/build.mjs --check` says which command makes it.
- Before you send a PR, run `node --test "tests/*.test.mjs"` and `node tools/build.mjs --check`.
- If you changed the page or the command, also run the browser tests (half a minute, needs Python 3): `npm install --no-save playwright@1.63.0 && npx playwright install chromium` once, then `npx playwright test -c tests/browser`.

## What must not break

The site, the command and the GitHub Action all use `main` directly, so everyone gets a change as soon as its PR is merged. What people already use must keep working.

**Do not rename, remove or break:**

- Share links. Any address that someone saved or posted, including the part after `#`, must still open.
- The ids of styles and templates, such as `blueprint`. Links and the command find a style by its id, so never give an old id to another style.
- Public pages and documents: `styles/`, `templates/`, `guides/`, `en/`, `profiles/*.md`, `llms.txt`.
- `assets/badge.svg`, the badge that submitters show in their own READMEs.

**May change, if the PR says so under "Before merging":** the options and output of the command, the inputs of the GitHub Action, and how diagrams look.

## Send a PR

- One PR does one thing. If the title needs an "and" or a comma to cover everything, split the PR.
- Aim for at most 500 lines written by hand, not counting generated files and pictures. If there are more, say in the description why it cannot be split.
- Write the title in English. Start with a verb, stay within 65 characters and say what changes for the user, such as `Split longer English step names like Chinese ones`. Do not add a prefix like `feat:`.
- A PR becomes one commit on `main`, with the PR's title and the messages of its commits. Write those in English too, say why the change is needed, and leave none like `fix typo`.
- Open it as a draft and fill in the template, in English or Chinese. Mark it ready once every check is done.

## Using other people's work

If a style is only inspired by something, name it in `inspiration`. If it reuses someone's code, layout or whole palette, say in the PR where that comes from and under which licence, and keep its copyright notice. The maintainer adds the credits.

We do not accept work whose licence is unknown or does not allow release under MIT.
