# Risograph · 2-Ink Cobalt & Coral

Dotted recycled paper printed with only cobalt and coral. Every node carries a 4px misregistered red plate.

When drawing from this spec, keep the user's content and apply only the look described here. Every number is measured from the official specimen.

- Inspiration: Indie two-ink risograph printing, slightly out of register
- Best for: Creative side projects, tech newsletters, lively architecture diagrams
- Tone: light
- Specimens: https://seafoamhare.github.io/diagram-style-gallery/specimens/risograph/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/risograph/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/risograph/sequence.html

## Craft

Recycled paper #f7f2e7 with a fine two-colour dot grain; only cobalt #1d4499 and coral #c43326 inks are used; nodes have a 4px misregistration filter in translucent red.

## Colour

| Name | Hex |
| --- | --- |
| Recycled paper | `#f7f2e7` |
| Pale cream | `#fcf9f2` |
| Cobalt ink | `#1d4499` |
| Coral ink | `#c43326` |
| Blue-grey ink | `#2b4f9e` |

```css
:root {
  --color-paper: #f7f2e7;
  --color-ink: #1d4499;
  --color-muted: #2b4f9e;
  --color-accent: #c43326;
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
| Focal node (exactly one) | 200×96 | `rgba(196,51,38,0.08)` | `#c43326` 1.2px | 6px |  | `url(#riso-misreg)` |
| Service | 200×72 | `#fcf9f2` | `#1d4499` 1px | 6px |  | `url(#riso-misreg)` |
| User or input | 152×72 | `rgba(43,79,158,0.10)` | `#3e5da3` 1px | 6px |  | `url(#riso-misreg)` |
| External system | 216×64 | `rgba(29,68,153,0.03)` | `rgba(29,68,153,0.30)` 1px | 6px |  | `url(#riso-misreg)` |
| Optional component | 216×64 | `rgba(29,68,153,0.02)` | `rgba(29,68,153,0.20)` 1px | 6px | `4,3` | `url(#riso-misreg)` |
| Isolated / sandboxed | 216×80 | `rgba(196,51,38,0.05)` | `rgba(196,51,38,0.50)` 1.2px | 6px | `4,4` | `url(#riso-misreg)` |
| Data store | 216×64 | `rgba(29,68,153,0.05)` | `#2b4f9e` 1px | 6px |  | `url(#riso-misreg)` |

## Connectors

| Colour | Width | Dash | Used |
| --- | --- | --- | --- |
| `#2b4f9e` | 1px | `4,3` | 4× |
| `#1d4499` | 1.2px |  | 3× |
| `#c43326` | 1.4px |  | 3× |
| `#2b4f9e` | 1.2px |  | 2× |

## Type

- Page title: 'Instrument Serif', 'Noto Serif', 'Noto Serif TC', serif; clamp(1.5rem, 2.4vw + 0.75rem, 2rem); weight 400; letter-spacing -0.02em
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| Family | Size | Weight | Spacing | Colours | Used for |
| --- | --- | --- | --- | --- | --- |
| sans | 12px | 600 |  | `#1d4499` | hare chat / tui, Envoy Gateway, RPC 與驗證閘道 |
| sans | 12px | 500 |  | `#2b4f9e` | 核心決策, 隔離沙箱, 內部服務 |
| mono | 9px | 400 |  | `#2b4f9e` | cli/ · tui/ · rpc, TLS :443 · IP list, core/ · protocol/ · WsGate |
| mono | 8px | 400 | 0.06em | `#1d4499` `#3e5da3` `#c43326` `#2b4f9e` | WSS :443, TCP :7437, WS :7438 |
| mono | 7px | 400 | 0.14em | `#3e5da3` `#1d4499` `#c43326` `#2b4f9e` | CLIENT & INGRESS, HARE-CORE POD, CLI / TUI |

Small Latin text is 7–9px, which suits full-width display. If the drawing will be shown smaller (in a README, for example), scale all type up together to at least 11px.

## Paste-ready SVG defs

```svg
<defs>
  <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#2b4f9e"/>
  </marker>
  <marker id="arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#c43326"/>
  </marker>
  <marker id="arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#1d4499"/>
  </marker>
  <pattern id="riso-grain" width="16" height="16" patternUnits="userSpaceOnUse">
    <circle cx="3" cy="3" r="0.7" fill="rgba(29,68,153,0.10)"/>
    <circle cx="11" cy="11" r="0.6" fill="rgba(196,51,38,0.08)"/>
  </pattern>
  <filter id="riso-misreg" x="-6%" y="-6%" width="116%" height="116%">
    <feOffset in="SourceGraphic" dx="4" dy="4" result="shifted"/>
    <feColorMatrix in="shifted" type="matrix"
      values="0 0 0 0 0.77  0 0 0 0 0.20  0 0 0 0 0.15  0 0 0 0.26 0" result="redplate"/>
    <feMerge>
      <feMergeNode in="redplate"/>
      <feMergeNode in="SourceGraphic"/>
    </feMerge>
  </filter>
</defs>
```

## Backdrop and zone

```svg
<rect width="100%" height="100%" fill="#f7f2e7"/>
<rect width="100%" height="100%" fill="url(#riso-grain)"/>
<rect x="40" y="92" width="176" height="332" rx="8" fill="rgba(29,68,153,0.02)" stroke="rgba(29,68,153,0.10)" stroke-width="0.8"/>
```

## Excerpt: a service node, the core link and the focal node

```svg
<line x1="432" y1="204" x2="432" y2="268" stroke="#c43326" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<line x1="532" y1="320" x2="704" y2="320" stroke="#c43326" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<rect x="440" y="228" width="60" height="12" rx="2" fill="#f7f2e7"/>
<text x="470" y="237" fill="#c43326" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">JSON-RPC</text>
<rect x="332" y="132" width="200" height="72" rx="6" fill="#f7f2e7"/>
<rect x="332" y="132" width="200" height="72" rx="6" fill="#fcf9f2" stroke="#1d4499" stroke-width="1" filter="url(#riso-misreg)"/>
<rect x="340" y="140" width="44" height="12" rx="2" fill="transparent" stroke="rgba(29,68,153,0.40)" stroke-width="0.8"/>
<text x="362" y="149" fill="#1d4499" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">GATEWAY</text>
<text x="432" y="172" fill="#1d4499" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">RPC 與驗證閘道</text>
<text x="432" y="188" fill="#2b4f9e" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">core/ · protocol/ · WsGate</text>
<rect x="332" y="268" width="200" height="96" rx="6" fill="#f7f2e7"/>
<rect x="332" y="268" width="200" height="96" rx="6" fill="rgba(196,51,38,0.08)" stroke="#c43326" stroke-width="1.2" filter="url(#riso-misreg)"/>
<rect x="340" y="276" width="32" height="12" rx="2" fill="transparent" stroke="rgba(196,51,38,0.50)" stroke-width="0.8"/>
<text x="356" y="285" fill="#c43326" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">CORE</text>
<text x="432" y="316" fill="#1d4499" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">Agent 與權限引擎</text>
<text x="432" y="336" fill="#2b4f9e" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">agent/ · policy · sandbox/mgr</text>
```
