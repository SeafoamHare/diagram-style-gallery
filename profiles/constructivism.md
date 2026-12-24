# 蘇式建構主義（Soviet Constructivism · 1925）

黑底紅邊重磅標題橫幅、四角幾何紅黑斜切三角，搭配實心深紅與純黑反白塊面，戲劇張力十足。

照這份規格畫圖時：保留使用者的內容，只套用這裡的外觀。所有數值都量自官方標本。

- 靈感: 1925 蘇聯構成主義宣傳海報（Rodchenko / El Lissitzky）
- 適合: 技術宣言、大型發表會封面、極具記憶點的圖說
- 明暗: light
- 官方標本: https://seafoamhare.github.io/diagram-style-gallery/specimens/constructivism/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/constructivism/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/constructivism/sequence.html

## 視覺工藝

泛黃海報紙 #efe5cf、黑底紅邊頂部橫幅、四角斜切幾何三角，核心與閘道採實心構成紅 #b21b16 與炭黑 #141414 反白呈現。

## 色彩

| 名稱 | Hex |
| --- | --- |
| 舊報米 | `#efe5cf` |
| 構成紅 | `#b21b16` |
| 炭黑 | `#141414` |
| 奶白字 | `#f7f1e1` |
| 深褐灰 | `#3f3a32` |

```css
:root {
  --color-paper: #efe5cf;
  --color-ink: #141414;
  --color-muted: #3f3a32;
  --color-accent: #b21b16;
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
| 主焦點（全圖唯一） | 200×96 | `#b21b16` | `#141414` 2px | 0px |  |  |
| 一般服務 | 200×72 | `#141414` | `#141414` 1.8px | 0px |  |  |
| 使用者／輸入端 | 152×72 | `rgba(63,58,50,0.10)` | `#544d41` 1.8px | 0px |  |  |
| 外部系統 | 216×64 | `rgba(20,20,20,0.03)` | `rgba(20,20,20,0.30)` 1.8px | 0px |  |  |
| 選用元件 | 216×64 | `rgba(20,20,20,0.02)` | `rgba(20,20,20,0.20)` 1.8px | 0px | `4,3` |  |
| 隔離沙箱 | 216×80 | `rgba(178,27,22,0.05)` | `rgba(178,27,22,0.50)` 2px | 0px | `4,4` |  |
| 儲存 | 216×64 | `rgba(20,20,20,0.05)` | `#3f3a32` 1.8px | 0px |  |  |

## 連線

| 顏色 | 線寬 | 虛線 | 標本中的數量 |
| --- | --- | --- | --- |
| `#3f3a32` | 1.8px | `4,3` | 4× |
| `#141414` | 2px |  | 3× |
| `#b21b16` | 2.4px |  | 3× |
| `#3f3a32` | 2px |  | 2× |

## 字體

- 頁面標題: 'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif; clamp(1.5rem, 2.4vw + 0.75rem, 2rem); weight 700; letter-spacing -0.02em
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| 字族 | 字級 | 字重 | 字距 | 顏色 | 用在 |
| --- | --- | --- | --- | --- | --- |
| sans | 12px | 600 |  | `#141414` `#f7f1e1` | hare chat / tui, Envoy Gateway, RPC 與驗證閘道 |
| sans | 12px | 500 |  | `#3f3a32` | 核心決策, 隔離沙箱, 內部服務 |
| mono | 9px | 400 |  | `#3f3a32` `#d6cab0` `#efe5cf` | cli/ · tui/ · rpc, TLS :443 · IP list, core/ · protocol/ · WsGate |
| mono | 8px | 400 | 0.06em | `#141414` `#544d41` `#b21b16` `#3f3a32` | WSS :443, TCP :7437, WS :7438 |
| mono | 7px | 400 | 0.14em | `#544d41` `#efe5cf` `#f7f1e1` `#b21b16` `#3f3a32` | CLIENT & INGRESS, HARE-CORE POD, CLI / TUI |

標本的英數小字為 7–9px，適合全寬顯示。圖會縮小（例如放進 README）時，請把所有字級一起放大到至少 11px。

## 圖框外的裝飾（CSS）

```css
.poster-head { background: #141414; color: #efe5cf; padding: 1.15rem 1.5rem; border-bottom: 5px solid #b21b16; margin-bottom: 1.25rem; display: flex; align-items: center; gap: 1rem; }
.poster-mark { width: 22px; height: 22px; background: #b21b16; flex-shrink: 0; }
.poster-head .eyebrow { color: #d6cab0; margin-bottom: 0.25rem; }
.poster-head h1 { color: #f7f1e1; margin-bottom: 0; letter-spacing: 0.01em; }
```

## 可直接貼用的 SVG 定義

```svg
<defs>
  <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#3f3a32"/>
  </marker>
  <marker id="arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#b21b16"/>
  </marker>
  <marker id="arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#141414"/>
  </marker>
</defs>
```

## 底牆與分區

```svg
<rect width="100%" height="100%" fill="#efe5cf"/>
<polygon points="960,0 916,0 960,44" fill="#b21b16"/>
<polygon points="0,600 0,564 36,600" fill="#141414"/>
<rect x="40" y="92" width="176" height="332" rx="0" fill="rgba(20,20,20,0.02)" stroke="rgba(20,20,20,0.10)" stroke-width="0.8"/>
```

## 節錄：一般節點、核心連線與主焦點

```svg
<line x1="432" y1="204" x2="432" y2="268" stroke="#b21b16" stroke-width="2.4" marker-end="url(#arrow-accent)"/>
<line x1="532" y1="320" x2="704" y2="320" stroke="#b21b16" stroke-width="2.4" marker-end="url(#arrow-accent)"/>
<rect x="440" y="228" width="60" height="12" rx="0" fill="#efe5cf"/>
<text x="470" y="237" fill="#b21b16" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">JSON-RPC</text>
<rect x="332" y="132" width="200" height="72" rx="0" fill="#efe5cf"/>
<rect x="332" y="132" width="200" height="72" rx="0" fill="#141414" stroke="#141414" stroke-width="1.8"/>
<rect x="340" y="140" width="44" height="12" rx="0" fill="transparent" stroke="#efe5cf" stroke-width="0.8"/>
<text x="362" y="149" fill="#efe5cf" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">GATEWAY</text>
<text x="432" y="172" fill="#f7f1e1" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">RPC 與驗證閘道</text>
<text x="432" y="188" fill="#d6cab0" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">core/ · protocol/ · WsGate</text>
<rect x="332" y="268" width="200" height="96" rx="0" fill="#efe5cf"/>
<rect x="332" y="268" width="200" height="96" rx="0" fill="#b21b16" stroke="#141414" stroke-width="2"/>
<rect x="340" y="276" width="32" height="12" rx="0" fill="transparent" stroke="#f7f1e1" stroke-width="0.8"/>
<text x="356" y="285" fill="#f7f1e1" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">CORE</text>
<text x="432" y="316" fill="#f7f1e1" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">Agent 與權限引擎</text>
<text x="432" y="336" fill="#efe5cf" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">agent/ · policy · sandbox/mgr</text>
```
