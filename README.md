# Diagram Style Gallery

[中文](README.zh-TW.md) · **[Open the site](https://seafoamhare.github.io/diagram-style-gallery/en/)**

Type a few steps or paste Mermaid, pick one of 54 styles, download a polished flowchart. Your AI agent or your terminal can do it too. Free, no sign-up, no watermark.

[![One Mermaid diagram in four styles](site/public/assets/restyle.webp)](https://seafoamhare.github.io/diagram-style-gallery/en/#composer/mine/mondrian)

## The quickest way

Open [Make my diagram](https://seafoamhare.github.io/diagram-style-gallery/en/#composer), paste your text, press "Download PNG". Or start from one of 21 [templates](https://seafoamhare.github.io/diagram-style-gallery/en/templates.html): leave requests, returns, onboarding, thesis research, experiments, pull request reviews and more. No Mermaid needed, one step per line will do:

```text
Customer orders -> In stock?
In stock? -> Ship it: yes
In stock? -> Tell the customer: no
```

A step ending in "?" becomes a decision, and words after ":" are written on the line. Numbered lists, spreadsheet rows and whole AI replies can be pasted as they are, and "if ..., otherwise ..." becomes two paths. Lines that are not steps are left out, and the site says how many. Click a box in the picture to change its words, mark it as the key step or add the next one.

## Add it to your AI tool

```bash
npx skills add SeafoamHare/diagram-style-gallery
```

Works with Claude Code, Cursor, Codex and other tools that support skills. In Claude Code you can also install it as a plugin: `/plugin install styled-diagrams --marketplace SeafoamHare/diagram-style-gallery`. Then ask for "a flowchart of our returns process", and it picks a style and writes the SVG. For assistants that can only chat, see [For AI agents](#for-ai-agents).

## What you can do

- **[Pick a style](https://seafoamhare.github.io/diagram-style-gallery/en/)**: every style draws the same process, so you can compare them fairly. Search with words such as "cute", "corporate" or "retro", filter by use (slides, reports, handbooks, printing), save, or compare side by side.
- **[Draw your diagram](https://seafoamhare.github.io/diagram-style-gallery/en/#composer)**: it is laid out and styled for you. Download PNG, SVG or HTML, or copy the picture straight into your slides. Your text stays in your browser unless you share a link.
- **Fit the page**: choose a 16:9 slide, A4, a square post or a 9:16 story, and long diagrams fold into columns so the words stay readable.
- **Use your company colour**: pick one main colour or type its code. For more, "Advanced settings" changes the wall, light, glass, boxes and colours layer by layer.
- **Share**: each style has its own URL. Your changes and your diagram travel inside the link.
- **Hand it to AI**: an assistant that can write Mermaid can give you the finished picture, with a command or a single link. Each style also has a full spec with sizes, type, line weights and paste-ready SVG definitions.

## See it in use

**Type, pick a style, download.** One step per line, and the picture grows as you type.

[![Typing a few steps, picking a style and downloading the PNG](.github/assets/videos/type.en.webp)](https://seafoamhare.github.io/diagram-style-gallery/en/#composer)

**Make the style your own.** In "Advanced settings", put decorations on boxes, then pick a city skyline and a wall colour.

[![Putting decorations on two boxes, then picking a city skyline and a wall colour](.github/assets/videos/decorate.en.webp)](https://seafoamhare.github.io/diagram-style-gallery/en/#composer)

**Change it on the picture.** Click a box to rename it, highlight it or add the next step.

[![Renaming a box, highlighting it and adding a step after another](.github/assets/videos/edit.en.webp)](https://seafoamhare.github.io/diagram-style-gallery/en/#composer)

## Draw from the command line

No web page and no Chromium needed, only Node 20 or later. This replaces the Mermaid in a README with pictures for light and dark mode, and folds the source away under each:

```bash
npx --yes --allow-git=root github:SeafoamHare/diagram-style-gallery README.md --style blueprint --dark blueprint-dark --write
```

`--allow-git=root` lets npm 12 and later fetch this one command from GitHub, which they otherwise refuse. Older versions work with it, too.

Run it again after changing a source. File names stay the same. It works on a whole folder of diagrams, too:

```bash
npx --yes --allow-git=root github:SeafoamHare/diagram-style-gallery docs --style blueprint
```

This finds every `.mmd` file in `docs` and puts an SVG next to each, the same as the site would draw. Name a `.md` file and every Mermaid block in it becomes a picture, such as `README-1.svg`. Save plain steps as `.txt` and name the file.

| Option | What it does |
|---|---|
| `--style` | a style id (see `--list`), a recipe `.json` copied from the site, or a share link |
| `--dark blueprint-dark` | also draws a dark version and prints a `<picture>` that follows the reader's light or dark mode, ready for a README |
| `--write` | for `.md` files: puts each picture where its Mermaid block is. The picture links to a copy the reader can change |
| `--color 00857c` | uses your company colour |
| `--page 16:9` | fills a page of this shape (`16:9`, `a4`, `a4-wide`, `1:1`, `9:16`) and folds long diagrams into columns |
| `--out folder` | puts the SVG files somewhere else |
| `--link` | prints a link for changing each diagram by hand on the site, where you can also get a PNG |
| `--check` | writes nothing, only checks that the SVG files (and with `--write` the `.md`) are up to date |
| `--json` | reports as JSON, for scripts and AI agents |

A diagram that cannot be drawn is reported with its file and line, and the exit code is 1. Kinds that are not supported yet (class, ER and so on) are skipped when they are in a folder.

To update the pictures on every push, add this file to your GitHub project. The action takes `files`, `style`, `dark`, `page`, `out`, `write` and `check`:

```yaml
# .github/workflows/diagrams.yml
name: diagrams
on:
  push:
    branches: [main]
    paths: ["README.md"]
permissions:
  contents: write
jobs:
  draw:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: SeafoamHare/diagram-style-gallery@main
        with:
          files: README.md
          style: blueprint
          dark: blueprint-dark
          write: true
      - run: |
          git config user.name "github-actions[bot]"
          git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
          git add -A
          git diff --cached --quiet || git commit -m "Update diagrams"
          git push
```

To keep the look fixed while the gallery changes, name a commit: `github:SeafoamHare/diagram-style-gallery#<commit>` for the command, `SeafoamHare/diagram-style-gallery@<commit>` for the action.

## For AI agents

Paste this to your assistant:

```text
Read https://seafoamhare.github.io/diagram-style-gallery/llms.txt, pick a style that fits, and draw this process for me:
```

- Agents that can run commands write the SVG. Chat assistants answer with a link that opens the finished picture.
- Such a link is `https://seafoamhare.github.io/diagram-style-gallery/#draw/<style id>/<percent-encoded Mermaid>`. The text stays in the link and is not sent to the server. `#draw/<style id>@16:9/…` gives the picture a page shape.
- Tools with skills need no pasting: install it once with [the command above](#add-it-to-your-ai-tool). It is in [`skills/styled-diagrams`](skills/styled-diagrams/SKILL.md).

## Limits

- Automatic layout covers plain steps and Mermaid `flowchart`, `sequenceDiagram` and `stateDiagram`, up to 80 nodes and 160 links. Other kinds (class, ER, Gantt and so on) are not supported yet.
- Mermaid `style` and `classDef` lines are ignored, because the style decides the look. A `class` named `external`, `db`, `cache`, `user` and so on maps to a node role. Subgraphs can be nested, and a link can point at a whole subgraph.
- "Interactive Click-to-Inspect" and "Animated Flow" are demonstration pages and cannot be applied to your diagram, which leaves 54 styles to draw in.
- Exported SVGs do not embed fonts and fall back to system fonts where Geist is missing. PNGs embed them.
- The source of an exported SVG has one comment with this site's address. It never shows in the picture, and you can delete it.

## What the site counts

The official site uses [GoatCounter](https://www.goatcounter.com) to count, anonymously, page visits, the sites they come from, and how often people draw, open a template, download, copy, share or follow a link to GitHub. There are no cookies, and your diagram, your text and the part of the address after `#` are never sent. All of it is in [`visits.ts`](site/src/scripts/visits.ts). Copies you host yourself and the command send nothing.

## Files

```text
core/       turns text and a style into a picture. No dependencies, no browser, no files
cli/        the command, on top of core/
config.json which styles and templates the home page shows, and other choices
content/    styles, templates, guides, submitted styles and translations
site/       the website, built with Astro. The only folder with dependencies
skills/     the skill that AI tools install, made from the site
tests/      unit/ for the code and the content, contract/ for what must stay as it was
scripts/    tools for the maintainer
```

## Take part

- **Something is wrong**: [report a problem](https://github.com/SeafoamHare/diagram-style-gallery/issues/new/choose). The form is short and needs no technical knowledge.
- **You made a style you like**: open [Make my diagram](https://seafoamhare.github.io/diagram-style-gallery/en/#composer) and choose "Submit to the gallery" under "More". Once accepted, it gets a page of its own with your GitHub handle on it.
- **You want to change the code**: read [CONTRIBUTING.md](CONTRIBUTING.md) first.

## Credits and licence

These 13 styles are adapted from [diagram-design](https://github.com/cathrynlavery/diagram-design) by Cathryn Lavery, used under the [MIT licence](LICENSES/diagram-design-MIT.txt) (Copyright (c) 2025 Cathryn Lavery):

- Default Editorial, Blueprint, Mono-Print and Graphite Copper, each in light and dark
- Full-Bleed Dot-Grid Notebook, Hand-Drawn Whiteboard, CLI Terminal
- Animated Flow, Interactive Click-to-Inspect

What was adapted: the colours, the layout, and the animation and interaction code of the last two. The page frame of the other specimens also draws on its template.

This project is released under the [MIT licence](LICENSE).
