# Apollo Flight Manual Schematic

An A–D / 1–3 coordinate frame, a drafting grid and a title block (TITLE / SHEET / SCALE) along the bottom, like a page torn from a spacecraft manual.

When drawing from this spec, keep the user's content and apply only the look described here. Every number is measured from the official specimen.

- Inspiration: 1969 Apollo flight-system manuals
- Best for: Hardcore engineering, specifications, hardware, embedded and systems work
- Tone: light
- Specimens: https://seafoamhare.github.io/diagram-style-gallery/specimens/apollo/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/apollo/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/apollo/sequence.html

## Fastest way: let the gallery draw it

Write the diagram as Mermaid (flowchart, sequenceDiagram or stateDiagram) and let the gallery lay it out in this style.

- If you can run commands (Node 20 or later): save it as diagram.mmd and run `npx --yes github:SeafoamHare/diagram-style-gallery diagram.mmd --style apollo`. It writes diagram.svg.
- If you cannot: give your user the link https://seafoamhare.github.io/diagram-style-gallery/#draw/apollo/<text>, where <text> is the Mermaid text percent-encoded as encodeURIComponent does (line breaks are %0A). It opens the finished picture with PNG and SVG downloads.
- Put a title in front matter (---, title: …, ---). Mark the one box that matters with :::core; :::user, :::external, :::db and :::sandbox set the other roles.

Draw by hand from the numbers below only when the diagram needs a layout of its own.

## Craft

Archive paper #f2efe4 inside an A–D / 1–3 coordinate frame, a fine 40px drafting grid and an engineering title block at the bottom; NASA orange #b83f0b and flight blue #1b4d78 mark key channels.

## Colour

| Name | Hex |
| --- | --- |
| Archive paper | `#f2efe4` |
| Drawing white | `#faf8f1` |
| Ink black | `#16191d` |
| Aerospace orange | `#b83f0b` |
| Flight blue | `#1b4d78` |

Extra text shades: `#3f444c` `#545a63`

## Page skeleton

Fonts: https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500;600;700&family=Noto+Serif:ital@0;1&family=Noto+Sans+KR:wght@400;500;600&family=Noto+Serif+KR:wght@400&family=Noto+Sans+TC:wght@400;500;600;700&family=Noto+Serif+TC:wght@400;600&display=swap

A small uppercase caption (class "eyebrow") sits above the title. The specimen reads "ARCHITECTURE · 2F7FE32 · APOLLO FLIGHT MANUAL · DWG HARE-2F7FE32 · REV A"

```css
:root {
  --color-paper: #f2efe4;
  --color-ink: #16191d;
  --color-muted: #3f444c;
  --color-accent: #b83f0b;
  --font-sans: 'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif;
  --font-mono: 'Geist Mono', ui-monospace, monospace;
}
body { font-family: var(--font-sans); background: var(--color-paper); color: var(--color-ink); min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 3rem 2rem; }
.frame { max-width: 1200px; width: 100%; min-width: 0; }
.eyebrow { font-family: var(--font-mono); font-size: 0.66rem; font-weight: 500; letter-spacing: 0.18em; text-transform: uppercase; color: var(--color-muted); margin-bottom: 0.5rem; }
h1 { font-family: 'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif; font-size: clamp(1.5rem, 2.4vw + 0.75rem, 2rem); font-weight: 600; letter-spacing: -0.02em; line-height: 1.2; color: var(--color-ink); margin-bottom: 1.5rem; }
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
| Focal node (exactly one) | 200×96 | `rgba(184,63,11,0.08)` | `#b83f0b` 1.2px | 2px |  |  | CORE | 48 / 68 |
| Service | 200×72 | `#faf8f1` | `#16191d` 1px | 2px |  |  | GATEWAY | 40 / 56 |
| User or input | 152×72 | `rgba(63,68,76,0.10)` | `#545a63` 1px | 2px |  |  | CLI / TUI | 40 / 56 |
| External system | 216×64 | `rgba(22,25,29,0.03)` | `rgba(22,25,29,0.30)` 1px | 2px |  |  | EXT | 36 / 52 |
| Optional component | 216×64 | `rgba(22,25,29,0.02)` | `rgba(22,25,29,0.20)` 1px | 2px | `4,3` |  | OPT | 36 / 52 |
| Isolated / sandboxed | 216×80 | `rgba(184,63,11,0.05)` | `rgba(184,63,11,0.50)` 1.2px | 2px | `4,4` |  | SANDBOX | 44 / 60 |
| Data store | 216×64 | `rgba(22,25,29,0.05)` | `#3f444c` 1px | 2px |  |  | STORE | 36 / 52 |

y is measured from the node's top edge; text is centred. The tag sits 8px inside the top-left corner and is 12px high. Widths may follow the content, but keep one width per column.

## Connectors

| Colour | Width | Dash | Used |
| --- | --- | --- | --- |
| `#1b4d78` | 1.2px |  | 4× |
| `#3f444c` | 1px | `4,3` | 4× |
| `#b83f0b` | 1.4px |  | 3× |
| `#3f444c` | 1.2px |  | 2× |

The legend at the end shows what each colour means. Use the marker whose colour matches the line.

## Type

- Page title: 'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif; clamp(1.5rem, 2.4vw + 0.75rem, 2rem); weight 600; letter-spacing -0.02em
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| Family | Size | Weight | Spacing | Colours | Used for |
| --- | --- | --- | --- | --- | --- |
| sans | 12px | 600 |  | `#16191d` | hare chat / tui, Envoy Gateway, RPC & Auth Gateway |
| sans | 12px | 500 |  | `#3f444c` | Core, Sandbox, Service |
| mono | 9px | 400 |  | `#3f444c` | cli/ · tui/ · rpc, TLS :443 · IP list, core/ · protocol/ · WsGate |
| mono | 8px | 400 |  | `#545a63` `#1b4d78` `#b83f0b` `#3f444c` | A, B, C |
| mono | 7px | 400 | 0.14em | `#545a63` `#16191d` `#b83f0b` `#3f444c` | CLIENT & INGRESS, HARE-CORE POD, CLI / TUI |

Small Latin text is 7–9px, which suits full-width display. If the drawing will be shown smaller (in a README, for example), scale all type up together to at least 11px.

## Paste-ready SVG defs

```svg
<defs>
  <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#3f444c"/>
  </marker>
  <marker id="arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#b83f0b"/>
  </marker>
  <marker id="arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#1b4d78"/>
  </marker>
  <pattern id="draft-grid" width="40" height="40" patternUnits="userSpaceOnUse">
    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(22,25,29,0.05)" stroke-width="0.6"/>
  </pattern>
</defs>
```

## Backdrop, zone and zone label

A zone is larger than its content: 12px left and right, 40px above (including the label), at least 28px below.

```svg
<rect width="100%" height="100%" fill="#f2efe4"/>
<rect width="100%" height="100%" fill="url(#draft-grid)"/>
<rect x="8" y="8" width="944" height="584" fill="none" stroke="#16191d" stroke-width="1.2"/>
<rect x="24" y="24" width="912" height="552" fill="none" stroke="rgba(22,25,29,0.35)" stroke-width="0.7"/>
<line x1="248" y1="8" x2="248" y2="24" stroke="rgba(22,25,29,0.35)" stroke-width="0.7"/>
<line x1="480" y1="8" x2="480" y2="24" stroke="rgba(22,25,29,0.35)" stroke-width="0.7"/>
<line x1="712" y1="8" x2="712" y2="24" stroke="rgba(22,25,29,0.35)" stroke-width="0.7"/>
<line x1="248" y1="576" x2="248" y2="592" stroke="rgba(22,25,29,0.35)" stroke-width="0.7"/>
<line x1="480" y1="576" x2="480" y2="592" stroke="rgba(22,25,29,0.35)" stroke-width="0.7"/>
<line x1="712" y1="576" x2="712" y2="592" stroke="rgba(22,25,29,0.35)" stroke-width="0.7"/>
<line x1="8" y1="208" x2="24" y2="208" stroke="rgba(22,25,29,0.35)" stroke-width="0.7"/>
<line x1="8" y1="396" x2="24" y2="396" stroke="rgba(22,25,29,0.35)" stroke-width="0.7"/>
<line x1="936" y1="208" x2="952" y2="208" stroke="rgba(22,25,29,0.35)" stroke-width="0.7"/>
<line x1="936" y1="396" x2="952" y2="396" stroke="rgba(22,25,29,0.35)" stroke-width="0.7"/>
<text x="136" y="19" fill="#545a63" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">A</text>
<text x="364" y="19" fill="#545a63" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">B</text>
<text x="596" y="19" fill="#545a63" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">C</text>
<text x="824" y="19" fill="#545a63" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">D</text>
<text x="136" y="587" fill="#545a63" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">A</text>
<text x="364" y="587" fill="#545a63" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">B</text>
<text x="596" y="587" fill="#545a63" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">C</text>
<text x="824" y="587" fill="#545a63" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">D</text>
<text x="16" y="120" fill="#545a63" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">1</text>
<text x="16" y="304" fill="#545a63" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">2</text>
<text x="16" y="488" fill="#545a63" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">3</text>
<text x="944" y="120" fill="#545a63" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">1</text>
<text x="944" y="304" fill="#545a63" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">2</text>
<text x="944" y="488" fill="#545a63" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">3</text>
<rect x="40" y="92" width="176" height="332" rx="2" fill="rgba(22,25,29,0.02)" stroke="rgba(22,25,29,0.10)" stroke-width="0.8"/>
<rect x="80" y="96" width="96" height="12" rx="2" fill="#f2efe4"/>
<text x="128" y="105" fill="#545a63" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.14em">CLIENT &amp; INGRESS</text>
```

## Excerpt: a service node, the core link and the focal node

```svg
<line x1="432" y1="204" x2="432" y2="268" stroke="#b83f0b" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<line x1="532" y1="320" x2="704" y2="320" stroke="#b83f0b" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<rect x="440" y="228" width="60" height="12" rx="2" fill="#f2efe4"/>
<text x="470" y="237" fill="#b83f0b" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">JSON-RPC</text>
<rect x="332" y="132" width="200" height="72" rx="2" fill="#f2efe4"/>
<rect x="332" y="132" width="200" height="72" rx="2" fill="#faf8f1" stroke="#16191d" stroke-width="1"/>
<rect x="340" y="140" width="44" height="12" rx="2" fill="transparent" stroke="rgba(22,25,29,0.40)" stroke-width="0.8"/>
<text x="362" y="149" fill="#16191d" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">GATEWAY</text>
<text x="432" y="172" fill="#16191d" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">RPC &amp; Auth Gateway</text>
<text x="432" y="188" fill="#3f444c" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">core/ · protocol/ · WsGate</text>
<rect x="332" y="268" width="200" height="96" rx="2" fill="#f2efe4"/>
<rect x="332" y="268" width="200" height="96" rx="2" fill="rgba(184,63,11,0.08)" stroke="#b83f0b" stroke-width="1.2"/>
<rect x="340" y="276" width="32" height="12" rx="2" fill="transparent" stroke="rgba(184,63,11,0.50)" stroke-width="0.8"/>
<text x="356" y="285" fill="#b83f0b" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">CORE</text>
<text x="432" y="316" fill="#16191d" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">Agent &amp; Policy Engine</text>
<text x="432" y="336" fill="#3f444c" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">agent/ · policy · sandbox/mgr</text>
```

## Excerpt: start, decision and highlighted step of a flowchart

```svg
<g transform="translate(210 26)">
<g>
  <path d="M 110,88 L 110,134" fill="none" stroke="#1b4d78" stroke-width="1.1" marker-end="url(#arrow-link)"/>
  <path d="M 110,206 L 110,272" fill="none" stroke="#1b4d78" stroke-width="1.1" marker-end="url(#arrow-link)"/>
</g>
<rect x="94.1" y="233" width="31.79" height="18" rx="0" fill="#f2efe4"/><text x="110" y="246" fill="#1b4d78" font-size="11" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">yes</text>
<g>
  <rect x="44" y="36" width="132" height="52" rx="26" fill="#f2efe4"/>
  <rect x="44" y="36" width="132" height="52" rx="26" fill="#ebe7d9" stroke="#3f444c" stroke-width="1.05"/>
  <text x="110" y="66" fill="#16191d" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">Start</text>
</g>
<g>
  <polygon points="110,134 184,170 110,206 36,170" fill="#f2efe4"/>
  <polygon points="110,134 184,170 110,206 36,170" fill="#faf8f1" stroke="#16191d" stroke-width="1.1"/>
  <text x="110" y="174" fill="#16191d" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">In stock?</text>
</g>
<g>
  <rect x="44" y="272" width="132" height="52" rx="0" fill="#f2efe4"/>
  <rect x="44" y="272" width="132" height="52" rx="0" fill="#eddfd0" stroke="#b83f0b" stroke-width="1.3"/>
  <text x="110" y="302" fill="#16191d" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">Ship it</text>
</g>
</g>
```

## Legend

```svg
<line x1="40" y1="524" x2="920" y2="524" stroke="rgba(22,25,29,0.12)" stroke-width="0.8"/>
<text x="40" y="540" fill="#3f444c" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" letter-spacing="0.18em">LEGEND</text>
<rect x="40" y="556" width="16" height="12" rx="2" fill="rgba(184,63,11,0.08)" stroke="#b83f0b" stroke-width="1"/>
<text x="64" y="566" fill="#3f444c" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Core</text>
<rect x="128" y="556" width="16" height="12" rx="2" fill="rgba(184,63,11,0.05)" stroke="rgba(184,63,11,0.50)" stroke-width="1" stroke-dasharray="3,2"/>
<text x="152" y="566" fill="#3f444c" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Sandbox</text>
<rect x="216" y="556" width="16" height="12" rx="2" fill="#faf8f1" stroke="#16191d" stroke-width="1"/>
<text x="240" y="566" fill="#3f444c" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Service</text>
<rect x="304" y="556" width="16" height="12" rx="2" fill="rgba(22,25,29,0.05)" stroke="#3f444c" stroke-width="1"/>
<text x="328" y="566" fill="#3f444c" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Store</text>
<rect x="368" y="556" width="16" height="12" rx="2" fill="rgba(22,25,29,0.03)" stroke="rgba(22,25,29,0.30)" stroke-width="1"/>
<text x="392" y="566" fill="#3f444c" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">External</text>
<line x1="456" y1="562" x2="484" y2="562" stroke="#b83f0b" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<text x="492" y="566" fill="#3f444c" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Core path</text>
<line x1="560" y1="562" x2="588" y2="562" stroke="#1b4d78" stroke-width="1.2" marker-end="url(#arrow-link)"/>
<text x="596" y="566" fill="#3f444c" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">API</text>
<line x1="668" y1="562" x2="696" y2="562" stroke="#3f444c" stroke-width="1.2" marker-end="url(#arrow)"/>
<text x="704" y="566" fill="#3f444c" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Internal</text>
<line x1="772" y1="562" x2="800" y2="562" stroke="#3f444c" stroke-width="1" stroke-dasharray="4,3" marker-end="url(#arrow)"/>
<text x="808" y="566" fill="#3f444c" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Local / opt.</text>
```
