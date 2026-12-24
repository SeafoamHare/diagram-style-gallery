# Animated Flow & Sequence Playback

Moving dashes and progressive highlights (with reduced-motion support) make data flow and ordering obvious at a glance.

When drawing from this spec, keep the user's content and apply only the look described here. Every number is measured from the official specimen.

- Inspiration: Step-by-step animated flows and sequences
- Best for: Live presentations, teaching async sequences, animated product pages
- Tone: light
- Specimens: https://seafoamhare.github.io/diagram-style-gallery/specimens/motion/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/motion/sequence.html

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

```css
:root {
  --color-paper: #f5f5f5;
  --color-ink: #2d3142;
  --color-muted: #4f5d75;
  --color-soft: #5a6580;
  --color-accent: #bf4520;
  --color-rule: rgba(45,49,66,0.12);
}
```

## Layout

- Canvas: `viewBox="0 0 960 600"`, 40px outer margin, coordinates on a 4px grid
- Paint order: backdrop → zones → connectors → link labels → nodes → legend
- Connectors are orthogonal with 8px rounded corners; spread the ports when several share a side
- Link labels sit on a 12px-high rectangle in the background colour

## Connectors

| Colour | Width | Dash | Used |
| --- | --- | --- | --- |
| `#4f5d75` | 1.2px |  | 7× |
| `#bf4520` | 1.4px |  | 4× |
| `#4f5d75` | 1px | `4,3` | 4× |

## Type

- Page title: —
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| Family | Size | Weight | Spacing | Colours | Used for |
| --- | --- | --- | --- | --- | --- |
| sans | 12px | 500 |  | `#bf4520` `#4f5d75` | 否, 是, 拒絕 |
| sans | 12px | 600 |  | `#2d3142` | 收到使用者訊息, 壓縮檢查並呼叫 LLM, 需要呼叫工具？ |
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
<text x="338" y="228" fill="#bf4520" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">否</text>
<rect x="488" y="288" width="28" height="16" rx="2" fill="#f5f5f5"/>
<text x="502" y="300" fill="#4f5d75" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">是</text>
<text x="336" y="340" fill="#4f5d75" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">拒絕</text>
<text x="480" y="140" fill="#2d3142" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">壓縮檢查並呼叫 LLM</text>
<text x="480" y="156" fill="#4f5d75" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">compact · llm.complete</text>
<text x="480" y="244" fill="#2d3142" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">需要呼叫工具？</text>
<text x="480" y="356" fill="#2d3142" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">Policy 權限判定</text>
```

> The point of this style is its interaction. Read the specimen source for the script.
