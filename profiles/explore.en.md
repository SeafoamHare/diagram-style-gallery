# Interactive Click-to-Inspect Architecture

Click any component to open its notes, source paths and security boundary. Good for showing newcomers a system.

When drawing from this spec, keep the user's content and apply only the look described here. Every number is measured from the official specimen.

- Inspiration: Interactive technical tours with a built-in inspector
- Best for: Onboarding, interactive architecture docs, live demos
- Tone: light
- Specimens: https://seafoamhare.github.io/diagram-style-gallery/specimens/explore/architecture.html
- Credit: adapted from [diagram-design](https://github.com/cathrynlavery/diagram-design), Copyright (c) 2025 Cathryn Lavery, [MIT](https://seafoamhare.github.io/diagram-style-gallery/LICENSES/diagram-design-MIT.txt)

## Craft

A static SVG with a small vanilla-JS click inspector: select a node to expand its description and highlight the paths connected to it.

## Colour

| Name | Hex |
| --- | --- |
| Pale paper | `#f5f5f5` |
| Pure white | `#ffffff` |
| Slate ink | `#2d3142` |
| Brick orange | `#bf4520` |
| Link blue | `#2e5aa8` |

## Page skeleton

Fonts: https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500;600&family=Noto+Serif:ital@0;1&family=Noto+Sans+KR:wght@400;500;600&family=Noto+Serif+KR:wght@400&family=Noto+Sans+TC:wght@400;500;600&family=Noto+Serif+TC:wght@400&display=swap

A small uppercase caption (class "eyebrow") sits above the title. The specimen reads "ARCHITECTURE · 2F7FE32 · INTERACTIVE EXPLORER"

```css
:root {
  --color-paper: #f5f5f5;
  --color-paper-2: #ececec;
  --color-card: #ffffff;
  --color-ink: #2d3142;
  --color-muted: #4f5d75;
  --color-rule-solid: #bfc0c0;
  --color-accent: #bf4520;
  --color-link: #2e5aa8;
  --font-sans: 'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif;
  --font-serif: 'Instrument Serif', 'Noto Serif', 'Noto Serif TC', serif;
  --font-mono: 'Geist Mono', ui-monospace, monospace;
}
body { margin: 0; background: var(--color-paper); color: var(--color-ink); font: 1rem/1.55 var(--font-sans); }
.eyebrow { margin: 0 0 .5rem; font-family: var(--font-mono); font-size: 0.66rem; font-weight: 500; letter-spacing: 0.18em; text-transform: uppercase; color: var(--color-muted); }
h1 { font-family: var(--font-serif); font-size: clamp(1.5rem, 2.4vw + 0.75rem, 2rem); font-weight: 400; letter-spacing: -0.02em; }
.diagram-container { overflow-x: auto; background-color: var(--color-paper); background-image: radial-gradient(var(--color-rule-solid) .7px, transparent .8px); background-size: 16px 16px; }
svg { display: block; width: 100%; min-width: 960px; }
```

## Layout

- Canvas: `viewBox="0 0 960 512"`, 40px outer margin, coordinates on a 4px grid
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

## Connectors

| Colour | Width | Dash | Used |
| --- | --- | --- | --- |
|  | undefinedpx |  | 9× |

The legend at the end shows what each colour means. Use the marker whose colour matches the line.

## Type

- Page title: var(--font-serif); clamp(1.5rem, 2.4vw + 0.75rem, 2rem); weight 400; letter-spacing -0.02em
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

## Page furniture around the drawing (CSS)

```css
.page-heading { display:flex; align-items:flex-end; justify-content:space-between; flex-wrap:wrap; gap:.5rem 1.5rem; }
.theme-picker { gap:.5rem; padding-right:0; }
.intro { max-width: 68ch; margin: .6rem 0 1.25rem; color: var(--color-muted); font-size: 0.95rem; }
.map { background: var(--color-paper-2); border: 1px solid var(--color-rule-solid); border-radius: 8px; overflow: hidden; }
.controls { display: flex; align-items: center; flex-wrap: wrap; gap: 1rem; justify-content: space-between; padding: .8rem 1.2rem; border-bottom: 1px solid var(--color-rule-solid); }
.instructions { color: var(--color-muted); font-size: .88rem; margin: 0 0 .9rem; }
.controls { gap: .5rem; padding: .65rem .8rem; }
.map, .diagram-container { overflow: visible; background: var(--color-paper); }
```

## Paste-ready SVG defs

```svg
<defs>
    <marker id="hare-explore-arrow" markerWidth="7" markerHeight="6" refX="7" refY="3" orient="auto">
      <polygon points="0 0,7 3,0 6" fill="context-stroke"/>
    </marker>
  </defs>
```

## Excerpt: a service node, the core link and the focal node

```svg
<text class="edge-label" x="468" y="220" text-anchor="middle">JSON-RPC</text>
<text class="name" x="364" y="142">RPC &amp; Auth Gateway</text>
<text class="purpose" x="336" y="168">core/ · protocol/ · WsGate</text>
<text class="name" x="364" y="280">Agent &amp; Policy Engine</text>
<text class="purpose" x="336" y="316">agent/ · policy · sandbox/mgr</text>
```

> The point of this style is its interaction. Read the specimen source for the script.
