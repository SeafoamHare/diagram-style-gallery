# 深夜靛藍 × 琥珀金（Midnight Indigo & Warm Amber Gold）

沉邃午夜靛藍畫布配琥珀金核心路徑與晴空藍遠端連線，高雅且科技感十足。

照這份規格畫圖時：保留使用者的內容，只套用這裡的外觀。所有數值都量自官方標本。

- 靈感: 深夜靛藍夜空 × 溫潤琥珀金微光
- 適合: AI 產品官網、主題演講簡報、深色技術文件
- 明暗: dark
- 官方標本: https://seafoamhare.github.io/diagram-style-gallery/specimens/indigo-amber/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/indigo-amber/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/indigo-amber/sequence.html

## 最快的做法：讓圖鑑排版

把圖寫成 Mermaid（flowchart、sequenceDiagram 或 stateDiagram），讓圖鑑用這套風格自動排版。

- 能執行指令（Node 20 以上）：存成 diagram.mmd，執行 `npx --yes github:SeafoamHare/diagram-style-gallery diagram.mmd --style indigo-amber`，會產生 diagram.svg。
- 不能執行指令：把這個連結給使用者 https://seafoamhare.github.io/diagram-style-gallery/#draw/indigo-amber/<文字>，<文字> 是用 encodeURIComponent 編碼後的 Mermaid（換行是 %0A）。打開就是畫好的圖，可以下載 PNG 和 SVG。
- 標題寫在開頭的 front matter（---、title: …、---）。最重要的那一個方塊加上 :::core；:::user、:::external、:::db、:::sandbox 是其他角色。

只有需要自己安排版面時，才照下面的數值手繪。

## 視覺工藝

深夜靛藍 #141b2d 底色搭配月白字 #eef1f8、琥珀金 #e5a93c 核心路徑與晴空藍 #7aa2e3 遠端連線。

## 色彩

| 名稱 | Hex |
| --- | --- |
| 深夜靛 | `#141b2d` |
| 靛藍卡 | `#1c2640` |
| 月白字 | `#eef1f8` |
| 琥珀金 | `#e5a93c` |
| 晴空藍 | `#7aa2e3` |

文字另外用到的深淺: `#b4bfd8` `#8d9cb8`

## 頁面骨架

字型: https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500;600&family=Noto+Serif:ital@0;1&family=Noto+Sans+KR:wght@400;500;600&family=Noto+Serif+KR:wght@400&family=Noto+Sans+TC:wght@400;500;600&family=Noto+Serif+TC:wght@400&display=swap

標題上方有一行大寫小標（class "eyebrow"），標本寫的是 "ARCHITECTURE · 2F7FE32 · INDIGO AMBER · CUSTOM"

```css
:root {
  --color-paper: #141b2d;
  --color-ink: #eef1f8;
  --color-muted: #b4bfd8;
  --color-accent: #e5a93c;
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
| 主焦點（全圖唯一） | 200×96 | `rgba(229,169,60,0.10)` | `#e5a93c` 1.2px | 6px |  |  | CORE | 48 / 68 |
| 一般服務 | 200×72 | `#1c2640` | `#eef1f8` 1px | 6px |  |  | GATEWAY | 40 / 56 |
| 使用者／輸入端 | 152×72 | `rgba(180,191,216,0.10)` | `#8d9cb8` 1px | 6px |  |  | CLI / TUI | 40 / 56 |
| 外部系統 | 216×64 | `rgba(238,241,248,0.03)` | `rgba(238,241,248,0.30)` 1px | 6px |  |  | EXT | 36 / 52 |
| 選用元件 | 216×64 | `rgba(238,241,248,0.04)` | `rgba(238,241,248,0.20)` 1px | 6px | `4,3` |  | OPT | 36 / 52 |
| 隔離沙箱 | 216×80 | `rgba(229,169,60,0.08)` | `rgba(229,169,60,0.50)` 1.2px | 6px | `4,4` |  | SANDBOX | 44 / 60 |
| 儲存 | 216×64 | `rgba(238,241,248,0.05)` | `#b4bfd8` 1px | 6px |  |  | STORE | 36 / 52 |

y 從節點上緣量起，文字水平置中。角標在節點內左上 8px 處，高 12px。寬度可依內容調整，同一欄保持一致。

## 連線

| 顏色 | 線寬 | 虛線 | 標本中的數量 |
| --- | --- | --- | --- |
| `#7aa2e3` | 1.2px |  | 4× |
| `#b4bfd8` | 1px | `4,3` | 4× |
| `#e5a93c` | 1.4px |  | 3× |
| `#b4bfd8` | 1.2px |  | 2× |

各顏色代表什麼，見文末圖例。箭頭用與線同色的 marker。

## 字體

- 頁面標題: var(--font-serif); clamp(1.5rem, 2.4vw + 0.75rem, 2rem); weight 400; letter-spacing -0.02em
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| 字族 | 字級 | 字重 | 字距 | 顏色 | 用在 |
| --- | --- | --- | --- | --- | --- |
| sans | 12px | 600 |  | `#eef1f8` | hare chat / tui, Envoy Gateway, RPC 與驗證閘道 |
| sans | 12px | 500 |  | `#b4bfd8` | 核心決策, 隔離沙箱, 內部服務 |
| mono | 9px | 400 |  | `#b4bfd8` | cli/ · tui/ · rpc, TLS :443 · IP list, core/ · protocol/ · WsGate |
| mono | 8px | 400 | 0.06em | `#7aa2e3` `#8d9cb8` `#e5a93c` `#b4bfd8` | WSS :443, TCP :7437, WS :7438 |
| mono | 7px | 400 | 0.14em | `#8d9cb8` `#eef1f8` `#e5a93c` `#b4bfd8` | CLIENT & INGRESS, HARE-CORE POD, CLI / TUI |

標本的英數小字為 7–9px，適合全寬顯示。圖會縮小（例如放進 README）時，請把所有字級一起放大到至少 11px。

## 可直接貼用的 SVG 定義

```svg
<defs>
  <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#b4bfd8"/>
  </marker>
  <marker id="arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#e5a93c"/>
  </marker>
  <marker id="arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#7aa2e3"/>
  </marker>
</defs>
```

## 底牆、分區與分區標籤

分區框比內容大：左右各 12px、上方 40px（含標籤）、下方至少 28px。

```svg
<rect width="100%" height="100%" fill="#141b2d"/>
<rect x="40" y="92" width="176" height="332" rx="8" fill="rgba(238,241,248,0.04)" stroke="rgba(238,241,248,0.10)" stroke-width="0.8"/>
<rect x="80" y="96" width="96" height="12" rx="2" fill="#141b2d"/>
<text x="128" y="105" fill="#8d9cb8" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.14em">CLIENT &amp; INGRESS</text>
```

## 節錄：一般節點、核心連線與主焦點

```svg
<line x1="432" y1="204" x2="432" y2="268" stroke="#e5a93c" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<line x1="532" y1="320" x2="704" y2="320" stroke="#e5a93c" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<rect x="440" y="228" width="60" height="12" rx="2" fill="#141b2d"/>
<text x="470" y="237" fill="#e5a93c" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">JSON-RPC</text>
<rect x="332" y="132" width="200" height="72" rx="6" fill="#141b2d"/>
<rect x="332" y="132" width="200" height="72" rx="6" fill="#1c2640" stroke="#eef1f8" stroke-width="1"/>
<rect x="340" y="140" width="44" height="12" rx="2" fill="transparent" stroke="rgba(238,241,248,0.40)" stroke-width="0.8"/>
<text x="362" y="149" fill="#eef1f8" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">GATEWAY</text>
<text x="432" y="172" fill="#eef1f8" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">RPC 與驗證閘道</text>
<text x="432" y="188" fill="#b4bfd8" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">core/ · protocol/ · WsGate</text>
<rect x="332" y="268" width="200" height="96" rx="6" fill="#141b2d"/>
<rect x="332" y="268" width="200" height="96" rx="6" fill="rgba(229,169,60,0.10)" stroke="#e5a93c" stroke-width="1.2"/>
<rect x="340" y="276" width="32" height="12" rx="2" fill="transparent" stroke="rgba(229,169,60,0.50)" stroke-width="0.8"/>
<text x="356" y="285" fill="#e5a93c" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">CORE</text>
<text x="432" y="316" fill="#eef1f8" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">Agent 與權限引擎</text>
<text x="432" y="336" fill="#b4bfd8" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">agent/ · policy · sandbox/mgr</text>
```

## 節錄：流程圖的起點、判斷與重點步驟

```svg
<g transform="translate(210 27)">
<g>
  <path d="M 110,88 L 110,134" fill="none" stroke="#67c1d6" stroke-width="1.1" marker-end="url(#arrow-link)"/>
  <path d="M 110,206 L 110,272" fill="none" stroke="#67c1d6" stroke-width="1.1" marker-end="url(#arrow-link)"/>
</g>
<rect x="94.1" y="233" width="31.79" height="18" rx="2" fill="#0f1629"/><text x="110" y="246" fill="#67c1d6" font-size="11" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">yes</text>
<g>
  <rect x="44" y="36" width="132" height="52" rx="26" fill="#0f1629"/>
  <rect x="44" y="36" width="132" height="52" rx="26" fill="#131c33" stroke="#a2b0cc" stroke-width="1.05"/>
  <text x="110" y="66" fill="#eef2fa" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">Start</text>
</g>
<g>
  <polygon points="110,134 184,170 110,206 36,170" fill="#0f1629"/>
  <polygon points="110,134 184,170 110,206 36,170" fill="#17223d" stroke="#eef2fa" stroke-width="1.1"/>
  <text x="110" y="174" fill="#eef2fa" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">In stock?</text>
</g>
<g>
  <rect x="44" y="272" width="132" height="52" rx="4" fill="#0f1629"/>
  <rect x="44" y="272" width="132" height="52" rx="4" fill="#26221c" stroke="#e8a838" stroke-width="1.3"/>
  <line x1="48" y1="276" x2="172" y2="276" stroke="rgba(232,168,56,0.28)" stroke-width="0.7"/><line x1="48" y1="320" x2="172" y2="320" stroke="rgba(232,168,56,0.28)" stroke-width="0.7"/><line x1="48" y1="276" x2="48" y2="320" stroke="rgba(232,168,56,0.28)" stroke-width="0.7"/><line x1="172" y1="276" x2="172" y2="320" stroke="rgba(232,168,56,0.28)" stroke-width="0.7"/><line x1="45" y1="322.8" x2="175" y2="322.8" stroke="#e8a838" stroke-width="2"/>
  <text x="110" y="302" fill="#eef2fa" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">Ship it</text>
</g>
</g>
<g transform="scale(0.66 0.64)"><polygon points="100,0 540,0 300,600 0,600" fill="none" style="pointer-events:none"/></g>
```

## 圖例

```svg
<line x1="40" y1="524" x2="920" y2="524" stroke="rgba(238,241,248,0.12)" stroke-width="0.8"/>
<text x="40" y="540" fill="#b4bfd8" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" letter-spacing="0.18em">LEGEND</text>
<rect x="40" y="556" width="16" height="12" rx="2" fill="rgba(229,169,60,0.10)" stroke="#e5a93c" stroke-width="1"/>
<text x="64" y="566" fill="#b4bfd8" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">核心決策</text>
<rect x="128" y="556" width="16" height="12" rx="2" fill="rgba(229,169,60,0.08)" stroke="rgba(229,169,60,0.50)" stroke-width="1" stroke-dasharray="3,2"/>
<text x="152" y="566" fill="#b4bfd8" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">隔離沙箱</text>
<rect x="216" y="556" width="16" height="12" rx="2" fill="#1c2640" stroke="#eef1f8" stroke-width="1"/>
<text x="240" y="566" fill="#b4bfd8" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">內部服務</text>
<rect x="304" y="556" width="16" height="12" rx="2" fill="rgba(238,241,248,0.05)" stroke="#b4bfd8" stroke-width="1"/>
<text x="328" y="566" fill="#b4bfd8" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">儲存</text>
<rect x="368" y="556" width="16" height="12" rx="2" fill="rgba(238,241,248,0.03)" stroke="rgba(238,241,248,0.30)" stroke-width="1"/>
<text x="392" y="566" fill="#b4bfd8" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">外部系統</text>
<line x1="456" y1="562" x2="484" y2="562" stroke="#e5a93c" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<text x="492" y="566" fill="#b4bfd8" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">核心路徑</text>
<line x1="560" y1="562" x2="588" y2="562" stroke="#7aa2e3" stroke-width="1.2" marker-end="url(#arrow-link)"/>
<text x="596" y="566" fill="#b4bfd8" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">遠端 API</text>
<line x1="668" y1="562" x2="696" y2="562" stroke="#b4bfd8" stroke-width="1.2" marker-end="url(#arrow)"/>
<text x="704" y="566" fill="#b4bfd8" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">內部寫入</text>
<line x1="772" y1="562" x2="800" y2="562" stroke="#b4bfd8" stroke-width="1" stroke-dasharray="4,3" marker-end="url(#arrow)"/>
<text x="808" y="566" fill="#b4bfd8" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">本機／選用</text>
```
