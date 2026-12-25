# 馬卡龍手帳（Macaron Planner）

奶油底、圓圓的方塊，配草莓粉、檸檬黃和薄荷綠。柔軟、可愛，字還是看得清楚。

照這份規格畫圖時：保留使用者的內容，只套用這裡的外觀。所有數值都量自官方標本。

- 靈感: 甜點櫥窗與手帳貼紙
- 適合: 班級公告、手帳與社團、親子活動
- 明暗: light
- 官方標本: https://seafoamhare.github.io/diagram-style-gallery/specimens/macaron/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/macaron/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/macaron/sequence.html

## 最快的做法：讓圖鑑排版

把圖寫成 Mermaid（flowchart、sequenceDiagram 或 stateDiagram），讓圖鑑用這套風格自動排版。

- 能執行指令（Node 20 以上）：存成 diagram.mmd，執行 `npx --yes github:SeafoamHare/diagram-style-gallery diagram.mmd --style macaron`，會產生 diagram.svg。
- 不能執行指令：把這個連結給使用者 https://seafoamhare.github.io/diagram-style-gallery/#draw/macaron/<文字>，<文字> 是用 encodeURIComponent 編碼後的 Mermaid（換行是 %0A）。打開就是畫好的圖，可以下載 PNG 和 SVG。
- 標題寫在開頭的 front matter（---、title: …、---）。最重要的那一個方塊加上 :::core；:::user、:::external、:::db、:::sandbox 是其他角色。

只有需要自己安排版面時，才照下面的數值手繪。

## 視覺工藝

奶油底 #fff7ef 加淡點陣，圓角 22px；主角草莓粉 #ffc2d4、判斷檸檬黃 #ffe08a、起點與連線薄荷綠 #3c9c80，文字葡萄紫 #53365c。

## 色彩

| 名稱 | Hex |
| --- | --- |
| 奶油 | `#fff7ef` |
| 草莓粉 | `#ffb3cb` |
| 檸檬黃 | `#ffe08a` |
| 薄荷綠 | `#3c9c80` |
| 葡萄紫 | `#53365c` |

## 頁面骨架

字型: https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500;600&family=Noto+Serif:ital@0;1&family=Noto+Sans+TC:wght@400;500;600;700&family=Noto+Serif+TC:wght@400;600&display=swap

標題上方有一行大寫小標（class "eyebrow"），標本寫的是 "ARCHITECTURE · MACARON PLANNER"

```css
:root {
  --color-paper: #fff7ef;
  --color-ink: #53365c;
  --color-muted: #6e4f76;
  --color-accent: #ffb3cb;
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
| sans | 24px | 500 |  | `#53365c` | hare_code 系統架構：決策與執行分離 |

標本的英數小字為 7–9px，適合全寬顯示。圖會縮小（例如放進 README）時，請把所有字級一起放大到至少 11px。

## 節錄：流程圖的起點、判斷與重點步驟

```svg
<g transform="translate(210 0)">
<g>
  <path d="M 110,88 L 110,134" fill="none" stroke="#3c9c80" stroke-width="1.8"/>
  <path d="M 110,206 L 110,272" fill="none" stroke="#3c9c80" stroke-width="1.8"/>
</g>
<rect x="94.1" y="233" width="31.79" height="18" rx="2" fill="#fff7ef"/><text x="110" y="246" fill="#2e6d5b" font-size="11" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">yes</text>
<g>
  <rect x="44" y="36" width="132" height="52" rx="26" fill="#fff7ef"/>
  <rect x="44" y="36" width="132" height="52" rx="26" fill="#3c9c80" stroke="#53365c" stroke-width="1.8"/>
  <text x="110" y="66" fill="#141517" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">Start</text>
</g>
<g>
  <polygon points="110,134 184,170 110,206 36,170" fill="#fff7ef"/>
  <polygon points="110,134 184,170 110,206 36,170" fill="#ffe08a" stroke="#53365c" stroke-width="1.8"/>
  <text x="110" y="174" fill="#141517" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">In stock?</text>
</g>
<g>
  <rect x="44" y="272" width="132" height="52" rx="22" fill="#fff7ef"/>
  <rect x="44" y="272" width="132" height="52" rx="22" fill="#ffb3cb" stroke="#53365c" stroke-width="1.8"/>
  <text x="110" y="302" fill="#141517" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">Ship it</text>
</g>
</g>
```
