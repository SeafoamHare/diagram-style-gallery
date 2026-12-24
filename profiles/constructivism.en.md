# Soviet Constructivism · 1925

A heavy black banner with a red edge, red and black triangles cutting the corners, and solid red and black blocks with reversed text.

When drawing from this spec, keep the user's content and apply only the look described here. Every number is measured from the official specimen.

- Inspiration: 1925 Soviet Constructivist posters (Rodchenko, El Lissitzky)
- Best for: Technical manifestos, launch covers, diagrams people remember
- Tone: light
- Specimens: https://seafoamhare.github.io/diagram-style-gallery/specimens/constructivism/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/constructivism/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/constructivism/sequence.html

## Craft

Aged poster paper #efe5cf, a black top banner with a red edge, geometric triangles cutting the four corners; core and gateway are solid constructivist red #b21b16 and charcoal #141414 with reversed text.

## Colour

| Name | Hex |
| --- | --- |
| Aged newsprint | `#efe5cf` |
| Constructivist red | `#b21b16` |
| Charcoal | `#141414` |
| Cream text | `#f7f1e1` |
| Deep taupe | `#3f3a32` |

```css
:root {
  --color-paper: #efe5cf;
  --color-ink: #141414;
  --color-muted: #3f3a32;
  --color-accent: #b21b16;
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
| Focal node (exactly one) | 200×96 | `#b21b16` | `#141414` 2px | 0px |  |  |
| Service | 200×72 | `#141414` | `#141414` 1.8px | 0px |  |  |
| User or input | 152×72 | `rgba(63,58,50,0.10)` | `#544d41` 1.8px | 0px |  |  |
| External system | 216×64 | `rgba(20,20,20,0.03)` | `rgba(20,20,20,0.30)` 1.8px | 0px |  |  |
| Optional component | 216×64 | `rgba(20,20,20,0.02)` | `rgba(20,20,20,0.20)` 1.8px | 0px | `4,3` |  |
| Isolated / sandboxed | 216×80 | `rgba(178,27,22,0.05)` | `rgba(178,27,22,0.50)` 2px | 0px | `4,4` |  |
| Data store | 216×64 | `rgba(20,20,20,0.05)` | `#3f3a32` 1.8px | 0px |  |  |

## Connectors

| Colour | Width | Dash | Used |
| --- | --- | --- | --- |
| `#3f3a32` | 1.8px | `4,3` | 4× |
| `#141414` | 2px |  | 3× |
| `#b21b16` | 2.4px |  | 3× |
| `#3f3a32` | 2px |  | 2× |

## Type

- Page title: 'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif; clamp(1.5rem, 2.4vw + 0.75rem, 2rem); weight 700; letter-spacing -0.02em
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| Family | Size | Weight | Spacing | Colours | Used for |
| --- | --- | --- | --- | --- | --- |
| sans | 12px | 600 |  | `#141414` `#f7f1e1` | hare chat / tui, Envoy Gateway, RPC 與驗證閘道 |
| sans | 12px | 500 |  | `#3f3a32` | 核心決策, 隔離沙箱, 內部服務 |
| mono | 9px | 400 |  | `#3f3a32` `#d6cab0` `#efe5cf` | cli/ · tui/ · rpc, TLS :443 · IP list, core/ · protocol/ · WsGate |
| mono | 8px | 400 | 0.06em | `#141414` `#544d41` `#b21b16` `#3f3a32` | WSS :443, TCP :7437, WS :7438 |
| mono | 7px | 400 | 0.14em | `#544d41` `#efe5cf` `#f7f1e1` `#b21b16` `#3f3a32` | CLIENT & INGRESS, HARE-CORE POD, CLI / TUI |

Small Latin text is 7–9px, which suits full-width display. If the drawing will be shown smaller (in a README, for example), scale all type up together to at least 11px.

## Page furniture around the drawing (CSS)

```css
.poster-head { background: #141414; color: #efe5cf; padding: 1.15rem 1.5rem; border-bottom: 5px solid #b21b16; margin-bottom: 1.25rem; display: flex; align-items: center; gap: 1rem; }
.poster-mark { width: 22px; height: 22px; background: #b21b16; flex-shrink: 0; }
.poster-head .eyebrow { color: #d6cab0; margin-bottom: 0.25rem; }
.poster-head h1 { color: #f7f1e1; margin-bottom: 0; letter-spacing: 0.01em; }
```

## Paste-ready SVG defs

```svg
<defs>
  <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#3f3a32"/>
  </marker>
  <marker id="arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#b21b16"/>
  </marker>
  <marker id="arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#141414"/>
  </marker>
</defs>
```

## Backdrop and zone

```svg
<rect width="100%" height="100%" fill="#efe5cf"/>
<polygon points="960,0 916,0 960,44" fill="#b21b16"/>
<polygon points="0,600 0,564 36,600" fill="#141414"/>
<rect x="40" y="92" width="176" height="332" rx="0" fill="rgba(20,20,20,0.02)" stroke="rgba(20,20,20,0.10)" stroke-width="0.8"/>
```

## Excerpt: a service node, the core link and the focal node

```svg
<line x1="432" y1="204" x2="432" y2="268" stroke="#b21b16" stroke-width="2.4" marker-end="url(#arrow-accent)"/>
<line x1="532" y1="320" x2="704" y2="320" stroke="#b21b16" stroke-width="2.4" marker-end="url(#arrow-accent)"/>
<rect x="440" y="228" width="60" height="12" rx="0" fill="#efe5cf"/>
<text x="470" y="237" fill="#b21b16" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">JSON-RPC</text>
<rect x="332" y="132" width="200" height="72" rx="0" fill="#efe5cf"/>
<rect x="332" y="132" width="200" height="72" rx="0" fill="#141414" stroke="#141414" stroke-width="1.8"/>
<rect x="340" y="140" width="44" height="12" rx="0" fill="transparent" stroke="#efe5cf" stroke-width="0.8"/>
<text x="362" y="149" fill="#efe5cf" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">GATEWAY</text>
<text x="432" y="172" fill="#f7f1e1" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">RPC 與驗證閘道</text>
<text x="432" y="188" fill="#d6cab0" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">core/ · protocol/ · WsGate</text>
<rect x="332" y="268" width="200" height="96" rx="0" fill="#efe5cf"/>
<rect x="332" y="268" width="200" height="96" rx="0" fill="#b21b16" stroke="#141414" stroke-width="2"/>
<rect x="340" y="276" width="32" height="12" rx="0" fill="transparent" stroke="#f7f1e1" stroke-width="0.8"/>
<text x="356" y="285" fill="#f7f1e1" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">CORE</text>
<text x="432" y="316" fill="#f7f1e1" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">Agent 與權限引擎</text>
<text x="432" y="336" fill="#efe5cf" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">agent/ · policy · sandbox/mgr</text>
```
