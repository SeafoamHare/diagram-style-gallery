# Pure Exposed Concrete · Baseline

The plainest tie-hole concrete baseline: square corners, no ornament, and weathering-steel rust to pick out the core path.

When drawing from this spec, keep the user's content and apply only the look described here. Every number is measured from the official specimen.

- Inspiration: Tadao Ando's bare concrete × weathering-steel red
- Best for: Very restrained technical docs; the reference for the concrete series
- Tone: light
- Specimens: https://seafoamhare.github.io/diagram-style-gallery/specimens/concrete/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/concrete/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/concrete/sequence.html

## Craft

Plain concrete #dfdeda with 192×120 formwork joints and six tie holes, square corners (rx=0); weathering-steel rust #9e3b20 for the core and cold steel blue #2a435c for remote APIs.

## Colour

| Name | Hex |
| --- | --- |
| Concrete | `#dfdeda` |
| Pale stone | `#eae9e5` |
| Weathered rust | `#9e3b20` |
| Cold steel blue | `#2a435c` |
| Dark charcoal | `#1c1d1f` |

```css
:root {
  --color-paper: #dfdeda;
  --color-ink: #1c1d1f;
  --color-muted: #44464a;
  --color-accent: #9e3b20;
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
| Focal node (exactly one) | 200×96 | `rgba(158,59,32,0.08)` | `#9e3b20` 1.4px | 0px |  |  |
| Service | 200×72 | `#eae9e5` | `#1c1d1f` 1px | 0px |  |  |
| User or input | 152×72 | `rgba(68,70,74,0.10)` | `#525458` 1px | 0px |  |  |
| External system | 216×64 | `rgba(28,29,31,0.03)` | `rgba(28,29,31,0.30)` 1px | 0px |  |  |
| Optional component | 216×64 | `rgba(28,29,31,0.02)` | `rgba(28,29,31,0.20)` 1px | 0px | `4,3` |  |
| Isolated / sandboxed | 216×80 | `rgba(158,59,32,0.05)` | `rgba(158,59,32,0.50)` 1.4px | 0px | `4,4` |  |
| Data store | 216×64 | `rgba(28,29,31,0.05)` | `#44464a` 1px | 0px |  |  |

## Connectors

| Colour | Width | Dash | Used |
| --- | --- | --- | --- |
| `#2a435c` | 1.4px |  | 4× |
| `#44464a` | 1px | `4,3` | 4× |
| `#9e3b20` | 1.4px |  | 3× |
| `#44464a` | 1.4px |  | 2× |

## Type

- Page title: 'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif; clamp(1.5rem, 2.4vw + 0.75rem, 2rem); weight 500; letter-spacing -0.02em
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| Family | Size | Weight | Spacing | Colours | Used for |
| --- | --- | --- | --- | --- | --- |
| sans | 12px | 600 |  | `#1c1d1f` | hare chat / tui, Envoy Gateway, RPC 與驗證閘道 |
| sans | 12px | 500 |  | `#44464a` | 核心決策, 隔離沙箱, 內部服務 |
| mono | 9px | 400 |  | `#44464a` | cli/ · tui/ · rpc, TLS :443 · IP list, core/ · protocol/ · WsGate |
| mono | 8px | 400 | 0.06em | `#2a435c` `#525458` `#9e3b20` `#44464a` | WSS :443, TCP :7437, WS :7438 |
| mono | 7px | 400 | 0.14em | `#525458` `#1c1d1f` `#9e3b20` `#44464a` | CLIENT & INGRESS, HARE-CORE POD, CLI / TUI |

Small Latin text is 7–9px, which suits full-width display. If the drawing will be shown smaller (in a README, for example), scale all type up together to at least 11px.

## Paste-ready SVG defs

```svg
<defs>
  <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#44464a"/>
  </marker>
  <marker id="arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#9e3b20"/>
  </marker>
  <marker id="arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#2a435c"/>
  </marker>
  <pattern id="formwork" width="192" height="120" patternUnits="userSpaceOnUse">
    <rect width="192" height="120" fill="none" stroke="rgba(28,29,31,0.09)" stroke-width="0.8"/>
    <circle cx="24" cy="28" r="2.2" fill="rgba(28,29,31,0.13)"/>
    <circle cx="24" cy="28" r="1.0" fill="rgba(255,255,255,0.35)"/>
    <circle cx="96" cy="28" r="2.2" fill="rgba(28,29,31,0.13)"/>
    <circle cx="96" cy="28" r="1.0" fill="rgba(255,255,255,0.35)"/>
    <circle cx="168" cy="28" r="2.2" fill="rgba(28,29,31,0.13)"/>
    <circle cx="168" cy="28" r="1.0" fill="rgba(255,255,255,0.35)"/>
    <circle cx="24" cy="92" r="2.2" fill="rgba(28,29,31,0.13)"/>
    <circle cx="24" cy="92" r="1.0" fill="rgba(255,255,255,0.35)"/>
    <circle cx="96" cy="92" r="2.2" fill="rgba(28,29,31,0.13)"/>
    <circle cx="96" cy="92" r="1.0" fill="rgba(255,255,255,0.35)"/>
    <circle cx="168" cy="92" r="2.2" fill="rgba(28,29,31,0.13)"/>
    <circle cx="168" cy="92" r="1.0" fill="rgba(255,255,255,0.35)"/>
  </pattern>
</defs>
```

## Backdrop and zone

```svg
<rect width="100%" height="100%" fill="#dfdeda"/>
<rect width="100%" height="100%" fill="url(#formwork)"/>
<rect x="40" y="92" width="176" height="332" rx="0" fill="rgba(28,29,31,0.02)" stroke="rgba(28,29,31,0.10)" stroke-width="0.8"/>
```

## Excerpt: a service node, the core link and the focal node

```svg
<line x1="432" y1="204" x2="432" y2="268" stroke="#9e3b20" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<line x1="532" y1="320" x2="704" y2="320" stroke="#9e3b20" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<rect x="440" y="228" width="60" height="12" rx="0" fill="#dfdeda"/>
<text x="470" y="237" fill="#9e3b20" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">JSON-RPC</text>
<rect x="332" y="132" width="200" height="72" rx="0" fill="#dfdeda"/>
<rect x="332" y="132" width="200" height="72" rx="0" fill="#eae9e5" stroke="#1c1d1f" stroke-width="1"/>
<rect x="340" y="140" width="44" height="12" rx="0" fill="transparent" stroke="rgba(28,29,31,0.40)" stroke-width="0.8"/>
<text x="362" y="149" fill="#1c1d1f" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">GATEWAY</text>
<text x="432" y="172" fill="#1c1d1f" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">RPC 與驗證閘道</text>
<text x="432" y="188" fill="#44464a" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">core/ · protocol/ · WsGate</text>
<rect x="332" y="268" width="200" height="96" rx="0" fill="#dfdeda"/>
<rect x="332" y="268" width="200" height="96" rx="0" fill="rgba(158,59,32,0.08)" stroke="#9e3b20" stroke-width="1.4"/>
<rect x="340" y="276" width="32" height="12" rx="0" fill="transparent" stroke="rgba(158,59,32,0.50)" stroke-width="0.8"/>
<text x="356" y="285" fill="#9e3b20" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">CORE</text>
<text x="432" y="316" fill="#1c1d1f" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">Agent 與權限引擎</text>
<text x="432" y="336" fill="#44464a" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">agent/ · policy · sandbox/mgr</text>
```
