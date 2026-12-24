# 編輯部深炭紙（深）（Default Editorial · Dark Preset）

石板藍底搭配柔白襯線標題與暖亮橘強調色，低刺眼且富有質感。

照這份規格畫圖時：保留使用者的內容，只套用這裡的外觀。所有數值都量自官方標本。

- 靈感: 深夜書房精裝出版風
- 適合: 深色部落格、演講投影片
- 明暗: dark
- 官方標本: https://seafoamhare.github.io/diagram-style-gallery/specimens/default-dark/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/default-dark/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/default-dark/sequence.html

## 視覺工藝

石板藍底 #2d3142、淺灰白 #f5f5f5、亮橘強調色 #f08a59 與襯線標題。

## 色彩

| 名稱 | Hex |
| --- | --- |
| 石板藍 | `#2d3142` |
| 石板卡 | `#393e53` |
| 淺灰白 | `#f5f5f5` |
| 亮橘 | `#f08a59` |
| 天藍 | `#739fdf` |

```css
:root {
  --color-paper: #2d3142;
  --color-ink: #f5f5f5;
  --color-muted: #bfc0c0;
  --color-accent: #f08a59;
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
| 主焦點（全圖唯一） | 200×96 | `rgba(240,138,89,0.10)` | `#f08a59` 1.2px | 6px |  |  |
| 一般服務 | 200×72 | `#393e53` | `#f5f5f5` 1px | 6px |  |  |
| 使用者／輸入端 | 152×72 | `rgba(191,192,192,0.10)` | `#949eb2` 1px | 6px |  |  |
| 外部系統 | 216×64 | `rgba(245,245,245,0.03)` | `rgba(245,245,245,0.30)` 1px | 6px |  |  |
| 選用元件 | 216×64 | `rgba(245,245,245,0.04)` | `rgba(245,245,245,0.20)` 1px | 6px | `4,3` |  |
| 隔離沙箱 | 216×80 | `rgba(240,138,89,0.08)` | `rgba(240,138,89,0.50)` 1.2px | 6px | `4,4` |  |
| 儲存 | 216×64 | `rgba(245,245,245,0.05)` | `#bfc0c0` 1px | 6px |  |  |

## 連線

| 顏色 | 線寬 | 虛線 | 標本中的數量 |
| --- | --- | --- | --- |
| `#739fdf` | 1.2px |  | 4× |
| `#bfc0c0` | 1px | `4,3` | 4× |
| `#f08a59` | 1.4px |  | 3× |
| `#bfc0c0` | 1.2px |  | 2× |

## 字體

- 頁面標題: var(--font-serif); clamp(1.5rem, 2.4vw + 0.75rem, 2rem); weight 400; letter-spacing -0.02em
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| 字族 | 字級 | 字重 | 字距 | 顏色 | 用在 |
| --- | --- | --- | --- | --- | --- |
| sans | 12px | 600 |  | `#f5f5f5` | hare chat / tui, Envoy Gateway, RPC 與驗證閘道 |
| sans | 12px | 500 |  | `#bfc0c0` | 核心決策, 隔離沙箱, 內部服務 |
| mono | 9px | 400 |  | `#bfc0c0` | cli/ · tui/ · rpc, TLS :443 · IP list, core/ · protocol/ · WsGate |
| mono | 8px | 400 | 0.06em | `#739fdf` `#949eb2` `#f08a59` `#bfc0c0` | WSS :443, TCP :7437, WS :7438 |
| mono | 7px | 400 | 0.14em | `#949eb2` `#f5f5f5` `#f08a59` `#bfc0c0` | CLIENT & INGRESS, HARE-CORE POD, CLI / TUI |

標本的英數小字為 7–9px，適合全寬顯示。圖會縮小（例如放進 README）時，請把所有字級一起放大到至少 11px。

## 可直接貼用的 SVG 定義

```svg
<defs>
  <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#bfc0c0"/>
  </marker>
  <marker id="arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#f08a59"/>
  </marker>
  <marker id="arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#739fdf"/>
  </marker>
</defs>
```

## 底牆與分區

```svg
<rect width="100%" height="100%" fill="#2d3142"/>
<rect x="40" y="92" width="176" height="332" rx="8" fill="rgba(245,245,245,0.04)" stroke="rgba(245,245,245,0.10)" stroke-width="0.8"/>
```

## 節錄：一般節點、核心連線與主焦點

```svg
<line x1="432" y1="204" x2="432" y2="268" stroke="#f08a59" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<line x1="532" y1="320" x2="704" y2="320" stroke="#f08a59" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<rect x="440" y="228" width="60" height="12" rx="2" fill="#2d3142"/>
<text x="470" y="237" fill="#f08a59" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">JSON-RPC</text>
<rect x="332" y="132" width="200" height="72" rx="6" fill="#2d3142"/>
<rect x="332" y="132" width="200" height="72" rx="6" fill="#393e53" stroke="#f5f5f5" stroke-width="1"/>
<rect x="340" y="140" width="44" height="12" rx="2" fill="transparent" stroke="rgba(245,245,245,0.40)" stroke-width="0.8"/>
<text x="362" y="149" fill="#f5f5f5" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">GATEWAY</text>
<text x="432" y="172" fill="#f5f5f5" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">RPC 與驗證閘道</text>
<text x="432" y="188" fill="#bfc0c0" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">core/ · protocol/ · WsGate</text>
<rect x="332" y="268" width="200" height="96" rx="6" fill="#2d3142"/>
<rect x="332" y="268" width="200" height="96" rx="6" fill="rgba(240,138,89,0.10)" stroke="#f08a59" stroke-width="1.2"/>
<rect x="340" y="276" width="32" height="12" rx="2" fill="transparent" stroke="rgba(240,138,89,0.50)" stroke-width="0.8"/>
<text x="356" y="285" fill="#f08a59" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">CORE</text>
<text x="432" y="316" fill="#f5f5f5" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">Agent 與權限引擎</text>
<text x="432" y="336" fill="#bfc0c0" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">agent/ · policy · sandbox/mgr</text>
```
