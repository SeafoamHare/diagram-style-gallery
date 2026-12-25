# Concrete · Low-Iron Frosted Curtain

A cool silver wall with icy teal for the key box. Clear and calm. Groups of steps sit on icy glass with slanted reflections.

When drawing from this spec, keep the user's content and apply only the look described here. Every number is measured from the official specimen.

- Inspiration: 21_21 Design Sight: silver concrete and low-iron curtain wall
- Best for: Cloud architecture, security boundaries, modern SaaS diagrams
- Tone: light
- Specimens: https://seafoamhare.github.io/diagram-style-gallery/specimens/concrete-glass/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/concrete-glass/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/concrete-glass/sequence.html

## Fastest way: let the gallery draw it

Write the diagram as Mermaid (flowchart, sequenceDiagram or stateDiagram) and let the gallery lay it out in this style.

- If you can run commands (Node 20 or later): save it as diagram.mmd and run `npx --yes github:SeafoamHare/diagram-style-gallery diagram.mmd --style concrete-glass`. It writes diagram.svg.
- If you cannot: give your user the link https://seafoamhare.github.io/diagram-style-gallery/#draw/concrete-glass/<text>, where <text> is the Mermaid text percent-encoded as encodeURIComponent does (line breaks are %0A). It opens the finished picture with PNG and SVG downloads.
- Put a title in front matter (---, title: …, ---). Mark the one box that matters with :::core; :::user, :::external, :::db and :::sandbox set the other roles.

Draw by hand from the numbers below only when the diagram needs a layout of its own.

## Craft

Cool silver concrete #d6dbdc with faintly teal low-iron frosted zones, 45° reflection stripes and a 1px white highlight along the top edge; core paths use glass teal #175961.

## Colour

| Name | Hex |
| --- | --- |
| Silver concrete | `#d6dbdc` |
| Ice glass | `#f2f8f8` |
| Glass teal | `#175961` |
| Cold steel blue | `#21486b` |
| Ink teal | `#172226` |

Extra text shades: `#3a4b52` `#45575f`

## Page skeleton

Fonts: https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500;600;700&family=Noto+Serif:ital@0;1&family=Noto+Sans+KR:wght@400;500;600&family=Noto+Serif+KR:wght@400&family=Noto+Sans+TC:wght@400;500;600;700&family=Noto+Serif+TC:wght@400;600&display=swap

A small uppercase caption (class "eyebrow") sits above the title. The specimen reads "ARCHITECTURE · 2F7FE32 · ARCHITECTURAL CONCRETE · LOW-IRON FROSTED GLASS"

```css
:root {
  --color-paper: #d6dbdc;
  --color-ink: #172226;
  --color-muted: #3a4b52;
  --color-accent: #175961;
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
| Focal node (exactly one) | 200×96 | `rgba(23,89,97,0.08)` | `#175961` 1.2px | 2px |  | `url(#glass-elev)` | CORE | 48 / 68 |
| Service | 200×72 | `#f2f8f8` | `#172226` 1px | 2px |  | `url(#glass-elev)` | GATEWAY | 40 / 56 |
| User or input | 152×72 | `rgba(58,75,82,0.10)` | `#45575f` 1px | 2px |  | `url(#glass-elev)` | CLI / TUI | 40 / 56 |
| External system | 216×64 | `rgba(23,34,38,0.03)` | `rgba(23,34,38,0.30)` 1px | 2px |  | `url(#glass-elev)` | EXT | 36 / 52 |
| Optional component | 216×64 | `rgba(23,34,38,0.02)` | `rgba(23,34,38,0.20)` 1px | 2px | `4,3` | `url(#glass-elev)` | OPT | 36 / 52 |
| Isolated / sandboxed | 216×80 | `rgba(23,89,97,0.05)` | `rgba(23,89,97,0.50)` 1.2px | 2px | `4,4` | `url(#glass-elev)` | SANDBOX | 44 / 60 |
| Data store | 216×64 | `rgba(23,34,38,0.05)` | `#3a4b52` 1px | 2px |  | `url(#glass-elev)` | STORE | 36 / 52 |

y is measured from the node's top edge; text is centred. The tag sits 8px inside the top-left corner and is 12px high. Widths may follow the content, but keep one width per column.

## Connectors

| Colour | Width | Dash | Used |
| --- | --- | --- | --- |
| `#21486b` | 1.2px |  | 4× |
| `#3a4b52` | 1px | `4,3` | 4× |
| `#175961` | 1.4px |  | 3× |
| `#3a4b52` | 1.2px |  | 2× |

The legend at the end shows what each colour means. Use the marker whose colour matches the line.

## Type

- Page title: 'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif; clamp(1.5rem, 2.4vw + 0.75rem, 2rem); weight 500; letter-spacing -0.02em
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| Family | Size | Weight | Spacing | Colours | Used for |
| --- | --- | --- | --- | --- | --- |
| sans | 12px | 600 |  | `#172226` | hare chat / tui, Envoy Gateway, RPC & Auth Gateway |
| sans | 12px | 500 |  | `#3a4b52` | Core, Sandbox, Service |
| mono | 9px | 400 |  | `#3a4b52` | cli/ · tui/ · rpc, TLS :443 · IP list, core/ · protocol/ · WsGate |
| mono | 8px | 400 | 0.06em | `#21486b` `#45575f` `#175961` `#3a4b52` | WSS :443, TCP :7437, WS :7438 |
| mono | 7px | 400 | 0.14em | `#45575f` `#172226` `#175961` `#3a4b52` | CLIENT & INGRESS, HARE-CORE POD, CLI / TUI |

Small Latin text is 7–9px, which suits full-width display. If the drawing will be shown smaller (in a README, for example), scale all type up together to at least 11px.

## Page furniture around the drawing (CSS)

```css
.glass-bar { height: 7px; background: linear-gradient(90deg, rgba(23,89,97,0.28), rgba(242,249,249,0.90) 48%, rgba(33,72,107,0.22)); border-top: 1px solid rgba(255,255,255,0.92); border-bottom: 1px solid rgba(23,89,97,0.34); margin-bottom: 1.15rem; }
```

## Paste-ready SVG defs

```svg
<defs>
  <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#3a4b52"/>
  </marker>
  <marker id="arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#175961"/>
  </marker>
  <marker id="arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#21486b"/>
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
  <linearGradient id="glass-pane" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#edf7f6" stop-opacity="0.72"/>
    <stop offset="50%" stop-color="#dff0ef" stop-opacity="0.54"/>
    <stop offset="100%" stop-color="#cfe5e4" stop-opacity="0.62"/>
  </linearGradient>
  <pattern id="glass-sheen" width="84" height="84" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
    <rect x="0" y="0" width="18" height="84" fill="rgba(255,255,255,0.16)"/>
    <rect x="26" y="0" width="5" height="84" fill="rgba(255,255,255,0.10)"/>
  </pattern>
  <filter id="glass-elev" x="-6%" y="-6%" width="114%" height="122%">
    <feDropShadow dx="0" dy="3" stdDeviation="2.2" flood-color="#142b30" flood-opacity="0.11"/>
  </filter>
</defs>
```

## Backdrop, zone and zone label

A zone is larger than its content: 12px left and right, 40px above (including the label), at least 28px below.

```svg
<rect width="100%" height="100%" fill="#d6dbdc"/>
<rect width="100%" height="100%" fill="url(#formwork)"/>
<rect x="40" y="92" width="176" height="332" rx="2" fill="url(#glass-pane)"/>
<rect x="40" y="92" width="176" height="332" rx="2" fill="url(#glass-sheen)" stroke="rgba(23,89,97,0.36)" stroke-width="1"/>
<rect x="80" y="96" width="96" height="12" rx="2" fill="#e5f1f0"/>
```

## Excerpt: a service node, the core link and the focal node

```svg
<line x1="432" y1="204" x2="432" y2="268" stroke="#175961" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<line x1="532" y1="320" x2="704" y2="320" stroke="#175961" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<rect x="440" y="228" width="60" height="12" rx="2" fill="#e3f0ef"/>
<text x="470" y="237" fill="#175961" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">JSON-RPC</text>
<rect x="332" y="132" width="200" height="72" rx="2" fill="#d6dbdc" filter="url(#glass-elev)"/>
<rect x="332" y="132" width="200" height="72" rx="2" fill="#f2f8f8" stroke="#172226" stroke-width="1"/>
<line x1="334" y1="133.2" x2="530" y2="133.2" stroke="rgba(255,255,255,0.92)" stroke-width="1"/>
<rect x="340" y="140" width="44" height="12" rx="2" fill="transparent" stroke="rgba(23,34,38,0.40)" stroke-width="0.8"/>
<text x="362" y="149" fill="#172226" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">GATEWAY</text>
<text x="432" y="172" fill="#172226" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">RPC &amp; Auth Gateway</text>
<text x="432" y="188" fill="#3a4b52" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">core/ · protocol/ · WsGate</text>
<rect x="332" y="268" width="200" height="96" rx="2" fill="#d6dbdc" filter="url(#glass-elev)"/>
<rect x="332" y="268" width="200" height="96" rx="2" fill="rgba(23,89,97,0.08)" stroke="#175961" stroke-width="1.2"/>
<line x1="334" y1="269.2" x2="530" y2="269.2" stroke="rgba(255,255,255,0.92)" stroke-width="1"/>
<rect x="340" y="276" width="32" height="12" rx="2" fill="transparent" stroke="rgba(23,89,97,0.50)" stroke-width="0.8"/>
<text x="356" y="285" fill="#175961" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">CORE</text>
<text x="432" y="316" fill="#172226" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">Agent &amp; Policy Engine</text>
<text x="432" y="336" fill="#3a4b52" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">agent/ · policy · sandbox/mgr</text>
```

## Excerpt: start, decision and highlighted step of a flowchart

```svg
<g transform="translate(210 30)">
<g>
  <path d="M 110,88 L 110,134" fill="none" stroke="#172226" stroke-width="1.1" marker-end="url(#arrow-link)"/>
  <path d="M 110,206 L 110,272" fill="none" stroke="#172226" stroke-width="1.1" marker-end="url(#arrow-link)"/>
</g>
<rect x="94.1" y="233" width="31.79" height="18" rx="0" fill="#d6dbdc"/><text x="110" y="246" fill="#172226" font-size="11" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">yes</text>
<g>
  <rect x="44" y="36" width="132" height="52" rx="26" fill="#d6dbdc"/>
  <rect x="44" y="36" width="132" height="52" rx="26" fill="#ebedee" stroke="#3a4b52" stroke-width="1.05"/>
  <text x="110" y="66" fill="#172226" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">Start</text>
</g>
<g>
  <polygon points="110,134 184,170 110,206 36,170" fill="#d6dbdc"/>
  <polygon points="110,134 184,170 110,206 36,170" fill="#ffffff" stroke="#172226" stroke-width="1.1"/>
  <text x="110" y="174" fill="#172226" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">In stock?</text>
</g>
<g>
  <rect x="44" y="272" width="132" height="52" rx="0" fill="#d6dbdc"/>
  <rect x="44" y="272" width="132" height="52" rx="0" fill="#c5cfd1" stroke="#175961" stroke-width="1.3"/>
  <line x1="48" y1="276" x2="172" y2="276" stroke="rgba(23,89,97,0.28)" stroke-width="0.7"/><line x1="48" y1="320" x2="172" y2="320" stroke="rgba(23,89,97,0.28)" stroke-width="0.7"/><line x1="48" y1="276" x2="48" y2="320" stroke="rgba(23,89,97,0.28)" stroke-width="0.7"/><line x1="172" y1="276" x2="172" y2="320" stroke="rgba(23,89,97,0.28)" stroke-width="0.7"/><line x1="45" y1="322.8" x2="175" y2="322.8" stroke="#175961" stroke-width="2"/>
  <text x="110" y="302" fill="#172226" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">Ship it</text>
</g>
</g>
```

## Legend

```svg
<line x1="40" y1="524" x2="920" y2="524" stroke="rgba(23,34,38,0.12)" stroke-width="0.8"/>
<text x="40" y="540" fill="#3a4b52" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" letter-spacing="0.18em">LEGEND</text>
<rect x="40" y="556" width="16" height="12" rx="2" fill="rgba(23,89,97,0.09)" stroke="#175961" stroke-width="1"/>
<text x="64" y="566" fill="#3a4b52" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Core</text>
<rect x="128" y="556" width="16" height="12" rx="2" fill="rgba(23,89,97,0.05)" stroke="rgba(23,89,97,0.50)" stroke-width="1" stroke-dasharray="3,2"/>
<text x="152" y="566" fill="#3a4b52" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Sandbox</text>
<rect x="216" y="556" width="16" height="12" rx="2" fill="#f2f8f8" stroke="#172226" stroke-width="1"/>
<text x="240" y="566" fill="#3a4b52" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Service</text>
<rect x="304" y="556" width="16" height="12" rx="2" fill="rgba(23,34,38,0.05)" stroke="#3a4b52" stroke-width="1"/>
<text x="328" y="566" fill="#3a4b52" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Store</text>
<rect x="368" y="556" width="16" height="12" rx="2" fill="rgba(23,34,38,0.03)" stroke="rgba(23,34,38,0.30)" stroke-width="1"/>
<text x="392" y="566" fill="#3a4b52" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">External</text>
<line x1="456" y1="562" x2="484" y2="562" stroke="#175961" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<text x="492" y="566" fill="#3a4b52" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Core path</text>
<line x1="560" y1="562" x2="588" y2="562" stroke="#21486b" stroke-width="1.2" marker-end="url(#arrow-link)"/>
<text x="596" y="566" fill="#3a4b52" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">API</text>
<line x1="668" y1="562" x2="696" y2="562" stroke="#3a4b52" stroke-width="1.2" marker-end="url(#arrow)"/>
<text x="704" y="566" fill="#3a4b52" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Internal</text>
<line x1="772" y1="562" x2="800" y2="562" stroke="#3a4b52" stroke-width="1" stroke-dasharray="4,3" marker-end="url(#arrow)"/>
<text x="808" y="566" fill="#3a4b52" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Local / opt.</text>
```
