# Memphis 1981

Dotted pink wall, yellow diamonds, red blocks and teal lines, with three little shapes in the corner. Loud, funny and hard to forget.

When drawing from this spec, keep the user's content and apply only the look described here. Every number is measured from the official specimen.

- Inspiration: The Memphis Group, Milan 1981
- Best for: Event posters, social posts, creative classes
- Tone: light
- Specimens: https://seafoamhare.github.io/diagram-style-gallery/specimens/memphis/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/memphis/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/memphis/sequence.html

## Fastest way: let the gallery draw it

Write the diagram as Mermaid (flowchart, sequenceDiagram or stateDiagram) and let the gallery lay it out in this style.

- If you can run commands (Node 20 or later): save it as diagram.mmd and run `npx --yes github:SeafoamHare/diagram-style-gallery diagram.mmd --style memphis`. It writes diagram.svg.
- If you cannot: give your user the link https://seafoamhare.github.io/diagram-style-gallery/#draw/memphis/<text>, where <text> is the Mermaid text percent-encoded as encodeURIComponent does (line breaks are %0A). It opens the finished picture with PNG and SVG downloads.
- Put a title in front matter (---, title: …, ---). Mark the one box that matters with :::core; :::user, :::external, :::db and :::sandbox set the other roles.

Draw by hand from the numbers below only when the diagram needs a layout of its own.

## Craft

Pink canvas #ffd9e8 with a dot pattern, heavy 2.1px black outlines and hard shadows; tomato red #d3203f for the key box, lemon yellow #ffd400 for decisions, teal #0b7f80 connectors.

## Colour

| Name | Hex |
| --- | --- |
| Pink wall | `#ffd9e8` |
| Tomato red | `#d3203f` |
| Lemon yellow | `#ffd400` |
| Teal | `#0b7f80` |
| Ink black | `#161616` |

## Page skeleton

Fonts: https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500;600&family=Noto+Serif:ital@0;1&family=Noto+Sans+TC:wght@400;500;600;700&family=Noto+Serif+TC:wght@400;600&display=swap

A small uppercase caption (class "eyebrow") sits above the title. The specimen reads "ARCHITECTURE · MEMPHIS · MILAN 1981"

```css
:root {
  --color-paper: #ffd9e8;
  --color-ink: #161616;
  --color-muted: #3b2a3c;
  --color-accent: #d3203f;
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

- Canvas: `viewBox="0 0 960 70"`, 40px outer margin, coordinates on a 4px grid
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
| sans | 24px | 700 |  | `#161616` | hare_code architecture: decisions kept apart from execution |

Small Latin text is 7–9px, which suits full-width display. If the drawing will be shown smaller (in a README, for example), scale all type up together to at least 11px.

## Excerpt: start, decision and highlighted step of a flowchart

```svg
<g transform="translate(210 84)">
<g>
  <path d="M 110,88 L 110,134" fill="none" stroke="#0b7f80" stroke-width="2.1"/>
  <path d="M 110,206 L 110,272" fill="none" stroke="#0b7f80" stroke-width="2.1"/>
</g>
<rect x="94.1" y="233" width="31.79" height="18" rx="2" fill="#ffd9e8"/><text x="110" y="246" fill="#0e5f61" font-size="11" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">yes</text>
<g>
  <rect x="44" y="36" width="132" height="52" rx="26" fill="#ffd9e8"/>
  <rect x="44" y="36" width="132" height="52" rx="26" fill="#0b7f80" stroke="#161616" stroke-width="2.1"/>
  <text x="110" y="66" fill="#f9f8f4" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">Start</text>
</g>
<g>
  <polygon points="110,134 184,170 110,206 36,170" fill="#ffd9e8"/>
  <polygon points="110,134 184,170 110,206 36,170" fill="#ffd400" stroke="#161616" stroke-width="2.1"/>
  <text x="110" y="174" fill="#141517" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">In stock?</text>
</g>
<g>
  <rect x="44" y="272" width="132" height="52" rx="6" fill="#ffd9e8"/>
  <rect x="44" y="272" width="132" height="52" rx="6" fill="#d3203f" stroke="#161616" stroke-width="2.1"/>
  <text x="110" y="302" fill="#f9f8f4" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">Ship it</text>
</g>
</g>
```
