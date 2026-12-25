# Diagram Style Gallery

[中文](README.md) · **[Open the site](https://seafoamhare.github.io/diagram-style-gallery/?lang=en)**

Type a few steps or paste Mermaid, pick a style, download a good-looking flowchart. 35 styles, which your AI agent can follow too. Free, no sign-up, no dependencies.

[![One Mermaid diagram in four styles](assets/restyle.webp)](https://seafoamhare.github.io/diagram-style-gallery/?lang=en#composer/mine/mondrian)

## The quickest way

Open [Make my diagram](https://seafoamhare.github.io/diagram-style-gallery/?lang=en#composer), paste your text, press "Download PNG". No Mermaid needed, one step per line will do:

```text
Customer orders -> In stock?
In stock? -> Ship it: yes
In stock? -> Tell the customer: no
```

A step ending in "?" becomes a decision, and words after ":" are written on the line. Numbered lists, spreadsheet rows and whole AI replies can be pasted as they are, and "if ..., otherwise ..." becomes two paths. Lines that are not steps are left out, and the site says how many.

## What you can do

- **[Pick a style](https://seafoamhare.github.io/diagram-style-gallery/?lang=en)**: every style shows the same architecture, flowchart and sequence diagrams, so you can compare them fairly. Search, save, or compare side by side.
- **[Draw your diagram](https://seafoamhare.github.io/diagram-style-gallery/?lang=en#composer)**: it is laid out and styled for you. Download PNG, SVG or HTML, or copy the picture straight into your slides. Your text stays in your browser unless you share a link.
- **Use your company colour**: pick one main colour. For more, "Advanced settings" changes the wall, light, glass, boxes and colours layer by layer.
- **Share**: each style has its own URL. Your changes and your diagram travel inside the link.
- **Hand it to AI**: each style has a full spec with sizes, type, line weights and paste-ready SVG definitions.

## Draw from the command line

No web page needed, which suits a whole folder of diagrams. It needs Node 20 or later and installs nothing else:

```bash
npx --yes github:SeafoamHare/diagram-style-gallery docs --style blueprint
```

This finds every `.mmd` file in `docs` and puts an SVG next to each, the same as the site would draw. Save plain steps as `.txt` and name the file.

| Option | What it does |
|---|---|
| `--style` | a style id (see `--list`), a recipe `.json` copied from the site, or a share link |
| `--color 00857c` | uses your company colour |
| `--out folder` | puts the SVG files somewhere else |
| `--link` | prints a link for changing each diagram by hand on the site, where you can also get a PNG |
| `--check` | writes nothing, only checks that the SVG files are up to date |
| `--json` | reports as JSON, for scripts and AI agents |

A diagram that cannot be drawn is reported with its file and line, and the exit code is 1. Sequence diagrams and other kinds in a folder are skipped.

To update the pictures whenever a source changes, add this file to your GitHub project:

```yaml
# .github/workflows/diagrams.yml
name: diagrams
on:
  push:
    branches: ["**"]
    paths: ["docs/**.mmd"]
permissions:
  contents: write
jobs:
  draw:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: npx --yes github:SeafoamHare/diagram-style-gallery docs --style blueprint
      - run: |
          git config user.name "github-actions[bot]"
          git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
          git add docs
          git diff --cached --quiet || git commit -m "Update diagrams"
          git push
```

To keep the look fixed while the gallery changes, add a version to the package name, such as `github:SeafoamHare/diagram-style-gallery#<commit>`.

## For AI agents

Paste this to your agent. Style ids are listed in [llms.txt](https://seafoamhare.github.io/diagram-style-gallery/llms.txt).

```text
Read https://seafoamhare.github.io/diagram-style-gallery/profiles/risograph.en.md first, then draw my diagram to that spec.
```

## Submit your style

Change a style under "Make my diagram" until you like it, then choose "Submit to gallery" under "More" and give it a name. It opens a GitHub issue with everything filled in. No fork, no code. Your handle appears on the card once it is accepted. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Limits

- Automatic layout covers plain steps and Mermaid `flowchart` / `graph`, up to 80 nodes and 160 links. Other diagram types are not supported yet.
- Mermaid `style` and `classDef` lines are ignored, because the style decides the look. A `class` named `external`, `db`, `cache`, `user` and so on maps to a node role. Subgraphs can be nested, and a link can point at a whole subgraph.
- On your own diagram a style is rebuilt from five material layers, so header ornaments and special frames can differ slightly from the samples in the gallery.
- Exported SVGs do not embed fonts and fall back to system fonts where Geist is missing. PNGs embed them.

## Run it locally

Open `index.html`. English specimens, "Copy full spec" and specimen downloads read files over HTTP, so for those start a static server:

```bash
python3 -m http.server 8080
```

After changing a source file, run `node tools/build.mjs` and commit what it generates. The [Chinese README](README.md) has a map of the files.

[MIT](LICENSE)
