---
name: styled-diagrams
description: Draws flowcharts, architecture, sequence and state diagrams as good-looking SVG in one of 43 visual styles, from Mermaid or plain steps. Use when the user wants a diagram or flowchart, wants a Mermaid diagram to look better, or wants diagrams that match a brand colour, a README or a slide deck.
---

# Styled diagrams

Pick a style, write the diagram as Mermaid, and let the gallery lay it out. Do not place boxes by hand.

Pick by where the picture goes: `blueprint` or `swiss` for engineering docs, `default` for articles, `matcha` for slides and handbooks, `sketchy` for drafts, `mono-print` for paper, `terminal` or `blueprint-dark` for dark pages. If the user names a mood or a brand, choose from the table at the end.

## Write the diagram

Write Mermaid: `flowchart`, `sequenceDiagram` or `stateDiagram-v2`. Class, ER, Gantt and other kinds are not supported.

- Put a title in front matter: `---`, `title: Order system`, `---` before the first line. It is drawn into the picture.
- Mark the one box that matters most with `:::core`. `:::user`, `:::external`, `:::db`, `:::optional` and `:::sandbox` give boxes the look of their role.
- A second line in a box (`[Order service<br/>order-svc]`) becomes its subtitle.
- Leave out `style`, `classDef` and colours: the style decides the look.
- Up to 80 boxes and 160 links. About 12 boxes read best.

## Draw it with a command (Node 20 or later, nothing to install)

    npx --yes github:SeafoamHare/diagram-style-gallery diagram.mmd --style <style id> --json --link

- Writes diagram.svg next to the source. The report names the line if something cannot be read, and says how many lines were left out.
- "edit" is a link where your user can change the diagram and download a PNG. It contains the diagram's text.
- `--dark <style id>` also writes diagram-dark.svg and prints a `<picture>` element for a README.
- `--color 00857c` uses the user's main colour.
- `README.md` instead of a .mmd file draws every Mermaid block in it. A folder draws every .mmd in it. `-` reads standard input.

## Or give your user a link

    https://seafoamhare.github.io/diagram-style-gallery/#draw/<style id>/<text>

<text> is the Mermaid text, or plain steps such as "A -> B", percent-encoded as encodeURIComponent does (line breaks are %0A, spaces %20). The page opens with the finished picture and PNG and SVG downloads. Example:

    https://seafoamhare.github.io/diagram-style-gallery/#draw/blueprint/flowchart%20TD%0A%20%20start%28%5BOrder%20arrives%5D%29%20--%3E%20stock%7BIn%20stock%3F%7D%0A%20%20stock%20--%3E%7Cyes%7C%20ship%5BPack%20and%20ship%5D%3A%3A%3Acore%0A%20%20stock%20--%3E%7Cno%7C%20wait%5BTell%20the%20customer%5D

Inside a Markdown link, encode parentheses too: %28 and %29.

Text after # stays in the browser and is not sent to the server.

## Draw it yourself

Only when the diagram needs a layout of its own, read the style's spec at https://seafoamhare.github.io/diagram-style-gallery/profiles/<style id>.en.md. It has colours, sizes, type, line weights, paste-ready SVG <defs> and reference excerpts.

## Before you hand it over

Read the report: no errors, and no lines left out that belong to the diagram. If you can view images, look at the SVG. Tell the user which style you used and how to change it.

## Styles

| id | tone | best for |
| --- | --- | --- |
| `concrete-fluted` | light | Architecture design docs, design-system showcases, polished technical decks |
| `concrete-bronze` | light | Product architecture proposals, comfortable long reads, portfolios |
| `concrete-frosted` | light | Clean modern technical docs, minimal product explainers, white papers |
| `concrete-clear` | light | Engineering blueprints, cloud security architecture, minimal tech showcases |
| `concrete-atelier` | light | Flagship system overviews, keynote visuals, brand engineering stories |
| `concrete-shadow` | dark | Dark-mode docs, dim-room presentations, developer dashboards |
| `concrete-light` | light | System diagrams that need depth and structure |
| `concrete-glass` | light | Cloud architecture, security boundaries, modern SaaS diagrams |
| `concrete-wood` | light | Human-centred projects, Japanese-style decks, friendly guided tours |
| `concrete-cedar` | light | Low-level architecture and infrastructure where craft and weight matter |
| `concrete` | light | Very restrained technical docs; the reference for the concrete series |
| `blueprint` | light | System design docs, RFCs, engineering blogs, team collaboration |
| `blueprint-dark` | dark | Dark-mode docs, evening presentations, monitoring runbooks |
| `default` | light | Long technical articles, white papers, architecture retrospectives |
| `default-dark` | dark | Dark blogs, talk slides |
| `graphite` | light | Developer-tool architecture, API specs, engineering decks |
| `graphite-dark` | dark | Developer-tool sites, dark product pages |
| `mono-print` | light | PDF papers, printable specs, patent figures |
| `mono-print-dark` | dark | Minimal dark decks, black-and-white sites |
| `mondrian` | light | Creative talks, highly recognisable architecture posters |
| `constructivism` | light | Technical manifestos, launch covers, diagrams people remember |
| `bauhaus` | light | Modern design systems, teaching diagrams, design-engineering teams |
| `ukiyoe` | light | East-Asian aesthetics decks, article illustrations, brand storytelling |
| `risograph` | light | Creative side projects, tech newsletters, lively architecture diagrams |
| `apollo` | light | Hardcore engineering, specifications, hardware, embedded and systems work |
| `braun` | light | Software architecture where functional clarity and precision matter most |
| `swiss` | light | Multi-node data flows, microservice topologies, operations overviews |
| `crt` | dark | Security, monitoring, low-level systems, retro developer talks |
| `matcha` | light | Knowledge bases, personal notes, relaxed technical reads |
| `indigo-amber` | dark | AI product sites, keynotes, dark technical docs |
| `sketchy` | light | Brainstorms, early architecture discussions, relaxed tutorials |
| `terminal` | dark | CLI tool READMEs, posts for terminal people |
| `full-dotted` | light | Full-screen slides, standalone project pages, workshop notes |
| `memphis` | light | Event posters, social posts, creative classes |
| `porcelain` | light | Cultural events, tea houses and restaurants, formal slides |
| `synthwave` | dark | Game and music projects, streams, dark slides |
| `riso-pink-green` | light | Zines, market flyers, course handouts |
| `macaron` | light | Class notices, planners and clubs, family events |
| `klein-blue` | dark | Opening slides, exhibition notices, brand pitches |
| `seventies` | light | Restaurants and shops, brand stories, retro events |
| `homework-grid` | light | Lesson handouts, class notices, nostalgic themes |
| `swiss-red-poster` | dark | Posters, emergency procedures, bold announcements |
| `deco-gold` | dark | Ceremony run-downs, bars and hotels, year-end galas |
