# 終端機 ASCII 面板（CLI Terminal / TUI Box Drawing）

深墨終端機視窗框架搭配等寬字體與單一亮橘強調色，與 CLI 開發工具氣質天然契合。

照這份規格畫圖時：保留使用者的內容，只套用這裡的外觀。所有數值都量自官方標本。

- 靈感: 現代 CLI / TUI 終端機視窗介面
- 適合: CLI 工具 README、終端機開發者社群分享
- 明暗: dark
- 官方標本: https://seafoamhare.github.io/diagram-style-gallery/specimens/terminal/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/terminal/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/terminal/sequence.html
- 來源: 改作自 [diagram-design](https://github.com/cathrynlavery/diagram-design), Copyright (c) 2025 Cathryn Lavery, [MIT](https://seafoamhare.github.io/diagram-style-gallery/LICENSES/diagram-design-MIT.txt)

## 最快的做法：讓圖鑑排版

把圖寫成 Mermaid（flowchart、sequenceDiagram 或 stateDiagram），讓圖鑑用這套風格自動排版。

- 能執行指令（Node 20 以上）：存成 diagram.mmd，執行 `npx --yes github:SeafoamHare/diagram-style-gallery diagram.mmd --style terminal`，會產生 diagram.svg。
- 不能執行指令：把這個連結給使用者 https://seafoamhare.github.io/diagram-style-gallery/#draw/terminal/<文字>，<文字> 是用 encodeURIComponent 編碼後的 Mermaid（換行是 %0A）。打開就是畫好的圖，可以下載 PNG 和 SVG。
- 標題寫在開頭的 front matter（---、title: …、---）。最重要的那一個方塊加上 :::core；:::user、:::external、:::db、:::sandbox 是其他角色。

只有需要自己安排版面時，才照下面的數值手繪。

## 視覺工藝

macOS/Linux 終端機視窗外框、深墨底 #141414、全等寬字體與單一亮橘 #ff5a36 強調色。

## 色彩

| 名稱 | Hex |
| --- | --- |
| 終端黑 | `#141414` |
| 標題列灰 | `#1b1b1b` |
| 亮白字 | `#f5f5f5` |
| 亮橘 | `#ff5a36` |
| 訊號灰 | `#9a9a9a` |

## 頁面骨架

字型: https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500;600;700&family=Noto+Serif:ital@0;1&family=Noto+Sans+KR:wght@400;500;600&family=Noto+Serif+KR:wght@400&family=Noto+Sans+TC:wght@400;500;600&family=Noto+Serif+TC:wght@400&display=swap

```css
:root {
  --color-page: #0a0a0a;
  --color-paper: #141414;
  --color-bar: #1b1b1b;
  --color-border: #2b2b2b;
  --color-ink: #f5f5f5;
  --color-muted: #9a9a9a;
  --color-soft: #5c5c5c;
  --color-accent: #ff5a36;
  --color-accent-tint: rgba(255,90,54,0.12);
  --font-mono: 'Geist Mono', 'Noto Sans TC', 'PingFang TC', ui-monospace, monospace;
}
body { font-family: var(--font-mono); background: var(--color-page); min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 2.5rem 2rem; }
.frame { padding: 2rem 2.25rem 2.25rem; }
h1 { font-family: var(--font-mono); font-size: clamp(1.35rem, 2vw + 0.7rem, 1.85rem); font-weight: 700; letter-spacing: -0.01em; line-height: 1.25; color: var(--color-ink); margin-bottom: 1.25rem; }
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
| 主焦點（全圖唯一） | 200×96 | `rgba(255,90,54,0.12)` | `#ff5a36` 1.2px | 6px |  |  | CORE | 48 / 68 |
| 一般服務 | 200×72 | `#1b1b1b` | `#f5f5f5` 1px | 6px |  |  | GATEWAY | 40 / 56 |
| 使用者／輸入端 | 152×72 | `rgba(154,154,154,0.10)` | `#9a9a9a` 1px | 6px |  |  | CLI / TUI | 40 / 56 |
| 外部系統 | 216×64 | `rgba(245,245,245,0.03)` | `rgba(245,245,245,0.30)` 1px | 6px |  |  | EXT | 36 / 52 |
| 選用元件 | 216×64 | `rgba(245,245,245,0.03)` | `rgba(245,245,245,0.20)` 1px | 6px | `4,3` |  | OPT | 36 / 52 |
| 隔離沙箱 | 216×80 | `rgba(255,90,54,0.08)` | `rgba(255,90,54,0.50)` 1.2px | 6px | `4,4` |  | SANDBOX | 44 / 60 |
| 儲存 | 216×64 | `rgba(245,245,245,0.05)` | `#9a9a9a` 1px | 6px |  |  | STORE | 36 / 52 |

y 從節點上緣量起，文字水平置中。角標在節點內左上 8px 處，高 12px。寬度可依內容調整，同一欄保持一致。

## 連線

| 顏色 | 線寬 | 虛線 | 標本中的數量 |
| --- | --- | --- | --- |
| `#f5f5f5` | 1.2px |  | 4× |
| `#9a9a9a` | 1px | `4,3` | 4× |
| `#ff5a36` | 1.4px |  | 3× |
| `#9a9a9a` | 1.2px |  | 2× |

各顏色代表什麼，見文末圖例。箭頭用與線同色的 marker。

## 字體

- 頁面標題: var(--font-mono); clamp(1.35rem, 2vw + 0.7rem, 1.85rem); weight 700; letter-spacing -0.01em
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| 字族 | 字級 | 字重 | 字距 | 顏色 | 用在 |
| --- | --- | --- | --- | --- | --- |
| mono | 12px | 600 |  | `#f5f5f5` | hare chat / tui, Envoy Gateway, RPC 與驗證閘道 |
| mono | 12px | 500 |  | `#9a9a9a` | 核心決策, 隔離沙箱, 內部服務 |
| mono | 9px | 400 |  | `#9a9a9a` | cli/ · tui/ · rpc, TLS :443 · IP list, core/ · protocol/ · WsGate |
| mono | 8px | 400 | 0.06em | `#f5f5f5` `#9a9a9a` `#ff5a36` | WSS :443, TCP :7437, WS :7438 |
| mono | 7px | 400 | 0.14em | `#9a9a9a` `#f5f5f5` `#ff5a36` | CLIENT & INGRESS, HARE-CORE POD, CLI / TUI |

標本的英數小字為 7–9px，適合全寬顯示。圖會縮小（例如放進 README）時，請把所有字級一起放大到至少 11px。

## 圖框外的裝飾（CSS）

```css
.terminal { width: 100%; max-width: 1200px; background: var(--color-paper); border: 1px solid var(--color-border); border-radius: 12px; overflow: hidden; }
.titlebar { display: flex; align-items: center; gap: 8px; padding: 12px 16px; background: var(--color-bar); border-bottom: 1px solid var(--color-border); }
.dot { width: 10px; height: 10px; border-radius: 50%; background: var(--color-soft); }
.dot.accent { background: var(--color-accent); }
.titlebar-name { flex: 1; text-align: center; color: var(--color-muted); font-size: 0.72rem; font-weight: 500; letter-spacing: 0.04em; margin-right: 46px; }
.prompt { display: flex; gap: 0.6em; margin-bottom: 0.85rem; color: var(--color-muted); font-size: 0.8rem; font-weight: 500; }
.prompt .sign { color: var(--color-accent); }
```

## 可直接貼用的 SVG 定義

```svg
<defs>
    <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r="0.9" fill="rgba(255,255,255,0.07)"/>
    </pattern>
    <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
      <polygon points="0 0, 8 3, 0 6" fill="#9a9a9a"/>
    </marker>
    <marker id="arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
      <polygon points="0 0, 8 3, 0 6" fill="#ff5a36"/>
    </marker>
    <marker id="arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
      <polygon points="0 0, 8 3, 0 6" fill="#f5f5f5"/>
    </marker>
  </defs>
```

## 底牆、分區與分區標籤

分區框比內容大：左右各 12px、上方 40px（含標籤）、下方至少 28px。

```svg
<rect width="100%" height="100%" fill="#141414"/>
<rect width="100%" height="100%" fill="url(#dots)" opacity="0.7"/>
<rect x="40" y="92" width="176" height="332" rx="8" fill="rgba(245,245,245,0.03)" stroke="rgba(245,245,245,0.10)" stroke-width="0.8"/>
<rect x="80" y="96" width="96" height="12" rx="2" fill="#141414"/>
<text x="128" y="105" fill="#9a9a9a" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.14em">CLIENT &amp; INGRESS</text>
```

## 節錄：一般節點、核心連線與主焦點

```svg
<line x1="432" y1="204" x2="432" y2="268" stroke="#ff5a36" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<line x1="532" y1="320" x2="704" y2="320" stroke="#ff5a36" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<rect x="440" y="228" width="60" height="12" rx="2" fill="#141414"/>
<text x="470" y="237" fill="#ff5a36" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">JSON-RPC</text>
<rect x="332" y="132" width="200" height="72" rx="6" fill="#141414"/>
<rect x="332" y="132" width="200" height="72" rx="6" fill="#1b1b1b" stroke="#f5f5f5" stroke-width="1"/>
<rect x="340" y="140" width="44" height="12" rx="2" fill="transparent" stroke="rgba(245,245,245,0.40)" stroke-width="0.8"/>
<text x="362" y="149" fill="#f5f5f5" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">GATEWAY</text>
<text x="432" y="172" fill="#f5f5f5" font-size="12" font-weight="600" font-family="'Geist Mono', 'Noto Sans TC', 'PingFang TC', ui-monospace, monospace" text-anchor="middle">RPC 與驗證閘道</text>
<text x="432" y="188" fill="#9a9a9a" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">core/ · protocol/ · WsGate</text>
<rect x="332" y="268" width="200" height="96" rx="6" fill="#141414"/>
<rect x="332" y="268" width="200" height="96" rx="6" fill="rgba(255,90,54,0.12)" stroke="#ff5a36" stroke-width="1.2"/>
<rect x="340" y="276" width="32" height="12" rx="2" fill="transparent" stroke="rgba(255,90,54,0.50)" stroke-width="0.8"/>
<text x="356" y="285" fill="#ff5a36" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">CORE</text>
<text x="432" y="316" fill="#f5f5f5" font-size="12" font-weight="600" font-family="'Geist Mono', 'Noto Sans TC', 'PingFang TC', ui-monospace, monospace" text-anchor="middle">Agent 與權限引擎</text>
<text x="432" y="336" fill="#9a9a9a" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">agent/ · policy · sandbox/mgr</text>
```

## 節錄：流程圖的起點、判斷與重點步驟

```svg
<g transform="translate(210 48)">
<g>
  <path d="M 110,88 L 110,134" fill="none" stroke="#c8c8c8" stroke-width="1.1" marker-end="url(#arrow-link)"/>
  <path d="M 110,206 L 110,272" fill="none" stroke="#c8c8c8" stroke-width="1.1" marker-end="url(#arrow-link)"/>
</g>
<rect x="94.1" y="233" width="31.79" height="18" rx="2" fill="#141414"/><text x="110" y="246" fill="#c8c8c8" font-size="11" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">yes</text>
<g>
  <rect x="44" y="36" width="132" height="52" rx="26" fill="#141414"/>
  <rect x="44" y="36" width="132" height="52" rx="26" fill="#141414" stroke="#9a9a9a" stroke-width="1.05"/>
  <text x="110" y="66" fill="#f5f5f5" font-size="13" font-weight="600" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">Start</text>
</g>
<g>
  <polygon points="110,134 184,170 110,206 36,170" fill="#141414"/>
  <polygon points="110,134 184,170 110,206 36,170" fill="#1b1b1b" stroke="#f5f5f5" stroke-width="1.1"/>
  <text x="110" y="174" fill="#f5f5f5" font-size="13" font-weight="600" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">In stock?</text>
</g>
<g>
  <rect x="44" y="272" width="132" height="52" rx="4" fill="#141414"/>
  <rect x="44" y="272" width="132" height="52" rx="4" fill="#2d1a15" stroke="#ff5a36" stroke-width="1.3"/>
  <text x="110" y="302" fill="#f5f5f5" font-size="13" font-weight="600" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">Ship it</text>
</g>
</g>
```

## 圖例

```svg
<line x1="40" y1="524" x2="920" y2="524" stroke="rgba(245,245,245,0.12)" stroke-width="0.8"/>
<text x="40" y="540" fill="#9a9a9a" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" letter-spacing="0.18em">LEGEND</text>
<rect x="40" y="556" width="16" height="12" rx="2" fill="rgba(255,90,54,0.12)" stroke="#ff5a36" stroke-width="1"/>
<text x="64" y="566" fill="#9a9a9a" font-size="12" font-weight="500" font-family="'Geist Mono', 'Noto Sans TC', 'PingFang TC', ui-monospace, monospace">核心決策</text>
<rect x="128" y="556" width="16" height="12" rx="2" fill="rgba(255,90,54,0.08)" stroke="rgba(255,90,54,0.50)" stroke-width="1" stroke-dasharray="3,2"/>
<text x="152" y="566" fill="#9a9a9a" font-size="12" font-weight="500" font-family="'Geist Mono', 'Noto Sans TC', 'PingFang TC', ui-monospace, monospace">隔離沙箱</text>
<rect x="216" y="556" width="16" height="12" rx="2" fill="#1b1b1b" stroke="#f5f5f5" stroke-width="1"/>
<text x="240" y="566" fill="#9a9a9a" font-size="12" font-weight="500" font-family="'Geist Mono', 'Noto Sans TC', 'PingFang TC', ui-monospace, monospace">內部服務</text>
<rect x="304" y="556" width="16" height="12" rx="2" fill="rgba(245,245,245,0.05)" stroke="#9a9a9a" stroke-width="1"/>
<text x="328" y="566" fill="#9a9a9a" font-size="12" font-weight="500" font-family="'Geist Mono', 'Noto Sans TC', 'PingFang TC', ui-monospace, monospace">儲存</text>
<rect x="368" y="556" width="16" height="12" rx="2" fill="rgba(245,245,245,0.03)" stroke="rgba(245,245,245,0.30)" stroke-width="1"/>
<text x="392" y="566" fill="#9a9a9a" font-size="12" font-weight="500" font-family="'Geist Mono', 'Noto Sans TC', 'PingFang TC', ui-monospace, monospace">外部系統</text>
<line x1="456" y1="562" x2="484" y2="562" stroke="#ff5a36" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<text x="492" y="566" fill="#9a9a9a" font-size="12" font-weight="500" font-family="'Geist Mono', 'Noto Sans TC', 'PingFang TC', ui-monospace, monospace">核心路徑</text>
<line x1="560" y1="562" x2="588" y2="562" stroke="#f5f5f5" stroke-width="1.2" marker-end="url(#arrow-link)"/>
<text x="596" y="566" fill="#9a9a9a" font-size="12" font-weight="500" font-family="'Geist Mono', 'Noto Sans TC', 'PingFang TC', ui-monospace, monospace">遠端 API</text>
<line x1="668" y1="562" x2="696" y2="562" stroke="#9a9a9a" stroke-width="1.2" marker-end="url(#arrow)"/>
<text x="704" y="566" fill="#9a9a9a" font-size="12" font-weight="500" font-family="'Geist Mono', 'Noto Sans TC', 'PingFang TC', ui-monospace, monospace">內部寫入</text>
<line x1="772" y1="562" x2="800" y2="562" stroke="#9a9a9a" stroke-width="1" stroke-dasharray="4,3" marker-end="url(#arrow)"/>
<text x="808" y="566" fill="#9a9a9a" font-size="12" font-weight="500" font-family="'Geist Mono', 'Noto Sans TC', 'PingFang TC', ui-monospace, monospace">本機／選用</text>
```
