# Blueprint · Dark Preset

Deep navy canvas with bright sky-blue core lines. Easy on the eyes for long sessions, dark-theme docs and slides.

When drawing from this spec, keep the user's content and apply only the look described here. Every number is measured from the official specimen.

- Inspiration: Reading a deep-sea blueprint at night
- Best for: Dark-mode docs, evening presentations, monitoring runbooks
- Tone: dark
- Specimens: https://seafoamhare.github.io/diagram-style-gallery/specimens/blueprint-dark/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/blueprint-dark/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/blueprint-dark/sequence.html

## Craft

Deep navy background #1b2436, snow-white text #f4f7fb and sky-blue accent #7eb3f0, with every text at WCAG AA contrast or better.

## Colour

| Name | Hex |
| --- | --- |
| Deep blueprint | `#1b2436` |
| Navy card | `#243044` |
| Snow text | `#f4f7fb` |
| Sky light | `#7eb3f0` |
| Soft blue grey | `#b7c3d4` |

```css
:root {
  --color-paper: #1b2436;
  --color-ink: #f4f7fb;
  --color-muted: #b7c3d4;
  --color-accent: #7eb3f0;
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
| Focal node (exactly one) | 200×96 | `rgba(126,179,240,0.10)` | `#7eb3f0` 1.2px | 6px |  |  |
| Service | 200×72 | `#243044` | `#f4f7fb` 1px | 6px |  |  |
| User or input | 152×72 | `rgba(183,195,212,0.10)` | `#8fa0b8` 1px | 6px |  |  |
| External system | 216×64 | `rgba(244,247,251,0.03)` | `rgba(244,247,251,0.30)` 1px | 6px |  |  |
| Optional component | 216×64 | `rgba(244,247,251,0.04)` | `rgba(244,247,251,0.20)` 1px | 6px | `4,3` |  |
| Isolated / sandboxed | 216×80 | `rgba(126,179,240,0.08)` | `rgba(126,179,240,0.50)` 1.2px | 6px | `4,4` |  |
| Data store | 216×64 | `rgba(244,247,251,0.05)` | `#b7c3d4` 1px | 6px |  |  |

## Connectors

| Colour | Width | Dash | Used |
| --- | --- | --- | --- |
| `#b7c3d4` | 1px | `4,3` | 4× |
| `#7eb3f0` | 1.2px |  | 3× |
| `#7eb3f0` | 1.4px |  | 3× |
| `#b7c3d4` | 1.2px |  | 2× |

## Type

- Page title: var(--font-sans); clamp(1.5rem, 2.4vw + 0.75rem, 2rem); weight 400; letter-spacing -0.02em
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| Family | Size | Weight | Spacing | Colours | Used for |
| --- | --- | --- | --- | --- | --- |
| sans | 12px | 600 |  | `#f4f7fb` | hare chat / tui, Envoy Gateway, RPC 與驗證閘道 |
| sans | 12px | 500 |  | `#b7c3d4` | 核心決策, 隔離沙箱, 內部服務 |
| mono | 9px | 400 |  | `#b7c3d4` | cli/ · tui/ · rpc, TLS :443 · IP list, core/ · protocol/ · WsGate |
| mono | 8px | 400 | 0.06em | `#7eb3f0` `#8fa0b8` `#b7c3d4` | WSS :443, TCP :7437, WS :7438 |
| mono | 7px | 400 | 0.14em | `#8fa0b8` `#f4f7fb` `#7eb3f0` `#b7c3d4` | CLIENT & INGRESS, HARE-CORE POD, CLI / TUI |

Small Latin text is 7–9px, which suits full-width display. If the drawing will be shown smaller (in a README, for example), scale all type up together to at least 11px.

## Paste-ready SVG defs

```svg
<defs>
  <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#b7c3d4"/>
  </marker>
  <marker id="arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#7eb3f0"/>
  </marker>
  <marker id="arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#7eb3f0"/>
  </marker>
</defs>
```

## Backdrop and zone

```svg
<rect width="100%" height="100%" fill="#1b2436"/>
<rect x="40" y="92" width="176" height="332" rx="8" fill="rgba(244,247,251,0.04)" stroke="rgba(244,247,251,0.10)" stroke-width="0.8"/>
```

## Excerpt: a service node, the core link and the focal node

```svg
<line x1="432" y1="204" x2="432" y2="268" stroke="#7eb3f0" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<line x1="532" y1="320" x2="704" y2="320" stroke="#7eb3f0" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<rect x="440" y="228" width="60" height="12" rx="2" fill="#1b2436"/>
<text x="470" y="237" fill="#7eb3f0" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">JSON-RPC</text>
<rect x="332" y="132" width="200" height="72" rx="6" fill="#1b2436"/>
<rect x="332" y="132" width="200" height="72" rx="6" fill="#243044" stroke="#f4f7fb" stroke-width="1"/>
<rect x="340" y="140" width="44" height="12" rx="2" fill="transparent" stroke="rgba(244,247,251,0.40)" stroke-width="0.8"/>
<text x="362" y="149" fill="#f4f7fb" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">GATEWAY</text>
<text x="432" y="172" fill="#f4f7fb" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">RPC 與驗證閘道</text>
<text x="432" y="188" fill="#b7c3d4" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">core/ · protocol/ · WsGate</text>
<rect x="332" y="268" width="200" height="96" rx="6" fill="#1b2436"/>
<rect x="332" y="268" width="200" height="96" rx="6" fill="rgba(126,179,240,0.10)" stroke="#7eb3f0" stroke-width="1.2"/>
<rect x="340" y="276" width="32" height="12" rx="2" fill="transparent" stroke="rgba(126,179,240,0.50)" stroke-width="0.8"/>
<text x="356" y="285" fill="#7eb3f0" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">CORE</text>
<text x="432" y="316" fill="#f4f7fb" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">Agent 與權限引擎</text>
<text x="432" y="336" fill="#b7c3d4" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">agent/ · policy · sandbox/mgr</text>
```
