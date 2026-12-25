# 裝飾藝術・黑金（Art Deco Black & Gold）

黑底金線加雙層外框，像老飯店的菜單和電影片頭。隆重但不花俏。

照這份規格畫圖時：保留使用者的內容，只套用這裡的外觀。所有數值都量自官方標本。

- 靈感: 1925 巴黎博覽會與紐約克萊斯勒大樓
- 適合: 典禮流程、餐酒館與飯店、年終晚會
- 明暗: dark
- 官方標本: https://seafoamhare.github.io/diagram-style-gallery/specimens/deco-gold/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/deco-gold/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/deco-gold/sequence.html

## 最快的做法：讓圖鑑排版

把圖寫成 Mermaid（flowchart、sequenceDiagram 或 stateDiagram），讓圖鑑用這套風格自動排版。

- 能執行指令（Node 20 以上）：存成 diagram.mmd，執行 `npx --yes github:SeafoamHare/diagram-style-gallery diagram.mmd --style deco-gold`，會產生 diagram.svg。
- 不能執行指令：把這個連結給使用者 https://seafoamhare.github.io/diagram-style-gallery/#draw/deco-gold/<文字>，<文字> 是用 encodeURIComponent 編碼後的 Mermaid（換行是 %0A）。打開就是畫好的圖，可以下載 PNG 和 SVG。
- 標題寫在開頭的 front matter（---、title: …、---）。最重要的那一個方塊加上 :::core；:::user、:::external、:::db、:::sandbox 是其他角色。

只有需要自己安排版面時，才照下面的數值手繪。

## 視覺工藝

漆黑底 #12110f、金色 #d8b24a 細線與雙層外框，主角方塊實心金，文字香檳金 #f0dca6，標題用襯線體，直角。

## 色彩

| 名稱 | Hex |
| --- | --- |
| 漆黑 | `#12110f` |
| 暗面 | `#1d1b17` |
| 金 | `#d8b24a` |
| 香檳金 | `#f0dca6` |
| 舊金 | `#c9b37c` |

## 頁面骨架

字型: https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500;600&family=Noto+Serif:ital@0;1&family=Noto+Sans+TC:wght@400;500;600;700&family=Noto+Serif+TC:wght@400;600&display=swap

標題上方有一行大寫小標（class "eyebrow"），標本寫的是 "ARCHITECTURE · ART DECO · 1925"

```css
:root {
  --color-paper: #12110f;
  --color-ink: #f0dca6;
  --color-muted: #c9b37c;
  --color-accent: #d8b24a;
  --font-sans: 'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif;
  --font-mono: 'Geist Mono', ui-monospace, monospace;
}
body { font-family: var(--font-sans); background: var(--color-paper); color: var(--color-ink); min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 3rem 2rem; }
.frame { max-width: 1200px; width: 100%; min-width: 0; }
.eyebrow { font-family: var(--font-mono); font-size: 0.66rem; font-weight: 500; letter-spacing: 0.18em; text-transform: uppercase; color: var(--color-muted); margin-bottom: 0.45rem; }
.diagram-container { width: 100%; overflow-x: auto; }
svg { width: 100%; min-width: 960px; display: block; }
```

## 版面

- 畫布: `viewBox="0 0 960 75"`，外圍留白 40px，座標對齊 4px 網格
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

## 字體

- 頁面標題: —
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| 字族 | 字級 | 字重 | 字距 | 顏色 | 用在 |
| --- | --- | --- | --- | --- | --- |
| serif | 24px | 400 |  | `#f0dca6` | hare_code 系統架構：決策與執行分離 |

標本的英數小字為 7–9px，適合全寬顯示。圖會縮小（例如放進 README）時，請把所有字級一起放大到至少 11px。

## 節錄：流程圖的起點、判斷與重點步驟

```svg
<g transform="translate(210 45)">
<g>
  <path d="M 110,88 L 110,134" fill="none" stroke="#d8b24a" stroke-width="1.2"/>
  <path d="M 110,206 L 110,272" fill="none" stroke="#d8b24a" stroke-width="1.2"/>
</g>
<rect x="94.1" y="233" width="31.79" height="18" rx="0" fill="#12110f"/><text x="110" y="246" fill="#d8b24a" font-size="11" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">yes</text>
<g>
  <rect x="44" y="36" width="132" height="52" rx="26" fill="#12110f"/>
  <rect x="44" y="36" width="132" height="52" rx="26" fill="#f0dca6" stroke="#f0dca6" stroke-width="1.05"/>
  <text x="110" y="66" fill="#141517" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">Start</text>
</g>
<g>
  <polygon points="110,134 184,170 110,206 36,170" fill="#12110f"/>
  <polygon points="110,134 184,170 110,206 36,170" fill="#d8b24a" stroke="#f0dca6" stroke-width="1.2"/>
  <text x="110" y="174" fill="#141517" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">In stock?</text>
</g>
<g>
  <rect x="44" y="272" width="132" height="52" rx="0" fill="#12110f"/>
  <rect x="44" y="272" width="132" height="52" rx="0" fill="#d8b24a" stroke="#f0dca6" stroke-width="1.3"/>
  <text x="110" y="302" fill="#141517" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">Ship it</text>
</g>
</g>
<g transform="scale(0.66 0.70)"><polygon points="100,0 540,0 300,600 0,600" fill="none" style="pointer-events:none"/></g>
```
