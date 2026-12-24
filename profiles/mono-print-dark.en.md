# Mono-Print · Dark Preset

Near-black ground with crisp white lines and grey blocks: an uncompromising achromatic dark version.

When drawing from this spec, keep the user's content and apply only the look described here. Every number is measured from the official specimen.

- Inspiration: Film negatives and high-contrast woodcuts
- Best for: Minimal dark decks, black-and-white sites
- Tone: dark
- Specimens: https://seafoamhare.github.io/diagram-style-gallery/specimens/mono-print-dark/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/mono-print-dark/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/mono-print-dark/sequence.html

## Craft

Achromatic charcoal background #1c1c1c with bright #f0f0f0 lines and a greyscale hierarchy.

## Colour

| Name | Hex |
| --- | --- |
| Charcoal | `#1c1c1c` |
| Dark grey card | `#262626` |
| Soft white | `#f2f2f0` |
| Bright line | `#f0f0f0` |
| Silver grey | `#c8c8c8` |

```css
:root {
  --color-paper: #1c1c1c;
  --color-ink: #f2f2f0;
  --color-muted: #c8c8c8;
  --color-accent: #f0f0f0;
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
| Focal node (exactly one) | 200×96 | `rgba(240,240,240,0.10)` | `#f0f0f0` 1.2px | 6px |  |  |
| Service | 200×72 | `#262626` | `#f2f2f0` 1px | 6px |  |  |
| User or input | 152×72 | `rgba(200,200,200,0.10)` | `#9a9a9a` 1px | 6px |  |  |
| External system | 216×64 | `rgba(242,242,240,0.03)` | `rgba(242,242,240,0.30)` 1px | 6px |  |  |
| Optional component | 216×64 | `rgba(242,242,240,0.04)` | `rgba(242,242,240,0.20)` 1px | 6px | `4,3` |  |
| Isolated / sandboxed | 216×80 | `rgba(240,240,240,0.08)` | `rgba(240,240,240,0.50)` 1.2px | 6px | `4,4` |  |
| Data store | 216×64 | `rgba(242,242,240,0.05)` | `#c8c8c8` 1px | 6px |  |  |

## Connectors

| Colour | Width | Dash | Used |
| --- | --- | --- | --- |
| `#c8c8c8` | 1px | `4,3` | 4× |
| `#f0f0f0` | 1.2px |  | 3× |
| `#f0f0f0` | 1.4px |  | 3× |
| `#c8c8c8` | 1.2px |  | 2× |

## Type

- Page title: var(--font-serif); clamp(1.5rem, 2.4vw + 0.75rem, 2rem); weight 400; letter-spacing -0.02em
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| Family | Size | Weight | Spacing | Colours | Used for |
| --- | --- | --- | --- | --- | --- |
| sans | 12px | 600 |  | `#f2f2f0` | hare chat / tui, Envoy Gateway, RPC 與驗證閘道 |
| sans | 12px | 500 |  | `#c8c8c8` | 核心決策, 隔離沙箱, 內部服務 |
| mono | 9px | 400 |  | `#c8c8c8` | cli/ · tui/ · rpc, TLS :443 · IP list, core/ · protocol/ · WsGate |
| mono | 8px | 400 | 0.06em | `#f0f0f0` `#9a9a9a` `#c8c8c8` | WSS :443, TCP :7437, WS :7438 |
| mono | 7px | 400 | 0.14em | `#9a9a9a` `#f2f2f0` `#f0f0f0` `#c8c8c8` | CLIENT & INGRESS, HARE-CORE POD, CLI / TUI |

Small Latin text is 7–9px, which suits full-width display. If the drawing will be shown smaller (in a README, for example), scale all type up together to at least 11px.

## Paste-ready SVG defs

```svg
<defs>
  <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#c8c8c8"/>
  </marker>
  <marker id="arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#f0f0f0"/>
  </marker>
  <marker id="arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#f0f0f0"/>
  </marker>
</defs>
```

## Backdrop and zone

```svg
<rect width="100%" height="100%" fill="#1c1c1c"/>
<rect x="40" y="92" width="176" height="332" rx="8" fill="rgba(242,242,240,0.04)" stroke="rgba(242,242,240,0.10)" stroke-width="0.8"/>
```

## Excerpt: a service node, the core link and the focal node

```svg
<line x1="432" y1="204" x2="432" y2="268" stroke="#f0f0f0" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<line x1="532" y1="320" x2="704" y2="320" stroke="#f0f0f0" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<rect x="440" y="228" width="60" height="12" rx="2" fill="#1c1c1c"/>
<text x="470" y="237" fill="#f0f0f0" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">JSON-RPC</text>
<rect x="332" y="132" width="200" height="72" rx="6" fill="#1c1c1c"/>
<rect x="332" y="132" width="200" height="72" rx="6" fill="#262626" stroke="#f2f2f0" stroke-width="1"/>
<rect x="340" y="140" width="44" height="12" rx="2" fill="transparent" stroke="rgba(242,242,240,0.40)" stroke-width="0.8"/>
<text x="362" y="149" fill="#f2f2f0" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">GATEWAY</text>
<text x="432" y="172" fill="#f2f2f0" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">RPC 與驗證閘道</text>
<text x="432" y="188" fill="#c8c8c8" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">core/ · protocol/ · WsGate</text>
<rect x="332" y="268" width="200" height="96" rx="6" fill="#1c1c1c"/>
<rect x="332" y="268" width="200" height="96" rx="6" fill="rgba(240,240,240,0.10)" stroke="#f0f0f0" stroke-width="1.2"/>
<rect x="340" y="276" width="32" height="12" rx="2" fill="transparent" stroke="rgba(240,240,240,0.50)" stroke-width="0.8"/>
<text x="356" y="285" fill="#f0f0f0" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">CORE</text>
<text x="432" y="316" fill="#f2f2f0" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">Agent 與權限引擎</text>
<text x="432" y="336" fill="#c8c8c8" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">agent/ · policy · sandbox/mgr</text>
```
