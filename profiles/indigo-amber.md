# 深夜靛藍 × 琥珀金（Midnight Indigo & Warm Amber Gold）

沉邃午夜靛藍畫布配琥珀金核心路徑與晴空藍遠端連線，高雅且科技感十足。

照這份規格畫圖時：保留使用者的內容，只套用這裡的外觀。所有數值都量自官方標本。

- 靈感: 深夜靛藍夜空 × 溫潤琥珀金微光
- 適合: AI 產品官網、主題演講簡報、深色技術文件
- 明暗: dark
- 官方標本: https://seafoamhare.github.io/diagram-style-gallery/specimens/indigo-amber/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/indigo-amber/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/indigo-amber/sequence.html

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

```css
:root {
  --color-paper: #141b2d;
  --color-ink: #eef1f8;
  --color-muted: #b4bfd8;
  --color-accent: #e5a93c;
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
| 主焦點（全圖唯一） | 200×96 | `rgba(229,169,60,0.10)` | `#e5a93c` 1.2px | 6px |  |  |
| 一般服務 | 200×72 | `#1c2640` | `#eef1f8` 1px | 6px |  |  |
| 使用者／輸入端 | 152×72 | `rgba(180,191,216,0.10)` | `#8d9cb8` 1px | 6px |  |  |
| 外部系統 | 216×64 | `rgba(238,241,248,0.03)` | `rgba(238,241,248,0.30)` 1px | 6px |  |  |
| 選用元件 | 216×64 | `rgba(238,241,248,0.04)` | `rgba(238,241,248,0.20)` 1px | 6px | `4,3` |  |
| 隔離沙箱 | 216×80 | `rgba(229,169,60,0.08)` | `rgba(229,169,60,0.50)` 1.2px | 6px | `4,4` |  |
| 儲存 | 216×64 | `rgba(238,241,248,0.05)` | `#b4bfd8` 1px | 6px |  |  |

## 連線

| 顏色 | 線寬 | 虛線 | 標本中的數量 |
| --- | --- | --- | --- |
| `#7aa2e3` | 1.2px |  | 4× |
| `#b4bfd8` | 1px | `4,3` | 4× |
| `#e5a93c` | 1.4px |  | 3× |
| `#b4bfd8` | 1.2px |  | 2× |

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

## 底牆與分區

```svg
<rect width="100%" height="100%" fill="#141b2d"/>
<rect x="40" y="92" width="176" height="332" rx="8" fill="rgba(238,241,248,0.04)" stroke="rgba(238,241,248,0.10)" stroke-width="0.8"/>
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
