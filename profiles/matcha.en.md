# Matcha Green & Warm Cream Paper

Soft cream paper with deep matcha and pine-green connectors: a warm, natural style that stays easy to read.

When drawing from this spec, keep the user's content and apply only the look described here. Every number is measured from the official specimen.

- Inspiration: Kyoto tea rooms × warm handmade paper
- Best for: Knowledge bases, personal notes, relaxed technical reads
- Tone: light
- Specimens: https://seafoamhare.github.io/diagram-style-gallery/specimens/matcha/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/matcha/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/matcha/sequence.html

## Fastest way: let the gallery draw it

Write the diagram as Mermaid (flowchart, sequenceDiagram or stateDiagram) and let the gallery lay it out in this style.

- If you can run commands (Node 20 or later): save it as diagram.mmd and run `npx --yes github:SeafoamHare/diagram-style-gallery diagram.mmd --style matcha`. It writes diagram.svg.
- If you cannot: give your user the link https://seafoamhare.github.io/diagram-style-gallery/#draw/matcha/<text>, where <text> is the Mermaid text percent-encoded as encodeURIComponent does (line breaks are %0A). It opens the finished picture with PNG and SVG downloads.
- Put a title in front matter (---, title: …, ---). Mark the one box that matters with :::core; :::user, :::external, :::db and :::sandbox set the other roles.

Draw by hand from the numbers below only when the diagram needs a layout of its own.

## Craft

Cream paper #f6f4ec, dark pine text #232d25, matcha green #2f6b3e focus and pine-teal #2a614f connectors.

## Colour

| Name | Hex |
| --- | --- |
| Cream paper | `#f6f4ec` |
| Pure white | `#ffffff` |
| Dark pine | `#232d25` |
| Matcha green | `#2f6b3e` |
| Pine teal | `#2a614f` |

Extra text shades: `#445347` `#506154`

## Page skeleton

Fonts: https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500;600&family=Noto+Serif:ital@0;1&family=Noto+Sans+KR:wght@400;500;600&family=Noto+Serif+KR:wght@400&family=Noto+Sans+TC:wght@400;500;600&family=Noto+Serif+TC:wght@400&display=swap

A small uppercase caption (class "eyebrow") sits above the title. The specimen reads "ARCHITECTURE · 2F7FE32 · MATCHA · CUSTOM"

```css
:root {
  --color-paper: #f6f4ec;
  --color-ink: #232d25;
  --color-muted: #445347;
  --color-accent: #2f6b3e;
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
| Focal node (exactly one) | 200×96 | `rgba(47,107,62,0.08)` | `#2f6b3e` 1.2px | 6px |  |  | CORE | 48 / 68 |
| Service | 200×72 | `#ffffff` | `#232d25` 1px | 6px |  |  | GATEWAY | 40 / 56 |
| User or input | 152×72 | `rgba(68,83,71,0.10)` | `#506154` 1px | 6px |  |  | CLI / TUI | 40 / 56 |
| External system | 216×64 | `rgba(35,45,37,0.03)` | `rgba(35,45,37,0.30)` 1px | 6px |  |  | EXT | 36 / 52 |
| Optional component | 216×64 | `rgba(35,45,37,0.02)` | `rgba(35,45,37,0.20)` 1px | 6px | `4,3` |  | OPT | 36 / 52 |
| Isolated / sandboxed | 216×80 | `rgba(47,107,62,0.05)` | `rgba(47,107,62,0.50)` 1.2px | 6px | `4,4` |  | SANDBOX | 44 / 60 |
| Data store | 216×64 | `rgba(35,45,37,0.05)` | `#445347` 1px | 6px |  |  | STORE | 36 / 52 |

y is measured from the node's top edge; text is centred. The tag sits 8px inside the top-left corner and is 12px high. Widths may follow the content, but keep one width per column.

## Connectors

| Colour | Width | Dash | Used |
| --- | --- | --- | --- |
| `#2a614f` | 1.2px |  | 4× |
| `#445347` | 1px | `4,3` | 4× |
| `#2f6b3e` | 1.4px |  | 3× |
| `#445347` | 1.2px |  | 2× |

The legend at the end shows what each colour means. Use the marker whose colour matches the line.

## Type

- Page title: var(--font-serif); clamp(1.5rem, 2.4vw + 0.75rem, 2rem); weight 400; letter-spacing -0.02em
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| Family | Size | Weight | Spacing | Colours | Used for |
| --- | --- | --- | --- | --- | --- |
| sans | 12px | 600 |  | `#232d25` | hare chat / tui, Envoy Gateway, RPC & Auth Gateway |
| sans | 12px | 500 |  | `#445347` | Core, Sandbox, Service |
| mono | 9px | 400 |  | `#445347` | cli/ · tui/ · rpc, TLS :443 · IP list, core/ · protocol/ · WsGate |
| mono | 8px | 400 | 0.06em | `#2a614f` `#506154` `#2f6b3e` `#445347` | WSS :443, TCP :7437, WS :7438 |
| mono | 7px | 400 | 0.14em | `#506154` `#232d25` `#2f6b3e` `#445347` | CLIENT & INGRESS, HARE-CORE POD, CLI / TUI |

Small Latin text is 7–9px, which suits full-width display. If the drawing will be shown smaller (in a README, for example), scale all type up together to at least 11px.

## Paste-ready SVG defs

```svg
<defs>
  <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#445347"/>
  </marker>
  <marker id="arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#2f6b3e"/>
  </marker>
  <marker id="arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#2a614f"/>
  </marker>
</defs>
```

## Backdrop, zone and zone label

A zone is larger than its content: 12px left and right, 40px above (including the label), at least 28px below.

```svg
<rect width="100%" height="100%" fill="#f6f4ec"/>
<rect x="40" y="92" width="176" height="332" rx="8" fill="rgba(35,45,37,0.02)" stroke="rgba(35,45,37,0.10)" stroke-width="0.8"/>
<rect x="80" y="96" width="96" height="12" rx="2" fill="#f6f4ec"/>
<text x="128" y="105" fill="#506154" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.14em">CLIENT &amp; INGRESS</text>
```

## Excerpt: a service node, the core link and the focal node

```svg
<line x1="432" y1="204" x2="432" y2="268" stroke="#2f6b3e" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<line x1="532" y1="320" x2="704" y2="320" stroke="#2f6b3e" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<rect x="440" y="228" width="60" height="12" rx="2" fill="#f6f4ec"/>
<text x="470" y="237" fill="#2f6b3e" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">JSON-RPC</text>
<rect x="332" y="132" width="200" height="72" rx="6" fill="#f6f4ec"/>
<rect x="332" y="132" width="200" height="72" rx="6" fill="#ffffff" stroke="#232d25" stroke-width="1"/>
<rect x="340" y="140" width="44" height="12" rx="2" fill="transparent" stroke="rgba(35,45,37,0.40)" stroke-width="0.8"/>
<text x="362" y="149" fill="#232d25" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">GATEWAY</text>
<text x="432" y="172" fill="#232d25" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">RPC &amp; Auth Gateway</text>
<text x="432" y="188" fill="#445347" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">core/ · protocol/ · WsGate</text>
<rect x="332" y="268" width="200" height="96" rx="6" fill="#f6f4ec"/>
<rect x="332" y="268" width="200" height="96" rx="6" fill="rgba(47,107,62,0.08)" stroke="#2f6b3e" stroke-width="1.2"/>
<rect x="340" y="276" width="32" height="12" rx="2" fill="transparent" stroke="rgba(47,107,62,0.50)" stroke-width="0.8"/>
<text x="356" y="285" fill="#2f6b3e" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">CORE</text>
<text x="432" y="316" fill="#232d25" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">Agent &amp; Policy Engine</text>
<text x="432" y="336" fill="#445347" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">agent/ · policy · sandbox/mgr</text>
```

## Excerpt: start, decision and highlighted step of a flowchart

```svg
<g transform="translate(210 26)">
<g>
  <path d="M 110,88 L 110,134" fill="none" stroke="#7a5230" stroke-width="1.1" marker-end="url(#arrow-link)"/>
  <path d="M 110,206 L 110,272" fill="none" stroke="#7a5230" stroke-width="1.1" marker-end="url(#arrow-link)"/>
</g>
<rect x="94.1" y="233" width="31.79" height="18" rx="2" fill="#f7f5ee"/><text x="110" y="246" fill="#7a5230" font-size="11" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">yes</text>
<g>
  <rect x="44" y="36" width="132" height="52" rx="26" fill="#f7f5ee"/>
  <rect x="44" y="36" width="132" height="52" rx="26" fill="#f2efe4" stroke="#46594c" stroke-width="1.05"/>
  <text x="110" y="66" fill="#1f2e24" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">Start</text>
</g>
<g>
  <polygon points="110,134 184,170 110,206 36,170" fill="#f7f5ee"/>
  <polygon points="110,134 184,170 110,206 36,170" fill="#fdfcf8" stroke="#1f2e24" stroke-width="1.1"/>
  <text x="110" y="174" fill="#1f2e24" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">In stock?</text>
</g>
<g>
  <rect x="44" y="272" width="132" height="52" rx="4" fill="#f7f5ee"/>
  <rect x="44" y="272" width="132" height="52" rx="4" fill="#ebf2ec" stroke="#2f6b47" stroke-width="1.3"/>
  <line x1="45" y1="322.6" x2="175" y2="322.6" stroke="#2f6b47" stroke-width="2.4"/>
  <text x="110" y="302" fill="#1f2e24" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">Ship it</text>
</g>
</g>
```

## Legend

```svg
<line x1="40" y1="524" x2="920" y2="524" stroke="rgba(35,45,37,0.12)" stroke-width="0.8"/>
<text x="40" y="540" fill="#445347" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" letter-spacing="0.18em">LEGEND</text>
<rect x="40" y="556" width="16" height="12" rx="2" fill="rgba(47,107,62,0.08)" stroke="#2f6b3e" stroke-width="1"/>
<text x="64" y="566" fill="#445347" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Core</text>
<rect x="128" y="556" width="16" height="12" rx="2" fill="rgba(47,107,62,0.05)" stroke="rgba(47,107,62,0.50)" stroke-width="1" stroke-dasharray="3,2"/>
<text x="152" y="566" fill="#445347" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Sandbox</text>
<rect x="216" y="556" width="16" height="12" rx="2" fill="#ffffff" stroke="#232d25" stroke-width="1"/>
<text x="240" y="566" fill="#445347" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Service</text>
<rect x="304" y="556" width="16" height="12" rx="2" fill="rgba(35,45,37,0.05)" stroke="#445347" stroke-width="1"/>
<text x="328" y="566" fill="#445347" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Store</text>
<rect x="368" y="556" width="16" height="12" rx="2" fill="rgba(35,45,37,0.03)" stroke="rgba(35,45,37,0.30)" stroke-width="1"/>
<text x="392" y="566" fill="#445347" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">External</text>
<line x1="456" y1="562" x2="484" y2="562" stroke="#2f6b3e" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<text x="492" y="566" fill="#445347" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Core path</text>
<line x1="560" y1="562" x2="588" y2="562" stroke="#2a614f" stroke-width="1.2" marker-end="url(#arrow-link)"/>
<text x="596" y="566" fill="#445347" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">API</text>
<line x1="668" y1="562" x2="696" y2="562" stroke="#445347" stroke-width="1.2" marker-end="url(#arrow)"/>
<text x="704" y="566" fill="#445347" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Internal</text>
<line x1="772" y1="562" x2="800" y2="562" stroke="#445347" stroke-width="1" stroke-dasharray="4,3" marker-end="url(#arrow)"/>
<text x="808" y="566" fill="#445347" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Local / opt.</text>
```
