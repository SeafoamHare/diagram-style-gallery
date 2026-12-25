# 動態流動演示（Motion）（Animated Flow & Sequence Playback）

內建 CSS 流動虛線與漸進高亮動畫（支援減少動態偏好），一眼看懂資料流向與時序先後。

照這份規格畫圖時：保留使用者的內容，只套用這裡的外觀。所有數值都量自官方標本。

- 靈感: 逐步引導式動畫流程與時序圖
- 適合: 簡報現場演示、非同步時序教學、產品頁動態圖
- 明暗: light
- 官方標本: https://seafoamhare.github.io/diagram-style-gallery/specimens/motion/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/motion/sequence.html
- 來源: 改作自 [diagram-design](https://github.com/cathrynlavery/diagram-design), Copyright (c) 2025 Cathryn Lavery, [MIT](https://seafoamhare.github.io/diagram-style-gallery/LICENSES/diagram-design-MIT.txt)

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

文字另外用到的深淺: `#4f5d75`

## 頁面骨架

字型: https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500;600&family=Noto+Serif:ital@0;1&family=Noto+Sans+KR:wght@400;500;600&family=Noto+Serif+KR:wght@400&family=Noto+Sans+TC:wght@400;500;600&family=Noto+Serif+TC:wght@400&display=swap

標題上方有一行大寫小標（class "eyebrow"），標本寫的是 "FLOWCHART · 2F7FE32 · STEP MOTION"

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

## 版面

- 畫布: `viewBox="0 0 960 600"`，外圍留白 40px，座標對齊 4px 網格
- 繪製順序：底牆 → 分區 → 連線 → 線上標籤 → 節點 → 圖例
- 連線一律正交，轉角用 8px 圓弧；同一側有多條線時錯開接點
- 線上標籤墊一塊與背景同色、高 12px 的矩形

## 方塊超過 12 個時

- 把 `viewBox` 放大，不要縮小文字。底牆、外框和邊緣裝飾沿著新的畫布邊緣重畫；只交付一個 SVG 時，用 CSS 做的裝飾也改畫成圖形。
- 方塊相距至少 30px，分區相距至少 34px，平行的線相距 13px，箭頭前保留 20px 直線。
- 分區可以一層包一層：每層內縮 18px，標籤那一側 34px。連到整個分區的線停在分區框上。
- 非同步或可有可無的線用副文字色加虛線 `4,3`。關鍵路徑用主焦點的外框色，線再粗 0.3px；主焦點仍然只有一個。
- 佇列或匯流排畫成一般節點，主題列在副標。圖例列出這張圖用到的每一種線。
- 完成後檢查：沒有線穿過方塊、文字沒有超出方塊、標籤都在自己的線上。

## 連線

| 顏色 | 線寬 | 虛線 | 標本中的數量 |
| --- | --- | --- | --- |
| `#4f5d75` | 1.2px |  | 7× |
| `#bf4520` | 1.4px |  | 4× |
| `#4f5d75` | 1px | `4,3` | 4× |

各顏色代表什麼，見文末圖例。箭頭用與線同色的 marker。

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

## 圖例

```svg
<line x1="40" y1="524" x2="920" y2="524" stroke="rgba(45,49,66,0.12)" stroke-width="0.8"/>
<text x="40" y="540" fill="#4f5d75" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" letter-spacing="0.18em">LEGEND · SHAPE CARRIES TYPE</text>
<rect x="40" y="556" width="24" height="12" rx="6" fill="rgba(45,49,66,0.03)" stroke="rgba(45,49,66,0.30)" stroke-width="1"/>
<text x="72" y="566" fill="#4f5d75" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">起點／終點</text>
<rect x="160" y="556" width="24" height="12" rx="2" fill="#ffffff" stroke="#2d3142" stroke-width="1"/>
<text x="192" y="566" fill="#4f5d75" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">執行步驟</text>
<polygon points="272,562 284,556 296,562 284,568" fill="#ffffff" stroke="#2d3142" stroke-width="1"/>
<text x="304" y="566" fill="#4f5d75" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">條件判斷</text>
<rect x="384" y="556" width="16" height="12" rx="2" fill="rgba(191,69,32,0.08)" stroke="#bf4520" stroke-width="1"/>
<text x="408" y="566" fill="#4f5d75" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">焦點節點</text>
<line x1="488" y1="562" x2="516" y2="562" stroke="#bf4520" stroke-width="1.4" marker-end="url(#hare-flowchart-motion-accent)"/>
<text x="524" y="566" fill="#4f5d75" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">放行／完成路徑</text>
<line x1="636" y1="562" x2="664" y2="562" stroke="#4f5d75" stroke-width="1.2" marker-end="url(#hare-flowchart-motion-arrow)"/>
<text x="672" y="566" fill="#4f5d75" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">一般分支</text>
<line x1="748" y1="562" x2="776" y2="562" stroke="#4f5d75" stroke-width="1" stroke-dasharray="4,3" marker-end="url(#hare-flowchart-motion-arrow)"/>
<text x="784" y="566" fill="#4f5d75" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">回到下一輪 LLM</text>
```

> 這套風格的重點是互動行為，請直接參考官方標本的原始碼。
