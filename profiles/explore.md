# 互動點擊展開（Explore）（Interactive Click-to-Inspect Architecture）

點擊任一元件節點即可即時展開模組說明、實際原始碼路徑與安全邊界細節，適合新人 Onboarding。

照這份規格畫圖時：保留使用者的內容，只套用這裡的外觀。所有數值都量自官方標本。

- 靈感: 互動式技術導覽文件（內建零依賴點擊檢視面板）
- 適合: 團隊新人導覽、互動架構文件、線上 Demo
- 明暗: light
- 官方標本: https://seafoamhare.github.io/diagram-style-gallery/specimens/explore/architecture.html
- 來源: 改作自 [diagram-design](https://github.com/cathrynlavery/diagram-design), Copyright (c) 2025 Cathryn Lavery, [MIT](https://seafoamhare.github.io/diagram-style-gallery/LICENSES/diagram-design-MIT.txt)

## 視覺工藝

在靜態 SVG 上內嵌輕量原生 JS 點擊檢視器，支援點選節點展開詳細說明與高亮相連路徑。

## 色彩

| 名稱 | Hex |
| --- | --- |
| 淺灰紙 | `#f5f5f5` |
| 純白 | `#ffffff` |
| 石板墨 | `#2d3142` |
| 磚橘 | `#bf4520` |
| 連線藍 | `#2e5aa8` |

## 頁面骨架

字型: https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500;600&family=Noto+Serif:ital@0;1&family=Noto+Sans+KR:wght@400;500;600&family=Noto+Serif+KR:wght@400&family=Noto+Sans+TC:wght@400;500;600&family=Noto+Serif+TC:wght@400&display=swap

標題上方有一行大寫小標（class "eyebrow"），標本寫的是 "ARCHITECTURE · 2F7FE32 · INTERACTIVE EXPLORER"

```css
:root {
  --color-paper: #f5f5f5;
  --color-paper-2: #ececec;
  --color-card: #ffffff;
  --color-ink: #2d3142;
  --color-muted: #4f5d75;
  --color-rule-solid: #bfc0c0;
  --color-accent: #bf4520;
  --color-link: #2e5aa8;
  --font-sans: 'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif;
  --font-serif: 'Instrument Serif', 'Noto Serif', 'Noto Serif TC', serif;
  --font-mono: 'Geist Mono', ui-monospace, monospace;
}
body { margin: 0; background: var(--color-paper); color: var(--color-ink); font: 1rem/1.55 var(--font-sans); }
.eyebrow { margin: 0 0 .5rem; font-family: var(--font-mono); font-size: 0.66rem; font-weight: 500; letter-spacing: 0.18em; text-transform: uppercase; color: var(--color-muted); }
h1 { font-family: var(--font-serif); font-size: clamp(1.5rem, 2.4vw + 0.75rem, 2rem); font-weight: 400; letter-spacing: -0.02em; }
.diagram-container { overflow-x: auto; background-color: var(--color-paper); background-image: radial-gradient(var(--color-rule-solid) .7px, transparent .8px); background-size: 16px 16px; }
svg { display: block; width: 100%; min-width: 960px; }
```

## 版面

- 畫布: `viewBox="0 0 960 512"`，外圍留白 40px，座標對齊 4px 網格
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
|  | undefinedpx |  | 9× |

各顏色代表什麼，見文末圖例。箭頭用與線同色的 marker。

## 字體

- 頁面標題: var(--font-serif); clamp(1.5rem, 2.4vw + 0.75rem, 2rem); weight 400; letter-spacing -0.02em
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

## 圖框外的裝飾（CSS）

```css
.page-heading { display:flex; align-items:flex-end; justify-content:space-between; flex-wrap:wrap; gap:.5rem 1.5rem; }
.theme-picker { gap:.5rem; padding-right:0; }
.intro { max-width: 68ch; margin: .6rem 0 1.25rem; color: var(--color-muted); font-size: 0.95rem; }
.map { background: var(--color-paper-2); border: 1px solid var(--color-rule-solid); border-radius: 8px; overflow: hidden; }
.controls { display: flex; align-items: center; flex-wrap: wrap; gap: 1rem; justify-content: space-between; padding: .8rem 1.2rem; border-bottom: 1px solid var(--color-rule-solid); }
.instructions { color: var(--color-muted); font-size: .88rem; margin: 0 0 .9rem; }
.controls { gap: .5rem; padding: .65rem .8rem; }
.map, .diagram-container { overflow: visible; background: var(--color-paper); }
```

## 可直接貼用的 SVG 定義

```svg
<defs>
    <marker id="hare-explore-arrow" markerWidth="7" markerHeight="6" refX="7" refY="3" orient="auto">
      <polygon points="0 0,7 3,0 6" fill="context-stroke"/>
    </marker>
  </defs>
```

## 節錄：一般節點、核心連線與主焦點

```svg
<text class="edge-label" x="468" y="220" text-anchor="middle">JSON-RPC</text>
<text class="name" x="364" y="142">RPC 與驗證閘道</text>
<text class="purpose" x="336" y="168">core/ · protocol/ · WsGate</text>
<text class="name" x="364" y="280">Agent 與權限引擎</text>
<text class="purpose" x="336" y="316">agent/ · policy · sandbox/mgr</text>
```

> 這套風格的重點是互動行為，請直接參考官方標本的原始碼。
