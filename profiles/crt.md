# CRT 螢光示波器（Oscilloscope · P31 Phosphor Glass）

圓角螢幕邊框、48px 刻度格線與細掃描線，全面等寬字體搭配亮綠磷光與琥珀色觸發告警。

照這份規格畫圖時：保留使用者的內容，只套用這裡的外觀。所有數值都量自官方標本。

- 靈感: 實驗室 P31 綠磷光體陰極射線示波器
- 適合: 資安、監控、低階系統、Retro 開發者簡報
- 明暗: dark
- 官方標本: https://seafoamhare.github.io/diagram-style-gallery/specimens/crt/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/crt/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/crt/sequence.html

## 視覺工藝

深綠螢幕 #0a130e 疊加 48px 刻度格線與水平掃描線，全面等寬字體，P31 磷光綠 #86f5ac 配琥珀金 #f2b83e 焦點。

## 色彩

| 名稱 | Hex |
| --- | --- |
| 磷光黑 | `#0a130e` |
| 深綠屏 | `#102018` |
| P31綠 | `#86f5ac` |
| 觸發琥珀 | `#f2b83e` |
| 青綠線 | `#5ce0cf` |

```css
:root {
  --color-paper: #0a130e;
  --color-ink: #86f5ac;
  --color-muted: #52cf82;
  --color-accent: #f2b83e;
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
| 主焦點（全圖唯一） | 200×96 | `rgba(242,184,62,0.12)` | `#f2b83e` 1.2px | 6px |  |  |
| 一般服務 | 200×72 | `#102018` | `#86f5ac` 1px | 6px |  |  |
| 使用者／輸入端 | 152×72 | `rgba(82,207,130,0.10)` | `#4bb875` 1px | 6px |  |  |
| 外部系統 | 216×64 | `rgba(134,245,172,0.03)` | `rgba(134,245,172,0.30)` 1px | 6px |  |  |
| 選用元件 | 216×64 | `rgba(134,245,172,0.04)` | `rgba(134,245,172,0.20)` 1px | 6px | `4,3` |  |
| 隔離沙箱 | 216×80 | `rgba(242,184,62,0.09)` | `rgba(242,184,62,0.50)` 1.2px | 6px | `4,4` |  |
| 儲存 | 216×64 | `rgba(134,245,172,0.05)` | `#52cf82` 1px | 6px |  |  |

## 連線

| 顏色 | 線寬 | 虛線 | 標本中的數量 |
| --- | --- | --- | --- |
| `#5ce0cf` | 1.2px |  | 4× |
| `#52cf82` | 1px | `4,3` | 4× |
| `#f2b83e` | 1.4px |  | 3× |
| `#52cf82` | 1.2px |  | 2× |

## 字體

- 頁面標題: 'Geist Mono', 'Noto Sans TC', 'PingFang TC', ui-monospace, monospace; clamp(1.5rem, 2.4vw + 0.75rem, 2rem); weight 600; letter-spacing -0.02em
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| 字族 | 字級 | 字重 | 字距 | 顏色 | 用在 |
| --- | --- | --- | --- | --- | --- |
| mono | 12px | 600 |  | `#86f5ac` | hare chat / tui, Envoy Gateway, RPC 與驗證閘道 |
| mono | 12px | 500 |  | `#52cf82` | 核心決策, 隔離沙箱, 內部服務 |
| mono | 9px | 400 |  | `#52cf82` | cli/ · tui/ · rpc, TLS :443 · IP list, core/ · protocol/ · WsGate |
| mono | 8px | 400 | 0.06em | `#5ce0cf` `#4bb875` `#f2b83e` `#52cf82` | WSS :443, TCP :7437, WS :7438 |
| mono | 7px | 400 | 0.14em | `#4bb875` `#86f5ac` `#f2b83e` `#52cf82` | CLIENT & INGRESS, HARE-CORE POD, CLI / TUI |

標本的英數小字為 7–9px，適合全寬顯示。圖會縮小（例如放進 README）時，請把所有字級一起放大到至少 11px。

## 可直接貼用的 SVG 定義

```svg
<defs>
  <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#52cf82"/>
  </marker>
  <marker id="arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#f2b83e"/>
  </marker>
  <marker id="arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#5ce0cf"/>
  </marker>
  <pattern id="graticule" width="48" height="48" patternUnits="userSpaceOnUse">
    <path d="M 48 0 L 0 0 0 48" fill="none" stroke="rgba(134,245,172,0.08)" stroke-width="0.6"/>
  </pattern>
  <pattern id="scanlines" width="4" height="4" patternUnits="userSpaceOnUse">
    <rect width="4" height="2" fill="rgba(0,0,0,0.22)"/>
  </pattern>
</defs>
```

## 底牆與分區

```svg
<rect width="100%" height="100%" fill="#0a130e"/>
<rect width="100%" height="100%" fill="url(#graticule)"/>
<rect width="100%" height="100%" fill="url(#scanlines)"/>
<rect x="40" y="92" width="176" height="332" rx="8" fill="rgba(134,245,172,0.04)" stroke="rgba(134,245,172,0.10)" stroke-width="0.8"/>
```

## 節錄：一般節點、核心連線與主焦點

```svg
<line x1="432" y1="204" x2="432" y2="268" stroke="#f2b83e" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<line x1="532" y1="320" x2="704" y2="320" stroke="#f2b83e" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<rect x="440" y="228" width="60" height="12" rx="2" fill="#0a130e"/>
<text x="470" y="237" fill="#f2b83e" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">JSON-RPC</text>
<rect x="332" y="132" width="200" height="72" rx="6" fill="#0a130e"/>
<rect x="332" y="132" width="200" height="72" rx="6" fill="#102018" stroke="#86f5ac" stroke-width="1"/>
<rect x="340" y="140" width="44" height="12" rx="2" fill="transparent" stroke="rgba(134,245,172,0.40)" stroke-width="0.8"/>
<text x="362" y="149" fill="#86f5ac" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">GATEWAY</text>
<text x="432" y="172" fill="#86f5ac" font-size="12" font-weight="600" font-family="'Geist Mono', 'Noto Sans TC', 'PingFang TC', ui-monospace, monospace" text-anchor="middle">RPC 與驗證閘道</text>
<text x="432" y="188" fill="#52cf82" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">core/ · protocol/ · WsGate</text>
<rect x="332" y="268" width="200" height="96" rx="6" fill="#0a130e"/>
<rect x="332" y="268" width="200" height="96" rx="6" fill="rgba(242,184,62,0.12)" stroke="#f2b83e" stroke-width="1.2"/>
<rect x="340" y="276" width="32" height="12" rx="2" fill="transparent" stroke="rgba(242,184,62,0.50)" stroke-width="0.8"/>
<text x="356" y="285" fill="#f2b83e" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">CORE</text>
<text x="432" y="316" fill="#86f5ac" font-size="12" font-weight="600" font-family="'Geist Mono', 'Noto Sans TC', 'PingFang TC', ui-monospace, monospace" text-anchor="middle">Agent 與權限引擎</text>
<text x="432" y="336" fill="#52cf82" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">agent/ · policy · sandbox/mgr</text>
```
