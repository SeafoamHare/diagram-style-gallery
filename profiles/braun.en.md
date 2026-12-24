# Braun · Dieter Rams Functionalism

A matte aluminium body, precise dial ticks along the top, and the signature orange-red, green and black buttons in the corner.

When drawing from this spec, keep the user's content and apply only the look described here. Every number is measured from the official specimen.

- Inspiration: Dieter Rams' 1960s Braun products
- Best for: Software architecture where functional clarity and precision matter most
- Tone: light
- Specimens: https://seafoamhare.github.io/diagram-style-gallery/specimens/braun/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/braun/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/braun/sequence.html

## Craft

Anodised aluminium grey #e8e7e2 with precise tick marks along the top and a red, green and black three-button mark; button orange #b83614 marks the focus and instrument green #205c40 marks remote links.

## Colour

| Name | Hex |
| --- | --- |
| Aluminium | `#e8e7e2` |
| Matte white | `#f6f6f3` |
| Braun black | `#1f2022` |
| Button orange | `#b83614` |
| Instrument green | `#205c40` |

```css
:root {
  --color-paper: #e8e7e2;
  --color-ink: #1f2022;
  --color-muted: #45474a;
  --color-accent: #b83614;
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
| Focal node (exactly one) | 200×96 | `rgba(184,54,20,0.08)` | `#b83614` 1.2px | 2px |  |  |
| Service | 200×72 | `#f6f6f3` | `#1f2022` 1px | 2px |  |  |
| User or input | 152×72 | `rgba(69,71,74,0.10)` | `#55575a` 1px | 2px |  |  |
| External system | 216×64 | `rgba(31,32,34,0.03)` | `rgba(31,32,34,0.30)` 1px | 2px |  |  |
| Optional component | 216×64 | `rgba(31,32,34,0.02)` | `rgba(31,32,34,0.20)` 1px | 2px | `4,3` |  |
| Isolated / sandboxed | 216×80 | `rgba(184,54,20,0.05)` | `rgba(184,54,20,0.50)` 1.2px | 2px | `4,4` |  |
| Data store | 216×64 | `rgba(31,32,34,0.05)` | `#45474a` 1px | 2px |  |  |

## Connectors

| Colour | Width | Dash | Used |
| --- | --- | --- | --- |
| `#205c40` | 1.2px |  | 4× |
| `#45474a` | 1px | `4,3` | 4× |
| `#b83614` | 1.4px |  | 3× |
| `#45474a` | 1.2px |  | 2× |

## Type

- Page title: 'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif; clamp(1.5rem, 2.4vw + 0.75rem, 2rem); weight 500; letter-spacing -0.02em
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| Family | Size | Weight | Spacing | Colours | Used for |
| --- | --- | --- | --- | --- | --- |
| sans | 12px | 600 |  | `#1f2022` | hare chat / tui, Envoy Gateway, RPC 與驗證閘道 |
| sans | 12px | 500 |  | `#45474a` | 核心決策, 隔離沙箱, 內部服務 |
| mono | 9px | 400 |  | `#45474a` | cli/ · tui/ · rpc, TLS :443 · IP list, core/ · protocol/ · WsGate |
| mono | 8px | 400 | 0.06em | `#205c40` `#55575a` `#b83614` `#45474a` | WSS :443, TCP :7437, WS :7438 |
| mono | 7px | 400 | 0.14em | `#55575a` `#1f2022` `#b83614` `#45474a` | CLIENT & INGRESS, HARE-CORE POD, CLI / TUI |

Small Latin text is 7–9px, which suits full-width display. If the drawing will be shown smaller (in a README, for example), scale all type up together to at least 11px.

## Page furniture around the drawing (CSS)

```css
.braun-head { display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid rgba(31,32,34,0.18); padding-bottom: 0.9rem; margin-bottom: 1.25rem; }
.braun-head h1 { margin-bottom: 0; }
.braun-dots { display: flex; align-items: center; gap: 7px; }
.braun-dots span { width: 9px; height: 9px; border-radius: 50%; display: block; }
.braun-dots .b1 { background: #b83614; }
.braun-dots .b2 { background: #205c40; }
.braun-dots .b3 { background: #1f2022; }
```

## Paste-ready SVG defs

```svg
<defs>
  <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#45474a"/>
  </marker>
  <marker id="arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#b83614"/>
  </marker>
  <marker id="arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#205c40"/>
  </marker>
</defs>
```

## Backdrop and zone

```svg
<rect width="100%" height="100%" fill="#e8e7e2"/>
<line x1="40" y1="16" x2="40" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="60" y1="16" x2="60" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="80" y1="16" x2="80" y2="24" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="100" y1="16" x2="100" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="120" y1="16" x2="120" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="140" y1="16" x2="140" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="160" y1="16" x2="160" y2="24" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="180" y1="16" x2="180" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="200" y1="16" x2="200" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="220" y1="16" x2="220" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="240" y1="16" x2="240" y2="24" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="260" y1="16" x2="260" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="280" y1="16" x2="280" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="300" y1="16" x2="300" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="320" y1="16" x2="320" y2="24" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="340" y1="16" x2="340" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="360" y1="16" x2="360" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="380" y1="16" x2="380" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="400" y1="16" x2="400" y2="24" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="420" y1="16" x2="420" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="440" y1="16" x2="440" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="460" y1="16" x2="460" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="480" y1="16" x2="480" y2="24" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="500" y1="16" x2="500" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="520" y1="16" x2="520" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="540" y1="16" x2="540" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="560" y1="16" x2="560" y2="24" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="580" y1="16" x2="580" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="600" y1="16" x2="600" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="620" y1="16" x2="620" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="640" y1="16" x2="640" y2="24" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="660" y1="16" x2="660" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="680" y1="16" x2="680" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="700" y1="16" x2="700" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="720" y1="16" x2="720" y2="24" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="740" y1="16" x2="740" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="760" y1="16" x2="760" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="780" y1="16" x2="780" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="800" y1="16" x2="800" y2="24" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="820" y1="16" x2="820" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="840" y1="16" x2="840" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="860" y1="16" x2="860" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="880" y1="16" x2="880" y2="24" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="900" y1="16" x2="900" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="920" y1="16" x2="920" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<rect x="40" y="92" width="176" height="332" rx="2" fill="rgba(31,32,34,0.02)" stroke="rgba(31,32,34,0.10)" stroke-width="0.8"/>
```

## Excerpt: a service node, the core link and the focal node

```svg
<line x1="432" y1="204" x2="432" y2="268" stroke="#b83614" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<line x1="532" y1="320" x2="704" y2="320" stroke="#b83614" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<rect x="440" y="228" width="60" height="12" rx="2" fill="#e8e7e2"/>
<text x="470" y="237" fill="#b83614" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">JSON-RPC</text>
<rect x="332" y="132" width="200" height="72" rx="2" fill="#e8e7e2"/>
<rect x="332" y="132" width="200" height="72" rx="2" fill="#f6f6f3" stroke="#1f2022" stroke-width="1"/>
<rect x="340" y="140" width="44" height="12" rx="2" fill="transparent" stroke="rgba(31,32,34,0.40)" stroke-width="0.8"/>
<text x="362" y="149" fill="#1f2022" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">GATEWAY</text>
<text x="432" y="172" fill="#1f2022" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">RPC 與驗證閘道</text>
<text x="432" y="188" fill="#45474a" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">core/ · protocol/ · WsGate</text>
<rect x="332" y="268" width="200" height="96" rx="2" fill="#e8e7e2"/>
<rect x="332" y="268" width="200" height="96" rx="2" fill="rgba(184,54,20,0.08)" stroke="#b83614" stroke-width="1.2"/>
<rect x="340" y="276" width="32" height="12" rx="2" fill="transparent" stroke="rgba(184,54,20,0.50)" stroke-width="0.8"/>
<text x="356" y="285" fill="#b83614" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">CORE</text>
<text x="432" y="316" fill="#1f2022" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">Agent 與權限引擎</text>
<text x="432" y="336" fill="#45474a" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">agent/ · policy · sandbox/mgr</text>
```
