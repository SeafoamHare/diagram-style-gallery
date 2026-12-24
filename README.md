# Diagram Style Gallery & Material Composer

一個零依賴、免打包的靜態視覺風格標本館與 **5 層材質自由組裝工坊**，收錄 **35 套圖表設計風格 × 102 份獨立 HTML 向量圖表**，並支援即時拆解更換底牆、光影、玻璃隔間、家具方框與色票，一鍵匯出獨立 `.html` 與可複用 Prompt／JSON。

- **GitHub Pages 線上展示（啟用 Pages 後）**：https://seafoamhare.github.io/diagram-style-gallery/
- **直接開啟材質工坊**：https://seafoamhare.github.io/diagram-style-gallery/#composer

## 快速使用

### 1. 本機直接瀏覽（免伺服器）
直接雙擊開啟 [`index.html`](./index.html) 即可完整使用全部功能（包含「圖鑑瀏覽 Gallery」與「✦ 材質工坊 Composer」）。

或在本機啟動靜態伺服器：
```bash
python3 -m http.server 8080
# 開啟 http://localhost:8080
```

### 2. 部署到 GitHub Pages
推送到 GitHub 後，於 **Settings → Pages → Build and deployment** 選擇 `Deploy from a branch`（`main` / `/ (root)`），約 1 分鐘即可獲得線上展示站網址。

## 兩大核心模式

### 圖鑑瀏覽（Gallery）
- **6 大風格系列**（清水模專題 11 / 經典預設 8 / 藝術史 5 / 工業儀器 4 / 特殊互動 5 / 客製氛圍 2）＋ 材質快篩與搜尋（`/`）。
- **全域三圖切換**（系統架構圖 / Agent 流程圖 / 工具時序圖）。
- **沉浸式燈箱**（`←`/`→` 切換、`1`/`2`/`3` 切圖、點擊色票複製 Hex）。
- **並排格線對比（2–4 套）** 與 **⇄ 左右滑桿疊圖比對**。

### ✦ 材質工坊（Composer）
- **5 層正交材質拆解**：① 底牆材質（素面／P-cone 清水模／杉板紋／工程格線／點陣／和紙／CRT）· ② 空間光影（晨光／雙束天光／藝廊頂光＋軟／硬陰影／Riso 錯版）· ③ 玻璃隔間（長虹／茶玻／玉砂霧玻／超白清玻／煙燻玻＋鋁軌／點支五金）· ④ 家具與掛飾方框（美術館雙線畫框／實木層板／檜木紋核心／模組色條／實心焦點／手繪）· ⑤ 色彩、動線與字體。
- **三張圖即時 0ms 連動**：架構圖、流程圖、時序圖共用同一套即時配方。
- **直覺互動**：畫布點擊任意元件自動展開對應材質層、每層可獨立鎖定 🔒 搭配「🎲 混搭」、完整 Undo/Redo（`⌘Z`）、即時 **WCAG AA 對比度守衛** 與一鍵自動修正。
- **多元匯出**：存入瀏覽器「我的自訂」分頁（支援與 35 套並排對比）、複製 5 層風格 Prompt、複製／匯入 JSON、以及 **一鍵下載單張或全套 3 張自包含獨立 `.html` 成品檔**。

## 目錄結構

```text
diagram-style-gallery/
├── index.html          # 圖鑑與材質工坊入口
├── styles.css          # 淺色工作室／深色暗房雙主題樣式
├── app.js              # 圖鑑篩選、燈箱、收藏、並排對比與滑桿疊圖
├── templates.js        # 三圖語意化即時 SVG 引擎、WCAG 守衛與獨立 HTML 匯出器
├── composer.js         # 5 層材質工坊控制面板、鎖層混搭與自訂風格持久化
├── catalog.js          # 靜態風格目錄資料（支援 file:// 直接載入）
├── catalog.json        # 標準 JSON 目錄
├── profiles/           # 35 份可複用風格配方 JSON
├── thumbs/             # 102 張最佳化預覽縮圖
└── specimens/          # 35 套風格 × 原始獨立 HTML 向量圖表（共 102 檔）
```
