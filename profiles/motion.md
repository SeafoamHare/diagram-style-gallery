# 動態流動演示（Motion）（Animated Flow & Sequence Playback）

內建 CSS 流動虛線與漸進高亮動畫（支援減少動態偏好），一眼看懂資料流向與時序先後。

照這份規格畫圖時：保留使用者的內容，只套用這裡的外觀。所有數值都量自官方標本。

- 靈感: 逐步引導式動畫流程與時序圖
- 適合: 簡報現場演示、非同步時序教學、產品頁動態圖
- 明暗: light
- 官方標本: https://seafoamhare.github.io/diagram-style-gallery/specimens/motion/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/motion/sequence.html

## 視覺工藝

純 CSS 路徑流動與階段揭示動畫，支援播放/暫停與 prefers-reduced-motion 無障礙回退。

## 色彩

| 名稱 | Hex |
| --- | --- |
| 淺灰紙 | `#f5f5f5` |
| 純白 | `#ffffff` |
| 石板墨 | `#2d3142` |
| 流動橘 | `#bf4520` |
| 連線藍 | `#2e5aa8` |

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

## 版面

- 畫布: `viewBox="0 0 960 600"`，外圍留白 40px，座標對齊 4px 網格
- 繪製順序：底牆 → 分區 → 連線 → 線上標籤 → 節點 → 圖例
- 連線一律正交，轉角用 8px 圓弧；同一側有多條線時錯開接點
- 線上標籤墊一塊與背景同色、高 12px 的矩形

## 連線

| 顏色 | 線寬 | 虛線 | 標本中的數量 |
| --- | --- | --- | --- |
| `#4f5d75` | 1.2px |  | 7× |
| `#bf4520` | 1.4px |  | 4× |
| `#4f5d75` | 1px | `4,3` | 4× |

## 字體

- 頁面標題: —
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| 字族 | 字級 | 字重 | 字距 | 顏色 | 用在 |
| --- | --- | --- | --- | --- | --- |
| sans | 12px | 500 |  | `#bf4520` `#4f5d75` | 否, 是, 拒絕 |
| sans | 12px | 600 |  | `#2d3142` | 收到使用者訊息, 壓縮檢查並呼叫 LLM, 需要呼叫工具？ |
| mono | 9px | 400 |  | `#4f5d75` | compact · llm.complete, turn.finished, is_error · deny rule |
| mono | 8px | 400 | 0.18em | `#4f5d75` | LEGEND · SHAPE CARRIES TYPE |

標本的英數小字為 7–9px，適合全寬顯示。圖會縮小（例如放進 README）時，請把所有字級一起放大到至少 11px。

## 可直接貼用的 SVG 定義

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

## 節錄：一般節點、核心連線與主焦點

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

> 這套風格的重點是互動行為，請直接參考官方標本的原始碼。
