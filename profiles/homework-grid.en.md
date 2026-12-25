# Homework Notebook

Pale green grid paper with pencil-like lines, and the teacher's red pen around what matters. Every child in Taiwan knows it.

When drawing from this spec, keep the user's content and apply only the look described here. Every number is measured from the official specimen.

- Inspiration: The green-grid notebooks of Taiwanese schools, and the teacher's red pen
- Best for: Lesson handouts, class notices, nostalgic themes
- Tone: light
- Specimens: https://seafoamhare.github.io/diagram-style-gallery/specimens/homework-grid/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/homework-grid/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/homework-grid/sequence.html

## Fastest way: let the gallery draw it

Write the diagram as Mermaid (flowchart, sequenceDiagram or stateDiagram) and let the gallery lay it out in this style.

- If you can run commands (Node 20 or later): save it as diagram.mmd and run `npx --yes github:SeafoamHare/diagram-style-gallery diagram.mmd --style homework-grid`. It writes diagram.svg.
- If you cannot: give your user the link https://seafoamhare.github.io/diagram-style-gallery/#draw/homework-grid/<text>, where <text> is the Mermaid text percent-encoded as encodeURIComponent does (line breaks are %0A). It opens the finished picture with PNG and SVG downloads.
- Put a title in front matter (---, title: …, ---). Mark the one box that matters with :::core; :::user, :::external, :::db and :::sandbox set the other roles.

Draw by hand from the numbers below only when the diagram needs a layout of its own.

## Craft

Pale green grid paper #eef6e6; hand-drawn lines in notebook green #2c7a4b, the key box hatched in red pen #d02a1e, dark green text #1d4a30.

## Colour

| Name | Hex |
| --- | --- |
| Grid paper | `#eef6e6` |
| Paper white | `#fbfef7` |
| Notebook green | `#2c7a4b` |
| Red pen | `#d02a1e` |
| Dark green | `#1d4a30` |

## Page skeleton

Fonts: https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500;600&family=Noto+Serif:ital@0;1&family=Noto+Sans+TC:wght@400;500;600;700&family=Noto+Serif+TC:wght@400;600&display=swap

A small uppercase caption (class "eyebrow") sits above the title. The specimen reads "ARCHITECTURE · HOMEWORK NOTEBOOK"

```css
:root {
  --color-paper: #eef6e6;
  --color-ink: #1d4a30;
  --color-muted: #2c6242;
  --color-accent: #d02a1e;
  --font-sans: 'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif;
  --font-mono: 'Geist Mono', ui-monospace, monospace;
}
body { font-family: var(--font-sans); background: var(--color-paper); color: var(--color-ink); min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 3rem 2rem; }
.frame { max-width: 1200px; width: 100%; min-width: 0; }
.eyebrow { font-family: var(--font-mono); font-size: 0.66rem; font-weight: 500; letter-spacing: 0.18em; text-transform: uppercase; color: var(--color-muted); margin-bottom: 0.45rem; }
.diagram-container { width: 100%; overflow-x: auto; }
svg { width: 100%; min-width: 960px; display: block; }
```

## Layout

- Canvas: `viewBox="0 0 960 68"`, 40px outer margin, coordinates on a 4px grid
- Paint order: backdrop → zones → connectors → link labels → nodes → legend
- Connectors are orthogonal with 8px rounded corners; spread the ports when several share a side
- Link labels sit on a 12px-high rectangle in the background colour

## More than about 12 boxes

- Enlarge the `viewBox` instead of shrinking the text. Redraw backdrop, frame and edge marks along the new canvas. In a single SVG file, draw the CSS furniture as shapes too.
- Leave at least 30px between boxes, 34px between zones, 13px between parallel lines, and a straight 20px before each arrowhead.
- Zones can be nested: inset each level by 18px, and by 34px on the side with the label. A link to a whole zone stops at its frame.
- Draw asynchronous or optional links in the muted text colour with a `4,3` dash. Draw a critical path in the focal node's outline colour, 0.3px thicker; there is still one focal node.
- Draw a queue or bus as an ordinary node with its topics in the subtitle. List every kind of line you used in the legend.
- Check at the end: no line runs through a box, no text leaves its box, every label sits on its own line.

## Type

- Page title: —
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| Family | Size | Weight | Spacing | Colours | Used for |
| --- | --- | --- | --- | --- | --- |
| sans | 24px | 500 |  | `#1d4a30` | hare_code architecture: decisions kept apart from execution |

Small Latin text is 7–9px, which suits full-width display. If the drawing will be shown smaller (in a README, for example), scale all type up together to at least 11px.

## Excerpt: start, decision and highlighted step of a flowchart

```svg
<g transform="translate(210 14)">
<g>
  <path d="M110 88C108.4 104.1 111.3 120.2 110 134" fill="none" stroke="#2c7a4b" stroke-width="1.6"/>
  <path d="M110 206C107.6 229.1 111.9 252.2 110 272" fill="none" stroke="#2c7a4b" stroke-width="1.6"/>
</g>
<rect x="94.1" y="233" width="31.79" height="18" rx="2" fill="#eef6e6"/><text x="110" y="246" fill="#286b43" font-size="11" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">yes</text>
<g>
  <rect x="44" y="36" width="132" height="52" rx="26" fill="#eef6e6"/>
  <rect x="44" y="36" width="132" height="52" rx="26" fill="#e2f0d6"/><path d="M69.4 36.5Q110 35.7 150.7 36.9A26.5 26 0 0 1 176.7 62.5L176.3 61.5A26 26.5 0 0 1 150.7 87.5Q110 88.3 69.4 87A25.5 26 0 0 1 43.4 61.5L43.8 62.5A26 25.5 0 0 1 72.9 36.1M71.1 35.2Q109.9 36.6 148.7 34.5A25.1 26 0 0 1 174.7 61.2L175.5 63A26 25.1 0 0 1 148.7 89Q109.9 87.5 71.1 89.7A26.9 26 0 0 1 45.1 63L44.4 61.2A26 26.9 0 0 1 64.8 35.9" fill="none" stroke="#2c6242" stroke-width="1.5" stroke-linecap="round"/>
  <text x="110" y="66" fill="#1d4a30" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">Start</text>
</g>
<g>
  <polygon points="110,134 184,170 110,206 36,170" fill="#eef6e6"/>
  <polygon points="110,134 184,170 110,206 36,170" fill="#fbfef7"/><path d="M108.6 133.9C135.3 148.4 160.2 158.3 182.9 169.9M184.7 169.7C162.4 182 134.5 193.3 110 205.7M109.2 205.5C87.7 193.9 60.7 178.7 35.7 170.3M35.9 169.5C57.3 159.1 85.1 145.5 111.4 132.6M110 135.3C136.2 144.9 159.3 158.3 185.5 168.8M185.2 170.2C158 183.3 135.5 196.7 110.4 207.4M110.2 205.3C84.3 194.7 58.9 181 37.2 169.8M35 168.8C59.8 155.3 84.5 146.5 109.3 133" fill="none" stroke="#1d4a30" stroke-width="1.6" stroke-linecap="round"/>
  <text x="110" y="174" fill="#1d4a30" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">In stock?</text>
</g>
<g>
  <rect x="44" y="272" width="132" height="52" rx="4" fill="#eef6e6"/>
  <rect x="44" y="272" width="132" height="52" rx="4" fill="#fde9e6"/><rect x="44" y="272" width="132" height="52" rx="4" fill="none"/><path d="M42.7 273.4C85.6 270.4 135.6 271.1 174.7 271.5M177.2 273C175.2 290 176.7 308.5 177.4 324.1M176.5 322.7C131.1 324.8 85.3 321.9 44.2 324.9M43.7 322.7C43.3 308.7 45.3 288.8 45.1 271.4M42.5 272.8C87.1 273.4 135.3 273.5 177 270.4M175.9 270.5C175.1 290.1 174.8 307.7 176.1 324.6M176.9 324C134.7 322.5 84.3 325.9 44.5 325.1M43.5 322.7C44.7 306.5 45.1 287.8 45 272" fill="none" stroke="#d02a1e" stroke-width="1.75" stroke-linecap="round"/>
  <text x="110" y="302" fill="#1d4a30" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">Ship it</text>
</g>
</g>
```
