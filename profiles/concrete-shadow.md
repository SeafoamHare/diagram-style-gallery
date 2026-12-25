# 暗室天光清水模（Nocturnal Concrete · Gallery Skylight）

深色清水模牆，一束暖光斜斜打進來，重點方塊像背光的琥珀木。步驟有分組時，分組底下是煙燻玻璃。

照這份規格畫圖時：保留使用者的內容，只套用這裡的外觀。所有數值都量自官方標本。

- 靈感: Peter Zumthor 瓦爾斯溫泉 × 深夜混凝土藝廊
- 適合: 深色模式文件、暗場簡報投影、開發者儀表板
- 明暗: dark
- 官方標本: https://seafoamhare.github.io/diagram-style-gallery/specimens/concrete-shadow/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/concrete-shadow/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/concrete-shadow/sequence.html

## 最快的做法：讓圖鑑排版

把圖寫成 Mermaid（flowchart、sequenceDiagram 或 stateDiagram），讓圖鑑用這套風格自動排版。

- 能執行指令（Node 20 以上）：存成 diagram.mmd，執行 `npx --yes github:SeafoamHare/diagram-style-gallery diagram.mmd --style concrete-shadow`，會產生 diagram.svg。
- 不能執行指令：把這個連結給使用者 https://seafoamhare.github.io/diagram-style-gallery/#draw/concrete-shadow/<文字>，<文字> 是用 encodeURIComponent 編碼後的 Mermaid（換行是 %0A）。打開就是畫好的圖，可以下載 PNG 和 SVG。
- 標題寫在開頭的 front matter（---、title: …、---）。最重要的那一個方塊加上 :::core；:::user、:::external、:::db、:::sandbox 是其他角色。

只有需要自己安排版面時，才照下面的數值手繪。

## 視覺工藝

深玄武岩清水模 #1b1d1f 與凹陷暗孔 P-cone；一束斜向藝廊暖光掃過牆面；分區採煙燻玻璃與頂邊微光；核心採背光琥珀木 #e2a45c 與左側實木光條，遠端 API 為月光青 #7ac0cc。

## 色彩

| 名稱 | Hex |
| --- | --- |
| 玄武黑 | `#1b1d1f` |
| 暗石面 | `#24272a` |
| 石灰白 | `#eeede9` |
| 暖木金 | `#e2a45c` |
| 月光青 | `#7ac0cc` |

文字另外用到的深淺: `#b6b9be` `#a0a5ab`

## 頁面骨架

字型: https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500;600;700&family=Noto+Serif:ital@0;1&family=Noto+Sans+KR:wght@400;500;600&family=Noto+Serif+KR:wght@400&family=Noto+Sans+TC:wght@400;500;600;700&family=Noto+Serif+TC:wght@400;600&display=swap

標題上方有一行大寫小標（class "eyebrow"），標本寫的是 "ARCHITECTURE · 2F7FE32 · NOCTURNAL CONCRETE · GALLERY SKYLIGHT & SMOKED GLASS"

```css
:root {
  --color-paper: #1b1d1f;
  --color-ink: #eeede9;
  --color-muted: #b6b9be;
  --color-accent: #e2a45c;
  --font-sans: 'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif;
  --font-mono: 'Geist Mono', ui-monospace, monospace;
}
body { font-family: var(--font-sans); background: #131517; color: var(--color-ink); min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 3rem 2rem; }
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
| 主焦點（全圖唯一） | 200×96 | `rgba(226,164,92,0.13)` | `#e2a45c` 1.2px | 0px |  | `url(#night-shadow)` | CORE | 48 / 68 |
| 一般服務 | 200×72 | `#24272a` | `#eeede9` 1px | 0px |  | `url(#night-shadow)` | GATEWAY | 40 / 56 |
| 使用者／輸入端 | 152×72 | `rgba(182,185,190,0.10)` | `#a0a5ab` 1px | 0px |  | `url(#night-shadow)` | CLI / TUI | 40 / 56 |
| 外部系統 | 216×64 | `rgba(238,237,233,0.03)` | `rgba(238,237,233,0.30)` 1px | 0px |  | `url(#night-shadow)` | EXT | 36 / 52 |
| 選用元件 | 216×64 | `rgba(238,237,233,0.045)` | `rgba(238,237,233,0.20)` 1px | 0px | `4,3` | `url(#night-shadow)` | OPT | 36 / 52 |
| 隔離沙箱 | 216×80 | `rgba(226,164,92,0.09)` | `rgba(226,164,92,0.50)` 1.2px | 0px | `4,4` | `url(#night-shadow)` | SANDBOX | 44 / 60 |
| 儲存 | 216×64 | `rgba(238,237,233,0.05)` | `#b6b9be` 1px | 0px |  | `url(#night-shadow)` | STORE | 36 / 52 |

y 從節點上緣量起，文字水平置中。角標在節點內左上 8px 處，高 12px。寬度可依內容調整，同一欄保持一致。

## 連線

| 顏色 | 線寬 | 虛線 | 標本中的數量 |
| --- | --- | --- | --- |
| `#7ac0cc` | 1.2px |  | 4× |
| `#b6b9be` | 1px | `4,3` | 4× |
| `#e2a45c` | 1.4px |  | 3× |
| `#b6b9be` | 1.2px |  | 2× |

各顏色代表什麼，見文末圖例。箭頭用與線同色的 marker。

## 字體

- 頁面標題: 'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif; clamp(1.5rem, 2.4vw + 0.75rem, 2rem); weight 500; letter-spacing -0.02em
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| 字族 | 字級 | 字重 | 字距 | 顏色 | 用在 |
| --- | --- | --- | --- | --- | --- |
| sans | 12px | 600 |  | `#eeede9` | hare chat / tui, Envoy Gateway, RPC 與驗證閘道 |
| sans | 12px | 500 |  | `#b6b9be` | 核心決策, 隔離沙箱, 內部服務 |
| mono | 9px | 400 |  | `#b6b9be` | cli/ · tui/ · rpc, TLS :443 · IP list, core/ · protocol/ · WsGate |
| mono | 8px | 400 | 0.06em | `#7ac0cc` `#a0a5ab` `#e2a45c` `#b6b9be` | WSS :443, TCP :7437, WS :7438 |
| mono | 7px | 400 | 0.14em | `#a0a5ab` `#eeede9` `#e2a45c` `#b6b9be` | CLIENT & INGRESS, HARE-CORE POD, CLI / TUI |

標本的英數小字為 7–9px，適合全寬顯示。圖會縮小（例如放進 README）時，請把所有字級一起放大到至少 11px。

## 圖框外的裝飾（CSS）

```css
.night-bar { display: grid; grid-template-columns: 1fr 140px 1fr; height: 2px; margin-bottom: 1.2rem; }
.night-bar span:nth-child(1), .night-bar span:nth-child(3) { background: rgba(238,237,233,0.12); }
.night-bar span:nth-child(2) { background: linear-gradient(90deg, transparent, #e2a45c, transparent); }
```

## 可直接貼用的 SVG 定義

```svg
<defs>
  <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#b6b9be"/>
  </marker>
  <marker id="arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#e2a45c"/>
  </marker>
  <marker id="arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#7ac0cc"/>
  </marker>
  <pattern id="formwork" width="192" height="120" patternUnits="userSpaceOnUse">
    <rect width="192" height="120" fill="none" stroke="rgba(255,255,255,0.055)" stroke-width="0.8"/>
    <circle cx="24" cy="28" r="2.2" fill="rgba(0,0,0,0.52)"/>
    <circle cx="23.5" cy="27.5" r="0.95" fill="rgba(255,255,255,0.12)"/>
    <circle cx="96" cy="28" r="2.2" fill="rgba(0,0,0,0.52)"/>
    <circle cx="95.5" cy="27.5" r="0.95" fill="rgba(255,255,255,0.12)"/>
    <circle cx="168" cy="28" r="2.2" fill="rgba(0,0,0,0.52)"/>
    <circle cx="167.5" cy="27.5" r="0.95" fill="rgba(255,255,255,0.12)"/>
    <circle cx="24" cy="92" r="2.2" fill="rgba(0,0,0,0.52)"/>
    <circle cx="23.5" cy="91.5" r="0.95" fill="rgba(255,255,255,0.12)"/>
    <circle cx="96" cy="92" r="2.2" fill="rgba(0,0,0,0.52)"/>
    <circle cx="95.5" cy="91.5" r="0.95" fill="rgba(255,255,255,0.12)"/>
    <circle cx="168" cy="92" r="2.2" fill="rgba(0,0,0,0.52)"/>
    <circle cx="167.5" cy="91.5" r="0.95" fill="rgba(255,255,255,0.12)"/>
  </pattern>
  <linearGradient id="night-skylight" x1="15%" y1="0%" x2="70%" y2="90%">
    <stop offset="0%" stop-color="#f6d5a0" stop-opacity="0.11"/>
    <stop offset="48%" stop-color="#f6d5a0" stop-opacity="0.04"/>
    <stop offset="100%" stop-color="#f6d5a0" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="smoked-glass" x1="0%" y1="0%" x2="100%" y2="100%">
    <stop offset="0%" stop-color="#cde6eb" stop-opacity="0.075"/>
    <stop offset="100%" stop-color="#cde6eb" stop-opacity="0.025"/>
  </linearGradient>
  <filter id="night-shadow" x="-5%" y="-5%" width="116%" height="122%">
    <feDropShadow dx="3" dy="4" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.45"/>
  </filter>
</defs>
```

## 底牆、分區與分區標籤

分區框比內容大：左右各 12px、上方 40px（含標籤）、下方至少 28px。

```svg
<rect width="100%" height="100%" fill="#1b1d1f"/>
<rect width="100%" height="100%" fill="url(#formwork)"/>
<rect x="40" y="92" width="176" height="332" rx="0" fill="url(#smoked-glass)" stroke="rgba(205,230,235,0.20)" stroke-width="0.9"/>
<rect x="80" y="96" width="96" height="12" rx="0" fill="#262b2d"/>
<text x="128" y="105" fill="#a0a5ab" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.14em">CLIENT &amp; INGRESS</text>
```

## 節錄：一般節點、核心連線與主焦點

```svg
<line x1="432" y1="204" x2="432" y2="268" stroke="#e2a45c" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<line x1="532" y1="320" x2="704" y2="320" stroke="#e2a45c" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<rect x="440" y="228" width="60" height="12" rx="0" fill="#24292b"/>
<text x="470" y="237" fill="#e2a45c" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">JSON-RPC</text>
<rect x="332" y="132" width="200" height="72" rx="0" fill="#1b1d1f" filter="url(#night-shadow)"/>
<rect x="332" y="132" width="200" height="72" rx="0" fill="#24272a" stroke="#eeede9" stroke-width="1"/>
<rect x="340" y="140" width="44" height="12" rx="0" fill="transparent" stroke="rgba(238,237,233,0.40)" stroke-width="0.8"/>
<text x="362" y="149" fill="#eeede9" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">GATEWAY</text>
<text x="432" y="172" fill="#eeede9" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">RPC 與驗證閘道</text>
<text x="432" y="188" fill="#b6b9be" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">core/ · protocol/ · WsGate</text>
<rect x="332" y="268" width="200" height="96" rx="0" fill="#1b1d1f" filter="url(#night-shadow)"/>
<rect x="332" y="268" width="200" height="96" rx="0" fill="rgba(226,164,92,0.13)" stroke="#e2a45c" stroke-width="1.2"/>
<line x1="334.5" y1="269" x2="334.5" y2="363" stroke="#d99345" stroke-width="4.5"/>
<rect x="340" y="276" width="32" height="12" rx="0" fill="transparent" stroke="rgba(226,164,92,0.50)" stroke-width="0.8"/>
<text x="356" y="285" fill="#e2a45c" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">CORE</text>
<text x="432" y="316" fill="#eeede9" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">Agent 與權限引擎</text>
<text x="432" y="336" fill="#b6b9be" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">agent/ · policy · sandbox/mgr</text>
```

## 節錄：流程圖的起點、判斷與重點步驟

```svg
<g transform="translate(210 27)">
<g>
  <path d="M 110,88 L 110,134" fill="none" stroke="#7ac0cc" stroke-width="1.1" marker-end="url(#arrow-link)"/>
  <path d="M 110,206 L 110,272" fill="none" stroke="#7ac0cc" stroke-width="1.1" marker-end="url(#arrow-link)"/>
</g>
<rect x="94.1" y="233" width="31.79" height="18" rx="0" fill="#1b1d1f"/><text x="110" y="246" fill="#7ac0cc" font-size="11" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">yes</text>
<g>
  <rect x="44" y="36" width="132" height="52" rx="26" fill="#1b1d1f"/>
  <rect x="44" y="36" width="132" height="52" rx="26" fill="#1f2225" stroke="#b6b9be" stroke-width="1.05"/>
  <text x="110" y="66" fill="#eeede9" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">Start</text>
</g>
<g>
  <polygon points="110,134 184,170 110,206 36,170" fill="#1b1d1f"/>
  <polygon points="110,134 184,170 110,206 36,170" fill="#24272a" stroke="#eeede9" stroke-width="1.1"/>
  <text x="110" y="174" fill="#eeede9" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">In stock?</text>
</g>
<g>
  <rect x="44" y="272" width="132" height="52" rx="0" fill="#1b1d1f"/>
  <rect x="44" y="272" width="132" height="52" rx="0" fill="#2f271e" stroke="#e2a45c" stroke-width="1.3"/>
  <line x1="46.5" y1="273" x2="46.5" y2="323" stroke="#e2a45c" stroke-width="4.5"/>
  <text x="110" y="302" fill="#eeede9" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">Ship it</text>
</g>
</g>
<g transform="scale(0.66 0.64)"><polygon points="100,0 540,0 300,600 0,600" fill="none" style="pointer-events:none"/></g>
```

## 圖例

```svg
<line x1="40" y1="524" x2="920" y2="524" stroke="rgba(238,237,233,0.12)" stroke-width="0.8"/>
<text x="40" y="540" fill="#b6b9be" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" letter-spacing="0.18em">LEGEND</text>
<rect x="40" y="556" width="16" height="12" rx="0" fill="rgba(226,164,92,0.13)" stroke="#e2a45c" stroke-width="1"/>
<text x="64" y="566" fill="#b6b9be" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">核心決策</text>
<rect x="128" y="556" width="16" height="12" rx="0" fill="rgba(226,164,92,0.09)" stroke="rgba(226,164,92,0.50)" stroke-width="1" stroke-dasharray="3,2"/>
<text x="152" y="566" fill="#b6b9be" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">隔離沙箱</text>
<rect x="216" y="556" width="16" height="12" rx="0" fill="#24272a" stroke="#eeede9" stroke-width="1"/>
<text x="240" y="566" fill="#b6b9be" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">內部服務</text>
<rect x="304" y="556" width="16" height="12" rx="0" fill="rgba(238,237,233,0.05)" stroke="#b6b9be" stroke-width="1"/>
<text x="328" y="566" fill="#b6b9be" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">儲存</text>
<rect x="368" y="556" width="16" height="12" rx="0" fill="rgba(238,237,233,0.03)" stroke="rgba(238,237,233,0.30)" stroke-width="1"/>
<text x="392" y="566" fill="#b6b9be" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">外部系統</text>
<line x1="456" y1="562" x2="484" y2="562" stroke="#e2a45c" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<text x="492" y="566" fill="#b6b9be" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">核心路徑</text>
<line x1="560" y1="562" x2="588" y2="562" stroke="#7ac0cc" stroke-width="1.2" marker-end="url(#arrow-link)"/>
<text x="596" y="566" fill="#b6b9be" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">遠端 API</text>
<line x1="668" y1="562" x2="696" y2="562" stroke="#b6b9be" stroke-width="1.2" marker-end="url(#arrow)"/>
<text x="704" y="566" fill="#b6b9be" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">內部寫入</text>
<line x1="772" y1="562" x2="800" y2="562" stroke="#b6b9be" stroke-width="1" stroke-dasharray="4,3" marker-end="url(#arrow)"/>
<text x="808" y="566" fill="#b6b9be" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">本機／選用</text>
<polygon points="80,0 520,0 280,600 0,600" fill="url(#night-skylight)" style="pointer-events:none"/>
```
