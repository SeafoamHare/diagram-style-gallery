# Swiss International · Transit System

A heavy 5px top bar, bold track lines, and reversed black and red station pills. Fast to scan and strictly ordered.

When drawing from this spec, keep the user's content and apply only the look described here. Every number is measured from the official specimen.

- Inspiration: Vignelli's New York subway map and Swiss typography
- Best for: Multi-node data flows, microservice topologies, operations overviews
- Tone: light
- Specimens: https://seafoamhare.github.io/diagram-style-gallery/specimens/swiss/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/swiss/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/swiss/sequence.html

## Craft

Bright off-white #f5f5f3 with a 5px black top bar, reversed station-pill tags and bold 2.2px route arrows in signal red #c22020 and subway blue #184f94.

## Colour

| Name | Hex |
| --- | --- |
| Off-white | `#f5f5f3` |
| Pure white | `#ffffff` |
| Track black | `#111111` |
| Signal red | `#c22020` |
| Subway blue | `#184f94` |

```css
:root {
  --color-paper: #f5f5f3;
  --color-ink: #111111;
  --color-muted: #454545;
  --color-accent: #c22020;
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
| Focal node (exactly one) | 200×96 | `rgba(194,32,32,0.08)` | `#c22020` 1.2px | 6px |  |  |
| Service | 200×72 | `#ffffff` | `#111111` 1px | 6px |  |  |
| User or input | 152×72 | `rgba(69,69,69,0.10)` | `#595959` 1px | 6px |  |  |
| External system | 216×64 | `rgba(17,17,17,0.03)` | `rgba(17,17,17,0.30)` 1px | 6px |  |  |
| Optional component | 216×64 | `rgba(17,17,17,0.02)` | `rgba(17,17,17,0.20)` 1px | 6px | `4,3` |  |
| Isolated / sandboxed | 216×80 | `rgba(194,32,32,0.05)` | `rgba(194,32,32,0.50)` 1.2px | 6px | `4,4` |  |
| Data store | 216×64 | `rgba(17,17,17,0.05)` | `#454545` 1px | 6px |  |  |

## Connectors

| Colour | Width | Dash | Used |
| --- | --- | --- | --- |
| `#184f94` | 1.8px |  | 4× |
| `#454545` | 1.4px | `4,3` | 4× |
| `#c22020` | 2.2px |  | 3× |
| `#454545` | 1.8px |  | 2× |

## Type

- Page title: 'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif; clamp(1.5rem, 2.4vw + 0.75rem, 2rem); weight 700; letter-spacing -0.02em
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| Family | Size | Weight | Spacing | Colours | Used for |
| --- | --- | --- | --- | --- | --- |
| sans | 12px | 600 |  | `#111111` | hare chat / tui, Envoy Gateway, RPC 與驗證閘道 |
| sans | 12px | 500 |  | `#454545` | 核心決策, 隔離沙箱, 內部服務 |
| mono | 9px | 400 |  | `#454545` | cli/ · tui/ · rpc, TLS :443 · IP list, core/ · protocol/ · WsGate |
| mono | 8px | 400 | 0.06em | `#184f94` `#595959` `#c22020` `#454545` | WSS :443, TCP :7437, WS :7438 |
| mono | 7px | 400 | 0.14em | `#595959` `#ffffff` | CLIENT & INGRESS, HARE-CORE POD, CLI / TUI |

Small Latin text is 7–9px, which suits full-width display. If the drawing will be shown smaller (in a README, for example), scale all type up together to at least 11px.

## Page furniture around the drawing (CSS)

```css
.swiss-head { display: flex; align-items: baseline; justify-content: space-between; gap: 1rem; margin-bottom: 1.25rem; }
.swiss-head h1 { margin-bottom: 0; letter-spacing: -0.025em; }
.swiss-pills { display: flex; gap: 6px; font-family: var(--font-mono); font-size: 0.68rem; font-weight: 600; flex-shrink: 0; }
.swiss-pills .p-red { background: #c22020; color: #ffffff; padding: 3px 8px; border-radius: 2px; }
.swiss-pills .p-blue { background: #184f94; color: #ffffff; padding: 3px 8px; border-radius: 2px; }
.swiss-pills .p-blk { background: #111111; color: #ffffff; padding: 3px 8px; border-radius: 2px; }
```

## Paste-ready SVG defs

```svg
<defs>
  <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#454545"/>
  </marker>
  <marker id="arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#c22020"/>
  </marker>
  <marker id="arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#184f94"/>
  </marker>
</defs>
```

## Backdrop and zone

```svg
<rect width="100%" height="100%" fill="#f5f5f3"/>
<rect x="40" y="92" width="176" height="332" rx="8" fill="rgba(17,17,17,0.02)" stroke="rgba(17,17,17,0.10)" stroke-width="0.8"/>
```

## Excerpt: a service node, the core link and the focal node

```svg
<line x1="432" y1="204" x2="432" y2="268" stroke="#c22020" stroke-width="2.2" marker-end="url(#arrow-accent)"/>
<line x1="532" y1="320" x2="704" y2="320" stroke="#c22020" stroke-width="2.2" marker-end="url(#arrow-accent)"/>
<rect x="440" y="228" width="60" height="12" rx="2" fill="#f5f5f3"/>
<text x="470" y="237" fill="#c22020" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">JSON-RPC</text>
<rect x="332" y="132" width="200" height="72" rx="6" fill="#f5f5f3"/>
<rect x="332" y="132" width="200" height="72" rx="6" fill="#ffffff" stroke="#111111" stroke-width="1"/>
<rect x="340" y="140" width="44" height="12" rx="2" fill="#111111"/>
<text x="362" y="149" fill="#ffffff" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">GATEWAY</text>
<text x="432" y="172" fill="#111111" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">RPC 與驗證閘道</text>
<text x="432" y="188" fill="#454545" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">core/ · protocol/ · WsGate</text>
<rect x="332" y="268" width="200" height="96" rx="6" fill="#f5f5f3"/>
<rect x="332" y="268" width="200" height="96" rx="6" fill="rgba(194,32,32,0.08)" stroke="#c22020" stroke-width="1.2"/>
<rect x="340" y="276" width="32" height="12" rx="2" fill="#c22020"/>
<text x="356" y="285" fill="#ffffff" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">CORE</text>
<text x="432" y="316" fill="#111111" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">Agent 與權限引擎</text>
<text x="432" y="336" fill="#454545" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">agent/ · policy · sandbox/mgr</text>
```
