# Concrete · Hinoki Timber & Louvers

Fine hinoki louvres line both sides and the header; the core decision node warms things up with pale straight grain and a dark cedar edge.

When drawing from this spec, keep the user's content and apply only the look described here. Every number is measured from the official specimen.

- Inspiration: Kengo Kuma's timber louvres × concrete houses
- Best for: Human-centred projects, Japanese-style decks, friendly guided tours
- Tone: light
- Specimens: https://seafoamhare.github.io/diagram-style-gallery/specimens/concrete-wood/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/concrete-wood/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/concrete-wood/sequence.html

## Fastest way: let the gallery draw it

Write the diagram as Mermaid (flowchart, sequenceDiagram or stateDiagram) and let the gallery lay it out in this style.

- If you can run commands (Node 20 or later): save it as diagram.mmd and run `npx --yes github:SeafoamHare/diagram-style-gallery diagram.mmd --style concrete-wood`. It writes diagram.svg.
- If you cannot: give your user the link https://seafoamhare.github.io/diagram-style-gallery/#draw/concrete-wood/<text>, where <text> is the Mermaid text percent-encoded as encodeURIComponent does (line breaks are %0A). It opens the finished picture with PNG and SVG downloads.
- Put a title in front matter (---, title: …, ---). Mark the one box that matters with :::core; :::user, :::external, :::db and :::sandbox set the other roles.

Draw by hand from the numbers below only when the diagram needs a layout of its own.

## Craft

Warm grey concrete #ddd9d0 with vertical timber louvres on both edges and in the header; the core node uses pale straight-grain hinoki #f4e8d4 with a 4.5px solid cedar strip #8b4b1e on its left.

## Colour

| Name | Hex |
| --- | --- |
| Warm concrete | `#ddd9d0` |
| Pale hinoki | `#f4e8d4` |
| Cedar brown | `#7e4016` |
| Moss green | `#2b4b41` |
| Ink charcoal | `#201d19` |

Extra text shades: `#46413a` `#534d44`

## Page skeleton

Fonts: https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500;600;700&family=Noto+Serif:ital@0;1&family=Noto+Sans+KR:wght@400;500;600&family=Noto+Serif+KR:wght@400&family=Noto+Sans+TC:wght@400;500;600;700&family=Noto+Serif+TC:wght@400;600&display=swap

A small uppercase caption (class "eyebrow") sits above the title. The specimen reads "ARCHITECTURE · 2F7FE32 · ARCHITECTURAL CONCRETE · HINOKI TIMBER & LOUVERS"

```css
:root {
  --color-paper: #ddd9d0;
  --color-ink: #201d19;
  --color-muted: #46413a;
  --color-accent: #7e4016;
  --font-sans: 'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif;
  --font-mono: 'Geist Mono', ui-monospace, monospace;
}
body { font-family: var(--font-sans); background: var(--color-paper); color: var(--color-ink); min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 3rem 2rem; }
.frame { max-width: 1200px; width: 100%; min-width: 0; }
.eyebrow { font-family: var(--font-mono); font-size: 0.66rem; font-weight: 500; letter-spacing: 0.18em; text-transform: uppercase; color: var(--color-muted); margin-bottom: 0.5rem; }
h1 { font-family: 'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif; font-size: clamp(1.5rem, 2.4vw + 0.75rem, 2rem); font-weight: 500; letter-spacing: -0.02em; line-height: 1.2; color: var(--color-ink); margin-bottom: 1.5rem; }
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
| Focal node (exactly one) | 200×96 | `url(#hinoki-wood)` | `#7e4016` 1.2px | 0px |  | `url(#wood-shadow)` | CORE | 48 / 68 |
| Service | 200×72 | `#f2efe8` | `#201d19` 1px | 0px |  | `url(#wood-shadow)` | GATEWAY | 40 / 56 |
| User or input | 152×72 | `rgba(70,65,58,0.10)` | `#534d44` 1px | 0px |  | `url(#wood-shadow)` | CLI / TUI | 40 / 56 |
| External system | 216×64 | `rgba(32,29,25,0.03)` | `rgba(32,29,25,0.30)` 1px | 0px |  | `url(#wood-shadow)` | EXT | 36 / 52 |
| Optional component | 216×64 | `rgba(32,29,25,0.02)` | `rgba(32,29,25,0.20)` 1px | 0px | `4,3` | `url(#wood-shadow)` | OPT | 36 / 52 |
| Isolated / sandboxed | 216×80 | `rgba(126,64,22,0.05)` | `rgba(126,64,22,0.50)` 1.2px | 0px | `4,4` | `url(#wood-shadow)` | SANDBOX | 44 / 60 |
| Data store | 216×64 | `rgba(32,29,25,0.05)` | `#46413a` 1px | 0px |  | `url(#wood-shadow)` | STORE | 36 / 52 |

y is measured from the node's top edge; text is centred. The tag sits 8px inside the top-left corner and is 12px high. Widths may follow the content, but keep one width per column.

## Connectors

| Colour | Width | Dash | Used |
| --- | --- | --- | --- |
| `#2b4b41` | 1.2px |  | 4× |
| `#46413a` | 1px | `4,3` | 4× |
| `#7e4016` | 1.4px |  | 3× |
| `#46413a` | 1.2px |  | 2× |

The legend at the end shows what each colour means. Use the marker whose colour matches the line.

## Type

- Page title: 'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif; clamp(1.5rem, 2.4vw + 0.75rem, 2rem); weight 500; letter-spacing -0.02em
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| Family | Size | Weight | Spacing | Colours | Used for |
| --- | --- | --- | --- | --- | --- |
| sans | 12px | 600 |  | `#201d19` | hare chat / tui, Envoy Gateway, RPC & Auth Gateway |
| sans | 12px | 500 |  | `#46413a` | Core, Sandbox, Service |
| mono | 9px | 400 |  | `#46413a` | cli/ · tui/ · rpc, TLS :443 · IP list, core/ · protocol/ · WsGate |
| mono | 8px | 400 | 0.06em | `#2b4b41` `#534d44` `#7e4016` `#46413a` | WSS :443, TCP :7437, WS :7438 |
| mono | 7px | 400 | 0.14em | `#534d44` `#201d19` `#7e4016` `#46413a` | CLIENT & INGRESS, HARE-CORE POD, CLI / TUI |

Small Latin text is 7–9px, which suits full-width display. If the drawing will be shown smaller (in a README, for example), scale all type up together to at least 11px.

## Page furniture around the drawing (CSS)

```css
.wood-louver-bar { height: 8px; background: repeating-linear-gradient(90deg, #8b4b1e 0 5px, rgba(139,75,30,0.16) 5px 11px); border-bottom: 1.5px solid #7e4016; margin-bottom: 1.15rem; }
```

## Paste-ready SVG defs

```svg
<defs>
  <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#46413a"/>
  </marker>
  <marker id="arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#7e4016"/>
  </marker>
  <marker id="arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#2b4b41"/>
  </marker>
  <pattern id="formwork" width="192" height="120" patternUnits="userSpaceOnUse">
    <rect width="192" height="120" fill="none" stroke="rgba(26,28,30,0.095)" stroke-width="0.8"/>
    <circle cx="24" cy="28" r="2.2" fill="rgba(26,28,30,0.145)"/>
    <circle cx="24" cy="28" r="0.95" fill="rgba(255,255,255,0.36)"/>
    <circle cx="96" cy="28" r="2.2" fill="rgba(26,28,30,0.145)"/>
    <circle cx="96" cy="28" r="0.95" fill="rgba(255,255,255,0.36)"/>
    <circle cx="168" cy="28" r="2.2" fill="rgba(26,28,30,0.145)"/>
    <circle cx="168" cy="28" r="0.95" fill="rgba(255,255,255,0.36)"/>
    <circle cx="24" cy="92" r="2.2" fill="rgba(26,28,30,0.145)"/>
    <circle cx="24" cy="92" r="0.95" fill="rgba(255,255,255,0.36)"/>
    <circle cx="96" cy="92" r="2.2" fill="rgba(26,28,30,0.145)"/>
    <circle cx="96" cy="92" r="0.95" fill="rgba(255,255,255,0.36)"/>
    <circle cx="168" cy="92" r="2.2" fill="rgba(26,28,30,0.145)"/>
    <circle cx="168" cy="92" r="0.95" fill="rgba(255,255,255,0.36)"/>
  </pattern>
  <pattern id="hinoki-wood" width="24" height="60" patternUnits="userSpaceOnUse">
    <rect width="24" height="60" fill="#f4e8d4"/>
    <line x1="4" y1="0" x2="4" y2="60" stroke="rgba(126,64,22,0.075)" stroke-width="0.9"/>
    <line x1="11" y1="0" x2="11" y2="60" stroke="rgba(126,64,22,0.055)" stroke-width="0.7"/>
    <line x1="19" y1="0" x2="19" y2="60" stroke="rgba(126,64,22,0.085)" stroke-width="1.0"/>
  </pattern>
  <filter id="wood-shadow" x="-5%" y="-5%" width="114%" height="118%">
    <feDropShadow dx="2" dy="3" stdDeviation="1" flood-color="#2a1f16" flood-opacity="0.10"/>
  </filter>
</defs>
```

## Backdrop, zone and zone label

A zone is larger than its content: 12px left and right, 40px above (including the label), at least 28px below.

```svg
<rect width="100%" height="100%" fill="#ddd9d0"/>
<rect width="100%" height="100%" fill="url(#formwork)"/>
<line x1="7" y1="20" x2="7" y2="580" stroke="#966033" stroke-width="2.2"/>
<line x1="13" y1="20" x2="13" y2="580" stroke="rgba(150,96,51,0.58)" stroke-width="2.2"/>
<line x1="19" y1="20" x2="19" y2="580" stroke="rgba(150,96,51,0.32)" stroke-width="2.2"/>
<line x1="941" y1="20" x2="941" y2="580" stroke="rgba(150,96,51,0.32)" stroke-width="2.2"/>
<line x1="947" y1="20" x2="947" y2="580" stroke="rgba(150,96,51,0.58)" stroke-width="2.2"/>
<line x1="953" y1="20" x2="953" y2="580" stroke="#966033" stroke-width="2.2"/>
<rect x="40" y="92" width="176" height="332" rx="0" fill="rgba(32,29,25,0.02)" stroke="rgba(32,29,25,0.10)" stroke-width="0.8"/>
<rect x="80" y="96" width="96" height="12" rx="0" fill="#ddd9d0"/>
<text x="128" y="105" fill="#534d44" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.14em">CLIENT &amp; INGRESS</text>
```

## Excerpt: a service node, the core link and the focal node

```svg
<line x1="432" y1="204" x2="432" y2="268" stroke="#7e4016" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<line x1="532" y1="320" x2="704" y2="320" stroke="#7e4016" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<rect x="440" y="228" width="60" height="12" rx="0" fill="#ddd9d0"/>
<text x="470" y="237" fill="#7e4016" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">JSON-RPC</text>
<rect x="332" y="132" width="200" height="72" rx="0" fill="#ddd9d0" filter="url(#wood-shadow)"/>
<rect x="332" y="132" width="200" height="72" rx="0" fill="#f2efe8" stroke="#201d19" stroke-width="1"/>
<rect x="340" y="140" width="44" height="12" rx="0" fill="transparent" stroke="rgba(32,29,25,0.40)" stroke-width="0.8"/>
<text x="362" y="149" fill="#201d19" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">GATEWAY</text>
<text x="432" y="172" fill="#201d19" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">RPC &amp; Auth Gateway</text>
<text x="432" y="188" fill="#46413a" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">core/ · protocol/ · WsGate</text>
<rect x="332" y="268" width="200" height="96" rx="0" fill="#ddd9d0" filter="url(#wood-shadow)"/>
<rect x="332" y="268" width="200" height="96" rx="0" fill="url(#hinoki-wood)" stroke="#7e4016" stroke-width="1.2"/>
<line x1="334.5" y1="269" x2="334.5" y2="363" stroke="#8b4b1e" stroke-width="4.5"/>
<rect x="340" y="276" width="32" height="12" rx="0" fill="transparent" stroke="rgba(126,64,22,0.50)" stroke-width="0.8"/>
<text x="356" y="285" fill="#7e4016" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">CORE</text>
<text x="432" y="316" fill="#201d19" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">Agent &amp; Policy Engine</text>
<text x="432" y="336" fill="#46413a" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">agent/ · policy · sandbox/mgr</text>
```

## Excerpt: start, decision and highlighted step of a flowchart

```svg
<g transform="translate(210 33)">
<g>
  <path d="M 110,88 L 110,134" fill="none" stroke="#2b4b41" stroke-width="1.1" marker-end="url(#arrow-link)"/>
  <path d="M 110,206 L 110,272" fill="none" stroke="#2b4b41" stroke-width="1.1" marker-end="url(#arrow-link)"/>
</g>
<rect x="94.1" y="233" width="31.79" height="18" rx="0" fill="#ddd9d0"/><text x="110" y="246" fill="#2b4b41" font-size="11" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">yes</text>
<g>
  <rect x="44" y="36" width="132" height="52" rx="26" fill="#ddd9d0"/>
  <rect x="44" y="36" width="132" height="52" rx="26" fill="#e8e4db" stroke="#46413a" stroke-width="1.05"/>
  <text x="110" y="66" fill="#201d19" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">Start</text>
</g>
<g>
  <polygon points="110,134 184,170 110,206 36,170" fill="#ddd9d0"/>
  <polygon points="110,134 184,170 110,206 36,170" fill="#f2efe8" stroke="#201d19" stroke-width="1.1"/>
  <text x="110" y="174" fill="#201d19" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">In stock?</text>
</g>
<g>
  <rect x="44" y="272" width="132" height="52" rx="0" fill="#ddd9d0"/>
  <rect x="44" y="272" width="132" height="52" rx="0" fill="none" stroke="#7e4016" stroke-width="1.3"/>
  <line x1="46.5" y1="273" x2="46.5" y2="323" stroke="#7e4016" stroke-width="4.5"/>
  <text x="110" y="302" fill="#201d19" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">Ship it</text>
</g>
</g>
```

## Legend

```svg
<line x1="40" y1="524" x2="920" y2="524" stroke="rgba(32,29,25,0.12)" stroke-width="0.8"/>
<text x="40" y="540" fill="#46413a" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" letter-spacing="0.18em">LEGEND</text>
<rect x="40" y="556" width="16" height="12" rx="0" fill="#f4e8d4" stroke="#7e4016" stroke-width="1"/>
<text x="64" y="566" fill="#46413a" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Core</text>
<rect x="128" y="556" width="16" height="12" rx="0" fill="rgba(126,64,22,0.05)" stroke="rgba(126,64,22,0.50)" stroke-width="1" stroke-dasharray="3,2"/>
<text x="152" y="566" fill="#46413a" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Sandbox</text>
<rect x="216" y="556" width="16" height="12" rx="0" fill="#f2efe8" stroke="#201d19" stroke-width="1"/>
<text x="240" y="566" fill="#46413a" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Service</text>
<rect x="304" y="556" width="16" height="12" rx="0" fill="rgba(32,29,25,0.05)" stroke="#46413a" stroke-width="1"/>
<text x="328" y="566" fill="#46413a" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Store</text>
<rect x="368" y="556" width="16" height="12" rx="0" fill="rgba(32,29,25,0.03)" stroke="rgba(32,29,25,0.30)" stroke-width="1"/>
<text x="392" y="566" fill="#46413a" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">External</text>
<line x1="456" y1="562" x2="484" y2="562" stroke="#7e4016" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<text x="492" y="566" fill="#46413a" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Core path</text>
<line x1="560" y1="562" x2="588" y2="562" stroke="#2b4b41" stroke-width="1.2" marker-end="url(#arrow-link)"/>
<text x="596" y="566" fill="#46413a" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">API</text>
<line x1="668" y1="562" x2="696" y2="562" stroke="#46413a" stroke-width="1.2" marker-end="url(#arrow)"/>
<text x="704" y="566" fill="#46413a" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Internal</text>
<line x1="772" y1="562" x2="800" y2="562" stroke="#46413a" stroke-width="1" stroke-dasharray="4,3" marker-end="url(#arrow)"/>
<text x="808" y="566" fill="#46413a" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Local / opt.</text>
```
