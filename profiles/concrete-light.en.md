# Concrete · Skylight & Hard Shadow

Two 35° beams of warm morning light cut across plain concrete, boxes drop crisp 4×5px sun shadows, and the header carries a slit of light.

When drawing from this spec, keep the user's content and apply only the look described here. Every number is measured from the official specimen.

- Inspiration: Tadao Ando's Church of the Light: slanted sun, hard shadows
- Best for: System diagrams that need depth and structure
- Tone: light
- Specimens: https://seafoamhare.github.io/diagram-style-gallery/specimens/concrete-light/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/concrete-light/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/concrete-light/sequence.html

## Fastest way: let the gallery draw it

Write the diagram as Mermaid (flowchart, sequenceDiagram or stateDiagram) and let the gallery lay it out in this style.

- If you can run commands (Node 20 or later): save it as diagram.mmd and run `npx --yes github:SeafoamHare/diagram-style-gallery diagram.mmd --style concrete-light`. It writes diagram.svg.
- If you cannot: give your user the link https://seafoamhare.github.io/diagram-style-gallery/#draw/concrete-light/<text>, where <text> is the Mermaid text percent-encoded as encodeURIComponent does (line breaks are %0A). It opens the finished picture with PNG and SVG downloads.
- Put a title in front matter (---, title: …, ---). Mark the one box that matters with :::core; :::user, :::external, :::db and :::sandbox set the other roles.

Draw by hand from the numbers below only when the diagram needs a layout of its own.

## Craft

Plain concrete #d9d8d3 with two slanted warm light shafts and a faint lower-right shade; nodes cast a hard 4×5px sunlight shadow; bronze #7c3c0a marks the core and shadow-rock blue #24435e marks remote paths.

## Colour

| Name | Hex |
| --- | --- |
| Concrete | `#d9d8d3` |
| Lit face | `#f0efeb` |
| Warm skylight | `#fff9e8` |
| Bronze | `#7c3c0a` |
| Shadow blue | `#24435e` |

Extra text shades: `#18191b` `#3d4045` `#4a4d53`

## Page skeleton

Fonts: https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500;600;700&family=Noto+Serif:ital@0;1&family=Noto+Sans+KR:wght@400;500;600&family=Noto+Serif+KR:wght@400&family=Noto+Sans+TC:wght@400;500;600;700&family=Noto+Serif+TC:wght@400;600&display=swap

A small uppercase caption (class "eyebrow") sits above the title. The specimen reads "ARCHITECTURE · 2F7FE32 · ARCHITECTURAL CONCRETE · SKYLIGHT & SHADOW"

```css
:root {
  --color-paper: #d9d8d3;
  --color-ink: #18191b;
  --color-muted: #3d4045;
  --color-accent: #7c3c0a;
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
| Focal node (exactly one) | 200×96 | `rgba(124,60,10,0.08)` | `#7c3c0a` 1.2px | 0px |  | `url(#sun-shadow)` | CORE | 48 / 68 |
| Service | 200×72 | `#f0efeb` | `#18191b` 1px | 0px |  | `url(#sun-shadow)` | GATEWAY | 40 / 56 |
| User or input | 152×72 | `rgba(61,64,69,0.10)` | `#4a4d53` 1px | 0px |  | `url(#sun-shadow)` | CLI / TUI | 40 / 56 |
| External system | 216×64 | `rgba(24,25,27,0.03)` | `rgba(24,25,27,0.30)` 1px | 0px |  | `url(#sun-shadow)` | EXT | 36 / 52 |
| Optional component | 216×64 | `rgba(24,25,27,0.02)` | `rgba(24,25,27,0.20)` 1px | 0px | `4,3` | `url(#sun-shadow)` | OPT | 36 / 52 |
| Isolated / sandboxed | 216×80 | `rgba(124,60,10,0.05)` | `rgba(124,60,10,0.50)` 1.2px | 0px | `4,4` | `url(#sun-shadow)` | SANDBOX | 44 / 60 |
| Data store | 216×64 | `rgba(24,25,27,0.05)` | `#3d4045` 1px | 0px |  | `url(#sun-shadow)` | STORE | 36 / 52 |

y is measured from the node's top edge; text is centred. The tag sits 8px inside the top-left corner and is 12px high. Widths may follow the content, but keep one width per column.

## Connectors

| Colour | Width | Dash | Used |
| --- | --- | --- | --- |
| `#24435e` | 1.2px |  | 4× |
| `#3d4045` | 1px | `4,3` | 4× |
| `#7c3c0a` | 1.4px |  | 3× |
| `#3d4045` | 1.2px |  | 2× |

The legend at the end shows what each colour means. Use the marker whose colour matches the line.

## Type

- Page title: 'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif; clamp(1.5rem, 2.4vw + 0.75rem, 2rem); weight 500; letter-spacing -0.02em
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| Family | Size | Weight | Spacing | Colours | Used for |
| --- | --- | --- | --- | --- | --- |
| sans | 12px | 600 |  | `#18191b` | hare chat / tui, Envoy Gateway, RPC & Auth Gateway |
| sans | 12px | 500 |  | `#3d4045` | Core, Sandbox, Service |
| mono | 9px | 400 |  | `#3d4045` | cli/ · tui/ · rpc, TLS :443 · IP list, core/ · protocol/ · WsGate |
| mono | 8px | 400 | 0.06em | `#24435e` `#4a4d53` `#7c3c0a` `#3d4045` | WSS :443, TCP :7437, WS :7438 |
| mono | 7px | 400 | 0.14em | `#4a4d53` `#18191b` `#7c3c0a` `#3d4045` | CLIENT & INGRESS, HARE-CORE POD, CLI / TUI |

Small Latin text is 7–9px, which suits full-width display. If the drawing will be shown smaller (in a README, for example), scale all type up together to at least 11px.

## Page furniture around the drawing (CSS)

```css
.light-rule { display: grid; grid-template-columns: 5fr 44px 3fr; height: 3px; margin-bottom: 1.15rem; }
.light-rule .s1, .light-rule .s3 { background: #18191b; }
.light-rule .slit { background: #fff9e8; box-shadow: 0 0 10px rgba(255,248,225,0.9); }
```

## Paste-ready SVG defs

```svg
<defs>
  <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#3d4045"/>
  </marker>
  <marker id="arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#7c3c0a"/>
  </marker>
  <marker id="arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#24435e"/>
  </marker>
  <pattern id="formwork" width="192" height="120" patternUnits="userSpaceOnUse">
    <rect width="192" height="120" fill="none" stroke="rgba(26,28,30,0.095)" stroke-width="0.8"/>
    <circle cx="24" cy="28" r="2.2" fill="rgba(26,28,30,0.145)"/>
    <circle cx="23.5" cy="27.5" r="0.95" fill="rgba(255,255,255,0.48)"/>
    <circle cx="96" cy="28" r="2.2" fill="rgba(26,28,30,0.145)"/>
    <circle cx="95.5" cy="27.5" r="0.95" fill="rgba(255,255,255,0.48)"/>
    <circle cx="168" cy="28" r="2.2" fill="rgba(26,28,30,0.145)"/>
    <circle cx="167.5" cy="27.5" r="0.95" fill="rgba(255,255,255,0.48)"/>
    <circle cx="24" cy="92" r="2.2" fill="rgba(26,28,30,0.145)"/>
    <circle cx="23.5" cy="91.5" r="0.95" fill="rgba(255,255,255,0.48)"/>
    <circle cx="96" cy="92" r="2.2" fill="rgba(26,28,30,0.145)"/>
    <circle cx="95.5" cy="91.5" r="0.95" fill="rgba(255,255,255,0.48)"/>
    <circle cx="168" cy="92" r="2.2" fill="rgba(26,28,30,0.145)"/>
    <circle cx="167.5" cy="91.5" r="0.95" fill="rgba(255,255,255,0.48)"/>
  </pattern>
  <linearGradient id="sun-beam-1" x1="0%" y1="0%" x2="85%" y2="100%">
    <stop offset="0%" stop-color="#fff9e8" stop-opacity="0.34"/>
    <stop offset="55%" stop-color="#fff9e8" stop-opacity="0.16"/>
    <stop offset="100%" stop-color="#fff9e8" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="sun-beam-2" x1="0%" y1="0%" x2="85%" y2="100%">
    <stop offset="0%" stop-color="#fff9e8" stop-opacity="0.22"/>
    <stop offset="65%" stop-color="#fff9e8" stop-opacity="0.08"/>
    <stop offset="100%" stop-color="#fff9e8" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="wall-shadow" x1="100%" y1="100%" x2="35%" y2="25%">
    <stop offset="0%" stop-color="#14181e" stop-opacity="0.10"/>
    <stop offset="55%" stop-color="#14181e" stop-opacity="0.03"/>
    <stop offset="100%" stop-color="#14181e" stop-opacity="0"/>
  </linearGradient>
  <filter id="sun-shadow" x="-5%" y="-5%" width="118%" height="124%">
    <feDropShadow dx="4" dy="5" stdDeviation="0" flood-color="#16191e" flood-opacity="0.15"/>
  </filter>
</defs>
```

## Backdrop, zone and zone label

A zone is larger than its content: 12px left and right, 40px above (including the label), at least 28px below.

```svg
<rect width="100%" height="100%" fill="#d9d8d3"/>
<rect width="100%" height="100%" fill="url(#formwork)"/>
<rect x="40" y="92" width="176" height="332" rx="0" fill="rgba(24,25,27,0.02)" stroke="rgba(24,25,27,0.10)" stroke-width="0.8"/>
<rect x="80" y="96" width="96" height="12" rx="0" fill="#d9d8d3"/>
<text x="128" y="105" fill="#4a4d53" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.14em">CLIENT &amp; INGRESS</text>
```

## Excerpt: a service node, the core link and the focal node

```svg
<line x1="432" y1="204" x2="432" y2="268" stroke="#7c3c0a" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<line x1="532" y1="320" x2="704" y2="320" stroke="#7c3c0a" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<rect x="440" y="228" width="60" height="12" rx="0" fill="#d9d8d3"/>
<text x="470" y="237" fill="#7c3c0a" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">JSON-RPC</text>
<rect x="332" y="132" width="200" height="72" rx="0" fill="#d9d8d3" filter="url(#sun-shadow)"/>
<rect x="332" y="132" width="200" height="72" rx="0" fill="#f0efeb" stroke="#18191b" stroke-width="1"/>
<rect x="340" y="140" width="44" height="12" rx="0" fill="transparent" stroke="rgba(24,25,27,0.40)" stroke-width="0.8"/>
<text x="362" y="149" fill="#18191b" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">GATEWAY</text>
<text x="432" y="172" fill="#18191b" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">RPC &amp; Auth Gateway</text>
<text x="432" y="188" fill="#3d4045" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">core/ · protocol/ · WsGate</text>
<rect x="332" y="268" width="200" height="96" rx="0" fill="#d9d8d3" filter="url(#sun-shadow)"/>
<rect x="332" y="268" width="200" height="96" rx="0" fill="rgba(124,60,10,0.08)" stroke="#7c3c0a" stroke-width="1.2"/>
<rect x="340" y="276" width="32" height="12" rx="0" fill="transparent" stroke="rgba(124,60,10,0.50)" stroke-width="0.8"/>
<text x="356" y="285" fill="#7c3c0a" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">CORE</text>
<text x="432" y="316" fill="#18191b" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">Agent &amp; Policy Engine</text>
<text x="432" y="336" fill="#3d4045" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">agent/ · policy · sandbox/mgr</text>
```

## Excerpt: start, decision and highlighted step of a flowchart

```svg
<g transform="translate(210 27)">
<g>
  <path d="M 110,88 L 110,134" fill="none" stroke="#24435e" stroke-width="1.1" marker-end="url(#arrow-link)"/>
  <path d="M 110,206 L 110,272" fill="none" stroke="#24435e" stroke-width="1.1" marker-end="url(#arrow-link)"/>
</g>
<rect x="94.1" y="233" width="31.79" height="18" rx="0" fill="#d9d8d3"/><text x="110" y="246" fill="#24435e" font-size="11" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">yes</text>
<g>
  <rect x="44" y="36" width="132" height="52" rx="26" fill="#d9d8d3"/>
  <rect x="44" y="36" width="132" height="52" rx="26" fill="#e6e5e0" stroke="#3d4045" stroke-width="1.05"/>
  <text x="110" y="66" fill="#18191b" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">Start</text>
</g>
<g>
  <polygon points="110,134 184,170 110,206 36,170" fill="#d9d8d3"/>
  <polygon points="110,134 184,170 110,206 36,170" fill="#f0efeb" stroke="#18191b" stroke-width="1.1"/>
  <text x="110" y="174" fill="#18191b" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">In stock?</text>
</g>
<g>
  <rect x="44" y="272" width="132" height="52" rx="0" fill="#d9d8d3"/>
  <rect x="44" y="272" width="132" height="52" rx="0" fill="#ebe3d9" stroke="#7c3c0a" stroke-width="1.3"/>
  <text x="110" y="302" fill="#18191b" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">Ship it</text>
</g>
</g>
<g transform="scale(0.66 0.64)"><polygon points="0,0 380,0 120,600 0,600" fill="none" style="pointer-events:none"/>
<polygon points="440,0 600,0 340,600 180,600" fill="none" style="pointer-events:none"/></g>
```

## Legend

```svg
<line x1="40" y1="524" x2="920" y2="524" stroke="rgba(24,25,27,0.12)" stroke-width="0.8"/>
<text x="40" y="540" fill="#3d4045" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" letter-spacing="0.18em">LEGEND</text>
<rect x="40" y="556" width="16" height="12" rx="0" fill="rgba(124,60,10,0.09)" stroke="#7c3c0a" stroke-width="1"/>
<text x="64" y="566" fill="#3d4045" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Core</text>
<rect x="128" y="556" width="16" height="12" rx="0" fill="rgba(124,60,10,0.05)" stroke="rgba(124,60,10,0.50)" stroke-width="1" stroke-dasharray="3,2"/>
<text x="152" y="566" fill="#3d4045" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Sandbox</text>
<rect x="216" y="556" width="16" height="12" rx="0" fill="#f0efeb" stroke="#18191b" stroke-width="1"/>
<text x="240" y="566" fill="#3d4045" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Service</text>
<rect x="304" y="556" width="16" height="12" rx="0" fill="rgba(24,25,27,0.05)" stroke="#3d4045" stroke-width="1"/>
<text x="328" y="566" fill="#3d4045" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Store</text>
<rect x="368" y="556" width="16" height="12" rx="0" fill="rgba(24,25,27,0.03)" stroke="rgba(24,25,27,0.30)" stroke-width="1"/>
<text x="392" y="566" fill="#3d4045" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">External</text>
<line x1="456" y1="562" x2="484" y2="562" stroke="#7c3c0a" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<text x="492" y="566" fill="#3d4045" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Core path</text>
<line x1="560" y1="562" x2="588" y2="562" stroke="#24435e" stroke-width="1.2" marker-end="url(#arrow-link)"/>
<text x="596" y="566" fill="#3d4045" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">API</text>
<line x1="668" y1="562" x2="696" y2="562" stroke="#3d4045" stroke-width="1.2" marker-end="url(#arrow)"/>
<text x="704" y="566" fill="#3d4045" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Internal</text>
<line x1="772" y1="562" x2="800" y2="562" stroke="#3d4045" stroke-width="1" stroke-dasharray="4,3" marker-end="url(#arrow)"/>
<text x="808" y="566" fill="#3d4045" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Local / opt.</text>
<polygon points="0,0 380,0 120,600 0,600" fill="url(#sun-beam-1)" style="pointer-events:none"/>
<polygon points="440,0 600,0 340,600 180,600" fill="url(#sun-beam-2)" style="pointer-events:none"/>
<rect width="100%" height="100%" fill="url(#wall-shadow)" style="pointer-events:none"/>
```
