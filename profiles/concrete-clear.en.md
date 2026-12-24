# Ultra-Clear Low-Iron Glass & Black Steel

Low-iron clear glass lets the tie-hole concrete show through, pinned at four corners with stainless fixings, plus cool stone and hairline black steel.

When drawing from this spec, keep the user's content and apply only the look described here. Every number is measured from the official specimen.

- Inspiration: Point-fixed glass façades × blackened steel and stone
- Best for: Engineering blueprints, cloud security architecture, minimal tech showcases
- Tone: light
- Specimens: https://seafoamhare.github.io/diagram-style-gallery/specimens/concrete-clear/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/concrete-clear/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/concrete-clear/sequence.html

## Craft

Cool grey concrete #dadbd9 wall with highly transparent low-iron glass pinned by round stainless fixings at each corner; nodes are mineral white #f9fafa with thin matte-black steel lines; the focal node uses an oxide-teal #185861 double-line frame.

## Colour

| Name | Hex |
| --- | --- |
| Cool concrete | `#dadbd9` |
| Clear glass | `#dce4e3` |
| Mineral white | `#f9fafa` |
| Oxide teal | `#185861` |
| Steel blue | `#224668` |

```css
:root {
  --color-paper: #dadbd9;
  --color-ink: #181b1d;
  --color-muted: #3d4448;
  --color-accent: #185861;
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
| Focal node (exactly one) | 200×96 | `#f1f7f7` | `#185861` 1.2px | 0px |  | `url(#obj-shadow)` |
| Service | 200×72 | `#f9fafa` | `#181b1d` 1px | 0px |  | `url(#obj-shadow)` |
| User or input | 152×72 | `#eff2f1` | `#4a5358` 1px | 0px |  | `url(#obj-shadow)` |
| External system | 216×64 | `#f1f3f2` | `rgba(24,27,29,0.42)` 1px | 0px |  | `url(#obj-shadow)` |
| Optional component | 216×64 | `#eceeed` | `rgba(24,27,29,0.36)` 1px | 0px | `4,3` | `url(#obj-shadow)` |
| Isolated / sandboxed | 216×80 | `#edf4f4` | `rgba(24,88,97,0.50)` 1.2px | 0px | `4,4` | `url(#obj-shadow)` |
| Data store | 216×64 | `#e6e9e8` | `#3d4448` 1px | 0px |  | `url(#obj-shadow)` |

## Connectors

| Colour | Width | Dash | Used |
| --- | --- | --- | --- |
| `#224668` | 1.2px |  | 4× |
| `#3d4448` | 1px | `4,3` | 4× |
| `#185861` | 1.4px |  | 3× |
| `#3d4448` | 1.2px |  | 2× |

## Type

- Page title: 'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif; clamp(1.5rem, 2.4vw + 0.75rem, 2rem); weight 500; letter-spacing -0.02em
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| Family | Size | Weight | Spacing | Colours | Used for |
| --- | --- | --- | --- | --- | --- |
| sans | 12px | 600 |  | `#181b1d` | hare chat / tui, Envoy Gateway, RPC 與驗證閘道 |
| sans | 12px | 500 |  | `#3d4448` | 核心決策, 隔離沙箱, 內部服務 |
| mono | 9px | 400 |  | `#3d4448` | cli/ · tui/ · rpc, TLS :443 · IP list, core/ · protocol/ · WsGate |
| mono | 8px | 400 | 0.06em | `#224668` `#4a5358` `#185861` `#3d4448` | WSS :443, TCP :7437, WS :7438 |
| mono | 7px | 400 | 0.14em | `#4a5358` `#181b1d` `#185861` `#3d4448` | CLIENT & INGRESS, HARE-CORE POD, CLI / TUI |

Small Latin text is 7–9px, which suits full-width display. If the drawing will be shown smaller (in a README, for example), scale all type up together to at least 11px.

## Page furniture around the drawing (CSS)

```css
.clear-header { height: 5px; background: linear-gradient(90deg, rgba(24,88,97,0.34), rgba(245,252,252,0.90) 40%, rgba(24,88,97,0.14)); border-top: 1px solid rgba(255,255,255,0.95); border-bottom: 1.5px solid #185861; margin-bottom: 1.15rem; }
```

## Paste-ready SVG defs

```svg
<defs>
  <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#3d4448"/>
  </marker>
  <marker id="arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#185861"/>
  </marker>
  <marker id="arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#224668"/>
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
  <linearGradient id="clear-glass" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#e4f3f3" stop-opacity="0.34"/>
    <stop offset="50%" stop-color="#eef7f7" stop-opacity="0.14"/>
    <stop offset="100%" stop-color="#d2e8e8" stop-opacity="0.28"/>
  </linearGradient>
  <pattern id="clear-streak" width="160" height="160" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
    <rect x="0" y="0" width="14" height="160" fill="rgba(255,255,255,0.22)"/>
    <rect x="20" y="0" width="3" height="160" fill="rgba(255,255,255,0.14)"/>
  </pattern>
</defs>
```

## Backdrop and zone

```svg
<rect width="100%" height="100%" fill="#dadbd9"/>
<rect width="100%" height="100%" fill="url(#formwork)"/>
<rect x="40" y="92" width="176" height="332" rx="0" fill="url(#clear-glass)"/>
```

## Excerpt: a service node, the core link and the focal node

```svg
<line x1="432" y1="204" x2="432" y2="268" stroke="#185861" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<line x1="532" y1="320" x2="704" y2="320" stroke="#185861" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<rect x="440" y="228" width="60" height="12" rx="0" fill="#dce4e3"/>
<text x="470" y="237" fill="#185861" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">JSON-RPC</text>
<rect x="332" y="132" width="200" height="72" rx="0" fill="#dadbd9" filter="url(#obj-shadow)"/>
<rect x="332" y="132" width="200" height="72" rx="0" fill="#f9fafa" stroke="#181b1d" stroke-width="1"/>
<line x1="333" y1="133" x2="531" y2="133" stroke="rgba(255,255,255,0.85)" stroke-width="0.8"/>
<line x1="333" y1="202.8" x2="531" y2="202.8" stroke="#8d9698" stroke-width="1.8"/>
<rect x="340" y="140" width="44" height="12" rx="0" fill="transparent" stroke="rgba(24,27,29,0.40)" stroke-width="0.8"/>
<text x="362" y="149" fill="#181b1d" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">GATEWAY</text>
<text x="432" y="172" fill="#181b1d" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">RPC 與驗證閘道</text>
<text x="432" y="188" fill="#3d4448" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">core/ · protocol/ · WsGate</text>
<rect x="332" y="268" width="200" height="96" rx="0" fill="#dadbd9" filter="url(#obj-shadow)"/>
<rect x="332" y="268" width="200" height="96" rx="0" fill="#f1f7f7" stroke="#185861" stroke-width="1.2"/>
<line x1="336" y1="272" x2="528" y2="272" stroke="rgba(24,88,97,0.26)" stroke-width="0.7"/>
<line x1="336" y1="360" x2="528" y2="360" stroke="rgba(24,88,97,0.26)" stroke-width="0.7"/>
<line x1="336" y1="272" x2="336" y2="360" stroke="rgba(24,88,97,0.26)" stroke-width="0.7"/>
<line x1="528" y1="272" x2="528" y2="360" stroke="rgba(24,88,97,0.26)" stroke-width="0.7"/>
<line x1="333" y1="362.8" x2="531" y2="362.8" stroke="#185861" stroke-width="2"/>
<rect x="340" y="276" width="32" height="12" rx="0" fill="transparent" stroke="rgba(24,88,97,0.50)" stroke-width="0.8"/>
<text x="356" y="285" fill="#185861" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">CORE</text>
<text x="432" y="316" fill="#181b1d" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">Agent 與權限引擎</text>
<text x="432" y="336" fill="#3d4448" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">agent/ · policy · sandbox/mgr</text>
```
