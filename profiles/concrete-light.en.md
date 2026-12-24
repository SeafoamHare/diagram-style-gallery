# Concrete · Skylight & Hard Shadow

Two 35° beams of warm morning light cut across plain concrete, boxes drop crisp 4×5px sun shadows, and the header carries a slit of light.

When drawing from this spec, keep the user's content and apply only the look described here. Every number is measured from the official specimen.

- Inspiration: Tadao Ando's Church of the Light: slanted sun, hard shadows
- Best for: System diagrams that need depth and structure
- Tone: light
- Specimens: https://seafoamhare.github.io/diagram-style-gallery/specimens/concrete-light/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/concrete-light/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/concrete-light/sequence.html

## Craft

Plain concrete #d9d8d3 with two slanted warm light shafts and a faint lower-right shade; nodes cast a hard 4×5px sunlight shadow; bronze #7c3c0a marks the core and shadow-rock blue #24435e marks remote paths.

## Colour

| Name | Hex |
| --- | --- |
| Concrete | `#d9d8d3` |
| Lit face | `#f0efeb` |
| Warm skylight | `#fff9e8` |
| Bronze | `#7c3c0a` |
| Shadow blue | `#24435e` |

```css
:root {
  --color-paper: #d9d8d3;
  --color-ink: #18191b;
  --color-muted: #3d4045;
  --color-accent: #7c3c0a;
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
| Focal node (exactly one) | 200×96 | `rgba(124,60,10,0.08)` | `#7c3c0a` 1.2px | 0px |  | `url(#sun-shadow)` |
| Service | 200×72 | `#f0efeb` | `#18191b` 1px | 0px |  | `url(#sun-shadow)` |
| User or input | 152×72 | `rgba(61,64,69,0.10)` | `#4a4d53` 1px | 0px |  | `url(#sun-shadow)` |
| External system | 216×64 | `rgba(24,25,27,0.03)` | `rgba(24,25,27,0.30)` 1px | 0px |  | `url(#sun-shadow)` |
| Optional component | 216×64 | `rgba(24,25,27,0.02)` | `rgba(24,25,27,0.20)` 1px | 0px | `4,3` | `url(#sun-shadow)` |
| Isolated / sandboxed | 216×80 | `rgba(124,60,10,0.05)` | `rgba(124,60,10,0.50)` 1.2px | 0px | `4,4` | `url(#sun-shadow)` |
| Data store | 216×64 | `rgba(24,25,27,0.05)` | `#3d4045` 1px | 0px |  | `url(#sun-shadow)` |

## Connectors

| Colour | Width | Dash | Used |
| --- | --- | --- | --- |
| `#24435e` | 1.2px |  | 4× |
| `#3d4045` | 1px | `4,3` | 4× |
| `#7c3c0a` | 1.4px |  | 3× |
| `#3d4045` | 1.2px |  | 2× |

## Type

- Page title: 'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif; clamp(1.5rem, 2.4vw + 0.75rem, 2rem); weight 500; letter-spacing -0.02em
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| Family | Size | Weight | Spacing | Colours | Used for |
| --- | --- | --- | --- | --- | --- |
| sans | 12px | 600 |  | `#18191b` | hare chat / tui, Envoy Gateway, RPC 與驗證閘道 |
| sans | 12px | 500 |  | `#3d4045` | 核心決策, 隔離沙箱, 內部服務 |
| mono | 9px | 400 |  | `#3d4045` | cli/ · tui/ · rpc, TLS :443 · IP list, core/ · protocol/ · WsGate |
| mono | 8px | 400 | 0.06em | `#24435e` `#4a4d53` `#7c3c0a` `#3d4045` | WSS :443, TCP :7437, WS :7438 |
| mono | 7px | 400 | 0.14em | `#4a4d53` `#18191b` `#7c3c0a` `#3d4045` | CLIENT & INGRESS, HARE-CORE POD, CLI / TUI |

Small Latin text is 7–9px, which suits full-width display. If the drawing will be shown smaller (in a README, for example), scale all type up together to at least 11px.

## Page furniture around the drawing (CSS)

```css
.light-rule { display: grid; grid-template-columns: 5fr 44px 3fr; height: 3px; margin-bottom: 1.15rem; }
.light-rule .s1, .light-rule .s3 { background: #18191b; }
.light-rule .slit { background: #fff9e8; box-shadow: 0 0 10px rgba(255,248,225,0.9); }
```

## Paste-ready SVG defs

```svg
<defs>
  <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#3d4045"/>
  </marker>
  <marker id="arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#7c3c0a"/>
  </marker>
  <marker id="arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#24435e"/>
  </marker>
  <pattern id="formwork" width="192" height="120" patternUnits="userSpaceOnUse">
    <rect width="192" height="120" fill="none" stroke="rgba(26,28,30,0.095)" stroke-width="0.8"/>
    <circle cx="24" cy="28" r="2.2" fill="rgba(26,28,30,0.145)"/>
    <circle cx="23.5" cy="27.5" r="0.95" fill="rgba(255,255,255,0.48)"/>
    <circle cx="96" cy="28" r="2.2" fill="rgba(26,28,30,0.145)"/>
    <circle cx="95.5" cy="27.5" r="0.95" fill="rgba(255,255,255,0.48)"/>
    <circle cx="168" cy="28" r="2.2" fill="rgba(26,28,30,0.145)"/>
    <circle cx="167.5" cy="27.5" r="0.95" fill="rgba(255,255,255,0.48)"/>
    <circle cx="24" cy="92" r="2.2" fill="rgba(26,28,30,0.145)"/>
    <circle cx="23.5" cy="91.5" r="0.95" fill="rgba(255,255,255,0.48)"/>
    <circle cx="96" cy="92" r="2.2" fill="rgba(26,28,30,0.145)"/>
    <circle cx="95.5" cy="91.5" r="0.95" fill="rgba(255,255,255,0.48)"/>
    <circle cx="168" cy="92" r="2.2" fill="rgba(26,28,30,0.145)"/>
    <circle cx="167.5" cy="91.5" r="0.95" fill="rgba(255,255,255,0.48)"/>
  </pattern>
  <linearGradient id="sun-beam-1" x1="0%" y1="0%" x2="85%" y2="100%">
    <stop offset="0%" stop-color="#fff9e8" stop-opacity="0.34"/>
    <stop offset="55%" stop-color="#fff9e8" stop-opacity="0.16"/>
    <stop offset="100%" stop-color="#fff9e8" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="sun-beam-2" x1="0%" y1="0%" x2="85%" y2="100%">
    <stop offset="0%" stop-color="#fff9e8" stop-opacity="0.22"/>
    <stop offset="65%" stop-color="#fff9e8" stop-opacity="0.08"/>
    <stop offset="100%" stop-color="#fff9e8" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="wall-shadow" x1="100%" y1="100%" x2="35%" y2="25%">
    <stop offset="0%" stop-color="#14181e" stop-opacity="0.10"/>
    <stop offset="55%" stop-color="#14181e" stop-opacity="0.03"/>
    <stop offset="100%" stop-color="#14181e" stop-opacity="0"/>
  </linearGradient>
  <filter id="sun-shadow" x="-5%" y="-5%" width="118%" height="124%">
    <feDropShadow dx="4" dy="5" stdDeviation="0" flood-color="#16191e" flood-opacity="0.15"/>
  </filter>
</defs>
```

## Backdrop and zone

```svg
<rect width="100%" height="100%" fill="#d9d8d3"/>
<rect width="100%" height="100%" fill="url(#formwork)"/>
<rect x="40" y="92" width="176" height="332" rx="0" fill="rgba(24,25,27,0.02)" stroke="rgba(24,25,27,0.10)" stroke-width="0.8"/>
```

## Excerpt: a service node, the core link and the focal node

```svg
<line x1="432" y1="204" x2="432" y2="268" stroke="#7c3c0a" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<line x1="532" y1="320" x2="704" y2="320" stroke="#7c3c0a" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<rect x="440" y="228" width="60" height="12" rx="0" fill="#d9d8d3"/>
<text x="470" y="237" fill="#7c3c0a" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">JSON-RPC</text>
<rect x="332" y="132" width="200" height="72" rx="0" fill="#d9d8d3" filter="url(#sun-shadow)"/>
<rect x="332" y="132" width="200" height="72" rx="0" fill="#f0efeb" stroke="#18191b" stroke-width="1"/>
<rect x="340" y="140" width="44" height="12" rx="0" fill="transparent" stroke="rgba(24,25,27,0.40)" stroke-width="0.8"/>
<text x="362" y="149" fill="#18191b" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">GATEWAY</text>
<text x="432" y="172" fill="#18191b" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">RPC 與驗證閘道</text>
<text x="432" y="188" fill="#3d4045" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">core/ · protocol/ · WsGate</text>
<rect x="332" y="268" width="200" height="96" rx="0" fill="#d9d8d3" filter="url(#sun-shadow)"/>
<rect x="332" y="268" width="200" height="96" rx="0" fill="rgba(124,60,10,0.08)" stroke="#7c3c0a" stroke-width="1.2"/>
<rect x="340" y="276" width="32" height="12" rx="0" fill="transparent" stroke="rgba(124,60,10,0.50)" stroke-width="0.8"/>
<text x="356" y="285" fill="#7c3c0a" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">CORE</text>
<text x="432" y="316" fill="#18191b" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">Agent 與權限引擎</text>
<text x="432" y="336" fill="#3d4045" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">agent/ · policy · sandbox/mgr</text>
```
