# 蒙德里安風格派（De Stijl · Neo-Plasticism）

2px 粗黑正交網格框線鎖定純實心紅／黃／藍原色方塊，頁首附三原色比例條，視覺衝擊極強。

照這份規格畫圖時：保留使用者的內容，只套用這裡的外觀。所有數值都量自官方標本。

- 靈感: 荷蘭風格派 De Stijl（蒙德里安三原色正交構成）
- 適合: 創意分享演講、高辨識度重點架構海報
- 明暗: light
- 官方標本: https://seafoamhare.github.io/diagram-style-gallery/specimens/mondrian/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/mondrian/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/mondrian/sequence.html

## 視覺工藝

暖白畫布 #f6f4ec、純直角粗黑框線 #111111，以純實心紅 #c21e26、黃 #f2c900、藍 #184799 鎖定核心角色方塊。

## 色彩

| 名稱 | Hex |
| --- | --- |
| 畫布白 | `#f6f4ec` |
| 風格紅 | `#c21e26` |
| 原色黃 | `#f2c900` |
| 原色藍 | `#184799` |
| 純黑格 | `#111111` |

```css
:root {
  --color-paper: #f6f4ec;
  --color-ink: #111111;
  --color-muted: #383838;
  --color-accent: #c21e26;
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
| 主焦點（全圖唯一） | 200×96 | `#c21e26` | `#111111` 2px | 0px |  |  |
| 一般服務 | 200×72 | `#ffffff` | `#111111` 2px | 0px |  |  |
| 使用者／輸入端 | 152×72 | `#184799` | `#111111` 2px | 0px |  |  |
| 外部系統 | 216×64 | `rgba(17,17,17,0.03)` | `#111111` 2px | 0px |  |  |
| 選用元件 | 216×64 | `rgba(17,17,17,0.02)` | `#111111` 2px | 0px | `4,3` |  |
| 隔離沙箱 | 216×80 | `#f2c900` | `#111111` 2px | 0px | `4,4` |  |
| 儲存 | 216×64 | `rgba(17,17,17,0.05)` | `#111111` 2px | 0px |  |  |

## 連線

| 顏色 | 線寬 | 虛線 | 標本中的數量 |
| --- | --- | --- | --- |
| `#184799` | 2px |  | 4× |
| `#111111` | 2px | `4,3` | 4× |
| `#c21e26` | 2.4px |  | 3× |
| `#111111` | 2px |  | 2× |

## 字體

- 頁面標題: 'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif; clamp(1.5rem, 2.4vw + 0.75rem, 2rem); weight 700; letter-spacing -0.02em
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| 字族 | 字級 | 字重 | 字距 | 顏色 | 用在 |
| --- | --- | --- | --- | --- | --- |
| sans | 12px | 600 |  | `#ffffff` `#111111` | hare chat / tui, Envoy Gateway, RPC 與驗證閘道 |
| sans | 12px | 500 |  | `#383838` | 核心決策, 隔離沙箱, 內部服務 |
| mono | 9px | 400 |  | `#eef2fb` `#383838` `#f6f4ec` `#111111` | cli/ · tui/ · rpc, TLS :443 · IP list, core/ · protocol/ · WsGate |
| mono | 8px | 400 | 0.06em | `#184799` `#4f4f4f` `#c21e26` `#383838` | WSS :443, TCP :7437, WS :7438 |
| mono | 7px | 400 | 0.14em | `#4f4f4f` `#ffffff` `#111111` `#383838` | CLIENT & INGRESS, HARE-CORE POD, CLI / TUI |

標本的英數小字為 7–9px，適合全寬顯示。圖會縮小（例如放進 README）時，請把所有字級一起放大到至少 11px。

## 圖框外的裝飾（CSS）

```css
.destijl-bar { display: grid; grid-template-columns: 3fr 1.6fr 2.2fr 5fr; height: 10px; border: 2px solid #111111; margin-bottom: 1rem; }
.destijl-bar span:nth-child(1) { background: #c21e26; border-right: 2px solid #111111; }
.destijl-bar span:nth-child(2) { background: #f2c900; border-right: 2px solid #111111; }
.destijl-bar span:nth-child(3) { background: #184799; border-right: 2px solid #111111; }
.destijl-bar span:nth-child(4) { background: #ffffff; }
```

## 可直接貼用的 SVG 定義

```svg
<defs>
  <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#383838"/>
  </marker>
  <marker id="arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#c21e26"/>
  </marker>
  <marker id="arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#184799"/>
  </marker>
</defs>
```

## 底牆與分區

```svg
<rect width="100%" height="100%" fill="#f6f4ec"/>
<rect x="40" y="92" width="176" height="332" rx="0" fill="rgba(17,17,17,0.02)" stroke="#111111" stroke-width="2"/>
```

## 節錄：一般節點、核心連線與主焦點

```svg
<line x1="432" y1="204" x2="432" y2="268" stroke="#c21e26" stroke-width="2.4" marker-end="url(#arrow-accent)"/>
<line x1="532" y1="320" x2="704" y2="320" stroke="#c21e26" stroke-width="2.4" marker-end="url(#arrow-accent)"/>
<rect x="440" y="228" width="60" height="12" rx="0" fill="#f6f4ec"/>
<text x="470" y="237" fill="#c21e26" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">JSON-RPC</text>
<rect x="332" y="132" width="200" height="72" rx="0" fill="#f6f4ec"/>
<rect x="332" y="132" width="200" height="72" rx="0" fill="#ffffff" stroke="#111111" stroke-width="2"/>
<rect x="340" y="140" width="44" height="12" rx="0" fill="transparent" stroke="rgba(17,17,17,0.40)" stroke-width="2"/>
<text x="362" y="149" fill="#111111" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">GATEWAY</text>
<text x="432" y="172" fill="#111111" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">RPC 與驗證閘道</text>
<text x="432" y="188" fill="#383838" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">core/ · protocol/ · WsGate</text>
<rect x="332" y="268" width="200" height="96" rx="0" fill="#f6f4ec"/>
<rect x="332" y="268" width="200" height="96" rx="0" fill="#c21e26" stroke="#111111" stroke-width="2"/>
<rect x="340" y="276" width="32" height="12" rx="0" fill="transparent" stroke="#ffffff" stroke-width="2"/>
<text x="356" y="285" fill="#ffffff" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">CORE</text>
<text x="432" y="316" fill="#ffffff" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">Agent 與權限引擎</text>
<text x="432" y="336" fill="#f6f4ec" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">agent/ · policy · sandbox/mgr</text>
```
