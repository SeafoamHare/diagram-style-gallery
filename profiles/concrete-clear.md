# 超白清玻璃 × 黑鐵石材（Ultra-Clear Low-Iron Glass & Black Steel）

高透超白低鐵清玻完整透出後方 P-cone 清水模，四角綴以極簡點支式不鏽鋼五金角釘，搭配冷白石材與極細黑鐵框。

照這份規格畫圖時：保留使用者的內容，只套用這裡的外觀。所有數值都量自官方標本。

- 靈感: 極簡點支式玻璃幕牆 × 黑鐵礦物石材量體
- 適合: 工程系統藍圖、雲端安全架構、極簡現代科技展示
- 明暗: light
- 官方標本: https://seafoamhare.github.io/diagram-style-gallery/specimens/concrete-clear/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/concrete-clear/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/concrete-clear/sequence.html

## 最快的做法：讓圖鑑排版

把圖寫成 Mermaid（flowchart、sequenceDiagram 或 stateDiagram），讓圖鑑用這套風格自動排版。

- 能執行指令（Node 20 以上）：存成 diagram.mmd，執行 `npx --yes github:SeafoamHare/diagram-style-gallery diagram.mmd --style concrete-clear`，會產生 diagram.svg。
- 不能執行指令：把這個連結給使用者 https://seafoamhare.github.io/diagram-style-gallery/#draw/concrete-clear/<文字>，<文字> 是用 encodeURIComponent 編碼後的 Mermaid（換行是 %0A）。打開就是畫好的圖，可以下載 PNG 和 SVG。
- 標題寫在開頭的 front matter（---、title: …、---）。最重要的那一個方塊加上 :::core；:::user、:::external、:::db、:::sandbox 是其他角色。

只有需要自己安排版面時，才照下面的數值手繪。

## 視覺工藝

冷灰清水模 #dadbd9 底牆搭配高透低鐵清玻與四角點支式不鏽鋼圓釘；節點採礦物冷白 #f9fafa 與霧黑鐵細框，核心焦點採氧化青鋼 #185861 雙線框。

## 色彩

| 名稱 | Hex |
| --- | --- |
| 冷灰模 | `#dadbd9` |
| 清玻青 | `#dce4e3` |
| 礦物白 | `#f9fafa` |
| 氧化青 | `#185861` |
| 鋼鐵藍 | `#224668` |

文字另外用到的深淺: `#181b1d` `#3d4448` `#4a5358`

## 頁面骨架

字型: https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500;600;700&family=Noto+Serif:ital@0;1&family=Noto+Sans+KR:wght@400;500;600&family=Noto+Serif+KR:wght@400&family=Noto+Sans+TC:wght@400;500;600;700&family=Noto+Serif+TC:wght@400;600&display=swap

標題上方有一行大寫小標（class "eyebrow"），標本寫的是 "ARCHITECTURE · 2F7FE32 · EXPOSED CONCRETE · ULTRA-CLEAR LOW-IRON GLASS & BLACK STEEL"

```css
:root {
  --color-paper: #dadbd9;
  --color-ink: #181b1d;
  --color-muted: #3d4448;
  --color-accent: #185861;
  --font-sans: 'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif;
  --font-mono: 'Geist Mono', ui-monospace, monospace;
}
body { font-family: var(--font-sans); background: var(--color-paper); color: var(--color-ink); min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 3rem 2rem; }
.frame { max-width: 1200px; width: 100%; min-width: 0; }
.eyebrow { font-family: var(--font-mono); font-size: 0.66rem; font-weight: 500; letter-spacing: 0.18em; text-transform: uppercase; color: var(--color-muted); margin-bottom: 0.5rem; }
h1 { font-family: 'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif; font-size: clamp(1.5rem, 2.4vw + 0.75rem, 2rem); font-weight: 500; letter-spacing: -0.02em; line-height: 1.2; color: var(--color-ink); margin-bottom: 1.5rem; }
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
| 主焦點（全圖唯一） | 200×96 | `#f1f7f7` | `#185861` 1.2px | 0px |  | `url(#obj-shadow)` | CORE | 48 / 68 |
| 一般服務 | 200×72 | `#f9fafa` | `#181b1d` 1px | 0px |  | `url(#obj-shadow)` | GATEWAY | 40 / 56 |
| 使用者／輸入端 | 152×72 | `#eff2f1` | `#4a5358` 1px | 0px |  | `url(#obj-shadow)` | CLI / TUI | 40 / 56 |
| 外部系統 | 216×64 | `#f1f3f2` | `rgba(24,27,29,0.42)` 1px | 0px |  | `url(#obj-shadow)` | EXT | 36 / 52 |
| 選用元件 | 216×64 | `#eceeed` | `rgba(24,27,29,0.36)` 1px | 0px | `4,3` | `url(#obj-shadow)` | OPT | 36 / 52 |
| 隔離沙箱 | 216×80 | `#edf4f4` | `rgba(24,88,97,0.50)` 1.2px | 0px | `4,4` | `url(#obj-shadow)` | SANDBOX | 44 / 60 |
| 儲存 | 216×64 | `#e6e9e8` | `#3d4448` 1px | 0px |  | `url(#obj-shadow)` | STORE | 36 / 52 |

y 從節點上緣量起，文字水平置中。角標在節點內左上 8px 處，高 12px。寬度可依內容調整，同一欄保持一致。

## 連線

| 顏色 | 線寬 | 虛線 | 標本中的數量 |
| --- | --- | --- | --- |
| `#224668` | 1.2px |  | 4× |
| `#3d4448` | 1px | `4,3` | 4× |
| `#185861` | 1.4px |  | 3× |
| `#3d4448` | 1.2px |  | 2× |

各顏色代表什麼，見文末圖例。箭頭用與線同色的 marker。

## 字體

- 頁面標題: 'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif; clamp(1.5rem, 2.4vw + 0.75rem, 2rem); weight 500; letter-spacing -0.02em
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| 字族 | 字級 | 字重 | 字距 | 顏色 | 用在 |
| --- | --- | --- | --- | --- | --- |
| sans | 12px | 600 |  | `#181b1d` | hare chat / tui, Envoy Gateway, RPC 與驗證閘道 |
| sans | 12px | 500 |  | `#3d4448` | 核心決策, 隔離沙箱, 內部服務 |
| mono | 9px | 400 |  | `#3d4448` | cli/ · tui/ · rpc, TLS :443 · IP list, core/ · protocol/ · WsGate |
| mono | 8px | 400 | 0.06em | `#224668` `#4a5358` `#185861` `#3d4448` | WSS :443, TCP :7437, WS :7438 |
| mono | 7px | 400 | 0.14em | `#4a5358` `#181b1d` `#185861` `#3d4448` | CLIENT & INGRESS, HARE-CORE POD, CLI / TUI |

標本的英數小字為 7–9px，適合全寬顯示。圖會縮小（例如放進 README）時，請把所有字級一起放大到至少 11px。

## 圖框外的裝飾（CSS）

```css
.clear-header { height: 5px; background: linear-gradient(90deg, rgba(24,88,97,0.34), rgba(245,252,252,0.90) 40%, rgba(24,88,97,0.14)); border-top: 1px solid rgba(255,255,255,0.95); border-bottom: 1.5px solid #185861; margin-bottom: 1.15rem; }
```

## 可直接貼用的 SVG 定義

```svg
<defs>
  <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#3d4448"/>
  </marker>
  <marker id="arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#185861"/>
  </marker>
  <marker id="arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#224668"/>
  </marker>
  <pattern id="formwork" width="192" height="120" patternUnits="userSpaceOnUse">
    <rect width="192" height="120" fill="none" stroke="rgba(26,28,30,0.09)" stroke-width="0.8"/>
    <circle cx="24" cy="28" r="2.1" fill="rgba(26,28,30,0.13)"/>
    <circle cx="24" cy="28" r="0.95" fill="rgba(255,255,255,0.36)"/>
    <circle cx="96" cy="28" r="2.1" fill="rgba(26,28,30,0.13)"/>
    <circle cx="96" cy="28" r="0.95" fill="rgba(255,255,255,0.36)"/>
    <circle cx="168" cy="28" r="2.1" fill="rgba(26,28,30,0.13)"/>
    <circle cx="168" cy="28" r="0.95" fill="rgba(255,255,255,0.36)"/>
    <circle cx="24" cy="92" r="2.1" fill="rgba(26,28,30,0.13)"/>
    <circle cx="24" cy="92" r="0.95" fill="rgba(255,255,255,0.36)"/>
    <circle cx="96" cy="92" r="2.1" fill="rgba(26,28,30,0.13)"/>
    <circle cx="96" cy="92" r="0.95" fill="rgba(255,255,255,0.36)"/>
    <circle cx="168" cy="92" r="2.1" fill="rgba(26,28,30,0.13)"/>
    <circle cx="168" cy="92" r="0.95" fill="rgba(255,255,255,0.36)"/>
  </pattern>
  <filter id="obj-shadow" x="-6%" y="-6%" width="116%" height="126%">
    <feDropShadow dx="0" dy="3.5" stdDeviation="2.8" flood-color="#18191b" flood-opacity="0.13"/>
    <feDropShadow dx="0" dy="1" stdDeviation="0.5" flood-color="#18191b" flood-opacity="0.08"/>
  </filter>
  <linearGradient id="clear-glass" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#e4f3f3" stop-opacity="0.34"/>
    <stop offset="50%" stop-color="#eef7f7" stop-opacity="0.14"/>
    <stop offset="100%" stop-color="#d2e8e8" stop-opacity="0.28"/>
  </linearGradient>
  <pattern id="clear-streak" width="160" height="160" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
    <rect x="0" y="0" width="14" height="160" fill="rgba(255,255,255,0.22)"/>
    <rect x="20" y="0" width="3" height="160" fill="rgba(255,255,255,0.14)"/>
  </pattern>
</defs>
```

## 底牆、分區與分區標籤

分區框比內容大：左右各 12px、上方 40px（含標籤）、下方至少 28px。

```svg
<rect width="100%" height="100%" fill="#dadbd9"/>
<rect width="100%" height="100%" fill="url(#formwork)"/>
<rect x="40" y="92" width="176" height="332" rx="0" fill="url(#clear-glass)"/>
<rect x="40" y="92" width="176" height="332" rx="0" fill="url(#clear-streak)" stroke="rgba(24,88,97,0.46)" stroke-width="1"/>
```

## 節錄：一般節點、核心連線與主焦點

```svg
<line x1="432" y1="204" x2="432" y2="268" stroke="#185861" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<line x1="532" y1="320" x2="704" y2="320" stroke="#185861" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<rect x="440" y="228" width="60" height="12" rx="0" fill="#dce4e3"/>
<text x="470" y="237" fill="#185861" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">JSON-RPC</text>
<rect x="332" y="132" width="200" height="72" rx="0" fill="#dadbd9" filter="url(#obj-shadow)"/>
<rect x="332" y="132" width="200" height="72" rx="0" fill="#f9fafa" stroke="#181b1d" stroke-width="1"/>
<line x1="333" y1="133" x2="531" y2="133" stroke="rgba(255,255,255,0.85)" stroke-width="0.8"/>
<line x1="333" y1="202.8" x2="531" y2="202.8" stroke="#8d9698" stroke-width="1.8"/>
<rect x="340" y="140" width="44" height="12" rx="0" fill="transparent" stroke="rgba(24,27,29,0.40)" stroke-width="0.8"/>
<text x="362" y="149" fill="#181b1d" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">GATEWAY</text>
<text x="432" y="172" fill="#181b1d" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">RPC 與驗證閘道</text>
<text x="432" y="188" fill="#3d4448" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">core/ · protocol/ · WsGate</text>
<rect x="332" y="268" width="200" height="96" rx="0" fill="#dadbd9" filter="url(#obj-shadow)"/>
<rect x="332" y="268" width="200" height="96" rx="0" fill="#f1f7f7" stroke="#185861" stroke-width="1.2"/>
<line x1="336" y1="272" x2="528" y2="272" stroke="rgba(24,88,97,0.26)" stroke-width="0.7"/>
<line x1="336" y1="360" x2="528" y2="360" stroke="rgba(24,88,97,0.26)" stroke-width="0.7"/>
<line x1="336" y1="272" x2="336" y2="360" stroke="rgba(24,88,97,0.26)" stroke-width="0.7"/>
<line x1="528" y1="272" x2="528" y2="360" stroke="rgba(24,88,97,0.26)" stroke-width="0.7"/>
<line x1="333" y1="362.8" x2="531" y2="362.8" stroke="#185861" stroke-width="2"/>
<rect x="340" y="276" width="32" height="12" rx="0" fill="transparent" stroke="rgba(24,88,97,0.50)" stroke-width="0.8"/>
<text x="356" y="285" fill="#185861" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">CORE</text>
<text x="432" y="316" fill="#181b1d" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">Agent 與權限引擎</text>
<text x="432" y="336" fill="#3d4448" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">agent/ · policy · sandbox/mgr</text>
```

## 節錄：流程圖的起點、判斷與重點步驟

```svg
<g transform="translate(210 30)">
<g>
  <path d="M 110,88 L 110,134" fill="none" stroke="#224668" stroke-width="1.1" marker-end="url(#arrow-link)"/>
  <path d="M 110,206 L 110,272" fill="none" stroke="#224668" stroke-width="1.1" marker-end="url(#arrow-link)"/>
</g>
<rect x="94.1" y="233" width="31.79" height="18" rx="0" fill="#dadbd9"/><text x="110" y="246" fill="#224668" font-size="11" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">yes</text>
<g>
  <rect x="44" y="36" width="132" height="52" rx="26" fill="#dadbd9"/>
  <rect x="44" y="36" width="132" height="52" rx="26" fill="#eff2f1" stroke="#3d4448" stroke-width="1.05"/>
  <text x="110" y="66" fill="#181b1d" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">Start</text>
</g>
<g>
  <polygon points="110,134 184,170 110,206 36,170" fill="#dadbd9"/>
  <polygon points="110,134 184,170 110,206 36,170" fill="#f9fafa" stroke="#181b1d" stroke-width="1.1"/>
  <text x="110" y="174" fill="#181b1d" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">In stock?</text>
</g>
<g>
  <rect x="44" y="272" width="132" height="52" rx="0" fill="#dadbd9"/>
  <rect x="44" y="272" width="132" height="52" rx="0" fill="#f1f7f7" stroke="#185861" stroke-width="1.3"/>
  <line x1="48" y1="276" x2="172" y2="276" stroke="rgba(24,88,97,0.28)" stroke-width="0.7"/><line x1="48" y1="320" x2="172" y2="320" stroke="rgba(24,88,97,0.28)" stroke-width="0.7"/><line x1="48" y1="276" x2="48" y2="320" stroke="rgba(24,88,97,0.28)" stroke-width="0.7"/><line x1="172" y1="276" x2="172" y2="320" stroke="rgba(24,88,97,0.28)" stroke-width="0.7"/><line x1="45" y1="322.8" x2="175" y2="322.8" stroke="#185861" stroke-width="2"/>
  <text x="110" y="302" fill="#181b1d" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">Ship it</text>
</g>
</g>
```

## 圖例

```svg
<line x1="40" y1="524" x2="920" y2="524" stroke="rgba(24,27,29,0.12)" stroke-width="0.8"/>
<text x="40" y="540" fill="#3d4448" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" letter-spacing="0.18em">LEGEND</text>
<rect x="40" y="556" width="16" height="12" rx="0" fill="#f1f7f7" stroke="#185861" stroke-width="1.1"/>
<text x="64" y="566" fill="#3d4448" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">核心決策</text>
<rect x="128" y="556" width="16" height="12" rx="0" fill="#edf4f4" stroke="rgba(24,88,97,0.60)" stroke-width="1" stroke-dasharray="3,2"/>
<text x="152" y="566" fill="#3d4448" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">隔離沙箱</text>
<rect x="216" y="556" width="16" height="12" rx="0" fill="#f9fafa" stroke="#181b1d" stroke-width="1"/>
<text x="240" y="566" fill="#3d4448" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">內部服務</text>
<rect x="304" y="556" width="16" height="12" rx="0" fill="#e6e9e8" stroke="#3d4448" stroke-width="1"/>
<text x="328" y="566" fill="#3d4448" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">儲存</text>
<rect x="368" y="556" width="16" height="12" rx="0" fill="#f1f3f2" stroke="rgba(24,27,29,0.42)" stroke-width="1"/>
<text x="392" y="566" fill="#3d4448" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">外部系統</text>
<line x1="456" y1="562" x2="484" y2="562" stroke="#185861" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<text x="492" y="566" fill="#3d4448" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">核心路徑</text>
<line x1="560" y1="562" x2="588" y2="562" stroke="#224668" stroke-width="1.2" marker-end="url(#arrow-link)"/>
<text x="596" y="566" fill="#3d4448" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">遠端 API</text>
<line x1="668" y1="562" x2="696" y2="562" stroke="#3d4448" stroke-width="1.2" marker-end="url(#arrow)"/>
<text x="704" y="566" fill="#3d4448" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">內部寫入</text>
<line x1="772" y1="562" x2="800" y2="562" stroke="#3d4448" stroke-width="1" stroke-dasharray="4,3" marker-end="url(#arrow)"/>
<text x="808" y="566" fill="#3d4448" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">本機／選用</text>
```
