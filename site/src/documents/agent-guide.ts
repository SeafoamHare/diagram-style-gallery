import { PAPERS } from "../../../core/paper.js";
import { COMMAND, REPO, SITE } from "../../../core/project.js";
import interfaceInEnglish from "../../../content/i18n/interface.en.json";
import { address, guidePath, specPath } from "../addresses";
import { guides } from "../gallery";
import { adaptedFrom, defaultStyle, drawableStyles, moods, styles, uses } from "../styles";

const inEnglish: Record<string, string> = interfaceInEnglish;
const EXAMPLE = "flowchart TD\n  start([Order arrives]) --> stock{In stock?}\n  stock -->|yes| ship[Pack and ship]:::core\n  stock -->|no| wait[Tell the customer]";

const HOW_TO_DRAW = `## What to hand over

- If you can run commands on your user's computer, run the command below and hand over the SVG file.
- If you cannot, or the command fails, answer with a link (below). It opens the finished picture with PNG and SVG downloads.
- Do not write the SVG, HTML or drawing code yourself. A picture drawn by hand does not follow the style.

## Write the diagram

Write Mermaid: \`flowchart\`, \`sequenceDiagram\` or \`stateDiagram-v2\`. Class, ER, Gantt and other kinds are not supported. Rewrite them as a flowchart: one box per table or class, such as \`[(ORDER<br/>id, status)]\`, and "1 to many" on the line.

- Put a title in front matter: \`---\`, \`title: Order system\`, \`---\` before the first line. It is drawn into the picture.
- Mark the one box that matters most with \`:::core\`. \`:::user\`, \`:::external\`, \`:::db\`, \`:::optional\` and \`:::sandbox\` give boxes the look of their role.
- A second line in a box (\`[Order service<br/>order-svc]\`) becomes its subtitle.
- Leave out \`style\`, \`classDef\` and colours: the style decides the look.
- Up to 80 boxes and 160 links. About 12 boxes read best. For a longer process, make two pictures, or group the steps with \`subgraph\` and give the picture a page shape (below).
- Keep a box under about 8 words, or 12 Chinese characters.

## Draw it with a command (Node 20 or later, nothing to install)

    ${COMMAND} diagram.mmd --style <style id> --json --link

- Writes diagram.svg next to the source. The report names the line if something cannot be read, and says how many lines were left out.
- "edit" is a link where your user can change the diagram and download a PNG. It contains the diagram's text.
- \`--dark <style id>\` also writes diagram-dark.svg and prints a \`<picture>\` element for a README.
- \`--color 00857c\` uses the user's main colour.
- \`--page 16:9\` fills a page of that shape and folds long diagrams into columns: ${Object.keys(PAPERS).join(", ")}.
- For a README, \`README.md --write\` puts the pictures in place and folds the Mermaid away under them.
- \`README.md\` instead of a .mmd file draws every Mermaid block in it. A folder draws every .mmd in it. \`-\` reads standard input.

## Or give your user a link

    ${SITE}#draw/<style id>/<text>

<text> is the Mermaid text, or plain steps such as "A -> B", percent-encoded as encodeURIComponent does (line breaks are %0A, spaces %20). The page opens with the finished picture and PNG and SVG downloads. Example:

    ${SITE}#draw/${defaultStyle.id}/${encodeURIComponent(EXAMPLE).replace(/\(/g, "%28").replace(/\)/g, "%29")}

Inside a Markdown link, encode parentheses too: %28 and %29. Leave a space after the link. Chinese and other letters may stay as they are; %, # and line breaks may not.

Add a page shape after the style for slides and paper: \`#draw/${defaultStyle.id}@16:9/<text>\`, \`#draw/${defaultStyle.id}@a4/<text>\`.

Text after # stays in the browser and is not sent to the server.
`;

const BY_HAND = `## Only if your user asks you to draw by hand

Read the style's spec at ${SITE}profiles/<style id>.en.md. It has colours, sizes, type, line weights, paste-ready SVG <defs> and reference excerpts.
`;

const drawable = (ids: string[]) => ids.filter((id) => drawableStyles.some((s) => s.id === id)).map((id) => `\`${id}\``).join(", ");
const PICK = `## Pick by mood

${moods.map(([words, ids]) => `- ${words}: ${drawable(ids)}`).join("\n")}

## Pick by where it goes

${uses.map((use) => `- ${inEnglish[use.label]}: ${drawable(use.styles)}`).join("\n")}
`;

export const llmsText = `# Diagram Style Gallery

> Turns Mermaid (flowchart, sequence and state diagrams) or plain steps into good-looking SVG and PNG in ${drawableStyles.length} visual styles. In the browser or from the command line. Free, no sign-up. Each style also has a full spec in Markdown.

${HOW_TO_DRAW}
${PICK}
## Styles

${styles.map((s) => `- [${s.name.en}](${SITE}${specPath(s.id, "en")}): id \`${s.id}\`, ${s.mode}. ${s.summary.en} Best for: ${s.bestFor.en}.${s.recipe ? "" : " An interactive page, spec only: the command and links cannot draw it."}`).join("\n")}

${BY_HAND}
## Optional

- [Gallery](${address("en", "")}): browse the styles
- [Templates](${address("en", "templates.html")}): everyday processes with their text
${guides.map((g) => `- [${g.en.heading}](${address("en", guidePath(g.id))})`).join("\n")}
- [Skill](${SITE}skills/styled-diagrams/SKILL.md): this guide as a skill file for coding agents
- [Source](${REPO}): MIT licensed
${adaptedFrom.map((s) => `- [${s.name}](${s.url}) by ${s.holder}: ${s.count} styles are adapted from it, under the [MIT licence](${SITE}${s.license})`).join("\n")}
`;

export const skillText = `---
name: styled-diagrams
description: Draws flowcharts, architecture, sequence and state diagrams as good-looking SVG in one of ${drawableStyles.length} visual styles, from Mermaid or plain steps. Use when the user wants a diagram or flowchart, wants a Mermaid diagram to look better, or wants diagrams that match a brand colour, a README or a slide deck.
---

# Styled diagrams

Pick a style, write the diagram as Mermaid, and let the gallery lay it out. Do not place boxes by hand.

Pick by where the picture goes: \`blueprint\` or \`swiss\` for engineering docs, \`default\` for articles, \`matcha\` for slides and handbooks, \`sketchy\` for drafts, \`mono-print\` for paper, \`terminal\` or \`blueprint-dark\` for dark pages. If the user names a mood or a colour, see "Pick by mood".

${HOW_TO_DRAW}
${PICK}
## Before you hand it over

Read the report: no errors, and no lines left out that belong to the diagram. If you can view images, look at the SVG. Tell the user which style you used and how to change it.

${BY_HAND}
## Styles

| id | tone | best for |
| --- | --- | --- |
${drawableStyles.map((s) => `| \`${s.id}\` | ${s.mode} | ${s.bestFor.en} |`).join("\n")}
`;
