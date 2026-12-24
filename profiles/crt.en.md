# Oscilloscope · P31 Phosphor Glass

A rounded screen bezel, a 48px graticule and fine scan lines, all in monospace, with bright phosphor green and amber triggers.

When drawing from this spec, keep the user's content and apply only the look described here. Every number is measured from the official specimen.

- Inspiration: A lab oscilloscope with a P31 green phosphor tube
- Best for: Security, monitoring, low-level systems, retro developer talks
- Tone: dark
- Specimens: https://seafoamhare.github.io/diagram-style-gallery/specimens/crt/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/crt/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/crt/sequence.html

## Craft

Dark green screen #0a130e with a 48px graticule and horizontal scan lines; monospace throughout; P31 phosphor green #86f5ac with amber #f2b83e focus.

## Colour

| Name | Hex |
| --- | --- |
| Phosphor black | `#0a130e` |
| Deep green screen | `#102018` |
| P31 green | `#86f5ac` |
| Trigger amber | `#f2b83e` |
| Cyan line | `#5ce0cf` |

```css
:root {
  --color-paper: #0a130e;
  --color-ink: #86f5ac;
  --color-muted: #52cf82;
  --color-accent: #f2b83e;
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
| Focal node (exactly one) | 200×96 | `rgba(242,184,62,0.12)` | `#f2b83e` 1.2px | 6px |  |  |
| Service | 200×72 | `#102018` | `#86f5ac` 1px | 6px |  |  |
| User or input | 152×72 | `rgba(82,207,130,0.10)` | `#4bb875` 1px | 6px |  |  |
| External system | 216×64 | `rgba(134,245,172,0.03)` | `rgba(134,245,172,0.30)` 1px | 6px |  |  |
| Optional component | 216×64 | `rgba(134,245,172,0.04)` | `rgba(134,245,172,0.20)` 1px | 6px | `4,3` |  |
| Isolated / sandboxed | 216×80 | `rgba(242,184,62,0.09)` | `rgba(242,184,62,0.50)` 1.2px | 6px | `4,4` |  |
| Data store | 216×64 | `rgba(134,245,172,0.05)` | `#52cf82` 1px | 6px |  |  |

## Connectors

| Colour | Width | Dash | Used |
| --- | --- | --- | --- |
| `#5ce0cf` | 1.2px |  | 4× |
| `#52cf82` | 1px | `4,3` | 4× |
| `#f2b83e` | 1.4px |  | 3× |
| `#52cf82` | 1.2px |  | 2× |

## Type

- Page title: 'Geist Mono', 'Noto Sans TC', 'PingFang TC', ui-monospace, monospace; clamp(1.5rem, 2.4vw + 0.75rem, 2rem); weight 600; letter-spacing -0.02em
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| Family | Size | Weight | Spacing | Colours | Used for |
| --- | --- | --- | --- | --- | --- |
| mono | 12px | 600 |  | `#86f5ac` | hare chat / tui, Envoy Gateway, RPC 與驗證閘道 |
| mono | 12px | 500 |  | `#52cf82` | 核心決策, 隔離沙箱, 內部服務 |
| mono | 9px | 400 |  | `#52cf82` | cli/ · tui/ · rpc, TLS :443 · IP list, core/ · protocol/ · WsGate |
| mono | 8px | 400 | 0.06em | `#5ce0cf` `#4bb875` `#f2b83e` `#52cf82` | WSS :443, TCP :7437, WS :7438 |
| mono | 7px | 400 | 0.14em | `#4bb875` `#86f5ac` `#f2b83e` `#52cf82` | CLIENT & INGRESS, HARE-CORE POD, CLI / TUI |

Small Latin text is 7–9px, which suits full-width display. If the drawing will be shown smaller (in a README, for example), scale all type up together to at least 11px.

## Paste-ready SVG defs

```svg
<defs>
  <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#52cf82"/>
  </marker>
  <marker id="arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#f2b83e"/>
  </marker>
  <marker id="arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#5ce0cf"/>
  </marker>
  <pattern id="graticule" width="48" height="48" patternUnits="userSpaceOnUse">
    <path d="M 48 0 L 0 0 0 48" fill="none" stroke="rgba(134,245,172,0.08)" stroke-width="0.6"/>
  </pattern>
  <pattern id="scanlines" width="4" height="4" patternUnits="userSpaceOnUse">
    <rect width="4" height="2" fill="rgba(0,0,0,0.22)"/>
  </pattern>
</defs>
```

## Backdrop and zone

```svg
<rect width="100%" height="100%" fill="#0a130e"/>
<rect width="100%" height="100%" fill="url(#graticule)"/>
<rect width="100%" height="100%" fill="url(#scanlines)"/>
<rect x="40" y="92" width="176" height="332" rx="8" fill="rgba(134,245,172,0.04)" stroke="rgba(134,245,172,0.10)" stroke-width="0.8"/>
```

## Excerpt: a service node, the core link and the focal node

```svg
<line x1="432" y1="204" x2="432" y2="268" stroke="#f2b83e" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<line x1="532" y1="320" x2="704" y2="320" stroke="#f2b83e" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<rect x="440" y="228" width="60" height="12" rx="2" fill="#0a130e"/>
<text x="470" y="237" fill="#f2b83e" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">JSON-RPC</text>
<rect x="332" y="132" width="200" height="72" rx="6" fill="#0a130e"/>
<rect x="332" y="132" width="200" height="72" rx="6" fill="#102018" stroke="#86f5ac" stroke-width="1"/>
<rect x="340" y="140" width="44" height="12" rx="2" fill="transparent" stroke="rgba(134,245,172,0.40)" stroke-width="0.8"/>
<text x="362" y="149" fill="#86f5ac" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">GATEWAY</text>
<text x="432" y="172" fill="#86f5ac" font-size="12" font-weight="600" font-family="'Geist Mono', 'Noto Sans TC', 'PingFang TC', ui-monospace, monospace" text-anchor="middle">RPC 與驗證閘道</text>
<text x="432" y="188" fill="#52cf82" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">core/ · protocol/ · WsGate</text>
<rect x="332" y="268" width="200" height="96" rx="6" fill="#0a130e"/>
<rect x="332" y="268" width="200" height="96" rx="6" fill="rgba(242,184,62,0.12)" stroke="#f2b83e" stroke-width="1.2"/>
<rect x="340" y="276" width="32" height="12" rx="2" fill="transparent" stroke="rgba(242,184,62,0.50)" stroke-width="0.8"/>
<text x="356" y="285" fill="#f2b83e" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">CORE</text>
<text x="432" y="316" fill="#86f5ac" font-size="12" font-weight="600" font-family="'Geist Mono', 'Noto Sans TC', 'PingFang TC', ui-monospace, monospace" text-anchor="middle">Agent 與權限引擎</text>
<text x="432" y="336" fill="#52cf82" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">agent/ · policy · sandbox/mgr</text>
```
