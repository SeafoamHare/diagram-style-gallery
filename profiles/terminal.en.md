# CLI Terminal / TUI Box Drawing

A dark terminal window frame with monospace type and a single bright orange accent. A natural match for command-line tools.

When drawing from this spec, keep the user's content and apply only the look described here. Every number is measured from the official specimen.

- Inspiration: Modern CLI and TUI windows
- Best for: CLI tool READMEs, posts for terminal people
- Tone: dark
- Specimens: https://seafoamhare.github.io/diagram-style-gallery/specimens/terminal/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/terminal/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/terminal/sequence.html
- Credit: adapted from [diagram-design](https://github.com/cathrynlavery/diagram-design), Copyright (c) 2025 Cathryn Lavery, [MIT](https://seafoamhare.github.io/diagram-style-gallery/LICENSES/diagram-design-MIT.txt)

## Fastest way: let the gallery draw it

Write the diagram as Mermaid (flowchart, sequenceDiagram or stateDiagram) and let the gallery lay it out in this style.

- If you can run commands (Node 20 or later): save it as diagram.mmd and run `npx --yes github:SeafoamHare/diagram-style-gallery diagram.mmd --style terminal`. It writes diagram.svg.
- If you cannot: give your user the link https://seafoamhare.github.io/diagram-style-gallery/#draw/terminal/<text>, where <text> is the Mermaid text percent-encoded as encodeURIComponent does (line breaks are %0A). It opens the finished picture with PNG and SVG downloads.
- Put a title in front matter (---, title: …, ---). Mark the one box that matters with :::core; :::user, :::external, :::db and :::sandbox set the other roles.

Draw by hand from the numbers below only when the diagram needs a layout of its own.

## Craft

A macOS/Linux terminal window frame, dark ink background #141414, monospace throughout and one bright orange #ff5a36 accent.

## Colour

| Name | Hex |
| --- | --- |
| Terminal black | `#141414` |
| Title-bar grey | `#1b1b1b` |
| Bright text | `#f5f5f5` |
| Bright orange | `#ff5a36` |
| Signal grey | `#9a9a9a` |

## Page skeleton

Fonts: https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500;600;700&family=Noto+Serif:ital@0;1&family=Noto+Sans+KR:wght@400;500;600&family=Noto+Serif+KR:wght@400&family=Noto+Sans+TC:wght@400;500;600&family=Noto+Serif+TC:wght@400&display=swap

```css
:root {
  --color-page: #0a0a0a;
  --color-paper: #141414;
  --color-bar: #1b1b1b;
  --color-border: #2b2b2b;
  --color-ink: #f5f5f5;
  --color-muted: #9a9a9a;
  --color-soft: #5c5c5c;
  --color-accent: #ff5a36;
  --color-accent-tint: rgba(255,90,54,0.12);
  --font-mono: 'Geist Mono', 'Noto Sans TC', 'PingFang TC', ui-monospace, monospace;
}
body { font-family: var(--font-mono); background: var(--color-page); min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 2.5rem 2rem; }
.frame { padding: 2rem 2.25rem 2.25rem; }
h1 { font-family: var(--font-mono); font-size: clamp(1.35rem, 2vw + 0.7rem, 1.85rem); font-weight: 700; letter-spacing: -0.01em; line-height: 1.25; color: var(--color-ink); margin-bottom: 1.25rem; }
.diagram-container { width: 100%; overflow-x: auto; }
svg { width: 100%; min-width: 960px; display: block; }
```

## Layout

- Canvas: `viewBox="0 0 960 600"`, 40px outer margin, coordinates on a 4px grid
- Paint order: backdrop → zones → connectors → link labels → nodes → legend
- Connectors are orthogonal with 8px rounded corners; spread the ports when several share a side
- Link labels sit on a 12px-high rectangle in the background colour

## More than about 12 boxes

- Enlarge the `viewBox` instead of shrinking the text. Redraw backdrop, frame and edge marks along the new canvas. In a single SVG file, draw the CSS furniture as shapes too.
- Leave at least 30px between boxes, 34px between zones, 13px between parallel lines, and a straight 20px before each arrowhead.
- Zones can be nested: inset each level by 18px, and by 34px on the side with the label. A link to a whole zone stops at its frame.
- Draw asynchronous or optional links in the muted text colour with a `4,3` dash. Draw a critical path in the focal node's outline colour, 0.3px thicker; there is still one focal node.
- Draw a queue or bus as an ordinary node with its topics in the subtitle. List every kind of line you used in the legend.
- Check at the end: no line runs through a box, no text leaves its box, every label sits on its own line.

## Nodes

| Role | Size | Fill | Outline | Radius | Dash | Filter | Tag | Title / subtitle y |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Focal node (exactly one) | 200×96 | `rgba(255,90,54,0.12)` | `#ff5a36` 1.2px | 6px |  |  | CORE | 48 / 68 |
| Service | 200×72 | `#1b1b1b` | `#f5f5f5` 1px | 6px |  |  | GATEWAY | 40 / 56 |
| User or input | 152×72 | `rgba(154,154,154,0.10)` | `#9a9a9a` 1px | 6px |  |  | CLI / TUI | 40 / 56 |
| External system | 216×64 | `rgba(245,245,245,0.03)` | `rgba(245,245,245,0.30)` 1px | 6px |  |  | EXT | 36 / 52 |
| Optional component | 216×64 | `rgba(245,245,245,0.03)` | `rgba(245,245,245,0.20)` 1px | 6px | `4,3` |  | OPT | 36 / 52 |
| Isolated / sandboxed | 216×80 | `rgba(255,90,54,0.08)` | `rgba(255,90,54,0.50)` 1.2px | 6px | `4,4` |  | SANDBOX | 44 / 60 |
| Data store | 216×64 | `rgba(245,245,245,0.05)` | `#9a9a9a` 1px | 6px |  |  | STORE | 36 / 52 |

y is measured from the node's top edge; text is centred. The tag sits 8px inside the top-left corner and is 12px high. Widths may follow the content, but keep one width per column.

## Connectors

| Colour | Width | Dash | Used |
| --- | --- | --- | --- |
| `#f5f5f5` | 1.2px |  | 4× |
| `#9a9a9a` | 1px | `4,3` | 4× |
| `#ff5a36` | 1.4px |  | 3× |
| `#9a9a9a` | 1.2px |  | 2× |

The legend at the end shows what each colour means. Use the marker whose colour matches the line.

## Type

- Page title: var(--font-mono); clamp(1.35rem, 2vw + 0.7rem, 1.85rem); weight 700; letter-spacing -0.01em
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| Family | Size | Weight | Spacing | Colours | Used for |
| --- | --- | --- | --- | --- | --- |
| mono | 12px | 600 |  | `#f5f5f5` | hare chat / tui, Envoy Gateway, RPC & Auth Gateway |
| mono | 12px | 500 |  | `#9a9a9a` | Core, Sandbox, Service |
| mono | 9px | 400 |  | `#9a9a9a` | cli/ · tui/ · rpc, TLS :443 · IP list, core/ · protocol/ · WsGate |
| mono | 8px | 400 | 0.06em | `#f5f5f5` `#9a9a9a` `#ff5a36` | WSS :443, TCP :7437, WS :7438 |
| mono | 7px | 400 | 0.14em | `#9a9a9a` `#f5f5f5` `#ff5a36` | CLIENT & INGRESS, HARE-CORE POD, CLI / TUI |

Small Latin text is 7–9px, which suits full-width display. If the drawing will be shown smaller (in a README, for example), scale all type up together to at least 11px.

## Page furniture around the drawing (CSS)

```css
.terminal { width: 100%; max-width: 1200px; background: var(--color-paper); border: 1px solid var(--color-border); border-radius: 12px; overflow: hidden; }
.titlebar { display: flex; align-items: center; gap: 8px; padding: 12px 16px; background: var(--color-bar); border-bottom: 1px solid var(--color-border); }
.dot { width: 10px; height: 10px; border-radius: 50%; background: var(--color-soft); }
.dot.accent { background: var(--color-accent); }
.titlebar-name { flex: 1; text-align: center; color: var(--color-muted); font-size: 0.72rem; font-weight: 500; letter-spacing: 0.04em; margin-right: 46px; }
.prompt { display: flex; gap: 0.6em; margin-bottom: 0.85rem; color: var(--color-muted); font-size: 0.8rem; font-weight: 500; }
.prompt .sign { color: var(--color-accent); }
```

## Paste-ready SVG defs

```svg
<defs>
    <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r="0.9" fill="rgba(255,255,255,0.07)"/>
    </pattern>
    <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
      <polygon points="0 0, 8 3, 0 6" fill="#9a9a9a"/>
    </marker>
    <marker id="arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
      <polygon points="0 0, 8 3, 0 6" fill="#ff5a36"/>
    </marker>
    <marker id="arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
      <polygon points="0 0, 8 3, 0 6" fill="#f5f5f5"/>
    </marker>
  </defs>
```

## Backdrop, zone and zone label

A zone is larger than its content: 12px left and right, 40px above (including the label), at least 28px below.

```svg
<rect width="100%" height="100%" fill="#141414"/>
<rect width="100%" height="100%" fill="url(#dots)" opacity="0.7"/>
<rect x="40" y="92" width="176" height="332" rx="8" fill="rgba(245,245,245,0.03)" stroke="rgba(245,245,245,0.10)" stroke-width="0.8"/>
<rect x="80" y="96" width="96" height="12" rx="2" fill="#141414"/>
<text x="128" y="105" fill="#9a9a9a" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.14em">CLIENT &amp; INGRESS</text>
```

## Excerpt: a service node, the core link and the focal node

```svg
<line x1="432" y1="204" x2="432" y2="268" stroke="#ff5a36" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<line x1="532" y1="320" x2="704" y2="320" stroke="#ff5a36" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<rect x="440" y="228" width="60" height="12" rx="2" fill="#141414"/>
<text x="470" y="237" fill="#ff5a36" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">JSON-RPC</text>
<rect x="332" y="132" width="200" height="72" rx="6" fill="#141414"/>
<rect x="332" y="132" width="200" height="72" rx="6" fill="#1b1b1b" stroke="#f5f5f5" stroke-width="1"/>
<rect x="340" y="140" width="44" height="12" rx="2" fill="transparent" stroke="rgba(245,245,245,0.40)" stroke-width="0.8"/>
<text x="362" y="149" fill="#f5f5f5" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">GATEWAY</text>
<text x="432" y="172" fill="#f5f5f5" font-size="12" font-weight="600" font-family="'Geist Mono', 'Noto Sans TC', 'PingFang TC', ui-monospace, monospace" text-anchor="middle">RPC &amp; Auth Gateway</text>
<text x="432" y="188" fill="#9a9a9a" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">core/ · protocol/ · WsGate</text>
<rect x="332" y="268" width="200" height="96" rx="6" fill="#141414"/>
<rect x="332" y="268" width="200" height="96" rx="6" fill="rgba(255,90,54,0.12)" stroke="#ff5a36" stroke-width="1.2"/>
<rect x="340" y="276" width="32" height="12" rx="2" fill="transparent" stroke="rgba(255,90,54,0.50)" stroke-width="0.8"/>
<text x="356" y="285" fill="#ff5a36" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">CORE</text>
<text x="432" y="316" fill="#f5f5f5" font-size="12" font-weight="600" font-family="'Geist Mono', 'Noto Sans TC', 'PingFang TC', ui-monospace, monospace" text-anchor="middle">Agent &amp; Policy Engine</text>
<text x="432" y="336" fill="#9a9a9a" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">agent/ · policy · sandbox/mgr</text>
```

## Excerpt: start, decision and highlighted step of a flowchart

```svg
<g transform="translate(210 48)">
<g>
  <path d="M 110,88 L 110,134" fill="none" stroke="#c8c8c8" stroke-width="1.1" marker-end="url(#arrow-link)"/>
  <path d="M 110,206 L 110,272" fill="none" stroke="#c8c8c8" stroke-width="1.1" marker-end="url(#arrow-link)"/>
</g>
<rect x="94.1" y="233" width="31.79" height="18" rx="2" fill="#141414"/><text x="110" y="246" fill="#c8c8c8" font-size="11" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">yes</text>
<g>
  <rect x="44" y="36" width="132" height="52" rx="26" fill="#141414"/>
  <rect x="44" y="36" width="132" height="52" rx="26" fill="#141414" stroke="#9a9a9a" stroke-width="1.05"/>
  <text x="110" y="66" fill="#f5f5f5" font-size="13" font-weight="600" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">Start</text>
</g>
<g>
  <polygon points="110,134 184,170 110,206 36,170" fill="#141414"/>
  <polygon points="110,134 184,170 110,206 36,170" fill="#1b1b1b" stroke="#f5f5f5" stroke-width="1.1"/>
  <text x="110" y="174" fill="#f5f5f5" font-size="13" font-weight="600" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">In stock?</text>
</g>
<g>
  <rect x="44" y="272" width="132" height="52" rx="4" fill="#141414"/>
  <rect x="44" y="272" width="132" height="52" rx="4" fill="#2d1a15" stroke="#ff5a36" stroke-width="1.3"/>
  <text x="110" y="302" fill="#f5f5f5" font-size="13" font-weight="600" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">Ship it</text>
</g>
</g>
```

## Legend

```svg
<line x1="40" y1="524" x2="920" y2="524" stroke="rgba(245,245,245,0.12)" stroke-width="0.8"/>
<text x="40" y="540" fill="#9a9a9a" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" letter-spacing="0.18em">LEGEND</text>
<rect x="40" y="556" width="16" height="12" rx="2" fill="rgba(255,90,54,0.12)" stroke="#ff5a36" stroke-width="1"/>
<text x="64" y="566" fill="#9a9a9a" font-size="12" font-weight="500" font-family="'Geist Mono', 'Noto Sans TC', 'PingFang TC', ui-monospace, monospace">Core</text>
<rect x="128" y="556" width="16" height="12" rx="2" fill="rgba(255,90,54,0.08)" stroke="rgba(255,90,54,0.50)" stroke-width="1" stroke-dasharray="3,2"/>
<text x="152" y="566" fill="#9a9a9a" font-size="12" font-weight="500" font-family="'Geist Mono', 'Noto Sans TC', 'PingFang TC', ui-monospace, monospace">Sandbox</text>
<rect x="216" y="556" width="16" height="12" rx="2" fill="#1b1b1b" stroke="#f5f5f5" stroke-width="1"/>
<text x="240" y="566" fill="#9a9a9a" font-size="12" font-weight="500" font-family="'Geist Mono', 'Noto Sans TC', 'PingFang TC', ui-monospace, monospace">Service</text>
<rect x="304" y="556" width="16" height="12" rx="2" fill="rgba(245,245,245,0.05)" stroke="#9a9a9a" stroke-width="1"/>
<text x="328" y="566" fill="#9a9a9a" font-size="12" font-weight="500" font-family="'Geist Mono', 'Noto Sans TC', 'PingFang TC', ui-monospace, monospace">Store</text>
<rect x="368" y="556" width="16" height="12" rx="2" fill="rgba(245,245,245,0.03)" stroke="rgba(245,245,245,0.30)" stroke-width="1"/>
<text x="392" y="566" fill="#9a9a9a" font-size="12" font-weight="500" font-family="'Geist Mono', 'Noto Sans TC', 'PingFang TC', ui-monospace, monospace">External</text>
<line x1="456" y1="562" x2="484" y2="562" stroke="#ff5a36" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<text x="492" y="566" fill="#9a9a9a" font-size="12" font-weight="500" font-family="'Geist Mono', 'Noto Sans TC', 'PingFang TC', ui-monospace, monospace">Core path</text>
<line x1="560" y1="562" x2="588" y2="562" stroke="#f5f5f5" stroke-width="1.2" marker-end="url(#arrow-link)"/>
<text x="596" y="566" fill="#9a9a9a" font-size="12" font-weight="500" font-family="'Geist Mono', 'Noto Sans TC', 'PingFang TC', ui-monospace, monospace">API</text>
<line x1="668" y1="562" x2="696" y2="562" stroke="#9a9a9a" stroke-width="1.2" marker-end="url(#arrow)"/>
<text x="704" y="566" fill="#9a9a9a" font-size="12" font-weight="500" font-family="'Geist Mono', 'Noto Sans TC', 'PingFang TC', ui-monospace, monospace">Internal</text>
<line x1="772" y1="562" x2="800" y2="562" stroke="#9a9a9a" stroke-width="1" stroke-dasharray="4,3" marker-end="url(#arrow)"/>
<text x="808" y="566" fill="#9a9a9a" font-size="12" font-weight="500" font-family="'Geist Mono', 'Noto Sans TC', 'PingFang TC', ui-monospace, monospace">Local / opt.</text>
```
