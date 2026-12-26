# Contributing

[中文](CONTRIBUTING.zh-TW.md)

[SeafoamHare](https://github.com/SeafoamHare) maintains this project, and decides which styles are accepted and which PRs are merged. To submit a style while the rebuild is going on, follow the [guide on `main`](https://github.com/SeafoamHare/diagram-style-gallery/blob/main/CONTRIBUTING.md#submit-a-style-no-code).

## Run it

You need the Node version in [`.nvmrc`](.nvmrc).

```bash
npm ci --prefix site
```

```bash
npm run dev --prefix site
```

The command needs no install:

```bash
node cli/index.js --help
```

## Where things go

| Folder | What belongs there | May import |
|---|---|---|
| `core/` | logic that both the site and the command need | `core/` |
| `cli/` | reading options and files, writing pictures | `core/`, `content/`, Node |
| `content/` | what can be changed without writing code | nothing, it holds no code |
| `site/` | whatever needs a browser, and the pages | `core/`, `content/`, packages |

`tests/unit/structure.test.js` checks the last column.

- `core/` and `cli/` are JavaScript that runs as it is, on Node 20 or later. Node does not run TypeScript from `node_modules`, which is where `npx` puts them. Types are written as JSDoc. `site/` is TypeScript.
- `core/` uses neither the DOM nor Node. Language and style are passed in, never read from a global.
- The root `package.json` has no dependencies, no `workspaces` and no `build`, `prepare` or install scripts. With any of them, everyone who runs the command from GitHub would install the site's packages first.
- `site/src/scripts/` is what runs in the visitor's browser. `gallery/` and `maker/` in it do not import each other, and the files next to them import neither: `router.ts` says what it needs from the two, and the home page hands them over. Nothing there may lead to `site/src/gallery.ts`, which holds 2.7 MB of specimens. `structure.test.js` checks this too.
- Every page uses `site/src/layouts/Page.astro`, which is the only place that writes a `<head>`.
- Do not write any comments. Let names carry the meaning, and say why in the commit message. Licence notices and marks that a program reads, such as JSDoc types, are not comments.
- What is built is not committed. GitHub builds it. The one exception is `skills/styled-diagrams/SKILL.md`, because AI tools install it from the repository. When its text changes, copy it from `site/dist/` after the build. `npm run test:contract` tells you when.

## Before you send a PR

```bash
npm test
```

```bash
npm run check --prefix site && npm run build --prefix site
```

```bash
npm run test:contract
```

If you changed a page, also run the browser tests. The first time, run `npx playwright install chromium` in `site/`.

```bash
npm test --prefix site
```

## What must not break

People already use the links, the pages and the command, so these must keep working.

**Do not rename, remove or break:**

- Share links. Any address that someone saved or posted, including the part after `#`, must still open.
- The ids of styles and templates, such as `blueprint`. Links and the command find a style by its id, so never give an old id to another style.
- Public pages and documents: `styles/`, `templates/`, `guides/`, `en/`, `profiles/*.md`, `llms.txt`.
- `assets/badge.svg`, the badge that submitters show in their own READMEs.
- What visitors saved in their browser.

`tests/contract/*.json` records how all of this was before the rebuild. Do not edit those files to make a test pass.

**May change, if the PR says so under "Before merging":** the options and output of the command, the inputs of the GitHub Action, and how diagrams look.

## Send a PR

- One PR does one thing. If the title needs an "and" or a comma to cover everything, split the PR.
- Aim for at most 500 lines written by hand, not counting generated files and pictures. If there are more, say in the description why it cannot be split.
- Write the title in English. Start with a verb, stay within 65 characters and say what changes for the user, such as `Split longer English step names like Chinese ones`. Do not add a prefix like `feat:`.
- A PR becomes one commit on `main`, with the PR's title and the messages of its commits. Write those in English too, say why the change is needed, and leave none like `fix typo`.
- Open it as a draft and fill in the template, in English or Chinese. Mark it ready once every check is done.

## Using other people's work

If a style is only inspired by something, name it in its inspiration. If it reuses someone's code, layout or whole palette, say in the PR where that comes from and under which licence, and keep its copyright notice. The maintainer adds the credits.

We do not accept work whose licence is unknown or does not allow release under MIT.
