# Diagram Style Gallery

一個零依賴、免打包的靜態視覺風格標本館，收錄 **35 套圖表設計風格 × 102 份獨立 HTML 向量圖表**（系統架構圖、流程圖、時序圖）以及對應的可複用風格配方（`profiles/*.json`）。

## 快速使用

### 1. 本機直接瀏覽（免伺服器）
直接雙擊開啟 [`index.html`](./index.html) 即可完整使用全部功能（搜尋、系列與材質篩選、全域三圖切換、向量燈箱檢視、2–4 套並排對比、左右滑桿疊圖、一鍵複製色票與風格 Prompt）。

或在本機啟動靜態伺服器：
```bash
python3 -m http.server 8080
# 開啟 http://localhost:8080
```

### 2. 部署到 GitHub Pages
將本 repo 推送到 GitHub 後，於 **Settings → Pages → Build and deployment** 選擇 `Deploy from a branch`（`main` / `/ (root)`），約 1 分鐘即可獲得線上展示站網址。

## 目錄結構

```text
diagram-style-gallery/
├── index.html          # 視覺挑選網站入口
├── styles.css          # 淺色工作室／深色暗房雙主題樣式
├── app.js              # 篩選、燈箱、收藏、並排對比與滑桿疊圖邏輯
├── catalog.js          # 靜態風格目錄資料（支援 file:// 直接載入）
├── catalog.json        # 同內容標準 JSON（便於腳本或工具讀取）
├── profiles/           # 35 份可複用風格規格與 AI Prompt JSON
├── thumbs/             # 102 張最佳化預覽縮圖（總覽頁流暢載入）
└── specimens/          # 35 套風格 × 原始獨立 HTML 向量圖表（共 102 檔）
```

## 內建 6 大風格系列

- **清水模建築專題（11 套）**：原版純清水模、長虹玻璃／茶玻／霧面玉砂／超白清玻家具掛飾版、光影切面、清玻璃幕牆、檜木格柵、光・玻・木總合、暗室天光、杉板紋板模
- **經典技術預設（8 套）**：Blueprint、Editorial Default、Graphite Copper、Mono-Print（各淺／深色）
- **藝術與平面史（5 套）**：蒙德里安風格派、蘇式建構主義、包浩斯德紹、浮世繪和紙版畫、Risograph 雙色油印
- **工業與儀器（4 套）**：NASA 阿波羅技術手冊、Braun 德國功能主義、瑞士國際主義地鐵圖、CRT 螢光示波器
- **特殊技法與互動（5 套）**：互動點擊展開 `explore`、動態演示 `motion`、手繪白板風 `sketchy`、終端機 `terminal`、滿版點陣 `full-dotted`
- **客製氛圍配色（2 套）**：抹茶綠 × 米白紙、深夜靛藍 × 琥珀金
