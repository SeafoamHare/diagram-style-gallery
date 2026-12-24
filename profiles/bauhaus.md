# 包浩斯德紹（Bauhaus Dessau · 1923）

溫潤暖紙底配紅圓藍方黃三角標誌，方框左側嵌以 5px 紅／藍／黃模組原色色條，比蒙德里安更節制耐看。

照這份規格畫圖時：保留使用者的內容，只套用這裡的外觀。所有數值都量自官方標本。

- 靈感: 德國包浩斯學院（紅圓・藍方・黃三角構成主義）
- 適合: 現代設計系統、教育型架構圖、設計工程團隊
- 明暗: light
- 官方標本: https://seafoamhare.github.io/diagram-style-gallery/specimens/bauhaus/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/bauhaus/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/bauhaus/sequence.html

## 視覺工藝

暖紙底 #f4efe2、純直角白盒、節點左側嵌入 5px 紅／藍／黃模組實色條，頁首附經典三幾何徽標。

## 色彩

| 名稱 | Hex |
| --- | --- |
| 德紹紙 | `#f4efe2` |
| 純白 | `#ffffff` |
| 包浩斯紅 | `#b82922` |
| 包浩斯藍 | `#1d4c8a` |
| 包浩斯黃 | `#d9a404` |

```css
:root {
  --color-paper: #f4efe2;
  --color-ink: #161616;
  --color-muted: #42403b;
  --color-accent: #b82922;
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
| 主焦點（全圖唯一） | 200×96 | `rgba(184,41,34,0.08)` | `#b82922` 1.6px | 0px |  |  |
| 一般服務 | 200×72 | `#ffffff` | `#161616` 1.4px | 0px |  |  |
| 使用者／輸入端 | 152×72 | `rgba(66,64,59,0.10)` | `#57534b` 1.4px | 0px |  |  |
| 外部系統 | 216×64 | `rgba(22,22,22,0.03)` | `rgba(22,22,22,0.30)` 1.4px | 0px |  |  |
| 選用元件 | 216×64 | `rgba(22,22,22,0.02)` | `rgba(22,22,22,0.20)` 1.4px | 0px | `4,3` |  |
| 隔離沙箱 | 216×80 | `rgba(184,41,34,0.05)` | `rgba(184,41,34,0.50)` 1.6px | 0px | `4,4` |  |
| 儲存 | 216×64 | `rgba(22,22,22,0.05)` | `#42403b` 1.4px | 0px |  |  |

## 連線

| 顏色 | 線寬 | 虛線 | 標本中的數量 |
| --- | --- | --- | --- |
| `#1d4c8a` | 1.6px |  | 4× |
| `#42403b` | 1.4px | `4,3` | 4× |
| `#b82922` | 1.4px |  | 3× |
| `#42403b` | 1.6px |  | 2× |

## 字體

- 頁面標題: 'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif; clamp(1.5rem, 2.4vw + 0.75rem, 2rem); weight 700; letter-spacing -0.02em
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| 字族 | 字級 | 字重 | 字距 | 顏色 | 用在 |
| --- | --- | --- | --- | --- | --- |
| sans | 12px | 600 |  | `#161616` | hare chat / tui, Envoy Gateway, RPC 與驗證閘道 |
| sans | 12px | 500 |  | `#42403b` | 核心決策, 隔離沙箱, 內部服務 |
| mono | 9px | 400 |  | `#42403b` | cli/ · tui/ · rpc, TLS :443 · IP list, core/ · protocol/ · WsGate |
| mono | 8px | 400 | 0.06em | `#1d4c8a` `#57534b` `#b82922` `#42403b` | WSS :443, TCP :7437, WS :7438 |
| mono | 7px | 400 | 0.14em | `#57534b` `#161616` `#b82922` `#42403b` | CLIENT & INGRESS, HARE-CORE POD, CLI / TUI |

標本的英數小字為 7–9px，適合全寬顯示。圖會縮小（例如放進 README）時，請把所有字級一起放大到至少 11px。

## 圖框外的裝飾（CSS）

```css
.bauhaus-head { display: flex; align-items: center; justify-content: space-between; border-bottom: 2px solid #161616; padding-bottom: 0.9rem; margin-bottom: 1.25rem; gap: 1rem; }
.bauhaus-head h1 { margin-bottom: 0; }
.bauhaus-geo { display: flex; align-items: center; gap: 8px; flex-shrink: 0; }
.bauhaus-geo .c { width: 18px; height: 18px; border-radius: 50%; background: #b82922; border: 1.5px solid #161616; }
.bauhaus-geo .s { width: 18px; height: 18px; background: #1d4c8a; border: 1.5px solid #161616; }
.bauhaus-geo .t { width: 0; height: 0; border-left: 10px solid transparent; border-right: 10px solid transparent; border-bottom: 18px solid #d9a404; }
```

## 可直接貼用的 SVG 定義

```svg
<defs>
  <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#42403b"/>
  </marker>
  <marker id="arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#b82922"/>
  </marker>
  <marker id="arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#1d4c8a"/>
  </marker>
</defs>
```

## 底牆與分區

```svg
<rect width="100%" height="100%" fill="#f4efe2"/>
<rect x="40" y="92" width="176" height="332" rx="0" fill="rgba(22,22,22,0.02)" stroke="rgba(22,22,22,0.10)" stroke-width="0.8"/>
```

## 節錄：一般節點、核心連線與主焦點

```svg
<line x1="432" y1="204" x2="432" y2="268" stroke="#b82922" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<line x1="532" y1="320" x2="704" y2="320" stroke="#b82922" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<rect x="440" y="228" width="60" height="12" rx="0" fill="#f4efe2"/>
<text x="470" y="237" fill="#b82922" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">JSON-RPC</text>
<rect x="332" y="132" width="200" height="72" rx="0" fill="#f4efe2"/>
<rect x="332" y="132" width="200" height="72" rx="0" fill="#ffffff" stroke="#161616" stroke-width="1.4"/>
<line x1="335" y1="133" x2="335" y2="203" stroke="#161616" stroke-width="5"/>
<rect x="340" y="140" width="44" height="12" rx="0" fill="transparent" stroke="rgba(22,22,22,0.40)" stroke-width="0.8"/>
<text x="362" y="149" fill="#161616" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">GATEWAY</text>
<text x="432" y="172" fill="#161616" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">RPC 與驗證閘道</text>
<text x="432" y="188" fill="#42403b" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">core/ · protocol/ · WsGate</text>
<rect x="332" y="268" width="200" height="96" rx="0" fill="#f4efe2"/>
<rect x="332" y="268" width="200" height="96" rx="0" fill="rgba(184,41,34,0.08)" stroke="#b82922" stroke-width="1.6"/>
<line x1="335" y1="269" x2="335" y2="363" stroke="#b82922" stroke-width="5"/>
<rect x="340" y="276" width="32" height="12" rx="0" fill="transparent" stroke="rgba(184,41,34,0.50)" stroke-width="0.8"/>
<text x="356" y="285" fill="#b82922" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">CORE</text>
<text x="432" y="316" fill="#161616" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">Agent 與權限引擎</text>
<text x="432" y="336" fill="#42403b" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">agent/ · policy · sandbox/mgr</text>
```
