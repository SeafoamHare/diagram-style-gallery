# 原版純清水模（Pure Exposed Concrete · Baseline）

最純粹的 P-cone 模板分割清水模基準版，純直角無多餘裝飾，以耐候鋼紅鏽點出核心路徑。

照這份規格畫圖時：保留使用者的內容，只套用這裡的外觀。所有數值都量自官方標本。

- 靈感: 安藤忠雄純素面清水混凝土 × 耐候鋼鏽紅
- 適合: 極度克制的技術文件、作為清水模系列的風格基準
- 明暗: light
- 官方標本: https://seafoamhare.github.io/diagram-style-gallery/specimens/concrete/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/concrete/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/concrete/sequence.html

## 視覺工藝

素面清水模 #dfdeda 搭配 192×120 模板分割縫與六孔 P-cone，純直角 rx=0，耐候鋼紅鏽 #9e3b20 與冷鋼藍 #2a435c 區分核心與遠端 API。

## 色彩

| 名稱 | Hex |
| --- | --- |
| 清水模 | `#dfdeda` |
| 灰白石 | `#eae9e5` |
| 耐候鏽 | `#9e3b20` |
| 冷鋼藍 | `#2a435c` |
| 深炭 | `#1c1d1f` |

```css
:root {
  --color-paper: #dfdeda;
  --color-ink: #1c1d1f;
  --color-muted: #44464a;
  --color-accent: #9e3b20;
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
| 主焦點（全圖唯一） | 200×96 | `rgba(158,59,32,0.08)` | `#9e3b20` 1.4px | 0px |  |  |
| 一般服務 | 200×72 | `#eae9e5` | `#1c1d1f` 1px | 0px |  |  |
| 使用者／輸入端 | 152×72 | `rgba(68,70,74,0.10)` | `#525458` 1px | 0px |  |  |
| 外部系統 | 216×64 | `rgba(28,29,31,0.03)` | `rgba(28,29,31,0.30)` 1px | 0px |  |  |
| 選用元件 | 216×64 | `rgba(28,29,31,0.02)` | `rgba(28,29,31,0.20)` 1px | 0px | `4,3` |  |
| 隔離沙箱 | 216×80 | `rgba(158,59,32,0.05)` | `rgba(158,59,32,0.50)` 1.4px | 0px | `4,4` |  |
| 儲存 | 216×64 | `rgba(28,29,31,0.05)` | `#44464a` 1px | 0px |  |  |

## 連線

| 顏色 | 線寬 | 虛線 | 標本中的數量 |
| --- | --- | --- | --- |
| `#2a435c` | 1.4px |  | 4× |
| `#44464a` | 1px | `4,3` | 4× |
| `#9e3b20` | 1.4px |  | 3× |
| `#44464a` | 1.4px |  | 2× |

## 字體

- 頁面標題: 'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif; clamp(1.5rem, 2.4vw + 0.75rem, 2rem); weight 500; letter-spacing -0.02em
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| 字族 | 字級 | 字重 | 字距 | 顏色 | 用在 |
| --- | --- | --- | --- | --- | --- |
| sans | 12px | 600 |  | `#1c1d1f` | hare chat / tui, Envoy Gateway, RPC 與驗證閘道 |
| sans | 12px | 500 |  | `#44464a` | 核心決策, 隔離沙箱, 內部服務 |
| mono | 9px | 400 |  | `#44464a` | cli/ · tui/ · rpc, TLS :443 · IP list, core/ · protocol/ · WsGate |
| mono | 8px | 400 | 0.06em | `#2a435c` `#525458` `#9e3b20` `#44464a` | WSS :443, TCP :7437, WS :7438 |
| mono | 7px | 400 | 0.14em | `#525458` `#1c1d1f` `#9e3b20` `#44464a` | CLIENT & INGRESS, HARE-CORE POD, CLI / TUI |

標本的英數小字為 7–9px，適合全寬顯示。圖會縮小（例如放進 README）時，請把所有字級一起放大到至少 11px。

## 可直接貼用的 SVG 定義

```svg
<defs>
  <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#44464a"/>
  </marker>
  <marker id="arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#9e3b20"/>
  </marker>
  <marker id="arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#2a435c"/>
  </marker>
  <pattern id="formwork" width="192" height="120" patternUnits="userSpaceOnUse">
    <rect width="192" height="120" fill="none" stroke="rgba(28,29,31,0.09)" stroke-width="0.8"/>
    <circle cx="24" cy="28" r="2.2" fill="rgba(28,29,31,0.13)"/>
    <circle cx="24" cy="28" r="1.0" fill="rgba(255,255,255,0.35)"/>
    <circle cx="96" cy="28" r="2.2" fill="rgba(28,29,31,0.13)"/>
    <circle cx="96" cy="28" r="1.0" fill="rgba(255,255,255,0.35)"/>
    <circle cx="168" cy="28" r="2.2" fill="rgba(28,29,31,0.13)"/>
    <circle cx="168" cy="28" r="1.0" fill="rgba(255,255,255,0.35)"/>
    <circle cx="24" cy="92" r="2.2" fill="rgba(28,29,31,0.13)"/>
    <circle cx="24" cy="92" r="1.0" fill="rgba(255,255,255,0.35)"/>
    <circle cx="96" cy="92" r="2.2" fill="rgba(28,29,31,0.13)"/>
    <circle cx="96" cy="92" r="1.0" fill="rgba(255,255,255,0.35)"/>
    <circle cx="168" cy="92" r="2.2" fill="rgba(28,29,31,0.13)"/>
    <circle cx="168" cy="92" r="1.0" fill="rgba(255,255,255,0.35)"/>
  </pattern>
</defs>
```

## 底牆與分區

```svg
<rect width="100%" height="100%" fill="#dfdeda"/>
<rect width="100%" height="100%" fill="url(#formwork)"/>
<rect x="40" y="92" width="176" height="332" rx="0" fill="rgba(28,29,31,0.02)" stroke="rgba(28,29,31,0.10)" stroke-width="0.8"/>
```

## 節錄：一般節點、核心連線與主焦點

```svg
<line x1="432" y1="204" x2="432" y2="268" stroke="#9e3b20" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<line x1="532" y1="320" x2="704" y2="320" stroke="#9e3b20" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<rect x="440" y="228" width="60" height="12" rx="0" fill="#dfdeda"/>
<text x="470" y="237" fill="#9e3b20" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">JSON-RPC</text>
<rect x="332" y="132" width="200" height="72" rx="0" fill="#dfdeda"/>
<rect x="332" y="132" width="200" height="72" rx="0" fill="#eae9e5" stroke="#1c1d1f" stroke-width="1"/>
<rect x="340" y="140" width="44" height="12" rx="0" fill="transparent" stroke="rgba(28,29,31,0.40)" stroke-width="0.8"/>
<text x="362" y="149" fill="#1c1d1f" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">GATEWAY</text>
<text x="432" y="172" fill="#1c1d1f" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">RPC 與驗證閘道</text>
<text x="432" y="188" fill="#44464a" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">core/ · protocol/ · WsGate</text>
<rect x="332" y="268" width="200" height="96" rx="0" fill="#dfdeda"/>
<rect x="332" y="268" width="200" height="96" rx="0" fill="rgba(158,59,32,0.08)" stroke="#9e3b20" stroke-width="1.4"/>
<rect x="340" y="276" width="32" height="12" rx="0" fill="transparent" stroke="rgba(158,59,32,0.50)" stroke-width="0.8"/>
<text x="356" y="285" fill="#9e3b20" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">CORE</text>
<text x="432" y="316" fill="#1c1d1f" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">Agent 與權限引擎</text>
<text x="432" y="336" fill="#44464a" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">agent/ · policy · sandbox/mgr</text>
```
