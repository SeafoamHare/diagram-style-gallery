# Risograph 雙色油印（Risograph · 2-Ink Cobalt & Coral）

再生米紙網點肌理，僅用鈷藍與珊瑚紅兩色油墨印製，每個節點皆帶 4px 錯版紅墨位移套印效果。

照這份規格畫圖時：保留使用者的內容，只套用這裡的外觀。所有數值都量自官方標本。

- 靈感: 獨立出版孔版雙色油印（鈷藍＋珊瑚紅錯版套印）
- 適合: 創意獨立專案、技術電子報、活潑有溫度的架構圖
- 明暗: light
- 官方標本: https://seafoamhare.github.io/diagram-style-gallery/specimens/risograph/architecture.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/risograph/flowchart.html · https://seafoamhare.github.io/diagram-style-gallery/specimens/risograph/sequence.html

## 視覺工藝

再生米紙 #f7f2e7 疊加雙色細網點，全圖僅用鈷藍 #1d4499 與珊瑚紅 #c43326 雙墨，節點套用 4px 錯版紅墨偏移濾鏡。

## 色彩

| 名稱 | Hex |
| --- | --- |
| 再生紙 | `#f7f2e7` |
| 淡米白 | `#fcf9f2` |
| 鈷藍墨 | `#1d4499` |
| 珊瑚紅 | `#c43326` |
| 藍灰墨 | `#2b4f9e` |

```css
:root {
  --color-paper: #f7f2e7;
  --color-ink: #1d4499;
  --color-muted: #2b4f9e;
  --color-accent: #c43326;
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
| 主焦點（全圖唯一） | 200×96 | `rgba(196,51,38,0.08)` | `#c43326` 1.2px | 6px |  | `url(#riso-misreg)` |
| 一般服務 | 200×72 | `#fcf9f2` | `#1d4499` 1px | 6px |  | `url(#riso-misreg)` |
| 使用者／輸入端 | 152×72 | `rgba(43,79,158,0.10)` | `#3e5da3` 1px | 6px |  | `url(#riso-misreg)` |
| 外部系統 | 216×64 | `rgba(29,68,153,0.03)` | `rgba(29,68,153,0.30)` 1px | 6px |  | `url(#riso-misreg)` |
| 選用元件 | 216×64 | `rgba(29,68,153,0.02)` | `rgba(29,68,153,0.20)` 1px | 6px | `4,3` | `url(#riso-misreg)` |
| 隔離沙箱 | 216×80 | `rgba(196,51,38,0.05)` | `rgba(196,51,38,0.50)` 1.2px | 6px | `4,4` | `url(#riso-misreg)` |
| 儲存 | 216×64 | `rgba(29,68,153,0.05)` | `#2b4f9e` 1px | 6px |  | `url(#riso-misreg)` |

## 連線

| 顏色 | 線寬 | 虛線 | 標本中的數量 |
| --- | --- | --- | --- |
| `#2b4f9e` | 1px | `4,3` | 4× |
| `#1d4499` | 1.2px |  | 3× |
| `#c43326` | 1.4px |  | 3× |
| `#2b4f9e` | 1.2px |  | 2× |

## 字體

- 頁面標題: 'Instrument Serif', 'Noto Serif', 'Noto Serif TC', serif; clamp(1.5rem, 2.4vw + 0.75rem, 2rem); weight 400; letter-spacing -0.02em
- mono = `'Geist Mono', ui-monospace, monospace`, sans = `'Geist', 'Noto Sans TC', system-ui, sans-serif`, serif = `'Instrument Serif', 'Noto Serif TC', serif`

| 字族 | 字級 | 字重 | 字距 | 顏色 | 用在 |
| --- | --- | --- | --- | --- | --- |
| sans | 12px | 600 |  | `#1d4499` | hare chat / tui, Envoy Gateway, RPC 與驗證閘道 |
| sans | 12px | 500 |  | `#2b4f9e` | 核心決策, 隔離沙箱, 內部服務 |
| mono | 9px | 400 |  | `#2b4f9e` | cli/ · tui/ · rpc, TLS :443 · IP list, core/ · protocol/ · WsGate |
| mono | 8px | 400 | 0.06em | `#1d4499` `#3e5da3` `#c43326` `#2b4f9e` | WSS :443, TCP :7437, WS :7438 |
| mono | 7px | 400 | 0.14em | `#3e5da3` `#1d4499` `#c43326` `#2b4f9e` | CLIENT & INGRESS, HARE-CORE POD, CLI / TUI |

標本的英數小字為 7–9px，適合全寬顯示。圖會縮小（例如放進 README）時，請把所有字級一起放大到至少 11px。

## 可直接貼用的 SVG 定義

```svg
<defs>
  <marker id="arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#2b4f9e"/>
  </marker>
  <marker id="arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#c43326"/>
  </marker>
  <marker id="arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
    <polygon points="0 0, 8 3, 0 6" fill="#1d4499"/>
  </marker>
  <pattern id="riso-grain" width="16" height="16" patternUnits="userSpaceOnUse">
    <circle cx="3" cy="3" r="0.7" fill="rgba(29,68,153,0.10)"/>
    <circle cx="11" cy="11" r="0.6" fill="rgba(196,51,38,0.08)"/>
  </pattern>
  <filter id="riso-misreg" x="-6%" y="-6%" width="116%" height="116%">
    <feOffset in="SourceGraphic" dx="4" dy="4" result="shifted"/>
    <feColorMatrix in="shifted" type="matrix"
      values="0 0 0 0 0.77  0 0 0 0 0.20  0 0 0 0 0.15  0 0 0 0.26 0" result="redplate"/>
    <feMerge>
      <feMergeNode in="redplate"/>
      <feMergeNode in="SourceGraphic"/>
    </feMerge>
  </filter>
</defs>
```

## 底牆與分區

```svg
<rect width="100%" height="100%" fill="#f7f2e7"/>
<rect width="100%" height="100%" fill="url(#riso-grain)"/>
<rect x="40" y="92" width="176" height="332" rx="8" fill="rgba(29,68,153,0.02)" stroke="rgba(29,68,153,0.10)" stroke-width="0.8"/>
```

## 節錄：一般節點、核心連線與主焦點

```svg
<line x1="432" y1="204" x2="432" y2="268" stroke="#c43326" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<line x1="532" y1="320" x2="704" y2="320" stroke="#c43326" stroke-width="1.4" marker-end="url(#arrow-accent)"/>
<rect x="440" y="228" width="60" height="12" rx="2" fill="#f7f2e7"/>
<text x="470" y="237" fill="#c43326" font-size="8" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.06em">JSON-RPC</text>
<rect x="332" y="132" width="200" height="72" rx="6" fill="#f7f2e7"/>
<rect x="332" y="132" width="200" height="72" rx="6" fill="#fcf9f2" stroke="#1d4499" stroke-width="1" filter="url(#riso-misreg)"/>
<rect x="340" y="140" width="44" height="12" rx="2" fill="transparent" stroke="rgba(29,68,153,0.40)" stroke-width="0.8"/>
<text x="362" y="149" fill="#1d4499" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">GATEWAY</text>
<text x="432" y="172" fill="#1d4499" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">RPC 與驗證閘道</text>
<text x="432" y="188" fill="#2b4f9e" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">core/ · protocol/ · WsGate</text>
<rect x="332" y="268" width="200" height="96" rx="6" fill="#f7f2e7"/>
<rect x="332" y="268" width="200" height="96" rx="6" fill="rgba(196,51,38,0.08)" stroke="#c43326" stroke-width="1.2" filter="url(#riso-misreg)"/>
<rect x="340" y="276" width="32" height="12" rx="2" fill="transparent" stroke="rgba(196,51,38,0.50)" stroke-width="0.8"/>
<text x="356" y="285" fill="#c43326" font-size="7" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle" letter-spacing="0.08em">CORE</text>
<text x="432" y="316" fill="#1d4499" font-size="12" font-weight="600" font-family="'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', sans-serif" text-anchor="middle">Agent 與權限引擎</text>
<text x="432" y="336" fill="#2b4f9e" font-size="9" font-family="'Geist Mono', ui-monospace, monospace" text-anchor="middle">agent/ · policy · sandbox/mgr</text>
```
