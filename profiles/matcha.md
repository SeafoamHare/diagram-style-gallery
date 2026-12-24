# 抹茶綠 × 米白紙（Matcha Green & Warm Cream Paper）

柔和米白紙底配深抹茶綠與青松綠連線，閱讀久了最不疲勞的溫潤自然風格。

照這份規格畫圖時：保留使用者的內容，只套用這裡的外觀。所有數值都量自官方標本。

- 靈感: 京都抹茶茶室 × 溫暖手工棉紙
- 適合: 知識庫、個人筆記、輕鬆閱讀型技術文章
- 明暗: light
- 官方標本: https://seafoamhare.github.io/diagram-style-gallery/specimens/matcha/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/matcha/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/matcha/sequence.html

## 視覺工藝

米白紙底 #f6f4ec、墨松綠主字 #232d25、抹茶綠 #2f6b3e 焦點與青松綠 #2a614f 連線。

## 色彩

| 名稱 | Hex |
| --- | --- |
| 米白紙 | `#f6f4ec` |
| 純白 | `#ffffff` |
| 墨松綠 | `#232d25` |
| 抹茶綠 | `#2f6b3e` |
| 青松綠 | `#2a614f` |

```css
:root {
  --color-paper: #f6f4ec;
  --color-ink: #232d25;
  --color-muted: #445347;
  --color-accent: #2f6b3e;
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
| 主焦點（全圖唯一） | 200×96 | `rgba(47,107,62,0.08)` | `#2f6b3e` 1.2px | 6px |  |  |
| 一般服務 | 200×72 | `#ffffff` | `#232d25` 1px | 6px |  |  |
| 使用者／輸入端 | 152×72 | `rgba(68,83,71,0.10)` | `#506154` 1px | 6px |  |  |
| 外部系統 | 216×64 | `rgba(35,45,37,0.03)` | `rgba(35,45,37,0.30)` 1px | 6px |  |  |
| 選用元件 | 216×64 | `rgba(35,45,37,0.02)` | `rgba(35,45,37,0.20)` 1px | 6px | `4,3` |  |
| 隔離沙箱 | 216×80 | `rgba(47,107,62,0.05)` | `rgba(47,107,62,0.50)` 1.2px | 6px | `4,4` |  |
| 儲存 | 216×64 | `rgba(35,45,37,0.05)` | `#445347` 1px | 6px |  |  |

## 連線

| 顏色 | 線寬 | 虛線 | 標本中的數量 |
| --- | --- | --- | --- |
| `#2a614f` | 1.2px |  | 4× |
| `#445347` | 1px | `4,3` | 4× |
| `#2f6b3e` | 1.4px |  | 3× |
| `#445347` | 1.2px |  | 2× |

## 字體

- 頁面標題: var(--font-serif); clamp(1.5rem, 2.4vw + 0.75rem, 2rem); weight 400; letter-spacing -0.02em
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| 字族 | 字級 | 字重 | 字距 | 顏色 | 用在 |
| --- | --- | --- | --- | --- | --- |
| sans | 12px | 600 |  | `#232d25` | hare chat / tui, Envoy Gateway, RPC 與驗證閘道 |
| sans | 12px | 500 |  | `#445347` | 核心決策, 隔離沙箱, 內部服務 |
| mono | 9px | 400 |  | `#445347` | cli/ · tui/ · rpc, TLS :443 · IP list, core/ · protocol/ · WsGate |
| mono | 8px | 400 | 0.06em | `#2a614f` `#506154` `#2f6b3e` `#445347` | WSS :443, TCP :7437, WS :7438 |
| mono | 7px | 400 | 0.14em | `#506154` `#232d25` `#2f6b3e` `#445347` | CLIENT & INGRESS, HARE-CORE POD, CLI / TUI |

標本的英數小字為 7–9px，適合全寬顯示。圖會縮小（例如放進 README）時，請把所有字級一起放大到至少 11px。

## 可直接貼用的 SVG 定義

```svg
<defs>
  <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#445347"/>
  </marker>
  <marker id="arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#2f6b3e"/>
  </marker>
  <marker id="arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#2a614f"/>
  </marker>
</defs>
```

## 底牆與分區

```svg
<rect width="100%" height="100%" fill="#f6f4ec"/>
<rect x="40" y="92" width="176" height="332" rx="8" fill="rgba(35,45,37,0.02)" stroke="rgba(35,45,37,0.10)" stroke-width="0.8"/>
```

## 節錄：一般節點、核心連線與主焦點

```svg
<line x1="432" y1="204" x2="432" y2="268" stroke="#2f6b3e" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<line x1="532" y1="320" x2="704" y2="320" stroke="#2f6b3e" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<rect x="440" y="228" width="60" height="12" rx="2" fill="#f6f4ec"/>
<text x="470" y="237" fill="#2f6b3e" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">JSON-RPC</text>
<rect x="332" y="132" width="200" height="72" rx="6" fill="#f6f4ec"/>
<rect x="332" y="132" width="200" height="72" rx="6" fill="#ffffff" stroke="#232d25" stroke-width="1"/>
<rect x="340" y="140" width="44" height="12" rx="2" fill="transparent" stroke="rgba(35,45,37,0.40)" stroke-width="0.8"/>
<text x="362" y="149" fill="#232d25" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">GATEWAY</text>
<text x="432" y="172" fill="#232d25" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">RPC 與驗證閘道</text>
<text x="432" y="188" fill="#445347" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">core/ · protocol/ · WsGate</text>
<rect x="332" y="268" width="200" height="96" rx="6" fill="#f6f4ec"/>
<rect x="332" y="268" width="200" height="96" rx="6" fill="rgba(47,107,62,0.08)" stroke="#2f6b3e" stroke-width="1.2"/>
<rect x="340" y="276" width="32" height="12" rx="2" fill="transparent" stroke="rgba(47,107,62,0.50)" stroke-width="0.8"/>
<text x="356" y="285" fill="#2f6b3e" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">CORE</text>
<text x="432" y="316" fill="#232d25" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">Agent 與權限引擎</text>
<text x="432" y="336" fill="#445347" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">agent/ · policy · sandbox/mgr</text>
```
