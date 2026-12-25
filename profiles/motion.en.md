# Animated Flow & Sequence Playback

Dashes flow and steps light up in turn, so you see at a glance where the data goes. It holds still when the system asks for reduced motion.

When drawing from this spec, keep the user's content and apply only the look described here. Every number is measured from the official specimen.

- Inspiration: Step-by-step animated flows and sequences
- Best for: Live presentations, teaching async sequences, animated product pages
- Tone: light
- Specimens: https://seafoamhare.github.io/diagram-style-gallery/specimens/motion/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/motion/sequence.html
- Credit: adapted from [diagram-design](https://github.com/cathrynlavery/diagram-design), Copyright (c) 2025 Cathryn Lavery, [MIT](https://seafoamhare.github.io/diagram-style-gallery/LICENSES/diagram-design-MIT.txt)

## Craft

Pure-CSS path flow and staged reveal animation, with play and pause and a prefers-reduced-motion fallback.

## Colour

| Name | Hex |
| --- | --- |
| Pale paper | `#f5f5f5` |
| Pure white | `#ffffff` |
| Slate ink | `#2d3142` |
| Flow orange | `#bf4520` |
| Link blue | `#2e5aa8` |

Extra text shades: `#4f5d75`

## Page skeleton

Fonts: https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500;600&family=Noto+Serif:ital@0;1&family=Noto+Sans+KR:wght@400;500;600&family=Noto+Serif+KR:wght@400&family=Noto+Sans+TC:wght@400;500;600&family=Noto+Serif+TC:wght@400&display=swap

A small uppercase caption (class "eyebrow") sits above the title. The specimen reads "FLOWCHART · 2F7FE32 · STEP MOTION"

```css
:root {
  --color-paper: #f5f5f5;
  --color-ink: #2d3142;
  --color-muted: #4f5d75;
  --color-soft: #5a6580;
  --color-accent: #bf4520;
  --color-rule: rgba(45,49,66,0.12);
  --font-sans: 'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif;
  --font-serif: 'Instrument Serif', 'Noto Serif', 'Noto Serif TC', serif;
  --font-mono: 'Geist Mono', ui-monospace, monospace;
}
body { margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 40px 32px; color: var(--color-ink); background: var(--color-paper); font-family: var(--font-sans); }
.eyebrow { margin: 0 0 8px; color: var(--color-muted); font: 500 12px/1.4 var(--font-mono); letter-spacing: .18em; text-transform: uppercase; }
h1 { margin: 0 0 20px; font: 400 32px/1.15 var(--font-serif); }
.diagram-container { width: 100%; overflow-x: auto; }
svg { display: block; width: 100%; min-width: 960px; }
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

## Connectors

| Colour | Width | Dash | Used |
| --- | --- | --- | --- |
| `#4f5d75` | 1.2px |  | 7× |
| `#bf4520` | 1.4px |  | 4× |
| `#4f5d75` | 1px | `4,3` | 4× |

The legend at the end shows what each colour means. Use the marker whose colour matches the line.

## Type

- Page title: —
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| Family | Size | Weight | Spacing | Colours | Used for |
| --- | --- | --- | --- | --- | --- |
| sans | 12px | 500 |  | `#bf4520` `#4f5d75` | No, Yes, Deny |
| sans | 12px | 600 |  | `#2d3142` | User message received, Compact, then call LLM, Tool needed? |
| mono | 9px | 400 |  | `#4f5d75` | compact · llm.complete, turn.finished, is_error · deny rule |
| mono | 8px | 400 | 0.18em | `#4f5d75` | LEGEND · SHAPE CARRIES TYPE |

Small Latin text is 7–9px, which suits full-width display. If the drawing will be shown smaller (in a README, for example), scale all type up together to at least 11px.

## Paste-ready SVG defs

```svg
<defs>
  <marker id="hare-flowchart-motion-arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#4f5d75"/>
  </marker>
  <marker id="hare-flowchart-motion-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#bf4520"/>
  </marker>
</defs>
```

## Excerpt: a service node, the core link and the focal node

```svg
<line x1="480" y1="168" x2="480" y2="204" stroke="#4f5d75" stroke-width="1.2" marker-end="url(#hare-flowchart-motion-arrow)"/>
<line x1="384" y1="240" x2="288" y2="240" stroke="#bf4520" stroke-width="1.4" marker-end="url(#hare-flowchart-motion-accent)"/>
<line x1="480" y1="276" x2="480" y2="316" stroke="#4f5d75" stroke-width="1.2" marker-end="url(#hare-flowchart-motion-arrow)"/>
<line x1="384" y1="352" x2="288" y2="352" stroke="#4f5d75" stroke-width="1.2" marker-end="url(#hare-flowchart-motion-arrow)"/>
<text x="338" y="228" fill="#bf4520" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">No</text>
<rect x="488" y="288" width="28" height="16" rx="2" fill="#f5f5f5"/>
<text x="502" y="300" fill="#4f5d75" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">Yes</text>
<text x="336" y="340" fill="#4f5d75" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">Deny</text>
<text x="480" y="140" fill="#2d3142" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">Compact, then call LLM</text>
<text x="480" y="156" fill="#4f5d75" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">compact · llm.complete</text>
<text x="480" y="244" fill="#2d3142" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">Tool needed?</text>
<text x="480" y="356" fill="#2d3142" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">Policy check</text>
```

## Legend

```svg
<line x1="40" y1="524" x2="920" y2="524" stroke="rgba(45,49,66,0.12)" stroke-width="0.8"/>
<text x="40" y="540" fill="#4f5d75" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" letter-spacing="0.18em">LEGEND · SHAPE CARRIES TYPE</text>
<rect x="40" y="556" width="24" height="12" rx="6" fill="rgba(45,49,66,0.03)" stroke="rgba(45,49,66,0.30)" stroke-width="1"/>
<text x="72" y="566" fill="#4f5d75" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Start/end</text>
<rect x="160" y="556" width="24" height="12" rx="2" fill="#ffffff" stroke="#2d3142" stroke-width="1"/>
<text x="192" y="566" fill="#4f5d75" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Step</text>
<polygon points="272,562 284,556 296,562 284,568" fill="#ffffff" stroke="#2d3142" stroke-width="1"/>
<text x="304" y="566" fill="#4f5d75" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Decision</text>
<rect x="384" y="556" width="16" height="12" rx="2" fill="rgba(191,69,32,0.08)" stroke="#bf4520" stroke-width="1"/>
<text x="408" y="566" fill="#4f5d75" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Focus</text>
<line x1="488" y1="562" x2="516" y2="562" stroke="#bf4520" stroke-width="1.4" marker-end="url(#hare-flowchart-motion-accent)"/>
<text x="524" y="566" fill="#4f5d75" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Allow / done</text>
<line x1="636" y1="562" x2="664" y2="562" stroke="#4f5d75" stroke-width="1.2" marker-end="url(#hare-flowchart-motion-arrow)"/>
<text x="672" y="566" fill="#4f5d75" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Branch</text>
<line x1="748" y1="562" x2="776" y2="562" stroke="#4f5d75" stroke-width="1" stroke-dasharray="4,3" marker-end="url(#hare-flowchart-motion-arrow)"/>
<text x="784" y="566" fill="#4f5d75" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">Next LLM turn</text>
```

> The point of this style is its interaction. Read the specimen source for the script.
