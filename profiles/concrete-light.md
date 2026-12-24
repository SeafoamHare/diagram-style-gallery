# 清水模 × 晨光切面（Concrete · Skylight & Hard Shadow）

兩道 35° 斜射暖晨光切過素面清水模牆，方框投下俐落 4×5px 硬邊日照陰影，頁首帶有一道光縫橫條。

照這份規格畫圖時：保留使用者的內容，只套用這裡的外觀。所有數值都量自官方標本。

- 靈感: 安藤忠雄《光之教堂》斜射天光與硬邊建築陰影
- 適合: 強調空間深度與立體結構的系統架構圖
- 明暗: light
- 官方標本: https://seafoamhare.github.io/diagram-style-gallery/specimens/concrete-light/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/concrete-light/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/concrete-light/sequence.html

## 視覺工藝

素面清水模 #d9d8d3 搭配兩道斜射暖天光柱與右下微陰影；節點投射 4×5px 硬邊日照陰影；古銅褐 #7c3c0a 與影岩藍 #24435e 強調核心與遠端路徑。

## 色彩

| 名稱 | Hex |
| --- | --- |
| 清水模 | `#d9d8d3` |
| 受光面 | `#f0efeb` |
| 暖天光 | `#fff9e8` |
| 古銅褐 | `#7c3c0a` |
| 影岩藍 | `#24435e` |

```css
:root {
  --color-paper: #d9d8d3;
  --color-ink: #18191b;
  --color-muted: #3d4045;
  --color-accent: #7c3c0a;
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
| 主焦點（全圖唯一） | 200×96 | `rgba(124,60,10,0.08)` | `#7c3c0a` 1.2px | 0px |  | `url(#sun-shadow)` |
| 一般服務 | 200×72 | `#f0efeb` | `#18191b` 1px | 0px |  | `url(#sun-shadow)` |
| 使用者／輸入端 | 152×72 | `rgba(61,64,69,0.10)` | `#4a4d53` 1px | 0px |  | `url(#sun-shadow)` |
| 外部系統 | 216×64 | `rgba(24,25,27,0.03)` | `rgba(24,25,27,0.30)` 1px | 0px |  | `url(#sun-shadow)` |
| 選用元件 | 216×64 | `rgba(24,25,27,0.02)` | `rgba(24,25,27,0.20)` 1px | 0px | `4,3` | `url(#sun-shadow)` |
| 隔離沙箱 | 216×80 | `rgba(124,60,10,0.05)` | `rgba(124,60,10,0.50)` 1.2px | 0px | `4,4` | `url(#sun-shadow)` |
| 儲存 | 216×64 | `rgba(24,25,27,0.05)` | `#3d4045` 1px | 0px |  | `url(#sun-shadow)` |

## 連線

| 顏色 | 線寬 | 虛線 | 標本中的數量 |
| --- | --- | --- | --- |
| `#24435e` | 1.2px |  | 4× |
| `#3d4045` | 1px | `4,3` | 4× |
| `#7c3c0a` | 1.4px |  | 3× |
| `#3d4045` | 1.2px |  | 2× |

## 字體

- 頁面標題: 'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif; clamp(1.5rem, 2.4vw + 0.75rem, 2rem); weight 500; letter-spacing -0.02em
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| 字族 | 字級 | 字重 | 字距 | 顏色 | 用在 |
| --- | --- | --- | --- | --- | --- |
| sans | 12px | 600 |  | `#18191b` | hare chat / tui, Envoy Gateway, RPC 與驗證閘道 |
| sans | 12px | 500 |  | `#3d4045` | 核心決策, 隔離沙箱, 內部服務 |
| mono | 9px | 400 |  | `#3d4045` | cli/ · tui/ · rpc, TLS :443 · IP list, core/ · protocol/ · WsGate |
| mono | 8px | 400 | 0.06em | `#24435e` `#4a4d53` `#7c3c0a` `#3d4045` | WSS :443, TCP :7437, WS :7438 |
| mono | 7px | 400 | 0.14em | `#4a4d53` `#18191b` `#7c3c0a` `#3d4045` | CLIENT & INGRESS, HARE-CORE POD, CLI / TUI |

標本的英數小字為 7–9px，適合全寬顯示。圖會縮小（例如放進 README）時，請把所有字級一起放大到至少 11px。

## 圖框外的裝飾（CSS）

```css
.light-rule { display: grid; grid-template-columns: 5fr 44px 3fr; height: 3px; margin-bottom: 1.15rem; }
.light-rule .s1, .light-rule .s3 { background: #18191b; }
.light-rule .slit { background: #fff9e8; box-shadow: 0 0 10px rgba(255,248,225,0.9); }
```

## 可直接貼用的 SVG 定義

```svg
<defs>
  <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#3d4045"/>
  </marker>
  <marker id="arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#7c3c0a"/>
  </marker>
  <marker id="arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#24435e"/>
  </marker>
  <pattern id="formwork" width="192" height="120" patternUnits="userSpaceOnUse">
    <rect width="192" height="120" fill="none" stroke="rgba(26,28,30,0.095)" stroke-width="0.8"/>
    <circle cx="24" cy="28" r="2.2" fill="rgba(26,28,30,0.145)"/>
    <circle cx="23.5" cy="27.5" r="0.95" fill="rgba(255,255,255,0.48)"/>
    <circle cx="96" cy="28" r="2.2" fill="rgba(26,28,30,0.145)"/>
    <circle cx="95.5" cy="27.5" r="0.95" fill="rgba(255,255,255,0.48)"/>
    <circle cx="168" cy="28" r="2.2" fill="rgba(26,28,30,0.145)"/>
    <circle cx="167.5" cy="27.5" r="0.95" fill="rgba(255,255,255,0.48)"/>
    <circle cx="24" cy="92" r="2.2" fill="rgba(26,28,30,0.145)"/>
    <circle cx="23.5" cy="91.5" r="0.95" fill="rgba(255,255,255,0.48)"/>
    <circle cx="96" cy="92" r="2.2" fill="rgba(26,28,30,0.145)"/>
    <circle cx="95.5" cy="91.5" r="0.95" fill="rgba(255,255,255,0.48)"/>
    <circle cx="168" cy="92" r="2.2" fill="rgba(26,28,30,0.145)"/>
    <circle cx="167.5" cy="91.5" r="0.95" fill="rgba(255,255,255,0.48)"/>
  </pattern>
  <linearGradient id="sun-beam-1" x1="0%" y1="0%" x2="85%" y2="100%">
    <stop offset="0%" stop-color="#fff9e8" stop-opacity="0.34"/>
    <stop offset="55%" stop-color="#fff9e8" stop-opacity="0.16"/>
    <stop offset="100%" stop-color="#fff9e8" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="sun-beam-2" x1="0%" y1="0%" x2="85%" y2="100%">
    <stop offset="0%" stop-color="#fff9e8" stop-opacity="0.22"/>
    <stop offset="65%" stop-color="#fff9e8" stop-opacity="0.08"/>
    <stop offset="100%" stop-color="#fff9e8" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="wall-shadow" x1="100%" y1="100%" x2="35%" y2="25%">
    <stop offset="0%" stop-color="#14181e" stop-opacity="0.10"/>
    <stop offset="55%" stop-color="#14181e" stop-opacity="0.03"/>
    <stop offset="100%" stop-color="#14181e" stop-opacity="0"/>
  </linearGradient>
  <filter id="sun-shadow" x="-5%" y="-5%" width="118%" height="124%">
    <feDropShadow dx="4" dy="5" stdDeviation="0" flood-color="#16191e" flood-opacity="0.15"/>
  </filter>
</defs>
```

## 底牆與分區

```svg
<rect width="100%" height="100%" fill="#d9d8d3"/>
<rect width="100%" height="100%" fill="url(#formwork)"/>
<rect x="40" y="92" width="176" height="332" rx="0" fill="rgba(24,25,27,0.02)" stroke="rgba(24,25,27,0.10)" stroke-width="0.8"/>
```

## 節錄：一般節點、核心連線與主焦點

```svg
<line x1="432" y1="204" x2="432" y2="268" stroke="#7c3c0a" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<line x1="532" y1="320" x2="704" y2="320" stroke="#7c3c0a" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<rect x="440" y="228" width="60" height="12" rx="0" fill="#d9d8d3"/>
<text x="470" y="237" fill="#7c3c0a" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">JSON-RPC</text>
<rect x="332" y="132" width="200" height="72" rx="0" fill="#d9d8d3" filter="url(#sun-shadow)"/>
<rect x="332" y="132" width="200" height="72" rx="0" fill="#f0efeb" stroke="#18191b" stroke-width="1"/>
<rect x="340" y="140" width="44" height="12" rx="0" fill="transparent" stroke="rgba(24,25,27,0.40)" stroke-width="0.8"/>
<text x="362" y="149" fill="#18191b" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">GATEWAY</text>
<text x="432" y="172" fill="#18191b" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">RPC 與驗證閘道</text>
<text x="432" y="188" fill="#3d4045" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">core/ · protocol/ · WsGate</text>
<rect x="332" y="268" width="200" height="96" rx="0" fill="#d9d8d3" filter="url(#sun-shadow)"/>
<rect x="332" y="268" width="200" height="96" rx="0" fill="rgba(124,60,10,0.08)" stroke="#7c3c0a" stroke-width="1.2"/>
<rect x="340" y="276" width="32" height="12" rx="0" fill="transparent" stroke="rgba(124,60,10,0.50)" stroke-width="0.8"/>
<text x="356" y="285" fill="#7c3c0a" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">CORE</text>
<text x="432" y="316" fill="#18191b" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">Agent 與權限引擎</text>
<text x="432" y="336" fill="#3d4045" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">agent/ · policy · sandbox/mgr</text>
```
