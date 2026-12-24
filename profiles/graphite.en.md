# Graphite Copper · Light Preset

Warm graphite paper with steady copper and deep-bronze connectors: a crisp, restrained modern engineering look.

When drawing from this spec, keep the user's content and apply only the look described here. Every number is measured from the official specimen.

- Inspiration: Drafting graphite and oxidised copper
- Best for: Developer-tool architecture, API specs, engineering decks
- Tone: light
- Specimens: https://seafoamhare.github.io/diagram-style-gallery/specimens/graphite/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/graphite/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/graphite/sequence.html

## Craft

Warm graphite paper #f3f1ec, graphite ink #1c1b19 and steady copper #a2572c for emphasis.

## Colour

| Name | Hex |
| --- | --- |
| Warm graphite paper | `#f3f1ec` |
| Bright white | `#ffffff` |
| Graphite ink | `#1c1b19` |
| Copper | `#a2572c` |
| Deep bronze | `#8a4a24` |

```css
:root {
  --color-paper: #f3f1ec;
  --color-ink: #1c1b19;
  --color-muted: #4f4b44;
  --color-accent: #a2572c;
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
| Focal node (exactly one) | 200×96 | `rgba(162,87,44,0.08)` | `#a2572c` 1.2px | 6px |  |  |
| Service | 200×72 | `#ffffff` | `#1c1b19` 1px | 6px |  |  |
| User or input | 152×72 | `rgba(79,75,68,0.10)` | `#6b665c` 1px | 6px |  |  |
| External system | 216×64 | `rgba(28,27,25,0.03)` | `rgba(28,27,25,0.30)` 1px | 6px |  |  |
| Optional component | 216×64 | `rgba(28,27,25,0.02)` | `rgba(28,27,25,0.20)` 1px | 6px | `4,3` |  |
| Isolated / sandboxed | 216×80 | `rgba(162,87,44,0.05)` | `rgba(162,87,44,0.50)` 1.2px | 6px | `4,4` |  |
| Data store | 216×64 | `rgba(28,27,25,0.05)` | `#4f4b44` 1px | 6px |  |  |

## Connectors

| Colour | Width | Dash | Used |
| --- | --- | --- | --- |
| `#8a4a24` | 1.2px |  | 4× |
| `#4f4b44` | 1px | `4,3` | 4× |
| `#a2572c` | 1.4px |  | 3× |
| `#4f4b44` | 1.2px |  | 2× |

## Type

- Page title: var(--font-serif); clamp(1.5rem, 2.4vw + 0.75rem, 2rem); weight 400; letter-spacing -0.02em
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| Family | Size | Weight | Spacing | Colours | Used for |
| --- | --- | --- | --- | --- | --- |
| sans | 12px | 600 |  | `#1c1b19` | hare chat / tui, Envoy Gateway, RPC 與驗證閘道 |
| sans | 12px | 500 |  | `#4f4b44` | 核心決策, 隔離沙箱, 內部服務 |
| mono | 9px | 400 |  | `#4f4b44` | cli/ · tui/ · rpc, TLS :443 · IP list, core/ · protocol/ · WsGate |
| mono | 8px | 400 | 0.06em | `#8a4a24` `#6b665c` `#a2572c` `#4f4b44` | WSS :443, TCP :7437, WS :7438 |
| mono | 7px | 400 | 0.14em | `#6b665c` `#1c1b19` `#a2572c` `#4f4b44` | CLIENT & INGRESS, HARE-CORE POD, CLI / TUI |

Small Latin text is 7–9px, which suits full-width display. If the drawing will be shown smaller (in a README, for example), scale all type up together to at least 11px.

## Paste-ready SVG defs

```svg
<defs>
  <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#4f4b44"/>
  </marker>
  <marker id="arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#a2572c"/>
  </marker>
  <marker id="arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#8a4a24"/>
  </marker>
</defs>
```

## Backdrop and zone

```svg
<rect width="100%" height="100%" fill="#f3f1ec"/>
<rect x="40" y="92" width="176" height="332" rx="8" fill="rgba(28,27,25,0.02)" stroke="rgba(28,27,25,0.10)" stroke-width="0.8"/>
```

## Excerpt: a service node, the core link and the focal node

```svg
<line x1="432" y1="204" x2="432" y2="268" stroke="#a2572c" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<line x1="532" y1="320" x2="704" y2="320" stroke="#a2572c" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<rect x="440" y="228" width="60" height="12" rx="2" fill="#f3f1ec"/>
<text x="470" y="237" fill="#a2572c" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">JSON-RPC</text>
<rect x="332" y="132" width="200" height="72" rx="6" fill="#f3f1ec"/>
<rect x="332" y="132" width="200" height="72" rx="6" fill="#ffffff" stroke="#1c1b19" stroke-width="1"/>
<rect x="340" y="140" width="44" height="12" rx="2" fill="transparent" stroke="rgba(28,27,25,0.40)" stroke-width="0.8"/>
<text x="362" y="149" fill="#1c1b19" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">GATEWAY</text>
<text x="432" y="172" fill="#1c1b19" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">RPC 與驗證閘道</text>
<text x="432" y="188" fill="#4f4b44" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">core/ · protocol/ · WsGate</text>
<rect x="332" y="268" width="200" height="96" rx="6" fill="#f3f1ec"/>
<rect x="332" y="268" width="200" height="96" rx="6" fill="rgba(162,87,44,0.08)" stroke="#a2572c" stroke-width="1.2"/>
<rect x="340" y="276" width="32" height="12" rx="2" fill="transparent" stroke="rgba(162,87,44,0.50)" stroke-width="0.8"/>
<text x="356" y="285" fill="#a2572c" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">CORE</text>
<text x="432" y="316" fill="#1c1b19" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">Agent 與權限引擎</text>
<text x="432" y="336" fill="#4f4b44" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">agent/ · policy · sandbox/mgr</text>
```
