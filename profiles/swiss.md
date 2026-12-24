# 瑞士國際主義地鐵圖（Swiss International · Transit System）

頂部 5px 重黑橫條、加粗軌道連線、黑底與紅底反白車站膠囊標籤，掃描效率與視覺秩序滿分。

照這份規格畫圖時：保留使用者的內容，只套用這裡的外觀。所有數值都量自官方標本。

- 靈感: Massimo Vignelli 紐約地鐵圖與瑞士國際排印風格
- 適合: 多節點資料流、微服務拓撲、營運流程總圖
- 明暗: light
- 官方標本: https://seafoamhare.github.io/diagram-style-gallery/specimens/swiss/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/swiss/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/swiss/sequence.html

## 視覺工藝

亮灰白 #f5f5f3 配頂部 5px 黑線、反白車站標籤膠囊與加粗 2.2px 訊號紅 #c22020／地鐵藍 #184f94 路線箭頭。

## 色彩

| 名稱 | Hex |
| --- | --- |
| 亮灰白 | `#f5f5f3` |
| 純白 | `#ffffff` |
| 軌道黑 | `#111111` |
| 訊號紅 | `#c22020` |
| 地鐵藍 | `#184f94` |

```css
:root {
  --color-paper: #f5f5f3;
  --color-ink: #111111;
  --color-muted: #454545;
  --color-accent: #c22020;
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
| 主焦點（全圖唯一） | 200×96 | `rgba(194,32,32,0.08)` | `#c22020` 1.2px | 6px |  |  |
| 一般服務 | 200×72 | `#ffffff` | `#111111` 1px | 6px |  |  |
| 使用者／輸入端 | 152×72 | `rgba(69,69,69,0.10)` | `#595959` 1px | 6px |  |  |
| 外部系統 | 216×64 | `rgba(17,17,17,0.03)` | `rgba(17,17,17,0.30)` 1px | 6px |  |  |
| 選用元件 | 216×64 | `rgba(17,17,17,0.02)` | `rgba(17,17,17,0.20)` 1px | 6px | `4,3` |  |
| 隔離沙箱 | 216×80 | `rgba(194,32,32,0.05)` | `rgba(194,32,32,0.50)` 1.2px | 6px | `4,4` |  |
| 儲存 | 216×64 | `rgba(17,17,17,0.05)` | `#454545` 1px | 6px |  |  |

## 連線

| 顏色 | 線寬 | 虛線 | 標本中的數量 |
| --- | --- | --- | --- |
| `#184f94` | 1.8px |  | 4× |
| `#454545` | 1.4px | `4,3` | 4× |
| `#c22020` | 2.2px |  | 3× |
| `#454545` | 1.8px |  | 2× |

## 字體

- 頁面標題: 'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif; clamp(1.5rem, 2.4vw + 0.75rem, 2rem); weight 700; letter-spacing -0.02em
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| 字族 | 字級 | 字重 | 字距 | 顏色 | 用在 |
| --- | --- | --- | --- | --- | --- |
| sans | 12px | 600 |  | `#111111` | hare chat / tui, Envoy Gateway, RPC 與驗證閘道 |
| sans | 12px | 500 |  | `#454545` | 核心決策, 隔離沙箱, 內部服務 |
| mono | 9px | 400 |  | `#454545` | cli/ · tui/ · rpc, TLS :443 · IP list, core/ · protocol/ · WsGate |
| mono | 8px | 400 | 0.06em | `#184f94` `#595959` `#c22020` `#454545` | WSS :443, TCP :7437, WS :7438 |
| mono | 7px | 400 | 0.14em | `#595959` `#ffffff` | CLIENT & INGRESS, HARE-CORE POD, CLI / TUI |

標本的英數小字為 7–9px，適合全寬顯示。圖會縮小（例如放進 README）時，請把所有字級一起放大到至少 11px。

## 圖框外的裝飾（CSS）

```css
.swiss-head { display: flex; align-items: baseline; justify-content: space-between; gap: 1rem; margin-bottom: 1.25rem; }
.swiss-head h1 { margin-bottom: 0; letter-spacing: -0.025em; }
.swiss-pills { display: flex; gap: 6px; font-family: var(--font-mono); font-size: 0.68rem; font-weight: 600; flex-shrink: 0; }
.swiss-pills .p-red { background: #c22020; color: #ffffff; padding: 3px 8px; border-radius: 2px; }
.swiss-pills .p-blue { background: #184f94; color: #ffffff; padding: 3px 8px; border-radius: 2px; }
.swiss-pills .p-blk { background: #111111; color: #ffffff; padding: 3px 8px; border-radius: 2px; }
```

## 可直接貼用的 SVG 定義

```svg
<defs>
  <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#454545"/>
  </marker>
  <marker id="arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#c22020"/>
  </marker>
  <marker id="arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#184f94"/>
  </marker>
</defs>
```

## 底牆與分區

```svg
<rect width="100%" height="100%" fill="#f5f5f3"/>
<rect x="40" y="92" width="176" height="332" rx="8" fill="rgba(17,17,17,0.02)" stroke="rgba(17,17,17,0.10)" stroke-width="0.8"/>
```

## 節錄：一般節點、核心連線與主焦點

```svg
<line x1="432" y1="204" x2="432" y2="268" stroke="#c22020" stroke-width="2.2" marker-end="url(#arrow-accent)"/>
<line x1="532" y1="320" x2="704" y2="320" stroke="#c22020" stroke-width="2.2" marker-end="url(#arrow-accent)"/>
<rect x="440" y="228" width="60" height="12" rx="2" fill="#f5f5f3"/>
<text x="470" y="237" fill="#c22020" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">JSON-RPC</text>
<rect x="332" y="132" width="200" height="72" rx="6" fill="#f5f5f3"/>
<rect x="332" y="132" width="200" height="72" rx="6" fill="#ffffff" stroke="#111111" stroke-width="1"/>
<rect x="340" y="140" width="44" height="12" rx="2" fill="#111111"/>
<text x="362" y="149" fill="#ffffff" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">GATEWAY</text>
<text x="432" y="172" fill="#111111" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">RPC 與驗證閘道</text>
<text x="432" y="188" fill="#454545" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">core/ · protocol/ · WsGate</text>
<rect x="332" y="268" width="200" height="96" rx="6" fill="#f5f5f3"/>
<rect x="332" y="268" width="200" height="96" rx="6" fill="rgba(194,32,32,0.08)" stroke="#c22020" stroke-width="1.2"/>
<rect x="340" y="276" width="32" height="12" rx="2" fill="#c22020"/>
<text x="356" y="285" fill="#ffffff" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">CORE</text>
<text x="432" y="316" fill="#111111" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">Agent 與權限引擎</text>
<text x="432" y="336" fill="#454545" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">agent/ · policy · sandbox/mgr</text>
```
