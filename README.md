# Diagram Style Gallery

[中文](README.zh-TW.md) · **[Open the site](https://seafoamhare.github.io/diagram-style-gallery/en/)**

Type a few steps or paste Mermaid, pick one of 43 styles, download a polished flowchart.

**This branch is a rebuild in progress.** The site, the command and the GitHub Action all still come from [`main`](https://github.com/SeafoamHare/diagram-style-gallery/tree/main), and so do the instructions for using them. How far the rebuild is stands in [CLAUDE.md](CLAUDE.md#rebuild).

## Files

```text
core/       turns text and a style into a picture. No dependencies, no browser, no files
cli/        the command, on top of core/
content/    styles, templates, guides, submitted styles and translations
site/       the website, built with Astro. The only folder with dependencies
skills/     the skill that AI tools install, made from the site
tests/      unit/ for the code and the content, contract/ for what must stay as it was
scripts/    tools for the maintainer
```

How to run and change it: [CONTRIBUTING.md](CONTRIBUTING.md).

## Licence

[MIT](LICENSE). 13 styles are adapted from [diagram-design](https://github.com/cathrynlavery/diagram-design) by Cathryn Lavery, used under the [MIT licence](LICENSES/diagram-design-MIT.txt) (Copyright (c) 2025 Cathryn Lavery).
