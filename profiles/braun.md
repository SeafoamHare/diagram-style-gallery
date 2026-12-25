# Braun 德國功能主義（Braun · Dieter Rams Functionalism）

霧面鋁灰機殼底色、頂部精密旋鈕刻度線，右上角點綴百靈標誌性橘紅／儀表綠／黑三顆圓鈕。

照這份規格畫圖時：保留使用者的內容，只套用這裡的外觀。所有數值都量自官方標本。

- 靈感: Dieter Rams 1960s 德國百靈經典工業設計
- 適合: 極度重視功能清晰與精密感之軟體架構圖
- 明暗: light
- 官方標本: https://seafoamhare.github.io/diagram-style-gallery/specimens/braun/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/braun/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/braun/sequence.html

## 最快的做法：讓圖鑑排版

把圖寫成 Mermaid（flowchart、sequenceDiagram 或 stateDiagram），讓圖鑑用這套風格自動排版。

- 能執行指令（Node 20 以上）：存成 diagram.mmd，執行 `npx --yes github:SeafoamHare/diagram-style-gallery diagram.mmd --style braun`，會產生 diagram.svg。
- 不能執行指令：把這個連結給使用者 https://seafoamhare.github.io/diagram-style-gallery/#draw/braun/<文字>，<文字> 是用 encodeURIComponent 編碼後的 Mermaid（換行是 %0A）。打開就是畫好的圖，可以下載 PNG 和 SVG。
- 標題寫在開頭的 front matter（---、title: …、---）。最重要的那一個方塊加上 :::core；:::user、:::external、:::db、:::sandbox 是其他角色。

只有需要自己安排版面時，才照下面的數值手繪。

## 視覺工藝

陽極鋁灰 #e8e7e2 底色搭配頂部精密刻度線與紅／綠／黑三圓鈕徽標；按鈕橘 #b83614 與儀表綠 #205c40 區分焦點與遠端連線。

## 色彩

| 名稱 | Hex |
| --- | --- |
| 鋁殼灰 | `#e8e7e2` |
| 霧白面 | `#f6f6f3` |
| 百靈黑 | `#1f2022` |
| 按鈕橘 | `#b83614` |
| 儀表綠 | `#205c40` |

文字另外用到的深淺: `#45474a` `#55575a`

## 頁面骨架

字型: https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500;600;700&family=Noto+Serif:ital@0;1&family=Noto+Sans+KR:wght@400;500;600&family=Noto+Serif+KR:wght@400&family=Noto+Sans+TC:wght@400;500;600;700&family=Noto+Serif+TC:wght@400;600&display=swap

標題上方有一行大寫小標（class "eyebrow"），標本寫的是 "ARCHITECTURE · 2F7FE32 · BRAUN · DIETER RAMS FUNCTIONALISM"

```css
:root {
  --color-paper: #e8e7e2;
  --color-ink: #1f2022;
  --color-muted: #45474a;
  --color-accent: #b83614;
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
| 主焦點（全圖唯一） | 200×96 | `rgba(184,54,20,0.08)` | `#b83614` 1.2px | 2px |  |  | CORE | 48 / 68 |
| 一般服務 | 200×72 | `#f6f6f3` | `#1f2022` 1px | 2px |  |  | GATEWAY | 40 / 56 |
| 使用者／輸入端 | 152×72 | `rgba(69,71,74,0.10)` | `#55575a` 1px | 2px |  |  | CLI / TUI | 40 / 56 |
| 外部系統 | 216×64 | `rgba(31,32,34,0.03)` | `rgba(31,32,34,0.30)` 1px | 2px |  |  | EXT | 36 / 52 |
| 選用元件 | 216×64 | `rgba(31,32,34,0.02)` | `rgba(31,32,34,0.20)` 1px | 2px | `4,3` |  | OPT | 36 / 52 |
| 隔離沙箱 | 216×80 | `rgba(184,54,20,0.05)` | `rgba(184,54,20,0.50)` 1.2px | 2px | `4,4` |  | SANDBOX | 44 / 60 |
| 儲存 | 216×64 | `rgba(31,32,34,0.05)` | `#45474a` 1px | 2px |  |  | STORE | 36 / 52 |

y 從節點上緣量起，文字水平置中。角標在節點內左上 8px 處，高 12px。寬度可依內容調整，同一欄保持一致。

## 連線

| 顏色 | 線寬 | 虛線 | 標本中的數量 |
| --- | --- | --- | --- |
| `#205c40` | 1.2px |  | 4× |
| `#45474a` | 1px | `4,3` | 4× |
| `#b83614` | 1.4px |  | 3× |
| `#45474a` | 1.2px |  | 2× |

各顏色代表什麼，見文末圖例。箭頭用與線同色的 marker。

## 字體

- 頁面標題: 'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif; clamp(1.5rem, 2.4vw + 0.75rem, 2rem); weight 500; letter-spacing -0.02em
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| 字族 | 字級 | 字重 | 字距 | 顏色 | 用在 |
| --- | --- | --- | --- | --- | --- |
| sans | 12px | 600 |  | `#1f2022` | hare chat / tui, Envoy Gateway, RPC 與驗證閘道 |
| sans | 12px | 500 |  | `#45474a` | 核心決策, 隔離沙箱, 內部服務 |
| mono | 9px | 400 |  | `#45474a` | cli/ · tui/ · rpc, TLS :443 · IP list, core/ · protocol/ · WsGate |
| mono | 8px | 400 | 0.06em | `#205c40` `#55575a` `#b83614` `#45474a` | WSS :443, TCP :7437, WS :7438 |
| mono | 7px | 400 | 0.14em | `#55575a` `#1f2022` `#b83614` `#45474a` | CLIENT & INGRESS, HARE-CORE POD, CLI / TUI |

標本的英數小字為 7–9px，適合全寬顯示。圖會縮小（例如放進 README）時，請把所有字級一起放大到至少 11px。

## 圖框外的裝飾（CSS）

```css
.braun-head { display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid rgba(31,32,34,0.18); padding-bottom: 0.9rem; margin-bottom: 1.25rem; }
.braun-head h1 { margin-bottom: 0; }
.braun-dots { display: flex; align-items: center; gap: 7px; }
.braun-dots span { width: 9px; height: 9px; border-radius: 50%; display: block; }
.braun-dots .b1 { background: #b83614; }
.braun-dots .b2 { background: #205c40; }
.braun-dots .b3 { background: #1f2022; }
```

## 可直接貼用的 SVG 定義

```svg
<defs>
  <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#45474a"/>
  </marker>
  <marker id="arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#b83614"/>
  </marker>
  <marker id="arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#205c40"/>
  </marker>
</defs>
```

## 底牆、分區與分區標籤

分區框比內容大：左右各 12px、上方 40px（含標籤）、下方至少 28px。

```svg
<rect width="100%" height="100%" fill="#e8e7e2"/>
<line x1="40" y1="16" x2="40" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="60" y1="16" x2="60" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="80" y1="16" x2="80" y2="24" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="100" y1="16" x2="100" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="120" y1="16" x2="120" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="140" y1="16" x2="140" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="160" y1="16" x2="160" y2="24" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="180" y1="16" x2="180" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="200" y1="16" x2="200" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="220" y1="16" x2="220" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="240" y1="16" x2="240" y2="24" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="260" y1="16" x2="260" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="280" y1="16" x2="280" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="300" y1="16" x2="300" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="320" y1="16" x2="320" y2="24" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="340" y1="16" x2="340" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="360" y1="16" x2="360" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="380" y1="16" x2="380" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="400" y1="16" x2="400" y2="24" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="420" y1="16" x2="420" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="440" y1="16" x2="440" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="460" y1="16" x2="460" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="480" y1="16" x2="480" y2="24" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="500" y1="16" x2="500" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="520" y1="16" x2="520" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="540" y1="16" x2="540" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="560" y1="16" x2="560" y2="24" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="580" y1="16" x2="580" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="600" y1="16" x2="600" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="620" y1="16" x2="620" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="640" y1="16" x2="640" y2="24" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="660" y1="16" x2="660" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="680" y1="16" x2="680" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="700" y1="16" x2="700" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="720" y1="16" x2="720" y2="24" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="740" y1="16" x2="740" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="760" y1="16" x2="760" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="780" y1="16" x2="780" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="800" y1="16" x2="800" y2="24" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="820" y1="16" x2="820" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="840" y1="16" x2="840" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="860" y1="16" x2="860" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="880" y1="16" x2="880" y2="24" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="900" y1="16" x2="900" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<line x1="920" y1="16" x2="920" y2="20" stroke="rgba(31,32,34,0.25)" stroke-width="0.8"/>
<rect x="40" y="92" width="176" height="332" rx="2" fill="rgba(31,32,34,0.02)" stroke="rgba(31,32,34,0.10)" stroke-width="0.8"/>
<rect x="80" y="96" width="96" height="12" rx="2" fill="#e8e7e2"/>
<text x="128" y="105" fill="#55575a" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.14em">CLIENT &amp; INGRESS</text>
```

## 節錄：一般節點、核心連線與主焦點

```svg
<line x1="432" y1="204" x2="432" y2="268" stroke="#b83614" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<line x1="532" y1="320" x2="704" y2="320" stroke="#b83614" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<rect x="440" y="228" width="60" height="12" rx="2" fill="#e8e7e2"/>
<text x="470" y="237" fill="#b83614" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">JSON-RPC</text>
<rect x="332" y="132" width="200" height="72" rx="2" fill="#e8e7e2"/>
<rect x="332" y="132" width="200" height="72" rx="2" fill="#f6f6f3" stroke="#1f2022" stroke-width="1"/>
<rect x="340" y="140" width="44" height="12" rx="2" fill="transparent" stroke="rgba(31,32,34,0.40)" stroke-width="0.8"/>
<text x="362" y="149" fill="#1f2022" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">GATEWAY</text>
<text x="432" y="172" fill="#1f2022" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">RPC 與驗證閘道</text>
<text x="432" y="188" fill="#45474a" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">core/ · protocol/ · WsGate</text>
<rect x="332" y="268" width="200" height="96" rx="2" fill="#e8e7e2"/>
<rect x="332" y="268" width="200" height="96" rx="2" fill="rgba(184,54,20,0.08)" stroke="#b83614" stroke-width="1.2"/>
<rect x="340" y="276" width="32" height="12" rx="2" fill="transparent" stroke="rgba(184,54,20,0.50)" stroke-width="0.8"/>
<text x="356" y="285" fill="#b83614" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">CORE</text>
<text x="432" y="316" fill="#1f2022" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">Agent 與權限引擎</text>
<text x="432" y="336" fill="#45474a" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">agent/ · policy · sandbox/mgr</text>
```

## 節錄：流程圖的起點、判斷與重點步驟

```svg
<g transform="translate(210 70)">
<g>
  <path d="M 110,88 L 110,134" fill="none" stroke="#205c40" stroke-width="1.1" marker-end="url(#arrow-link)"/>
  <path d="M 110,206 L 110,272" fill="none" stroke="#205c40" stroke-width="1.1" marker-end="url(#arrow-link)"/>
</g>
<rect x="94.1" y="233" width="31.79" height="18" rx="2" fill="#e8e7e2"/><text x="110" y="246" fill="#205c40" font-size="11" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">yes</text>
<g>
  <rect x="44" y="36" width="132" height="52" rx="26" fill="#e8e7e2"/>
  <rect x="44" y="36" width="132" height="52" rx="26" fill="#dddcd6" stroke="#45474a" stroke-width="1.05"/>
  <text x="110" y="66" fill="#1f2022" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">Start</text>
</g>
<g>
  <polygon points="110,134 184,170 110,206 36,170" fill="#e8e7e2"/>
  <polygon points="110,134 184,170 110,206 36,170" fill="#f6f6f3" stroke="#1f2022" stroke-width="1.1"/>
  <text x="110" y="174" fill="#1f2022" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">In stock?</text>
</g>
<g>
  <rect x="44" y="272" width="132" height="52" rx="8" fill="#e8e7e2"/>
  <rect x="44" y="272" width="132" height="52" rx="8" fill="#e4d7cf" stroke="#b83614" stroke-width="1.3"/>
  <text x="110" y="302" fill="#1f2022" font-size="13" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif" text-anchor="middle">Ship it</text>
</g>
</g>
```

## 圖例

```svg
<line x1="40" y1="524" x2="920" y2="524" stroke="rgba(31,32,34,0.12)" stroke-width="0.8"/>
<text x="40" y="540" fill="#45474a" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" letter-spacing="0.18em">LEGEND</text>
<rect x="40" y="556" width="16" height="12" rx="2" fill="rgba(184,54,20,0.08)" stroke="#b83614" stroke-width="1"/>
<text x="64" y="566" fill="#45474a" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">核心決策</text>
<rect x="128" y="556" width="16" height="12" rx="2" fill="rgba(184,54,20,0.05)" stroke="rgba(184,54,20,0.50)" stroke-width="1" stroke-dasharray="3,2"/>
<text x="152" y="566" fill="#45474a" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">隔離沙箱</text>
<rect x="216" y="556" width="16" height="12" rx="2" fill="#f6f6f3" stroke="#1f2022" stroke-width="1"/>
<text x="240" y="566" fill="#45474a" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">內部服務</text>
<rect x="304" y="556" width="16" height="12" rx="2" fill="rgba(31,32,34,0.05)" stroke="#45474a" stroke-width="1"/>
<text x="328" y="566" fill="#45474a" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">儲存</text>
<rect x="368" y="556" width="16" height="12" rx="2" fill="rgba(31,32,34,0.03)" stroke="rgba(31,32,34,0.30)" stroke-width="1"/>
<text x="392" y="566" fill="#45474a" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">外部系統</text>
<line x1="456" y1="562" x2="484" y2="562" stroke="#b83614" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<text x="492" y="566" fill="#45474a" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">核心路徑</text>
<line x1="560" y1="562" x2="588" y2="562" stroke="#205c40" stroke-width="1.2" marker-end="url(#arrow-link)"/>
<text x="596" y="566" fill="#45474a" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">遠端 API</text>
<line x1="668" y1="562" x2="696" y2="562" stroke="#45474a" stroke-width="1.2" marker-end="url(#arrow)"/>
<text x="704" y="566" fill="#45474a" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">內部寫入</text>
<line x1="772" y1="562" x2="800" y2="562" stroke="#45474a" stroke-width="1" stroke-dasharray="4,3" marker-end="url(#arrow)"/>
<text x="808" y="566" fill="#45474a" font-size="12" font-weight="500" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif">本機／選用</text>
```
