# Apollo Flight Manual Schematic

A full A–D / 1–3 coordinate frame, a 40px drafting grid and a proper title block (TITLE / DWG NO / REV) along the bottom.

When drawing from this spec, keep the user's content and apply only the look described here. Every number is measured from the official specimen.

- Inspiration: 1969 Apollo flight-system manuals
- Best for: Hardcore engineering, specifications, hardware, embedded and systems work
- Tone: light
- Specimens: https://seafoamhare.github.io/diagram-style-gallery/specimens/apollo/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/apollo/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/apollo/sequence.html

## Craft

Archive paper #f2efe4 inside an A–D / 1–3 coordinate frame, a fine 40px drafting grid and an engineering title block at the bottom; NASA orange #b83f0b and flight blue #1b4d78 mark key channels.

## Colour

| Name | Hex |
| --- | --- |
| Archive paper | `#f2efe4` |
| Drawing white | `#faf8f1` |
| Ink black | `#16191d` |
| Aerospace orange | `#b83f0b` |
| Flight blue | `#1b4d78` |

```css
:root {
  --color-paper: #f2efe4;
  --color-ink: #16191d;
  --color-muted: #3f444c;
  --color-accent: #b83f0b;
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
| Focal node (exactly one) | 200×96 | `rgba(184,63,11,0.08)` | `#b83f0b` 1.2px | 2px |  |  |
| Service | 200×72 | `#faf8f1` | `#16191d` 1px | 2px |  |  |
| User or input | 152×72 | `rgba(63,68,76,0.10)` | `#545a63` 1px | 2px |  |  |
| External system | 216×64 | `rgba(22,25,29,0.03)` | `rgba(22,25,29,0.30)` 1px | 2px |  |  |
| Optional component | 216×64 | `rgba(22,25,29,0.02)` | `rgba(22,25,29,0.20)` 1px | 2px | `4,3` |  |
| Isolated / sandboxed | 216×80 | `rgba(184,63,11,0.05)` | `rgba(184,63,11,0.50)` 1.2px | 2px | `4,4` |  |
| Data store | 216×64 | `rgba(22,25,29,0.05)` | `#3f444c` 1px | 2px |  |  |

## Connectors

| Colour | Width | Dash | Used |
| --- | --- | --- | --- |
| `#1b4d78` | 1.2px |  | 4× |
| `#3f444c` | 1px | `4,3` | 4× |
| `#b83f0b` | 1.4px |  | 3× |
| `#3f444c` | 1.2px |  | 2× |

## Type

- Page title: 'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif; clamp(1.5rem, 2.4vw + 0.75rem, 2rem); weight 600; letter-spacing -0.02em
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| Family | Size | Weight | Spacing | Colours | Used for |
| --- | --- | --- | --- | --- | --- |
| sans | 12px | 600 |  | `#16191d` | hare chat / tui, Envoy Gateway, RPC 與驗證閘道 |
| sans | 12px | 500 |  | `#3f444c` | 核心決策, 隔離沙箱, 內部服務 |
| mono | 9px | 400 |  | `#3f444c` | cli/ · tui/ · rpc, TLS :443 · IP list, core/ · protocol/ · WsGate |
| mono | 8px | 400 |  | `#545a63` `#1b4d78` `#b83f0b` `#3f444c` | A, B, C |
| mono | 7px | 400 | 0.14em | `#545a63` `#16191d` `#b83f0b` `#3f444c` | CLIENT & INGRESS, HARE-CORE POD, CLI / TUI |

Small Latin text is 7–9px, which suits full-width display. If the drawing will be shown smaller (in a README, for example), scale all type up together to at least 11px.

## Paste-ready SVG defs

```svg
<defs>
  <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#3f444c"/>
  </marker>
  <marker id="arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#b83f0b"/>
  </marker>
  <marker id="arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#1b4d78"/>
  </marker>
  <pattern id="draft-grid" width="40" height="40" patternUnits="userSpaceOnUse">
    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(22,25,29,0.05)" stroke-width="0.6"/>
  </pattern>
</defs>
```

## Backdrop and zone

```svg
<rect width="100%" height="100%" fill="#f2efe4"/>
<rect width="100%" height="100%" fill="url(#draft-grid)"/>
<rect x="8" y="8" width="944" height="584" fill="none" stroke="#16191d" stroke-width="1.2"/>
<rect x="24" y="24" width="912" height="552" fill="none" stroke="rgba(22,25,29,0.35)" stroke-width="0.7"/>
<line x1="248" y1="8" x2="248" y2="24" stroke="rgba(22,25,29,0.35)" stroke-width="0.7"/>
<line x1="480" y1="8" x2="480" y2="24" stroke="rgba(22,25,29,0.35)" stroke-width="0.7"/>
<line x1="712" y1="8" x2="712" y2="24" stroke="rgba(22,25,29,0.35)" stroke-width="0.7"/>
<line x1="248" y1="576" x2="248" y2="592" stroke="rgba(22,25,29,0.35)" stroke-width="0.7"/>
<line x1="480" y1="576" x2="480" y2="592" stroke="rgba(22,25,29,0.35)" stroke-width="0.7"/>
<line x1="712" y1="576" x2="712" y2="592" stroke="rgba(22,25,29,0.35)" stroke-width="0.7"/>
<line x1="8" y1="208" x2="24" y2="208" stroke="rgba(22,25,29,0.35)" stroke-width="0.7"/>
<line x1="8" y1="396" x2="24" y2="396" stroke="rgba(22,25,29,0.35)" stroke-width="0.7"/>
<line x1="936" y1="208" x2="952" y2="208" stroke="rgba(22,25,29,0.35)" stroke-width="0.7"/>
<line x1="936" y1="396" x2="952" y2="396" stroke="rgba(22,25,29,0.35)" stroke-width="0.7"/>
<text x="136" y="19" fill="#545a63" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">A</text>
<text x="364" y="19" fill="#545a63" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">B</text>
<text x="596" y="19" fill="#545a63" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">C</text>
<text x="824" y="19" fill="#545a63" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">D</text>
<text x="136" y="587" fill="#545a63" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">A</text>
<text x="364" y="587" fill="#545a63" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">B</text>
<text x="596" y="587" fill="#545a63" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">C</text>
<text x="824" y="587" fill="#545a63" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">D</text>
<text x="16" y="120" fill="#545a63" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">1</text>
<text x="16" y="304" fill="#545a63" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">2</text>
<text x="16" y="488" fill="#545a63" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">3</text>
<text x="944" y="120" fill="#545a63" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">1</text>
<text x="944" y="304" fill="#545a63" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">2</text>
<text x="944" y="488" fill="#545a63" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">3</text>
<rect x="40" y="92" width="176" height="332" rx="2" fill="rgba(22,25,29,0.02)" stroke="rgba(22,25,29,0.10)" stroke-width="0.8"/>
```

## Excerpt: a service node, the core link and the focal node

```svg
<line x1="432" y1="204" x2="432" y2="268" stroke="#b83f0b" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<line x1="532" y1="320" x2="704" y2="320" stroke="#b83f0b" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<rect x="440" y="228" width="60" height="12" rx="2" fill="#f2efe4"/>
<text x="470" y="237" fill="#b83f0b" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">JSON-RPC</text>
<rect x="332" y="132" width="200" height="72" rx="2" fill="#f2efe4"/>
<rect x="332" y="132" width="200" height="72" rx="2" fill="#faf8f1" stroke="#16191d" stroke-width="1"/>
<rect x="340" y="140" width="44" height="12" rx="2" fill="transparent" stroke="rgba(22,25,29,0.40)" stroke-width="0.8"/>
<text x="362" y="149" fill="#16191d" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">GATEWAY</text>
<text x="432" y="172" fill="#16191d" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">RPC 與驗證閘道</text>
<text x="432" y="188" fill="#3f444c" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">core/ · protocol/ · WsGate</text>
<rect x="332" y="268" width="200" height="96" rx="2" fill="#f2efe4"/>
<rect x="332" y="268" width="200" height="96" rx="2" fill="rgba(184,63,11,0.08)" stroke="#b83f0b" stroke-width="1.2"/>
<rect x="340" y="276" width="32" height="12" rx="2" fill="transparent" stroke="rgba(184,63,11,0.50)" stroke-width="0.8"/>
<text x="356" y="285" fill="#b83f0b" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">CORE</text>
<text x="432" y="316" fill="#16191d" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">Agent 與權限引擎</text>
<text x="432" y="336" fill="#3f444c" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">agent/ · policy · sandbox/mgr</text>
```
