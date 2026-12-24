# 杉板紋板模清水模（Board-Formed Cedar Concrete & Black Steel）

水平粗鋸杉木板條直接拓印在混凝土表面的板模質感，搭配霧黑鐵件外框與深胡桃木實木收邊。

照這份規格畫圖時：保留使用者的內容，只套用這裡的外觀。所有數值都量自官方標本。

- 靈感: 傳統杉板紋板模清水混凝土 × 霧黑鐵件與胡桃木
- 適合: 重視工藝感與穩重結構的底層架構／基礎設施圖
- 明暗: light
- 官方標本: https://seafoamhare.github.io/diagram-style-gallery/specimens/concrete-cedar/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/concrete-cedar/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/concrete-cedar/sequence.html

## 視覺工藝

水平 36px 交替灰階杉板板模紋路底牆 #dbd8d1，配霧黑鐵件 1.2px 線框、深胡桃木 #6d3a1c 收邊與 2×3px 俐落陰影。

## 色彩

| 名稱 | Hex |
| --- | --- |
| 杉板灰 | `#dbd8d1` |
| 灰泥白 | `#f2f0ea` |
| 深胡桃 | `#6d3a1c` |
| 黑鋼藍 | `#284b63` |
| 霧黑鐵 | `#1d1c1a` |

```css
:root {
  --color-paper: #dbd8d1;
  --color-ink: #1d1c1a;
  --color-muted: #43403b;
  --color-accent: #6d3a1c;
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
| 主焦點（全圖唯一） | 200×96 | `rgba(109,58,28,0.08)` | `#6d3a1c` 1.2px | 0px |  | `url(#cedar-shadow)` |
| 一般服務 | 200×72 | `#f2f0ea` | `#1d1c1a` 1.2px | 0px |  | `url(#cedar-shadow)` |
| 使用者／輸入端 | 152×72 | `rgba(67,64,59,0.10)` | `#514d47` 1.2px | 0px |  | `url(#cedar-shadow)` |
| 外部系統 | 216×64 | `rgba(29,28,26,0.03)` | `rgba(29,28,26,0.30)` 1.2px | 0px |  | `url(#cedar-shadow)` |
| 選用元件 | 216×64 | `rgba(29,28,26,0.02)` | `rgba(29,28,26,0.20)` 1.2px | 0px | `4,3` | `url(#cedar-shadow)` |
| 隔離沙箱 | 216×80 | `rgba(109,58,28,0.05)` | `rgba(109,58,28,0.50)` 1.2px | 0px | `4,4` | `url(#cedar-shadow)` |
| 儲存 | 216×64 | `rgba(29,28,26,0.05)` | `#43403b` 1.2px | 0px |  | `url(#cedar-shadow)` |

## 連線

| 顏色 | 線寬 | 虛線 | 標本中的數量 |
| --- | --- | --- | --- |
| `#284b63` | 1.2px |  | 4× |
| `#43403b` | 1.2px | `4,3` | 4× |
| `#6d3a1c` | 1.4px |  | 3× |
| `#43403b` | 1.2px |  | 2× |

## 字體

- 頁面標題: 'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif; clamp(1.5rem, 2.4vw + 0.75rem, 2rem); weight 500; letter-spacing -0.02em
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| 字族 | 字級 | 字重 | 字距 | 顏色 | 用在 |
| --- | --- | --- | --- | --- | --- |
| sans | 12px | 600 |  | `#1d1c1a` | hare chat / tui, Envoy Gateway, RPC 與驗證閘道 |
| sans | 12px | 500 |  | `#43403b` | 核心決策, 隔離沙箱, 內部服務 |
| mono | 9px | 400 |  | `#43403b` | cli/ · tui/ · rpc, TLS :443 · IP list, core/ · protocol/ · WsGate |
| mono | 8px | 400 | 0.06em | `#284b63` `#514d47` `#6d3a1c` `#43403b` | WSS :443, TCP :7437, WS :7438 |
| mono | 7px | 400 | 0.14em | `#514d47` `#1d1c1a` `#6d3a1c` `#43403b` | CLIENT & INGRESS, HARE-CORE POD, CLI / TUI |

標本的英數小字為 7–9px，適合全寬顯示。圖會縮小（例如放進 README）時，請把所有字級一起放大到至少 11px。

## 圖框外的裝飾（CSS）

```css
.cedar-beam { height: 5px; background: linear-gradient(90deg, #1d1c1a 0 28%, #6d3a1c 28% 100%); margin-bottom: 1.15rem; }
```

## 可直接貼用的 SVG 定義

```svg
<defs>
  <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#43403b"/>
  </marker>
  <marker id="arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#6d3a1c"/>
  </marker>
  <marker id="arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#284b63"/>
  </marker>
  <pattern id="board-formed" width="240" height="144" patternUnits="userSpaceOnUse">
    <rect x="0" y="0" width="240" height="36" fill="rgba(255,255,255,0.06)"/>
    <rect x="0" y="36" width="240" height="36" fill="rgba(29,28,26,0.025)"/>
    <rect x="0" y="72" width="240" height="36" fill="rgba(255,255,255,0.03)"/>
    <rect x="0" y="108" width="240" height="36" fill="rgba(29,28,26,0.04)"/>
    <line x1="0" y1="36" x2="240" y2="36" stroke="rgba(29,28,26,0.11)" stroke-width="0.8"/>
    <line x1="0" y1="72" x2="240" y2="72" stroke="rgba(29,28,26,0.11)" stroke-width="0.8"/>
    <line x1="0" y1="108" x2="240" y2="108" stroke="rgba(29,28,26,0.11)" stroke-width="0.8"/>
    <line x1="0" y1="144" x2="240" y2="144" stroke="rgba(29,28,26,0.11)" stroke-width="0.8"/>
    <line x1="120" y1="0" x2="120" y2="36" stroke="rgba(29,28,26,0.08)" stroke-width="0.7"/>
    <line x1="200" y1="36" x2="200" y2="72" stroke="rgba(29,28,26,0.08)" stroke-width="0.7"/>
    <line x1="60" y1="72" x2="60" y2="108" stroke="rgba(29,28,26,0.08)" stroke-width="0.7"/>
    <line x1="168" y1="108" x2="168" y2="144" stroke="rgba(29,28,26,0.08)" stroke-width="0.7"/>
    <line x1="0" y1="11" x2="96" y2="11" stroke="rgba(29,28,26,0.045)" stroke-width="0.6"/>
    <line x1="132" y1="22" x2="228" y2="22" stroke="rgba(29,28,26,0.045)" stroke-width="0.6"/>
    <line x1="18" y1="50" x2="174" y2="50" stroke="rgba(29,28,26,0.05)" stroke-width="0.6"/>
    <line x1="74" y1="86" x2="232" y2="86" stroke="rgba(29,28,26,0.045)" stroke-width="0.6"/>
    <line x1="10" y1="124" x2="152" y2="124" stroke="rgba(29,28,26,0.05)" stroke-width="0.6"/>
    <circle cx="40" cy="18" r="1.9" fill="rgba(29,28,26,0.13)"/>
    <circle cx="40" cy="18" r="0.8" fill="rgba(255,255,255,0.35)"/>
    <circle cx="160" cy="90" r="1.9" fill="rgba(29,28,26,0.13)"/>
    <circle cx="160" cy="90" r="0.8" fill="rgba(255,255,255,0.35)"/>
  </pattern>
  <filter id="cedar-shadow" x="-5%" y="-5%" width="114%" height="118%">
    <feDropShadow dx="2" dy="3" stdDeviation="0" flood-color="#1d1c1a" flood-opacity="0.12"/>
  </filter>
</defs>
```

## 底牆與分區

```svg
<rect width="100%" height="100%" fill="#dbd8d1"/>
<rect width="100%" height="100%" fill="url(#board-formed)"/>
<rect x="40" y="92" width="176" height="332" rx="0" fill="rgba(29,28,26,0.02)" stroke="rgba(29,28,26,0.10)" stroke-width="0.8"/>
```

## 節錄：一般節點、核心連線與主焦點

```svg
<line x1="432" y1="204" x2="432" y2="268" stroke="#6d3a1c" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<line x1="532" y1="320" x2="704" y2="320" stroke="#6d3a1c" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<rect x="440" y="228" width="60" height="12" rx="0" fill="#dbd8d1"/>
<text x="470" y="237" fill="#6d3a1c" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">JSON-RPC</text>
<rect x="332" y="132" width="200" height="72" rx="0" fill="#dbd8d1" filter="url(#cedar-shadow)"/>
<rect x="332" y="132" width="200" height="72" rx="0" fill="#f2f0ea" stroke="#1d1c1a" stroke-width="1.2"/>
<rect x="340" y="140" width="44" height="12" rx="0" fill="transparent" stroke="rgba(29,28,26,0.40)" stroke-width="0.8"/>
<text x="362" y="149" fill="#1d1c1a" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">GATEWAY</text>
<text x="432" y="172" fill="#1d1c1a" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">RPC 與驗證閘道</text>
<text x="432" y="188" fill="#43403b" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">core/ · protocol/ · WsGate</text>
<rect x="332" y="268" width="200" height="96" rx="0" fill="#dbd8d1" filter="url(#cedar-shadow)"/>
<rect x="332" y="268" width="200" height="96" rx="0" fill="rgba(109,58,28,0.08)" stroke="#6d3a1c" stroke-width="1.2"/>
<line x1="334.5" y1="269" x2="334.5" y2="363" stroke="#6d3a1c" stroke-width="4.5"/>
<rect x="340" y="276" width="32" height="12" rx="0" fill="transparent" stroke="rgba(109,58,28,0.50)" stroke-width="0.8"/>
<text x="356" y="285" fill="#6d3a1c" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">CORE</text>
<text x="432" y="316" fill="#1d1c1a" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">Agent 與權限引擎</text>
<text x="432" y="336" fill="#43403b" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">agent/ · policy · sandbox/mgr</text>
```
