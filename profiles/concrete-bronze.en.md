# Bronze Tea Glass & Oak Furniture

Plain concrete with warm smoked-tea glass partitions. Nodes are warm plaster on a 1.8px solid-oak edge: calm, warm and clearly layered.

When drawing from this spec, keep the user's content and apply only the look described here. Every number is measured from the official specimen.

- Inspiration: Kyoto design inns × smoked tea glass and oak shelving
- Best for: Product architecture proposals, comfortable long reads, portfolios
- Tone: light
- Specimens: https://seafoamhare.github.io/diagram-style-gallery/specimens/concrete-bronze/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/concrete-bronze/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/concrete-bronze/sequence.html

## Craft

Plain concrete #dbd9d4 wall with warm smoked-bronze glass zones and a diagonal warm sheen; nodes are opaque warm plaster #f9f7f2, the core is pale oak #f6ecdc, each with a 1.8px solid-wood bottom edge #9c6d42 and a soft wall-lift shadow.

## Colour

| Name | Hex |
| --- | --- |
| Concrete | `#dbd9d4` |
| Tea glass | `#cdc5b9` |
| Warm plaster | `#f9f7f2` |
| Dark oak | `#7b3d16` |
| Oxide green | `#2c4c48` |

```css
:root {
  --color-paper: #dbd9d4;
  --color-ink: #1e1c1a;
  --color-muted: #423e39;
  --color-accent: #7b3d16;
}
```

## Layout

- Canvas: `viewBox="0 0 960 600"`, 40px outer margin, coordinates on a 4px grid
- Paint order: backdrop → zones → connectors → link labels → nodes → legend
- Connectors are orthogonal with 8px rounded corners; spread the ports when several share a side
- Link labels sit on a 12px-high rectangle in the background colour

## Nodes

| Role | Size | Fill | Outline | Radius | Dash | Filter |
| --- | --- | --- | --- | --- | --- | --- |
| Focal node (exactly one) | 200×96 | `#f6ecdc` | `#7b3d16` 1.2px | 0px |  | `url(#obj-shadow)` |
| Service | 200×72 | `#f9f7f2` | `#1e1c1a` 1px | 0px |  | `url(#obj-shadow)` |
| User or input | 152×72 | `#f1eee7` | `#4c4741` 1px | 0px |  | `url(#obj-shadow)` |
| External system | 216×64 | `#f2efe9` | `rgba(30,28,26,0.42)` 1px | 0px |  | `url(#obj-shadow)` |
| Optional component | 216×64 | `#eeebe4` | `rgba(30,28,26,0.36)` 1px | 0px | `4,3` | `url(#obj-shadow)` |
| Isolated / sandboxed | 216×80 | `#f3ece1` | `rgba(123,61,22,0.50)` 1.2px | 0px | `4,4` | `url(#obj-shadow)` |
| Data store | 216×64 | `#e8e4dc` | `#423e39` 1px | 0px |  | `url(#obj-shadow)` |

## Connectors

| Colour | Width | Dash | Used |
| --- | --- | --- | --- |
| `#2c4c48` | 1.2px |  | 4× |
| `#423e39` | 1px | `4,3` | 4× |
| `#7b3d16` | 1.4px |  | 3× |
| `#423e39` | 1.2px |  | 2× |

## Type

- Page title: 'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif; clamp(1.5rem, 2.4vw + 0.75rem, 2rem); weight 500; letter-spacing -0.02em
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| Family | Size | Weight | Spacing | Colours | Used for |
| --- | --- | --- | --- | --- | --- |
| sans | 12px | 600 |  | `#1e1c1a` | hare chat / tui, Envoy Gateway, RPC 與驗證閘道 |
| sans | 12px | 500 |  | `#423e39` | 核心決策, 隔離沙箱, 內部服務 |
| mono | 9px | 400 |  | `#423e39` | cli/ · tui/ · rpc, TLS :443 · IP list, core/ · protocol/ · WsGate |
| mono | 8px | 400 | 0.06em | `#2c4c48` `#4c4741` `#7b3d16` `#423e39` | WSS :443, TCP :7437, WS :7438 |
| mono | 7px | 400 | 0.14em | `#4c4741` `#1e1c1a` `#7b3d16` `#423e39` | CLIENT & INGRESS, HARE-CORE POD, CLI / TUI |

Small Latin text is 7–9px, which suits full-width display. If the drawing will be shown smaller (in a README, for example), scale all type up together to at least 11px.

## Page furniture around the drawing (CSS)

```css
.bronze-header { display: grid; grid-template-columns: 3fr 7fr; height: 6px; margin-bottom: 1.15rem; gap: 3px; }
.bronze-header .oak { background: #7b3d16; }
.bronze-header .tea { background: linear-gradient(90deg, rgba(122,91,62,0.55), rgba(122,91,62,0.22)); border: 1px solid rgba(104,74,46,0.45); }
```

## Paste-ready SVG defs

```svg
<defs>
  <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#423e39"/>
  </marker>
  <marker id="arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#7b3d16"/>
  </marker>
  <marker id="arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#2c4c48"/>
  </marker>
  <pattern id="formwork" width="192" height="120" patternUnits="userSpaceOnUse">
    <rect width="192" height="120" fill="none" stroke="rgba(26,28,30,0.09)" stroke-width="0.8"/>
    <circle cx="24" cy="28" r="2.1" fill="rgba(26,28,30,0.13)"/>
    <circle cx="24" cy="28" r="0.95" fill="rgba(255,255,255,0.36)"/>
    <circle cx="96" cy="28" r="2.1" fill="rgba(26,28,30,0.13)"/>
    <circle cx="96" cy="28" r="0.95" fill="rgba(255,255,255,0.36)"/>
    <circle cx="168" cy="28" r="2.1" fill="rgba(26,28,30,0.13)"/>
    <circle cx="168" cy="28" r="0.95" fill="rgba(255,255,255,0.36)"/>
    <circle cx="24" cy="92" r="2.1" fill="rgba(26,28,30,0.13)"/>
    <circle cx="24" cy="92" r="0.95" fill="rgba(255,255,255,0.36)"/>
    <circle cx="96" cy="92" r="2.1" fill="rgba(26,28,30,0.13)"/>
    <circle cx="96" cy="92" r="0.95" fill="rgba(255,255,255,0.36)"/>
    <circle cx="168" cy="92" r="2.1" fill="rgba(26,28,30,0.13)"/>
    <circle cx="168" cy="92" r="0.95" fill="rgba(255,255,255,0.36)"/>
  </pattern>
  <filter id="obj-shadow" x="-6%" y="-6%" width="116%" height="126%">
    <feDropShadow dx="0" dy="3.5" stdDeviation="2.8" flood-color="#18191b" flood-opacity="0.13"/>
    <feDropShadow dx="0" dy="1" stdDeviation="0.5" flood-color="#18191b" flood-opacity="0.08"/>
  </filter>
  <linearGradient id="bronze-glass" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#8b6948" stop-opacity="0.22"/>
    <stop offset="55%" stop-color="#7a5b3e" stop-opacity="0.16"/>
    <stop offset="100%" stop-color="#694d34" stop-opacity="0.24"/>
  </linearGradient>
  <pattern id="bronze-sheen" width="110" height="110" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
    <rect x="0" y="0" width="22" height="110" fill="rgba(255,244,228,0.11)"/>
    <rect x="30" y="0" width="5" height="110" fill="rgba(255,244,228,0.07)"/>
  </pattern>
</defs>
```

## Backdrop and zone

```svg
<rect width="100%" height="100%" fill="#dbd9d4"/>
<rect width="100%" height="100%" fill="url(#formwork)"/>
<rect x="40" y="92" width="176" height="332" rx="0" fill="url(#bronze-glass)"/>
```

## Excerpt: a service node, the core link and the focal node

```svg
<line x1="432" y1="204" x2="432" y2="268" stroke="#7b3d16" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<line x1="532" y1="320" x2="704" y2="320" stroke="#7b3d16" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<rect x="440" y="228" width="60" height="12" rx="0" fill="#cdc5b9"/>
<text x="470" y="237" fill="#7b3d16" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">JSON-RPC</text>
<rect x="332" y="132" width="200" height="72" rx="0" fill="#dbd9d4" filter="url(#obj-shadow)"/>
<rect x="332" y="132" width="200" height="72" rx="0" fill="#f9f7f2" stroke="#1e1c1a" stroke-width="1"/>
<line x1="333" y1="133" x2="531" y2="133" stroke="rgba(255,255,255,0.85)" stroke-width="0.8"/>
<line x1="333" y1="202.8" x2="531" y2="202.8" stroke="#9c6d42" stroke-width="1.8"/>
<rect x="340" y="140" width="44" height="12" rx="0" fill="transparent" stroke="rgba(30,28,26,0.40)" stroke-width="0.8"/>
<text x="362" y="149" fill="#1e1c1a" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">GATEWAY</text>
<text x="432" y="172" fill="#1e1c1a" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">RPC 與驗證閘道</text>
<text x="432" y="188" fill="#423e39" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">core/ · protocol/ · WsGate</text>
<rect x="332" y="268" width="200" height="96" rx="0" fill="#dbd9d4" filter="url(#obj-shadow)"/>
<rect x="332" y="268" width="200" height="96" rx="0" fill="#f6ecdc" stroke="#7b3d16" stroke-width="1.2"/>
<line x1="336" y1="272" x2="528" y2="272" stroke="rgba(123,61,22,0.26)" stroke-width="0.7"/>
<line x1="336" y1="360" x2="528" y2="360" stroke="rgba(123,61,22,0.26)" stroke-width="0.7"/>
<line x1="336" y1="272" x2="336" y2="360" stroke="rgba(123,61,22,0.26)" stroke-width="0.7"/>
<line x1="528" y1="272" x2="528" y2="360" stroke="rgba(123,61,22,0.26)" stroke-width="0.7"/>
<line x1="333" y1="362.8" x2="531" y2="362.8" stroke="#7b3d16" stroke-width="2"/>
<rect x="340" y="276" width="32" height="12" rx="0" fill="transparent" stroke="rgba(123,61,22,0.50)" stroke-width="0.8"/>
<text x="356" y="285" fill="#7b3d16" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">CORE</text>
<text x="432" y="316" fill="#1e1c1a" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">Agent 與權限引擎</text>
<text x="432" y="336" fill="#423e39" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">agent/ · policy · sandbox/mgr</text>
```
