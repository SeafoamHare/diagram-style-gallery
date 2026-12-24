# Nocturnal Concrete · Gallery Skylight

Dark basalt concrete lit by one slanted beam of warm gallery light, with smoked glass, a back-lit amber-wood core and moonlit teal for remote links.

When drawing from this spec, keep the user's content and apply only the look described here. Every number is measured from the official specimen.

- Inspiration: Zumthor's Therme Vals × a concrete gallery at night
- Best for: Dark-mode docs, dim-room presentations, developer dashboards
- Tone: dark
- Specimens: https://seafoamhare.github.io/diagram-style-gallery/specimens/concrete-shadow/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/concrete-shadow/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/concrete-shadow/sequence.html

## Craft

Dark basalt concrete #1b1d1f with recessed tie holes; one slanted warm gallery beam crosses the wall; zones are smoked glass with a faint lit top edge; the core is back-lit amber wood #e2a45c with a solid-wood light strip on its left; remote APIs use moonlight teal #7ac0cc.

## Colour

| Name | Hex |
| --- | --- |
| Basalt black | `#1b1d1f` |
| Dark stone | `#24272a` |
| Limestone white | `#eeede9` |
| Warm wood gold | `#e2a45c` |
| Moonlight teal | `#7ac0cc` |

```css
:root {
  --color-paper: #1b1d1f;
  --color-ink: #eeede9;
  --color-muted: #b6b9be;
  --color-accent: #e2a45c;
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
| Focal node (exactly one) | 200×96 | `rgba(226,164,92,0.13)` | `#e2a45c` 1.2px | 0px |  | `url(#night-shadow)` |
| Service | 200×72 | `#24272a` | `#eeede9` 1px | 0px |  | `url(#night-shadow)` |
| User or input | 152×72 | `rgba(182,185,190,0.10)` | `#a0a5ab` 1px | 0px |  | `url(#night-shadow)` |
| External system | 216×64 | `rgba(238,237,233,0.03)` | `rgba(238,237,233,0.30)` 1px | 0px |  | `url(#night-shadow)` |
| Optional component | 216×64 | `rgba(238,237,233,0.045)` | `rgba(238,237,233,0.20)` 1px | 0px | `4,3` | `url(#night-shadow)` |
| Isolated / sandboxed | 216×80 | `rgba(226,164,92,0.09)` | `rgba(226,164,92,0.50)` 1.2px | 0px | `4,4` | `url(#night-shadow)` |
| Data store | 216×64 | `rgba(238,237,233,0.05)` | `#b6b9be` 1px | 0px |  | `url(#night-shadow)` |

## Connectors

| Colour | Width | Dash | Used |
| --- | --- | --- | --- |
| `#7ac0cc` | 1.2px |  | 4× |
| `#b6b9be` | 1px | `4,3` | 4× |
| `#e2a45c` | 1.4px |  | 3× |
| `#b6b9be` | 1.2px |  | 2× |

## Type

- Page title: 'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif; clamp(1.5rem, 2.4vw + 0.75rem, 2rem); weight 500; letter-spacing -0.02em
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| Family | Size | Weight | Spacing | Colours | Used for |
| --- | --- | --- | --- | --- | --- |
| sans | 12px | 600 |  | `#eeede9` | hare chat / tui, Envoy Gateway, RPC 與驗證閘道 |
| sans | 12px | 500 |  | `#b6b9be` | 核心決策, 隔離沙箱, 內部服務 |
| mono | 9px | 400 |  | `#b6b9be` | cli/ · tui/ · rpc, TLS :443 · IP list, core/ · protocol/ · WsGate |
| mono | 8px | 400 | 0.06em | `#7ac0cc` `#a0a5ab` `#e2a45c` `#b6b9be` | WSS :443, TCP :7437, WS :7438 |
| mono | 7px | 400 | 0.14em | `#a0a5ab` `#eeede9` `#e2a45c` `#b6b9be` | CLIENT & INGRESS, HARE-CORE POD, CLI / TUI |

Small Latin text is 7–9px, which suits full-width display. If the drawing will be shown smaller (in a README, for example), scale all type up together to at least 11px.

## Page furniture around the drawing (CSS)

```css
.night-bar { display: grid; grid-template-columns: 1fr 140px 1fr; height: 2px; margin-bottom: 1.2rem; }
.night-bar span:nth-child(1), .night-bar span:nth-child(3) { background: rgba(238,237,233,0.12); }
.night-bar span:nth-child(2) { background: linear-gradient(90deg, transparent, #e2a45c, transparent); }
```

## Paste-ready SVG defs

```svg
<defs>
  <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#b6b9be"/>
  </marker>
  <marker id="arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#e2a45c"/>
  </marker>
  <marker id="arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#7ac0cc"/>
  </marker>
  <pattern id="formwork" width="192" height="120" patternUnits="userSpaceOnUse">
    <rect width="192" height="120" fill="none" stroke="rgba(255,255,255,0.055)" stroke-width="0.8"/>
    <circle cx="24" cy="28" r="2.2" fill="rgba(0,0,0,0.52)"/>
    <circle cx="23.5" cy="27.5" r="0.95" fill="rgba(255,255,255,0.12)"/>
    <circle cx="96" cy="28" r="2.2" fill="rgba(0,0,0,0.52)"/>
    <circle cx="95.5" cy="27.5" r="0.95" fill="rgba(255,255,255,0.12)"/>
    <circle cx="168" cy="28" r="2.2" fill="rgba(0,0,0,0.52)"/>
    <circle cx="167.5" cy="27.5" r="0.95" fill="rgba(255,255,255,0.12)"/>
    <circle cx="24" cy="92" r="2.2" fill="rgba(0,0,0,0.52)"/>
    <circle cx="23.5" cy="91.5" r="0.95" fill="rgba(255,255,255,0.12)"/>
    <circle cx="96" cy="92" r="2.2" fill="rgba(0,0,0,0.52)"/>
    <circle cx="95.5" cy="91.5" r="0.95" fill="rgba(255,255,255,0.12)"/>
    <circle cx="168" cy="92" r="2.2" fill="rgba(0,0,0,0.52)"/>
    <circle cx="167.5" cy="91.5" r="0.95" fill="rgba(255,255,255,0.12)"/>
  </pattern>
  <linearGradient id="night-skylight" x1="15%" y1="0%" x2="70%" y2="90%">
    <stop offset="0%" stop-color="#f6d5a0" stop-opacity="0.11"/>
    <stop offset="48%" stop-color="#f6d5a0" stop-opacity="0.04"/>
    <stop offset="100%" stop-color="#f6d5a0" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="smoked-glass" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#cde6eb" stop-opacity="0.075"/>
    <stop offset="100%" stop-color="#cde6eb" stop-opacity="0.025"/>
  </linearGradient>
  <filter id="night-shadow" x="-5%" y="-5%" width="116%" height="122%">
    <feDropShadow dx="3" dy="4" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.45"/>
  </filter>
</defs>
```

## Backdrop and zone

```svg
<rect width="100%" height="100%" fill="#1b1d1f"/>
<rect width="100%" height="100%" fill="url(#formwork)"/>
<rect x="40" y="92" width="176" height="332" rx="0" fill="url(#smoked-glass)" stroke="rgba(205,230,235,0.20)" stroke-width="0.9"/>
```

## Excerpt: a service node, the core link and the focal node

```svg
<line x1="432" y1="204" x2="432" y2="268" stroke="#e2a45c" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<line x1="532" y1="320" x2="704" y2="320" stroke="#e2a45c" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<rect x="440" y="228" width="60" height="12" rx="0" fill="#24292b"/>
<text x="470" y="237" fill="#e2a45c" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">JSON-RPC</text>
<rect x="332" y="132" width="200" height="72" rx="0" fill="#1b1d1f" filter="url(#night-shadow)"/>
<rect x="332" y="132" width="200" height="72" rx="0" fill="#24272a" stroke="#eeede9" stroke-width="1"/>
<rect x="340" y="140" width="44" height="12" rx="0" fill="transparent" stroke="rgba(238,237,233,0.40)" stroke-width="0.8"/>
<text x="362" y="149" fill="#eeede9" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">GATEWAY</text>
<text x="432" y="172" fill="#eeede9" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">RPC 與驗證閘道</text>
<text x="432" y="188" fill="#b6b9be" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">core/ · protocol/ · WsGate</text>
<rect x="332" y="268" width="200" height="96" rx="0" fill="#1b1d1f" filter="url(#night-shadow)"/>
<rect x="332" y="268" width="200" height="96" rx="0" fill="rgba(226,164,92,0.13)" stroke="#e2a45c" stroke-width="1.2"/>
<line x1="334.5" y1="269" x2="334.5" y2="363" stroke="#d99345" stroke-width="4.5"/>
<rect x="340" y="276" width="32" height="12" rx="0" fill="transparent" stroke="rgba(226,164,92,0.50)" stroke-width="0.8"/>
<text x="356" y="285" fill="#e2a45c" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">CORE</text>
<text x="432" y="316" fill="#eeede9" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">Agent 與權限引擎</text>
<text x="432" y="336" fill="#b6b9be" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">agent/ · policy · sandbox/mgr</text>
```
