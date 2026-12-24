# Diagram Style Gallery

[中文](README.md) · **[Open the site](https://seafoamhare.github.io/diagram-style-gallery/?lang=en)**

35 visual styles for technical diagrams. Paste Mermaid to restyle it, or hand the spec to your AI agent. Free, no sign-up, no dependencies.

[![One Mermaid diagram in four styles](assets/restyle.webp)](https://seafoamhare.github.io/diagram-style-gallery/?lang=en#composer/mine/mondrian)

## What you can do

- **[Pick a style](https://seafoamhare.github.io/diagram-style-gallery/?lang=en)**: every style shows the same architecture, flowchart and sequence diagrams, so you can compare them fairly. Search, save, or compare side by side.
- **[Draw your diagram](https://seafoamhare.github.io/diagram-style-gallery/?lang=en#composer/mine)**: paste a Mermaid flowchart. It is laid out and styled for you, then exports as SVG, PNG or HTML. Your text stays in your browser unless you share a link.
- **[Make your own style](https://seafoamhare.github.io/diagram-style-gallery/?lang=en#composer)**: change the wall, light, glass, boxes and colours, with a live contrast check.
- **Share**: each style has its own URL. Custom recipes and your diagram travel inside the link.
- **Hand it to AI**: each style has a full spec with sizes, type, line weights and paste-ready SVG definitions.

## For AI agents

Paste this to your agent. Style ids are listed in [llms.txt](https://seafoamhare.github.io/diagram-style-gallery/llms.txt).

```text
Read https://seafoamhare.github.io/diagram-style-gallery/profiles/risograph.en.md first, then draw my diagram to that spec.
```

## Submit your style

Make one in the Composer and press "Submit to gallery". It opens a GitHub issue with everything filled in. No fork, no code. Your handle appears on the card once it is accepted. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Limits

- Automatic layout covers Mermaid `flowchart` / `graph`, up to 80 nodes and 160 links. Other diagram types are not supported yet.
- Mermaid `style` and `classDef` lines are ignored, because the style decides the look. A `class` named `external`, `db`, `cache`, `user` and so on maps to a node role. Nested subgraphs merge into the outermost one.
- Built-in styles are rebuilt from five material layers in the Composer, so header ornaments and special frames can differ slightly from the originals.
- Exported SVGs do not embed fonts and fall back to system fonts where Geist is missing. PNGs embed them.

## Run it locally

Open `index.html`. English specimens, "Copy full spec" and specimen downloads read files over HTTP, so for those start a static server:

```bash
python3 -m http.server 8080
```

After changing a source file, run `node tools/build.mjs` and commit what it generates. The [Chinese README](README.md) has a map of the files.

[MIT](LICENSE)
