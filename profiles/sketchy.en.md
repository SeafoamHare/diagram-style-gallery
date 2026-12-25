# Hand-Drawn Whiteboard Filter

Lines wobble slightly, as if drawn with a whiteboard marker. Friendly and informal. Good for a draft that is still being discussed.

When drawing from this spec, keep the user's content and apply only the look described here. Every number is measured from the official specimen.

- Inspiration: Excalidraw and team whiteboard sketches
- Best for: Brainstorms, early architecture discussions, relaxed tutorials
- Tone: light
- Specimens: https://seafoamhare.github.io/diagram-style-gallery/specimens/sketchy/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/sketchy/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/sketchy/sequence.html
- Credit: adapted from [diagram-design](https://github.com/cathrynlavery/diagram-design), Copyright (c) 2025 Cathryn Lavery, [MIT](https://seafoamhare.github.io/diagram-style-gallery/LICENSES/diagram-design-MIT.txt)

## Fastest way: let the gallery draw it

Write the diagram as Mermaid (flowchart, sequenceDiagram or stateDiagram) and let the gallery lay it out in this style.

- If you can run commands (Node 20 or later): save it as diagram.mmd and run `npx --yes github:SeafoamHare/diagram-style-gallery diagram.mmd --style sketchy`. It writes diagram.svg.
- If you cannot: give your user the link https://seafoamhare.github.io/diagram-style-gallery/#draw/sketchy/<text>, where <text> is the Mermaid text percent-encoded as encodeURIComponent does (line breaks are %0A). It opens the finished picture with PNG and SVG downloads.
- Put a title in front matter (---, title: …, ---). Mark the one box that matters with :::core; :::user, :::external, :::db and :::sandbox set the other roles.

Draw by hand from the numbers below only when the diagram needs a layout of its own.

## Craft

Hand-drawn strokes from SVG feTurbulence plus feDisplacementMap, applied to shapes only so text stays sharp.

## Colour

| Name | Hex |
| --- | --- |
| Whiteboard grey | `#f5f5f5` |
| Pure white | `#ffffff` |
| Slate ink | `#2d3142` |
| Orange-red pen | `#bf4520` |
| Blue pen | `#2e5aa8` |

Extra text shades: `#4f5d75` `#5a6580`

## Page skeleton

Fonts: https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500;600&family=Noto+Serif:ital@0;1&family=Noto+Sans+KR:wght@400;500;600&family=Noto+Serif+KR:wght@400&family=Noto+Sans+TC:wght@400;500;600&family=Noto+Serif+TC:wght@400&display=swap

A small uppercase caption (class "eyebrow") sits above the title. The specimen reads "ARCHITECTURE · 2F7FE32 · SKETCHY"

```css
:root {
  --color-paper: #f5f5f5;
  --color-ink: #2d3142;
  --color-muted: #4f5d75;
  --color-accent: #bf4520;
  --font-sans: 'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif;
  --font-serif: 'Instrument Serif', 'Noto Serif', 'Noto Serif TC', serif;
  --font-mono: 'Geist Mono', ui-monospace, monospace;
}
body { font-family: var(--font-sans); background: var(--color-paper); color: var(--color-ink); min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 3rem 2rem; }
.frame { max-width: 1200px; width: 100%; min-width: 0; }
.eyebrow { font-family: var(--font-mono); font-size: 0.66rem; font-weight: 500; letter-spacing: 0.18em; text-transform: uppercase; color: var(--color-muted); margin-bottom: 0.5rem; }
h1 { font-family: var(--font-serif); font-size: clamp(1.5rem, 2.4vw + 0.75rem, 2rem); font-weight: 400; letter-spacing: -0.02em; line-height: 1.2; color: var(--color-ink); margin-bottom: 1.5rem; }
.diagram-container { width: 100%; overflow-x: auto; }
svg { width: 100%; min-width: 960px; display: block; }
```

## Layout

- Canvas: `viewBox="0 0 960 600"`, 40px outer margin, coordinates on a 4px grid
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

## Nodes

| Role | Size | Fill | Outline | Radius | Dash | Filter | Tag | Title / subtitle y |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Focal node (exactly one) | 200×96 | `rgba(191,69,32,0.08)` | `#bf4520` 1.2px | 6px |  |  | CORE | 48 / 68 |
| Service | 200×72 | `#ffffff` | `#2d3142` 1px | 6px |  |  | GATEWAY | 40 / 56 |
| User or input | 152×72 | `rgba(79,93,117,0.10)` | `#5a6580` 1px | 6px |  |  | CLI / TUI | 40 / 56 |
| External system | 216×64 | `rgba(45,49,66,0.03)` | `rgba(45,49,66,0.30)` 1px | 6px |  |  | EXT | 36 / 52 |
| Optional component | 216×64 | `rgba(45,49,66,0.02)` | `rgba(45,49,66,0.20)` 1px | 6px | `4,3` |  | OPT | 36 / 52 |
| Isolated / sandboxed | 216×80 | `rgba(191,69,32,0.05)` | `rgba(191,69,32,0.50)` 1.2px | 6px | `4,4` |  | SANDBOX | 44 / 60 |
| Data store | 216×64 | `rgba(45,49,66,0.05)` | `#4f5d75` 1px | 6px |  |  | STORE | 36 / 52 |

y is measured from the node's top edge; text is centred. The tag sits 8px inside the top-left corner and is 12px high. Widths may follow the content, but keep one width per column.

## Connectors

| Colour | Width | Dash | Used |
| --- | --- | --- | --- |
| `#2e5aa8` | 1.2px |  | 4× |
| `#4f5d75` | 1px | `4,3` | 4× |
| `#bf4520` | 1.4px |  | 3× |
| `#4f5d75` | 1.2px |  | 2× |

The legend at the end shows what each colour means. Use the marker whose colour matches the line.

## Type

- Page title: var(--font-serif); clamp(1.5rem, 2.4vw + 0.75rem, 2rem); weight 400; letter-spacing -0.02em
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| Family | Size | Weight | Spacing | Colours | Used for |
| --- | --- | --- | --- | --- | --- |
| sans | 12px | 600 |  | `#2d3142` | hare chat / tui, Envoy Gateway, RPC & Auth Gateway |
| sans | 12px | 500 |  | `#4f5d75` | Core, Sandbox, Service |
| mono | 9px | 400 |  | `#4f5d75` | cli/ · tui/ · rpc, TLS :443 · IP list, core/ · protocol/ · WsGate |
| mono | 8px | 400 | 0.06em | `#2e5aa8` `#5a6580` `#bf4520` `#4f5d75` | WSS :443, TCP :7437, WS :7438 |
| mono | 7px | 400 | 0.14em | `#5a6580` `#2d3142` `#bf4520` `#4f5d75` | CLIENT & INGRESS, HARE-CORE POD, CLI / TUI |

Small Latin text is 7–9px, which suits full-width display. If the drawing will be shown smaller (in a README, for example), scale all type up together to at least 11px.

## Paste-ready SVG defs

```svg
<defs>
  <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#4f5d75"/>
  </marker>
  <marker id="arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#bf4520"/>
  </marker>
  <marker id="arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#2e5aa8"/>
  </marker>
  <filter id="sketchy" x="-4%" y="-4%" width="108%" height="108%">
    <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed="4"/>
    <feDisplacementMap in="SourceGraphic" scale="2.4"/>
  </filter>
</defs>
```

## Backdrop, zone and zone label

A zone is larger than its content: 12px left and right, 40px above (including the label), at least 28px below.

```svg
<rect width="100%" height="100%" fill="#f5f5f5"/>
<rect x="40" y="92" width="176" height="332" rx="8" fill="rgba(45,49,66,0.02)" stroke="rgba(45,49,66,0.10)" stroke-width="0.8"/>
<rect x="80" y="96" width="96" height="12" rx="2" fill="#f5f5f5"/>
<rect x="320" y="92" width="224" height="332" rx="8" fill="rgba(45,49,66,0.02)" stroke="rgba(45,49,66,0.10)" stroke-width="0.8"/>
```

## Excerpt: a service node, the core link and the focal node

```svg
<line x1="432" y1="204" x2="432" y2="268" stroke="#bf4520" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<line x1="532" y1="320" x2="704" y2="320" stroke="#bf4520" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<rect x="440" y="228" width="60" height="12" rx="2" fill="#f5f5f5"/>
<rect x="332" y="132" width="200" height="72" rx="6" fill="#f5f5f5"/>
<rect x="332" y="132" width="200" height="72" rx="6" fill="#ffffff" stroke="#2d3142" stroke-width="1"/>
<rect x="340" y="140" width="44" height="12" rx="2" fill="transparent" stroke="rgba(45,49,66,0.40)" stroke-width="0.8"/>
<rect x="332" y="268" width="200" height="96" rx="6" fill="#f5f5f5"/>
<rect x="332" y="268" width="200" height="96" rx="6" fill="rgba(191,69,32,0.08)" stroke="#bf4520" stroke-width="1.2"/>
<rect x="340" y="276" width="32" height="12" rx="2" fill="transparent" stroke="rgba(191,69,32,0.50)" stroke-width="0.8"/>
<text x="470" y="237" fill="#bf4520" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">JSON-RPC</text>
<text x="362" y="149" fill="#2d3142" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">GATEWAY</text>
<text x="432" y="172" fill="#2d3142" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">RPC &amp; Auth Gateway</text>
<text x="432" y="188" fill="#4f5d75" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">core/ · protocol/ · WsGate</text>
<text x="356" y="285" fill="#bf4520" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">CORE</text>
<text x="432" y="316" fill="#2d3142" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">Agent &amp; Policy Engine</text>
<text x="432" y="336" fill="#4f5d75" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">agent/ · policy · sandbox/mgr</text>
```

## Excerpt: start, decision and highlighted step of a flowchart

```svg
<g transform="translate(210 0)">
<g>
  <path d="M110 88C108.4 104.1 111.3 120.2 110 134" fill="none" stroke="#1e56a0" stroke-width="1.3" marker-end="url(#arrow-link)"/>
  <path d="M110 206C107.6 229.1 111.9 252.2 110 272" fill="none" stroke="#1e56a0" stroke-width="1.3" marker-end="url(#arrow-link)"/>
</g>
<rect x="94.1" y="233" width="31.79" height="18" rx="2" fill="#faf9f5"/><text x="110" y="246" fill="#1e56a0" font-size="11" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">yes</text>
<g>
  <rect x="44" y="36" width="132" height="52" rx="26" fill="#faf9f5"/>
  <rect x="44" y="36" width="132" height="52" rx="26" fill="#f3f1ea"/><path d="M69.4 36.5Q110 35.7 150.7 36.9A26.5 26 0 0 1 176.7 62.5L176.3 61.5A26 26.5 0 0 1 150.7 87.5Q110 88.3 69.4 87A25.5 26 0 0 1 43.4 61.5L43.8 62.5A26 25.5 0 0 1 72.9 36.1M71.1 35.2Q109.9 36.6 148.7 34.5A25.1 26 0 0 1 174.7 61.2L175.5 63A26 25.1 0 0 1 148.7 89Q109.9 87.5 71.1 89.7A26.9 26 0 0 1 45.1 63L44.4 61.2A26 26.9 0 0 1 64.8 35.9" fill="none" stroke="#505050" stroke-width="1.05" stroke-linecap="round"/>
  <text x="110" y="66" fill="#232323" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">Start</text>
</g>
<g>
  <polygon points="110,134 184,170 110,206 36,170" fill="#faf9f5"/>
  <polygon points="110,134 184,170 110,206 36,170" fill="#ffffff"/><path d="M108.6 133.9C135.3 148.4 160.2 158.3 182.9 169.9M184.7 169.7C162.4 182 134.5 193.3 110 205.7M109.2 205.5C87.7 193.9 60.7 178.7 35.7 170.3M35.9 169.5C57.3 159.1 85.1 145.5 111.4 132.6M110 135.3C136.2 144.9 159.3 158.3 185.5 168.8M185.2 170.2C158 183.3 135.5 196.7 110.4 207.4M110.2 205.3C84.3 194.7 58.9 181 37.2 169.8M35 168.8C59.8 155.3 84.5 146.5 109.3 133" fill="none" stroke="#232323" stroke-width="1.3" stroke-linecap="round"/>
  <text x="110" y="174" fill="#232323" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">In stock?</text>
</g>
<g>
  <rect x="44" y="272" width="132" height="52" rx="6" fill="#faf9f5"/>
  <rect x="44" y="272" width="132" height="52" rx="6" fill="#fbece9"/><rect x="44" y="272" width="132" height="52" rx="6" fill="none"/><path d="M49.4 272.4Q110 271.6 170.7 272.8A6.5 6 0 0 1 176.7 278.4L176.3 317.4A6 6.5 0 0 1 170.7 323.4Q110 324.3 49.4 323.1A5.5 6 0 0 1 43.4 317.4L43.8 278.4A6 5.5 0 0 1 52.9 272.1M51.1 271.2Q109.9 272.6 168.7 270.5A5.1 6 0 0 1 174.7 277.2L175.5 319A6 5.1 0 0 1 168.7 325Q109.9 323.6 51.1 325.7A6.9 6 0 0 1 45.1 319L44.4 277.2A6 6.9 0 0 1 44.8 271.9" fill="none" stroke="#b8352a" stroke-width="1.3" stroke-linecap="round"/>
  <text x="110" y="302" fill="#232323" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">Ship it</text>
</g>
</g>
```

## Legend

```svg
<text x="812" y="464" fill="#4f5d75" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">JSONL · tasks · git PVC</text>
<text x="40" y="540" fill="#4f5d75" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" letter-spacing="0.18em">LEGEND</text>
<text x="64" y="566" fill="#4f5d75" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Core</text>
<text x="152" y="566" fill="#4f5d75" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Sandbox</text>
<text x="240" y="566" fill="#4f5d75" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Service</text>
<text x="328" y="566" fill="#4f5d75" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Store</text>
<text x="392" y="566" fill="#4f5d75" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">External</text>
<text x="492" y="566" fill="#4f5d75" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Core path</text>
<text x="596" y="566" fill="#4f5d75" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">API</text>
<text x="704" y="566" fill="#4f5d75" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Internal</text>
<text x="808" y="566" fill="#4f5d75" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Local / opt.</text>
```
