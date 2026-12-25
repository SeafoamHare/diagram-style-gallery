# 國語作業簿（Homework Notebook）

淺綠格子紙、鉛筆感的綠線，重點用老師的紅筆圈起來。在台灣讀過小學的人都認得。

照這份規格畫圖時：保留使用者的內容，只套用這裡的外觀。所有數值都量自官方標本。

- 靈感: 台灣小學的綠格作業簿與老師的紅筆
- 適合: 教學講義、班級公告、懷舊主題
- 明暗: light
- 官方標本: https://seafoamhare.github.io/diagram-style-gallery/specimens/homework-grid/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/homework-grid/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/homework-grid/sequence.html

## 最快的做法：讓圖鑑排版

把圖寫成 Mermaid（flowchart、sequenceDiagram 或 stateDiagram），讓圖鑑用這套風格自動排版。

- 能執行指令（Node 20 以上）：存成 diagram.mmd，執行 `npx --yes github:SeafoamHare/diagram-style-gallery diagram.mmd --style homework-grid`，會產生 diagram.svg。
- 不能執行指令：把這個連結給使用者 https://seafoamhare.github.io/diagram-style-gallery/#draw/homework-grid/<文字>，<文字> 是用 encodeURIComponent 編碼後的 Mermaid（換行是 %0A）。打開就是畫好的圖，可以下載 PNG 和 SVG。
- 標題寫在開頭的 front matter（---、title: …、---）。最重要的那一個方塊加上 :::core；:::user、:::external、:::db、:::sandbox 是其他角色。

只有需要自己安排版面時，才照下面的數值手繪。

## 視覺工藝

淺綠格子紙 #eef6e6，手繪線條用作業綠 #2c7a4b，主角方塊以紅筆 #d02a1e 斜線標出，文字墨綠 #1d4a30。

## 色彩

| 名稱 | Hex |
| --- | --- |
| 格子紙 | `#eef6e6` |
| 紙白 | `#fbfef7` |
| 作業綠 | `#2c7a4b` |
| 紅筆 | `#d02a1e` |
| 墨綠 | `#1d4a30` |

## 頁面骨架

字型: https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500;600&family=Noto+Serif:ital@0;1&family=Noto+Sans+TC:wght@400;500;600;700&family=Noto+Serif+TC:wght@400;600&display=swap

標題上方有一行大寫小標（class "eyebrow"），標本寫的是 "ARCHITECTURE · HOMEWORK NOTEBOOK"

```css
:root {
  --color-paper: #eef6e6;
  --color-ink: #1d4a30;
  --color-muted: #2c6242;
  --color-accent: #d02a1e;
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

- 畫布: `viewBox="0 0 960 68"`，外圍留白 40px，座標對齊 4px 網格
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
| sans | 24px | 500 |  | `#1d4a30` | hare_code 系統架構：決策與執行分離 |

標本的英數小字為 7–9px，適合全寬顯示。圖會縮小（例如放進 README）時，請把所有字級一起放大到至少 11px。

## 節錄：流程圖的起點、判斷與重點步驟

```svg
<g transform="translate(210 14)">
<g>
  <path d="M110 88C108.4 104.1 111.3 120.2 110 134" fill="none" stroke="#2c7a4b" stroke-width="1.6"/>
  <path d="M110 206C107.6 229.1 111.9 252.2 110 272" fill="none" stroke="#2c7a4b" stroke-width="1.6"/>
</g>
<rect x="94.1" y="233" width="31.79" height="18" rx="2" fill="#eef6e6"/><text x="110" y="246" fill="#286b43" font-size="11" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">yes</text>
<g>
  <rect x="44" y="36" width="132" height="52" rx="26" fill="#eef6e6"/>
  <rect x="44" y="36" width="132" height="52" rx="26" fill="#e2f0d6"/><path d="M69.4 36.5Q110 35.7 150.7 36.9A26.5 26 0 0 1 176.7 62.5L176.3 61.5A26 26.5 0 0 1 150.7 87.5Q110 88.3 69.4 87A25.5 26 0 0 1 43.4 61.5L43.8 62.5A26 25.5 0 0 1 72.9 36.1M71.1 35.2Q109.9 36.6 148.7 34.5A25.1 26 0 0 1 174.7 61.2L175.5 63A26 25.1 0 0 1 148.7 89Q109.9 87.5 71.1 89.7A26.9 26 0 0 1 45.1 63L44.4 61.2A26 26.9 0 0 1 64.8 35.9" fill="none" stroke="#2c6242" stroke-width="1.5" stroke-linecap="round"/>
  <text x="110" y="66" fill="#1d4a30" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">Start</text>
</g>
<g>
  <polygon points="110,134 184,170 110,206 36,170" fill="#eef6e6"/>
  <polygon points="110,134 184,170 110,206 36,170" fill="#fbfef7"/><path d="M108.6 133.9C135.3 148.4 160.2 158.3 182.9 169.9M184.7 169.7C162.4 182 134.5 193.3 110 205.7M109.2 205.5C87.7 193.9 60.7 178.7 35.7 170.3M35.9 169.5C57.3 159.1 85.1 145.5 111.4 132.6M110 135.3C136.2 144.9 159.3 158.3 185.5 168.8M185.2 170.2C158 183.3 135.5 196.7 110.4 207.4M110.2 205.3C84.3 194.7 58.9 181 37.2 169.8M35 168.8C59.8 155.3 84.5 146.5 109.3 133" fill="none" stroke="#1d4a30" stroke-width="1.6" stroke-linecap="round"/>
  <text x="110" y="174" fill="#1d4a30" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">In stock?</text>
</g>
<g>
  <rect x="44" y="272" width="132" height="52" rx="4" fill="#eef6e6"/>
  <rect x="44" y="272" width="132" height="52" rx="4" fill="#fde9e6"/><rect x="44" y="272" width="132" height="52" rx="4" fill="none"/><path d="M42.7 273.4C85.6 270.4 135.6 271.1 174.7 271.5M177.2 273C175.2 290 176.7 308.5 177.4 324.1M176.5 322.7C131.1 324.8 85.3 321.9 44.2 324.9M43.7 322.7C43.3 308.7 45.3 288.8 45.1 271.4M42.5 272.8C87.1 273.4 135.3 273.5 177 270.4M175.9 270.5C175.1 290.1 174.8 307.7 176.1 324.6M176.9 324C134.7 322.5 84.3 325.9 44.5 325.1M43.5 322.7C44.7 306.5 45.1 287.8 45 272" fill="none" stroke="#d02a1e" stroke-width="1.75" stroke-linecap="round"/>
  <text x="110" y="302" fill="#1d4a30" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">Ship it</text>
</g>
</g>
```
