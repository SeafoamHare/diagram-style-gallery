# Soviet Constructivism · 1925

A heavy black banner with a red edge, red and black triangles cutting the corners, and solid red and black blocks with reversed text.

When drawing from this spec, keep the user's content and apply only the look described here. Every number is measured from the official specimen.

- Inspiration: 1925 Soviet Constructivist posters (Rodchenko, El Lissitzky)
- Best for: Technical manifestos, launch covers, diagrams people remember
- Tone: light
- Specimens: https://seafoamhare.github.io/diagram-style-gallery/specimens/constructivism/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/constructivism/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/constructivism/sequence.html

## Fastest way: let the gallery draw it

Write the diagram as Mermaid (flowchart, sequenceDiagram or stateDiagram) and let the gallery lay it out in this style.

- If you can run commands (Node 20 or later): save it as diagram.mmd and run `npx --yes github:SeafoamHare/diagram-style-gallery diagram.mmd --style constructivism`. It writes diagram.svg.
- If you cannot: give your user the link https://seafoamhare.github.io/diagram-style-gallery/#draw/constructivism/<text>, where <text> is the Mermaid text percent-encoded as encodeURIComponent does (line breaks are %0A). It opens the finished picture with PNG and SVG downloads.
- Put a title in front matter (---, title: …, ---). Mark the one box that matters with :::core; :::user, :::external, :::db and :::sandbox set the other roles.

Draw by hand from the numbers below only when the diagram needs a layout of its own.

## Craft

Aged poster paper #efe5cf, a black top banner with a red edge, geometric triangles cutting the four corners; core and gateway are solid constructivist red #b21b16 and charcoal #141414 with reversed text.

## Colour

| Name | Hex |
| --- | --- |
| Aged newsprint | `#efe5cf` |
| Constructivist red | `#b21b16` |
| Charcoal | `#141414` |
| Cream text | `#f7f1e1` |
| Deep taupe | `#3f3a32` |

Extra text shades: `#d6cab0` `#544d41`

## Page skeleton

Fonts: https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500;600;700&family=Noto+Serif:ital@0;1&family=Noto+Sans+KR:wght@400;500;600&family=Noto+Serif+KR:wght@400&family=Noto+Sans+TC:wght@400;500;600;700&family=Noto+Serif+TC:wght@400;600&display=swap

A small uppercase caption (class "eyebrow") sits above the title. The specimen reads "ARCHITECTURE · 2F7FE32 · SOVIET CONSTRUCTIVISM · 1925"

```css
:root {
  --color-paper: #efe5cf;
  --color-ink: #141414;
  --color-muted: #3f3a32;
  --color-accent: #b21b16;
  --font-sans: 'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif;
  --font-mono: 'Geist Mono', ui-monospace, monospace;
}
body { font-family: var(--font-sans); background: var(--color-paper); color: var(--color-ink); min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 3rem 2rem; }
.frame { max-width: 1200px; width: 100%; min-width: 0; }
.eyebrow { font-family: var(--font-mono); font-size: 0.66rem; font-weight: 500; letter-spacing: 0.18em; text-transform: uppercase; color: var(--color-muted); margin-bottom: 0.5rem; }
h1 { font-family: 'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif; font-size: clamp(1.5rem, 2.4vw + 0.75rem, 2rem); font-weight: 700; letter-spacing: -0.02em; line-height: 1.2; color: var(--color-ink); margin-bottom: 1.5rem; }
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
| Focal node (exactly one) | 200×96 | `#b21b16` | `#141414` 2px | 0px |  |  | CORE | 48 / 68 |
| Service | 200×72 | `#141414` | `#141414` 1.8px | 0px |  |  | GATEWAY | 40 / 56 |
| User or input | 152×72 | `rgba(63,58,50,0.10)` | `#544d41` 1.8px | 0px |  |  | CLI / TUI | 40 / 56 |
| External system | 216×64 | `rgba(20,20,20,0.03)` | `rgba(20,20,20,0.30)` 1.8px | 0px |  |  | EXT | 36 / 52 |
| Optional component | 216×64 | `rgba(20,20,20,0.02)` | `rgba(20,20,20,0.20)` 1.8px | 0px | `4,3` |  | OPT | 36 / 52 |
| Isolated / sandboxed | 216×80 | `rgba(178,27,22,0.05)` | `rgba(178,27,22,0.50)` 2px | 0px | `4,4` |  | SANDBOX | 44 / 60 |
| Data store | 216×64 | `rgba(20,20,20,0.05)` | `#3f3a32` 1.8px | 0px |  |  | STORE | 36 / 52 |

y is measured from the node's top edge; text is centred. The tag sits 8px inside the top-left corner and is 12px high. Widths may follow the content, but keep one width per column.

## Connectors

| Colour | Width | Dash | Used |
| --- | --- | --- | --- |
| `#3f3a32` | 1.8px | `4,3` | 4× |
| `#141414` | 2px |  | 3× |
| `#b21b16` | 2.4px |  | 3× |
| `#3f3a32` | 2px |  | 2× |

The legend at the end shows what each colour means. Use the marker whose colour matches the line.

## Type

- Page title: 'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif; clamp(1.5rem, 2.4vw + 0.75rem, 2rem); weight 700; letter-spacing -0.02em
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| Family | Size | Weight | Spacing | Colours | Used for |
| --- | --- | --- | --- | --- | --- |
| sans | 12px | 600 |  | `#141414` `#f7f1e1` | hare chat / tui, Envoy Gateway, RPC & Auth Gateway |
| sans | 12px | 500 |  | `#3f3a32` | Core, Sandbox, Service |
| mono | 9px | 400 |  | `#3f3a32` `#d6cab0` `#efe5cf` | cli/ · tui/ · rpc, TLS :443 · IP list, core/ · protocol/ · WsGate |
| mono | 8px | 400 | 0.06em | `#141414` `#544d41` `#b21b16` `#3f3a32` | WSS :443, TCP :7437, WS :7438 |
| mono | 7px | 400 | 0.14em | `#544d41` `#efe5cf` `#f7f1e1` `#b21b16` `#3f3a32` | CLIENT & INGRESS, HARE-CORE POD, CLI / TUI |

Small Latin text is 7–9px, which suits full-width display. If the drawing will be shown smaller (in a README, for example), scale all type up together to at least 11px.

## Page furniture around the drawing (CSS)

```css
.poster-head { background: #141414; color: #efe5cf; padding: 1.15rem 1.5rem; border-bottom: 5px solid #b21b16; margin-bottom: 1.25rem; display: flex; align-items: center; gap: 1rem; }
.poster-mark { width: 22px; height: 22px; background: #b21b16; flex-shrink: 0; }
.poster-head .eyebrow { color: #d6cab0; margin-bottom: 0.25rem; }
.poster-head h1 { color: #f7f1e1; margin-bottom: 0; letter-spacing: 0.01em; }
```

## Paste-ready SVG defs

```svg
<defs>
  <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#3f3a32"/>
  </marker>
  <marker id="arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#b21b16"/>
  </marker>
  <marker id="arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#141414"/>
  </marker>
</defs>
```

## Backdrop, zone and zone label

A zone is larger than its content: 12px left and right, 40px above (including the label), at least 28px below.

```svg
<rect width="100%" height="100%" fill="#efe5cf"/>
<polygon points="960,0 916,0 960,44" fill="#b21b16"/>
<polygon points="0,600 0,564 36,600" fill="#141414"/>
<rect x="40" y="92" width="176" height="332" rx="0" fill="rgba(20,20,20,0.02)" stroke="rgba(20,20,20,0.10)" stroke-width="0.8"/>
<rect x="80" y="96" width="96" height="12" rx="0" fill="#efe5cf"/>
<text x="128" y="105" fill="#544d41" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.14em">CLIENT &amp; INGRESS</text>
```

## Excerpt: a service node, the core link and the focal node

```svg
<line x1="432" y1="204" x2="432" y2="268" stroke="#b21b16" stroke-width="2.4" marker-end="url(#arrow-accent)"/>
<line x1="532" y1="320" x2="704" y2="320" stroke="#b21b16" stroke-width="2.4" marker-end="url(#arrow-accent)"/>
<rect x="440" y="228" width="60" height="12" rx="0" fill="#efe5cf"/>
<text x="470" y="237" fill="#b21b16" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">JSON-RPC</text>
<rect x="332" y="132" width="200" height="72" rx="0" fill="#efe5cf"/>
<rect x="332" y="132" width="200" height="72" rx="0" fill="#141414" stroke="#141414" stroke-width="1.8"/>
<rect x="340" y="140" width="44" height="12" rx="0" fill="transparent" stroke="#efe5cf" stroke-width="0.8"/>
<text x="362" y="149" fill="#efe5cf" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">GATEWAY</text>
<text x="432" y="172" fill="#f7f1e1" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">RPC &amp; Auth Gateway</text>
<text x="432" y="188" fill="#d6cab0" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">core/ · protocol/ · WsGate</text>
<rect x="332" y="268" width="200" height="96" rx="0" fill="#efe5cf"/>
<rect x="332" y="268" width="200" height="96" rx="0" fill="#b21b16" stroke="#141414" stroke-width="2"/>
<rect x="340" y="276" width="32" height="12" rx="0" fill="transparent" stroke="#f7f1e1" stroke-width="0.8"/>
<text x="356" y="285" fill="#f7f1e1" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">CORE</text>
<text x="432" y="316" fill="#f7f1e1" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">Agent &amp; Policy Engine</text>
<text x="432" y="336" fill="#efe5cf" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">agent/ · policy · sandbox/mgr</text>
```

## Excerpt: start, decision and highlighted step of a flowchart

```svg
<g transform="translate(210 69)">
<g>
  <path d="M 110,88 L 110,134" fill="none" stroke="#141414" stroke-width="2" marker-end="url(#arrow-link)"/>
  <path d="M 110,206 L 110,272" fill="none" stroke="#141414" stroke-width="2" marker-end="url(#arrow-link)"/>
</g>
<rect x="94.1" y="233" width="31.79" height="18" rx="0" fill="#efe5cf"/><text x="110" y="246" fill="#141414" font-size="11" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">yes</text>
<g>
  <rect x="44" y="36" width="132" height="52" rx="26" fill="#efe5cf"/>
  <rect x="44" y="36" width="132" height="52" rx="26" fill="#141414" stroke="#141414" stroke-width="1.5"/>
  <text x="110" y="66" fill="#f9f8f4" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">Start</text>
</g>
<g>
  <polygon points="110,134 184,170 110,206 36,170" fill="#efe5cf"/>
  <polygon points="110,134 184,170 110,206 36,170" fill="#b21b16" stroke="#141414" stroke-width="2"/>
  <text x="110" y="174" fill="#f9f8f4" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">In stock?</text>
</g>
<g>
  <rect x="44" y="272" width="132" height="52" rx="0" fill="#efe5cf"/>
  <rect x="44" y="272" width="132" height="52" rx="0" fill="#b21b16" stroke="#141414" stroke-width="1.75"/>
  <text x="110" y="302" fill="#f9f8f4" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">Ship it</text>
</g>
</g>
```

## Legend

```svg
<line x1="40" y1="524" x2="920" y2="524" stroke="rgba(20,20,20,0.12)" stroke-width="0.8"/>
<text x="40" y="540" fill="#3f3a32" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" letter-spacing="0.18em">LEGEND</text>
<rect x="40" y="556" width="16" height="12" rx="0" fill="#b21b16" stroke="#141414" stroke-width="1.8"/>
<text x="64" y="566" fill="#3f3a32" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Core</text>
<rect x="136" y="556" width="16" height="12" rx="0" fill="rgba(178,27,22,0.05)" stroke="rgba(178,27,22,0.50)" stroke-width="1.8" stroke-dasharray="3,2"/>
<text x="160" y="566" fill="#3f3a32" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Sandbox</text>
<rect x="232" y="556" width="16" height="12" rx="0" fill="#f7f1e1" stroke="#141414" stroke-width="1.8"/>
<text x="256" y="566" fill="#3f3a32" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Service</text>
<rect x="328" y="556" width="16" height="12" rx="0" fill="rgba(20,20,20,0.05)" stroke="#3f3a32" stroke-width="1.8"/>
<text x="352" y="566" fill="#3f3a32" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Store</text>
<rect x="404" y="556" width="16" height="12" rx="0" fill="rgba(20,20,20,0.03)" stroke="rgba(20,20,20,0.30)" stroke-width="1.8"/>
<text x="428" y="566" fill="#3f3a32" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">External</text>
<line x1="504" y1="562" x2="532" y2="562" stroke="#b21b16" stroke-width="2.4" marker-end="url(#arrow-accent)"/>
<text x="540" y="566" fill="#3f3a32" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Main / remote</text>
<line x1="652" y1="562" x2="680" y2="562" stroke="#3f3a32" stroke-width="2" marker-end="url(#arrow)"/>
<text x="688" y="566" fill="#3f3a32" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Internal</text>
<line x1="764" y1="562" x2="792" y2="562" stroke="#3f3a32" stroke-width="1.8" stroke-dasharray="4,3" marker-end="url(#arrow)"/>
<text x="800" y="566" fill="#3f3a32" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Local / opt.</text>
```
