# 手繪白板風（Sketchy）（Hand-Drawn Whiteboard Filter）

以 SVG feTurbulence 位移濾鏡為整齊幾何線條注入自然手繪抖動筆觸，親切無距離感。

照這份規格畫圖時：保留使用者的內容，只套用這裡的外觀。所有數值都量自官方標本。

- 靈感: Excalidraw / 團隊白板草圖手感
- 適合: 腦力激盪提案、早期架構討論、輕鬆教學文章
- 明暗: light
- 官方標本: https://seafoamhare.github.io/diagram-style-gallery/specimens/sketchy/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/sketchy/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/sketchy/sequence.html
- 來源: 改作自 [diagram-design](https://github.com/cathrynlavery/diagram-design), Copyright (c) 2025 Cathryn Lavery, [MIT](https://seafoamhare.github.io/diagram-style-gallery/LICENSES/diagram-design-MIT.txt)

## 最快的做法：讓圖鑑排版

把圖寫成 Mermaid（flowchart、sequenceDiagram 或 stateDiagram），讓圖鑑用這套風格自動排版。

- 能執行指令（Node 20 以上）：存成 diagram.mmd，執行 `npx --yes github:SeafoamHare/diagram-style-gallery diagram.mmd --style sketchy`，會產生 diagram.svg。
- 不能執行指令：把這個連結給使用者 https://seafoamhare.github.io/diagram-style-gallery/#draw/sketchy/<文字>，<文字> 是用 encodeURIComponent 編碼後的 Mermaid（換行是 %0A）。打開就是畫好的圖，可以下載 PNG 和 SVG。
- 標題寫在開頭的 front matter（---、title: …、---）。最重要的那一個方塊加上 :::core；:::user、:::external、:::db、:::sandbox 是其他角色。

只有需要自己安排版面時，才照下面的數值手繪。

## 視覺工藝

透過 SVG feTurbulence + feDisplacementMap 產生手繪線條筆觸，保留清晰文字不被扭曲。

## 色彩

| 名稱 | Hex |
| --- | --- |
| 白板灰 | `#f5f5f5` |
| 純白 | `#ffffff` |
| 石板墨 | `#2d3142` |
| 橘紅筆 | `#bf4520` |
| 藍筆 | `#2e5aa8` |

文字另外用到的深淺: `#4f5d75` `#5a6580`

## 頁面骨架

字型: https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500;600&family=Noto+Serif:ital@0;1&family=Noto+Sans+KR:wght@400;500;600&family=Noto+Serif+KR:wght@400&family=Noto+Sans+TC:wght@400;500;600&family=Noto+Serif+TC:wght@400&display=swap

標題上方有一行大寫小標（class "eyebrow"），標本寫的是 "ARCHITECTURE · 2F7FE32 · SKETCHY"

```css
:root {
  --color-paper: #f5f5f5;
  --color-ink: #2d3142;
  --color-muted: #4f5d75;
  --color-accent: #bf4520;
  --font-sans: 'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif;
  --font-serif: 'Instrument Serif', 'Noto Serif', 'Noto Serif TC', serif;
  --font-mono: 'Geist Mono', ui-monospace, monospace;
}
body { font-family: var(--font-sans); background: var(--color-paper); color: var(--color-ink); min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 3rem 2rem; }
.frame { max-width: 1200px; width: 100%; min-width: 0; }
.eyebrow { font-family: var(--font-mono); font-size: 0.66rem; font-weight: 500; letter-spacing: 0.18em; text-transform: uppercase; color: var(--color-muted); margin-bottom: 0.5rem; }
h1 { font-family: var(--font-serif); font-size: clamp(1.5rem, 2.4vw + 0.75rem, 2rem); font-weight: 400; letter-spacing: -0.02em; line-height: 1.2; color: var(--color-ink); margin-bottom: 1.5rem; }
.diagram-container { width: 100%; overflow-x: auto; }
svg { width: 100%; min-width: 960px; display: block; }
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

## 節點

| 角色 | 尺寸 | 填色 | 外框 | 圓角 | 虛線 | 濾鏡 | 角標 | 主字／副標的 y |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 主焦點（全圖唯一） | 200×96 | `rgba(191,69,32,0.08)` | `#bf4520` 1.2px | 6px |  |  | CORE | 48 / 68 |
| 一般服務 | 200×72 | `#ffffff` | `#2d3142` 1px | 6px |  |  | GATEWAY | 40 / 56 |
| 使用者／輸入端 | 152×72 | `rgba(79,93,117,0.10)` | `#5a6580` 1px | 6px |  |  | CLI / TUI | 40 / 56 |
| 外部系統 | 216×64 | `rgba(45,49,66,0.03)` | `rgba(45,49,66,0.30)` 1px | 6px |  |  | EXT | 36 / 52 |
| 選用元件 | 216×64 | `rgba(45,49,66,0.02)` | `rgba(45,49,66,0.20)` 1px | 6px | `4,3` |  | OPT | 36 / 52 |
| 隔離沙箱 | 216×80 | `rgba(191,69,32,0.05)` | `rgba(191,69,32,0.50)` 1.2px | 6px | `4,4` |  | SANDBOX | 44 / 60 |
| 儲存 | 216×64 | `rgba(45,49,66,0.05)` | `#4f5d75` 1px | 6px |  |  | STORE | 36 / 52 |

y 從節點上緣量起，文字水平置中。角標在節點內左上 8px 處，高 12px。寬度可依內容調整，同一欄保持一致。

## 連線

| 顏色 | 線寬 | 虛線 | 標本中的數量 |
| --- | --- | --- | --- |
| `#2e5aa8` | 1.2px |  | 4× |
| `#4f5d75` | 1px | `4,3` | 4× |
| `#bf4520` | 1.4px |  | 3× |
| `#4f5d75` | 1.2px |  | 2× |

各顏色代表什麼，見文末圖例。箭頭用與線同色的 marker。

## 字體

- 頁面標題: var(--font-serif); clamp(1.5rem, 2.4vw + 0.75rem, 2rem); weight 400; letter-spacing -0.02em
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| 字族 | 字級 | 字重 | 字距 | 顏色 | 用在 |
| --- | --- | --- | --- | --- | --- |
| sans | 12px | 600 |  | `#2d3142` | hare chat / tui, Envoy Gateway, RPC 與驗證閘道 |
| sans | 12px | 500 |  | `#4f5d75` | 核心決策, 隔離沙箱, 內部服務 |
| mono | 9px | 400 |  | `#4f5d75` | cli/ · tui/ · rpc, TLS :443 · IP list, core/ · protocol/ · WsGate |
| mono | 8px | 400 | 0.06em | `#2e5aa8` `#5a6580` `#bf4520` `#4f5d75` | WSS :443, TCP :7437, WS :7438 |
| mono | 7px | 400 | 0.14em | `#5a6580` `#2d3142` `#bf4520` `#4f5d75` | CLIENT & INGRESS, HARE-CORE POD, CLI / TUI |

標本的英數小字為 7–9px，適合全寬顯示。圖會縮小（例如放進 README）時，請把所有字級一起放大到至少 11px。

## 可直接貼用的 SVG 定義

```svg
<defs>
  <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#4f5d75"/>
  </marker>
  <marker id="arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#bf4520"/>
  </marker>
  <marker id="arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#2e5aa8"/>
  </marker>
  <filter id="sketchy" x="-4%" y="-4%" width="108%" height="108%">
    <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed="4"/>
    <feDisplacementMap in="SourceGraphic" scale="2.4"/>
  </filter>
</defs>
```

## 底牆、分區與分區標籤

分區框比內容大：左右各 12px、上方 40px（含標籤）、下方至少 28px。

```svg
<rect width="100%" height="100%" fill="#f5f5f5"/>
<rect x="40" y="92" width="176" height="332" rx="8" fill="rgba(45,49,66,0.02)" stroke="rgba(45,49,66,0.10)" stroke-width="0.8"/>
<rect x="80" y="96" width="96" height="12" rx="2" fill="#f5f5f5"/>
<rect x="320" y="92" width="224" height="332" rx="8" fill="rgba(45,49,66,0.02)" stroke="rgba(45,49,66,0.10)" stroke-width="0.8"/>
```

## 節錄：一般節點、核心連線與主焦點

```svg
<line x1="432" y1="204" x2="432" y2="268" stroke="#bf4520" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<line x1="532" y1="320" x2="704" y2="320" stroke="#bf4520" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<rect x="440" y="228" width="60" height="12" rx="2" fill="#f5f5f5"/>
<rect x="332" y="132" width="200" height="72" rx="6" fill="#f5f5f5"/>
<rect x="332" y="132" width="200" height="72" rx="6" fill="#ffffff" stroke="#2d3142" stroke-width="1"/>
<rect x="340" y="140" width="44" height="12" rx="2" fill="transparent" stroke="rgba(45,49,66,0.40)" stroke-width="0.8"/>
<rect x="332" y="268" width="200" height="96" rx="6" fill="#f5f5f5"/>
<rect x="332" y="268" width="200" height="96" rx="6" fill="rgba(191,69,32,0.08)" stroke="#bf4520" stroke-width="1.2"/>
<rect x="340" y="276" width="32" height="12" rx="2" fill="transparent" stroke="rgba(191,69,32,0.50)" stroke-width="0.8"/>
<text x="470" y="237" fill="#bf4520" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">JSON-RPC</text>
<text x="362" y="149" fill="#2d3142" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">GATEWAY</text>
<text x="432" y="172" fill="#2d3142" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">RPC 與驗證閘道</text>
<text x="432" y="188" fill="#4f5d75" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">core/ · protocol/ · WsGate</text>
<text x="356" y="285" fill="#bf4520" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">CORE</text>
<text x="432" y="316" fill="#2d3142" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">Agent 與權限引擎</text>
<text x="432" y="336" fill="#4f5d75" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">agent/ · policy · sandbox/mgr</text>
```

## 節錄：流程圖的起點、判斷與重點步驟

```svg
<g transform="translate(210 0)">
<g>
  <path d="M110 88C108.4 104.1 111.3 120.2 110 134" fill="none" stroke="#1e56a0" stroke-width="1.3" marker-end="url(#arrow-link)"/>
  <path d="M110 206C107.6 229.1 111.9 252.2 110 272" fill="none" stroke="#1e56a0" stroke-width="1.3" marker-end="url(#arrow-link)"/>
</g>
<rect x="94.1" y="233" width="31.79" height="18" rx="2" fill="#faf9f5"/><text x="110" y="246" fill="#1e56a0" font-size="11" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">yes</text>
<g>
  <rect x="44" y="36" width="132" height="52" rx="26" fill="#faf9f5"/>
  <rect x="44" y="36" width="132" height="52" rx="26" fill="#f3f1ea"/><path d="M69.4 36.5Q110 35.7 150.7 36.9A26.5 26 0 0 1 176.7 62.5L176.3 61.5A26 26.5 0 0 1 150.7 87.5Q110 88.3 69.4 87A25.5 26 0 0 1 43.4 61.5L43.8 62.5A26 25.5 0 0 1 72.9 36.1M71.1 35.2Q109.9 36.6 148.7 34.5A25.1 26 0 0 1 174.7 61.2L175.5 63A26 25.1 0 0 1 148.7 89Q109.9 87.5 71.1 89.7A26.9 26 0 0 1 45.1 63L44.4 61.2A26 26.9 0 0 1 64.8 35.9" fill="none" stroke="#505050" stroke-width="1.05" stroke-linecap="round"/>
  <text x="110" y="66" fill="#232323" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">Start</text>
</g>
<g>
  <polygon points="110,134 184,170 110,206 36,170" fill="#faf9f5"/>
  <polygon points="110,134 184,170 110,206 36,170" fill="#ffffff"/><path d="M108.6 133.9C135.3 148.4 160.2 158.3 182.9 169.9M184.7 169.7C162.4 182 134.5 193.3 110 205.7M109.2 205.5C87.7 193.9 60.7 178.7 35.7 170.3M35.9 169.5C57.3 159.1 85.1 145.5 111.4 132.6M110 135.3C136.2 144.9 159.3 158.3 185.5 168.8M185.2 170.2C158 183.3 135.5 196.7 110.4 207.4M110.2 205.3C84.3 194.7 58.9 181 37.2 169.8M35 168.8C59.8 155.3 84.5 146.5 109.3 133" fill="none" stroke="#232323" stroke-width="1.3" stroke-linecap="round"/>
  <text x="110" y="174" fill="#232323" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">In stock?</text>
</g>
<g>
  <rect x="44" y="272" width="132" height="52" rx="6" fill="#faf9f5"/>
  <rect x="44" y="272" width="132" height="52" rx="6" fill="#fbece9"/><rect x="44" y="272" width="132" height="52" rx="6" fill="none"/><path d="M49.4 272.4Q110 271.6 170.7 272.8A6.5 6 0 0 1 176.7 278.4L176.3 317.4A6 6.5 0 0 1 170.7 323.4Q110 324.3 49.4 323.1A5.5 6 0 0 1 43.4 317.4L43.8 278.4A6 5.5 0 0 1 52.9 272.1M51.1 271.2Q109.9 272.6 168.7 270.5A5.1 6 0 0 1 174.7 277.2L175.5 319A6 5.1 0 0 1 168.7 325Q109.9 323.6 51.1 325.7A6.9 6 0 0 1 45.1 319L44.4 277.2A6 6.9 0 0 1 44.8 271.9" fill="none" stroke="#b8352a" stroke-width="1.3" stroke-linecap="round"/>
  <text x="110" y="302" fill="#232323" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">Ship it</text>
</g>
</g>
```

## 圖例

```svg
<text x="812" y="464" fill="#4f5d75" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">JSONL · tasks · git PVC</text>
<text x="40" y="540" fill="#4f5d75" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" letter-spacing="0.18em">LEGEND</text>
<text x="64" y="566" fill="#4f5d75" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">核心決策</text>
<text x="152" y="566" fill="#4f5d75" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">隔離沙箱</text>
<text x="240" y="566" fill="#4f5d75" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">內部服務</text>
<text x="328" y="566" fill="#4f5d75" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">儲存</text>
<text x="392" y="566" fill="#4f5d75" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">外部系統</text>
<text x="492" y="566" fill="#4f5d75" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">核心路徑</text>
<text x="596" y="566" fill="#4f5d75" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">遠端 API</text>
<text x="704" y="566" fill="#4f5d75" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">內部寫入</text>
<text x="808" y="566" fill="#4f5d75" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">本機／選用</text>
```
