# Hand-Drawn Whiteboard Filter

An SVG feTurbulence displacement filter gives tidy geometry a natural hand-drawn wobble. Friendly and informal.

When drawing from this spec, keep the user's content and apply only the look described here. Every number is measured from the official specimen.

- Inspiration: Excalidraw and team whiteboard sketches
- Best for: Brainstorms, early architecture discussions, relaxed tutorials
- Tone: light
- Specimens: https://seafoamhare.github.io/diagram-style-gallery/specimens/sketchy/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/sketchy/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/sketchy/sequence.html

## Craft

Hand-drawn strokes from SVG feTurbulence plus feDisplacementMap, applied to shapes only so text stays sharp.

## Colour

| Name | Hex |
| --- | --- |
| Whiteboard grey | `#f5f5f5` |
| Pure white | `#ffffff` |
| Slate ink | `#2d3142` |
| Orange-red pen | `#bf4520` |
| Blue pen | `#2e5aa8` |

```css
:root {
  --color-paper: #f5f5f5;
  --color-ink: #2d3142;
  --color-muted: #4f5d75;
  --color-accent: #bf4520;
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
| Focal node (exactly one) | 200×96 | `rgba(191,69,32,0.08)` | `#bf4520` 1.2px | 6px |  |  |
| Service | 200×72 | `#ffffff` | `#2d3142` 1px | 6px |  |  |
| User or input | 152×72 | `rgba(79,93,117,0.10)` | `#5a6580` 1px | 6px |  |  |
| External system | 216×64 | `rgba(45,49,66,0.03)` | `rgba(45,49,66,0.30)` 1px | 6px |  |  |
| Optional component | 216×64 | `rgba(45,49,66,0.02)` | `rgba(45,49,66,0.20)` 1px | 6px | `4,3` |  |
| Isolated / sandboxed | 216×80 | `rgba(191,69,32,0.05)` | `rgba(191,69,32,0.50)` 1.2px | 6px | `4,4` |  |
| Data store | 216×64 | `rgba(45,49,66,0.05)` | `#4f5d75` 1px | 6px |  |  |

## Connectors

| Colour | Width | Dash | Used |
| --- | --- | --- | --- |
| `#2e5aa8` | 1.2px |  | 4× |
| `#4f5d75` | 1px | `4,3` | 4× |
| `#bf4520` | 1.4px |  | 3× |
| `#4f5d75` | 1.2px |  | 2× |

## Type

- Page title: var(--font-serif); clamp(1.5rem, 2.4vw + 0.75rem, 2rem); weight 400; letter-spacing -0.02em
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| Family | Size | Weight | Spacing | Colours | Used for |
| --- | --- | --- | --- | --- | --- |
| sans | 12px | 600 |  | `#2d3142` | hare chat / tui, Envoy Gateway, RPC 與驗證閘道 |
| sans | 12px | 500 |  | `#4f5d75` | 核心決策, 隔離沙箱, 內部服務 |
| mono | 9px | 400 |  | `#4f5d75` | cli/ · tui/ · rpc, TLS :443 · IP list, core/ · protocol/ · WsGate |
| mono | 8px | 400 | 0.06em | `#2e5aa8` `#5a6580` `#bf4520` `#4f5d75` | WSS :443, TCP :7437, WS :7438 |
| mono | 7px | 400 | 0.14em | `#5a6580` `#2d3142` `#bf4520` `#4f5d75` | CLIENT & INGRESS, HARE-CORE POD, CLI / TUI |

Small Latin text is 7–9px, which suits full-width display. If the drawing will be shown smaller (in a README, for example), scale all type up together to at least 11px.

## Paste-ready SVG defs

```svg
<defs>
  <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#4f5d75"/>
  </marker>
  <marker id="arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#bf4520"/>
  </marker>
  <marker id="arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#2e5aa8"/>
  </marker>
  <filter id="sketchy" x="-4%" y="-4%" width="108%" height="108%">
    <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed="4"/>
    <feDisplacementMap in="SourceGraphic" scale="2.4"/>
  </filter>
</defs>
```

## Backdrop and zone

```svg
<rect width="100%" height="100%" fill="#f5f5f5"/>
<rect x="40" y="92" width="176" height="332" rx="8" fill="rgba(45,49,66,0.02)" stroke="rgba(45,49,66,0.10)" stroke-width="0.8"/>
```

## Excerpt: a service node, the core link and the focal node

```svg
<line x1="432" y1="204" x2="432" y2="268" stroke="#bf4520" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<line x1="532" y1="320" x2="704" y2="320" stroke="#bf4520" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<rect x="440" y="228" width="60" height="12" rx="2" fill="#f5f5f5"/>
<rect x="332" y="132" width="200" height="72" rx="6" fill="#f5f5f5"/>
<rect x="332" y="132" width="200" height="72" rx="6" fill="#ffffff" stroke="#2d3142" stroke-width="1"/>
<rect x="340" y="140" width="44" height="12" rx="2" fill="transparent" stroke="rgba(45,49,66,0.40)" stroke-width="0.8"/>
<rect x="332" y="268" width="200" height="96" rx="6" fill="#f5f5f5"/>
<rect x="332" y="268" width="200" height="96" rx="6" fill="rgba(191,69,32,0.08)" stroke="#bf4520" stroke-width="1.2"/>
<rect x="340" y="276" width="32" height="12" rx="2" fill="transparent" stroke="rgba(191,69,32,0.50)" stroke-width="0.8"/>
<text x="470" y="237" fill="#bf4520" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">JSON-RPC</text>
<text x="362" y="149" fill="#2d3142" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">GATEWAY</text>
<text x="432" y="172" fill="#2d3142" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">RPC 與驗證閘道</text>
<text x="432" y="188" fill="#4f5d75" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">core/ · protocol/ · WsGate</text>
<text x="356" y="285" fill="#bf4520" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">CORE</text>
<text x="432" y="316" fill="#2d3142" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">Agent 與權限引擎</text>
<text x="432" y="336" fill="#4f5d75" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">agent/ · policy · sandbox/mgr</text>
```
