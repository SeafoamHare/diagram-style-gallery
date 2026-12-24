# 滿版點陣工作紙（Full-Bleed Dot-Grid Notebook）

全視窗點陣方格背景搭配居中的細框圖表卡片，適合嵌入全寬網頁展示頁。

照這份規格畫圖時：保留使用者的內容，只套用這裡的外觀。所有數值都量自官方標本。

- 靈感: 滿版點陣工程筆記本 × 懸浮卡片排版
- 適合: 全螢幕簡報、獨立作品頁、設計工作坊筆記
- 明暗: light
- 官方標本: https://seafoamhare.github.io/diagram-style-gallery/specimens/full-dotted/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/full-dotted/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/full-dotted/sequence.html

## 視覺工藝

滿版 CSS 點陣格線背景承載懸浮白框圖表卡片，保留清晰留白與列印相容性。

## 色彩

| 名稱 | Hex |
| --- | --- |
| 點陣底 | `#f5f5f5` |
| 卡片白 | `#ffffff` |
| 石板墨 | `#2d3142` |
| 磚橘 | `#bf4520` |
| 連線藍 | `#2e5aa8` |

```css
:root {
  --color-paper: #f5f5f5;
  --color-paper-2: #ececec;
  --color-ink: #2d3142;
  --color-muted: #4f5d75;
  --color-soft: #5a6580;
  --color-rule: rgba(45,49,66,0.12);
  --color-accent: #bf4520;
  --color-link: #2e5aa8;
}
```

## 版面

- 畫布: `viewBox="0 0 960 600"`，外圍留白 40px，座標對齊 4px 網格
- 繪製順序：底牆 → 分區 → 連線 → 線上標籤 → 節點 → 圖例
- 連線一律正交，轉角用 8px 圓弧；同一側有多條線時錯開接點
- 線上標籤墊一塊與背景同色、高 12px 的矩形

## 節點

| 角色 | 尺寸 | 填色 | 外框 | 圓角 | 虛線 | 濾鏡 |
| --- | --- | --- | --- | --- | --- | --- |
| 主焦點（全圖唯一） | 200×96 | `rgba(191,69,32,0.08)` | `#bf4520` 1.2px | 6px |  |  |
| 一般服務 | 200×72 | `#ffffff` | `#2d3142` 1px | 6px |  |  |
| 使用者／輸入端 | 152×72 | `rgba(79,93,117,0.10)` | `#5a6580` 1px | 6px |  |  |
| 外部系統 | 216×64 | `rgba(45,49,66,0.03)` | `rgba(45,49,66,0.30)` 1px | 6px |  |  |
| 選用元件 | 216×64 | `rgba(45,49,66,0.02)` | `rgba(45,49,66,0.20)` 1px | 6px | `4,3` |  |
| 隔離沙箱 | 216×80 | `rgba(191,69,32,0.05)` | `rgba(191,69,32,0.50)` 1.2px | 6px | `4,4` |  |
| 儲存 | 216×64 | `rgba(45,49,66,0.05)` | `#4f5d75` 1px | 6px |  |  |

## 連線

| 顏色 | 線寬 | 虛線 | 標本中的數量 |
| --- | --- | --- | --- |
| `#2e5aa8` | 1.2px |  | 4× |
| `#4f5d75` | 1px | `4,3` | 4× |
| `#bf4520` | 1.4px |  | 3× |
| `#4f5d75` | 1.2px |  | 2× |

## 字體

- 頁面標題: var(--font-serif); clamp(1.65rem, 2.6vw + 0.8rem, 2.2rem); weight 400; letter-spacing -0.02em
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| 字族 | 字級 | 字重 | 字距 | 顏色 | 用在 |
| --- | --- | --- | --- | --- | --- |
| sans | 12px | 600 |  | `#2d3142` | hare chat / tui, Envoy Gateway, RPC 與驗證閘道 |
| sans | 12px | 500 |  | `#4f5d75` | 核心決策, 隔離沙箱, 內部服務 |
| mono | 9px | 400 |  | `#4f5d75` | cli/ · tui/ · rpc, TLS :443 · IP list, core/ · protocol/ · WsGate |
| mono | 8px | 400 | 0.06em | `#2e5aa8` `#5a6580` `#bf4520` `#4f5d75` | WSS :443, TCP :7437, WS :7438 |
| mono | 7px | 400 | 0.14em | `#5a6580` `#2d3142` `#bf4520` `#4f5d75` | CLIENT & INGRESS, HARE-CORE POD, CLI / TUI |

標本的英數小字為 7–9px，適合全寬顯示。圖會縮小（例如放進 README）時，請把所有字級一起放大到至少 11px。

## 圖框外的裝飾（CSS）

```css
.container { max-width: 1120px; margin: 0 auto; }
.header { margin-bottom: 1.75rem; }
.header-eyebrow { font-family: var(--font-mono); font-size: 0.66rem; font-weight: 500; letter-spacing: 0.18em; text-transform: uppercase; color: var(--color-muted); margin-bottom: 0.55rem; }
.subtitle { font-family: var(--font-sans); font-size: 0.95rem; line-height: 1.6; color: var(--color-muted); max-width: 68ch; }
```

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
  <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
    <circle cx="1" cy="1" r="0.9" fill="rgba(45,49,66,0.10)"/>
  </pattern>
</defs>
```

## 底牆與分區

```svg
<rect width="100%" height="100%" fill="#f5f5f5"/>
<rect width="100%" height="100%" fill="url(#dots)" opacity="0.6"/>
<rect x="40" y="92" width="176" height="332" rx="8" fill="rgba(45,49,66,0.02)" stroke="rgba(45,49,66,0.10)" stroke-width="0.8"/>
```

## 節錄：一般節點、核心連線與主焦點

```svg
<line x1="432" y1="204" x2="432" y2="268" stroke="#bf4520" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<line x1="532" y1="320" x2="704" y2="320" stroke="#bf4520" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<rect x="440" y="228" width="60" height="12" rx="2" fill="#f5f5f5"/>
<text x="470" y="237" fill="#bf4520" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">JSON-RPC</text>
<rect x="332" y="132" width="200" height="72" rx="6" fill="#f5f5f5"/>
<rect x="332" y="132" width="200" height="72" rx="6" fill="#ffffff" stroke="#2d3142" stroke-width="1"/>
<rect x="340" y="140" width="44" height="12" rx="2" fill="transparent" stroke="rgba(45,49,66,0.40)" stroke-width="0.8"/>
<text x="362" y="149" fill="#2d3142" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">GATEWAY</text>
<text x="432" y="172" fill="#2d3142" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">RPC 與驗證閘道</text>
<text x="432" y="188" fill="#4f5d75" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">core/ · protocol/ · WsGate</text>
<rect x="332" y="268" width="200" height="96" rx="6" fill="#f5f5f5"/>
<rect x="332" y="268" width="200" height="96" rx="6" fill="rgba(191,69,32,0.08)" stroke="#bf4520" stroke-width="1.2"/>
<rect x="340" y="276" width="32" height="12" rx="2" fill="transparent" stroke="rgba(191,69,32,0.50)" stroke-width="0.8"/>
<text x="356" y="285" fill="#bf4520" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">CORE</text>
<text x="432" y="316" fill="#2d3142" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">Agent 與權限引擎</text>
<text x="432" y="336" fill="#4f5d75" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">agent/ · policy · sandbox/mgr</text>
```
