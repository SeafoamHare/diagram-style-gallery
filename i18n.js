/* ==========================================================================
   Diagram Style Gallery — Traditional Chinese / English UI
   Chinese is the source language: strings stay readable where they are used, and
   EN maps each one to English. `localize(root)` translates rendered markup;
   `t()` covers strings with values in them. User text and SVGs are left alone.
   ========================================================================== */
(function () {
  "use strict";

  const STORAGE_LANG = "dsg_lang_v1";

  const EN = {
    /* Header & navigation */
    "跳到圖鑑": "Skip to gallery",
    "技術圖表的視覺風格圖鑑": "A visual style library for technical diagrams",
    "{0} 套風格 · {1} 份圖表": "{0} styles · {1} diagrams",
    "讓架構圖好看又一致。挑一套風格，貼上 Mermaid 就能換上，也能複製規格交給 AI 照著畫。免費、免登入。":
      "Make architecture diagrams look good and match. Pick a style, paste your Mermaid to restyle it, or copy the spec for your AI agent. Free, no sign-up.",
    "✎ 畫我的圖": "✎ Restyle my diagram",
    "主要模式切換": "Main views",
    "圖鑑瀏覽": "Gallery",
    "✦ 材質工坊": "✦ Composer",
    "★ 收藏 ({0})": "★ Saved ({0})",
    "☾ 深色暗房": "☾ Dark",
    "☀ 淺色工作室": "☀ Light",
    "切換語言": "Switch language",

    /* Filters */
    "篩選與切換控制列": "Filters",
    "全站示意圖類型": "Diagram type",
    "系統架構圖": "Architecture",
    "Agent 流程圖": "Flowchart",
    "工具時序圖": "Sequence",
    "架構": "Arch",
    "流程": "Flow",
    "時序": "Seq",
    "搜尋風格、玻璃、木作、安藤、色票...": "Search styles, glass, wood, Ando, #hex...",
    "搜尋風格": "Search styles",
    "全部明暗": "Any tone",
    "淺色": "Light",
    "深色": "Dark",
    "顯示 {0} / {1} 套風格": "{0} of {1} styles",
    "全部風格": "All styles",
    "清水模建築專題": "Concrete",
    "經典技術預設": "Core presets",
    "藝術與平面史": "Art & print",
    "工業與儀器": "Industrial",
    "特殊技法與互動": "Interactive",
    "客製氛圍配色": "Moods",
    "社群投稿": "Community",
    "✦ 我的自訂": "✦ My styles",

    /* Tags */
    "清水模": "Concrete", "玻璃": "Glass", "木作": "Wood", "光影": "Light", "家具掛飾": "Furniture",
    "印刷": "Print", "互動": "Interactive", "儀器": "Instrument", "動畫": "Animated", "單色": "Monochrome",
    "奢華": "Luxe", "客製": "Custom", "工業": "Industrial", "工程": "Engineering", "幾何": "Geometric",
    "手繪": "Hand-drawn", "極簡": "Minimal", "海報": "Poster", "清玻": "Clear glass", "紋理": "Texture",
    "終端": "Terminal", "編輯部": "Editorial", "自然": "Natural", "航太": "Aerospace", "茶玻": "Tea glass",
    "藝術": "Art", "襯線": "Serif", "金屬": "Metal", "長虹玻璃": "Fluted glass", "霧玻": "Frosted glass",
    "預設": "Preset", "高對比": "High contrast", "自訂": "Custom",

    /* Cards */
    "精選": "Featured",
    "社群": "Community",
    "僅 {0}": "{0} only",
    "加入收藏": "Save",
    "取消收藏": "Remove from saved",
    "加入並排對比（最多 4 套）": "Compare side by side (up to 4)",
    "✓ 對比中": "✓ Comparing",
    "＋ 對比": "+ Compare",
    "刪除": "Delete",
    "刪除此自訂風格": "Delete this style",
    "帶入材質工坊自由改色與換材質": "Open in the Composer to change colours and materials",
    "✦ 微調": "✦ Remix",
    "檢視": "View",
    "直接開啟 {0}": "Open {0}",
    "{0}（點擊複製）": "{0} (click to copy)",
    "由 {0} 投稿": "by {0}",
    "沒有符合條件的風格": "No styles match",
    "試試清除關鍵字、切換分類，或切到「✦ 材質工坊」自己組裝一套全新風格。":
      "Clear the search, switch category, or build a new style in the ✦ Composer.",
    "重設全部篩選": "Reset filters",
    "這裡留給你的風格": "This spot is for your style",
    "在材質工坊調好一套，按「投稿」就能送出。收錄後卡片會標上你的 GitHub 帳號。":
      "Build one in the Composer and press Submit. Once accepted, the card carries your GitHub handle.",
    "開始做一套": "Start building",
    "怎麼投稿": "How it works",

    /* Toasts */
    "已複製 {0}": "Copied {0}",
    "複製失敗，請手動選取": "Copy failed. Please select the text manually.",
    "已從收藏移除": "Removed from saved",
    "已加入收藏 ★": "Saved ★",
    "並排對比最多可選 4 套風格": "You can compare up to 4 styles",
    "已在工坊載入「{0}」的材質層": "Loaded “{0}” in the Composer",
    "找不到連結中的風格": "The style in this link was not found",
    "連結中的配方無法讀取": "The recipe in this link could not be read",
    "已開啟分享的配方": "Opened the shared recipe",
    "分享連結": "share link",
    "匯出失敗，請改用線上版網站再試": "Export failed. Try again on the online version.",
    "已下載 {0}": "Downloaded {0}",
    "確定要刪除這套自訂風格嗎？": "Delete this style?",

    /* Compare */
    "對比清單": "Compare list",
    "移除 {0}": "Remove {0}",
    "再選 1 套即可對比": "Pick one more to compare",
    "開始並排對比 ({0})": "Compare ({0})",
    "清空": "Clear",
    "風格對比": "Compare styles",
    "風格視覺對比": "Compare styles",
    "並排格線": "Grid",
    "⇄ 滑桿疊圖比對": "⇄ Slider",
    "切換靜態快覽": "Use previews",
    "切換即時向量": "Use live vector",
    "✕ 關閉": "✕ Close",
    "關閉": "Close",
    "（無此圖，顯示{0}）": "(not available, showing {0})",
    "左側：": "Left:",
    "右側：": "Right:",
    "⇄ 拖曳滑桿或按 ←／→ 比較細節": "⇄ Drag the handle or press ← / →",
    "疊圖位置": "Slider position",

    /* Inspector */
    "上一套 (←)": "Previous (←)",
    "下一套 (→)": "Next (→)",
    "關閉 (Esc)": "Close (Esc)",
    "切換靜態預覽": "Show preview",
    "新分頁開原檔 ↗": "Open original ↗",
    "🔗 分享": "🔗 Share",
    "風格定位與靈感": "Style and inspiration",
    "適用情境：": "Best for: ",
    "色票系統（點擊複製 Hex）": "Palette (click to copy hex)",
    "複製整組 CSS 變數": "Copy as CSS variables",
    "CSS 變數": "CSS variables",
    "交給 AI 照著畫": "Hand it to your AI",
    "✎ 用這套畫我的圖": "✎ Restyle my diagram",
    "複製風格 Prompt": "Copy style prompt",
    "複製完整規格": "Copy full spec",
    "含尺寸、字級、線寬與可直接貼用的 SVG 定義": "Sizes, type, line weights and paste-ready SVG defs",
    "複製給 agent 的一行指令": "Copy one-line agent instruction",
    "請先閱讀 {0}，再依照其中規格繪製我的圖表。": "Read {0} first, then draw my diagram following that spec.",
    "agent 指令": "agent instruction",
    "完整規格": "full spec",
    "「{0}」風格 Prompt": "the “{0}” prompt",
    "✦ 在材質工坊微調此風格": "✦ Remix in Composer",
    "複製 Profile JSON": "Copy profile JSON",
    "＋ 加入對比": "+ Compare",
    "✓ 已在對比": "✓ In compare",
    "☆ 收藏": "☆ Save",
    "★ 已收藏": "★ Saved",
    "下載": "Download",
    "其他格式": "Other formats",

    /* Composer toolbar & stage */
    "載入基底風格": "Load a base style",
    "基底：{0}": "Based on: {0}", "↩ 換回我原本的圖": "↩ Back to my diagram", "載入現成風格當基底…": "Start from a style…",
    "已載入「{0}」為基底": "Loaded “{0}” as the base",
    "工坊即時圖表切換": "Diagram shown in the Composer",
    "✎ 我的圖": "✎ My diagram",
    "🎲 混搭": "🎲 Shuffle",
    "僅隨機混搭未鎖定的圖層": "Randomise the unlocked layers",
    "復原 (⌘Z)": "Undo (⌘Z)",
    "重做 (⇧⌘Z)": "Redo (⇧⌘Z)",
    "💡 直接點圖中的底牆、玻璃隔間、方框或連線，右側面板會跳到對應的材質層。":
      "💡 Click the wall, a glass zone, a box or a connector in the diagram to jump to its material layer.",
    "材質": "Materials",
    "所有文字與底色皆通過 ≥ 4.5:1 對比檢查": "All text passes the ≥ 4.5:1 contrast check",
    "點擊一鍵微調墨色與強調色至 WCAG AA ≥ 4.5:1": "Click to adjust ink and accent to WCAG AA ≥ 4.5:1",
    "點擊自動修正": "click to fix",
    "已自動修正對比度至 WCAG AA ✓": "Contrast fixed to WCAG AA ✓",
    "已依未鎖定圖層混搭新組合 🎲": "Shuffled the unlocked layers 🎲",
    "節點主字": "Node title", "副標文字": "Node subtitle", "焦點節點": "Focal node", "牆面標籤": "Wall label",
    "核心路徑標籤": "Core path label", "遠端路徑標籤": "Remote path label", "玻璃內標籤": "Label on glass",

    /* My diagram */
    "Mermaid 原始碼": "Mermaid source",
    "貼上 flowchart／graph 語法，下方立即套用目前的風格。內容只存在你的瀏覽器。":
      "Paste flowchart / graph syntax and the current style applies instantly. Your text stays in this browser.",
    "標題（選填）": "Title (optional)",
    "換方向": "Flip direction",
    "放入範例": "Load example",
    "語法提示": "Syntax help",
    "支援節點形狀 [ ] ( ) { } [( )] {{ }} ([ ])、虛線 -.->、粗線 ==>、線上文字 -->|文字|、subgraph。<br/> 之後的文字會變成副標。加上 :::core 指定主焦點，另有 :::ext、:::store、:::opt、:::sandbox、:::input。class 名稱若是 external、db、cache、user 也看得懂。":
      "Supports node shapes [ ] ( ) { } [( )] {{ }} ([ ]), dashed -.->, thick ==>, link text -->|text| and subgraph. Text after <br/> becomes the subtitle. Add :::core to pick the focal node; also :::ext, :::store, :::opt, :::sandbox, :::input. Class names such as external, db, cache and user work too.",
    "{0} 個節點 · {1} 條連線": "{0} nodes · {1} links",
    "已忽略 {0} 行 style／classDef，外觀由風格決定": "{0} style/classDef lines ignored; the style decides the look",
    "巢狀 subgraph 已併入最外層": "Nested subgraphs were merged into the outer one",
    "貼上 Mermaid 後，圖會出現在這裡。": "Paste Mermaid and your diagram appears here.",
    "第 {0} 行：{1}": "Line {0}: {1}",
    "還沒有內容": "Nothing here yet",
    "目前只支援 flowchart／graph，還不支援 {0}": "Only flowchart / graph is supported so far, not {0}",
    "第一行請寫 flowchart LR 或 graph TD": "Start with flowchart LR or graph TD",
    "看不懂「{0}」": "Could not read “{0}”",
    "括號或引號沒有收尾：「{0}」": "Unclosed bracket or quote: “{0}”",
    "連線後面缺少節點：「{0}」": "The link has no target node: “{0}”",
    "多了一個 end": "Unexpected end",
    "subgraph「{0}」缺少 end": "subgraph “{0}” has no end",
    "圖太大（{0}），請拆成幾張": "The diagram is too large ({0}). Split it into several.",

    /* Export */
    "🔗 複製分享連結": "🔗 Copy share link",
    "把配方（與你的圖）編進網址，對方打開就是同一套": "Packs the recipe (and your diagram) into the URL",
    "📋 複製 Prompt": "📋 Copy prompt",
    "💾 存成自訂風格": "💾 Save style",
    "🙌 投稿到圖鑑": "🙌 Submit to gallery",
    "{ } 複製 JSON": "{ } Copy JSON",
    "📥 匯入 JSON": "📥 Import JSON",
    "全套 3 張 HTML": "All 3 as HTML",
    "正在下載全套 3 份獨立 HTML（架構 / 流程 / 時序）": "Downloading 3 standalone HTML files",
    "5 層配方 JSON": "the 5-layer recipe JSON",
    "請先修正 Mermaid 語法，再匯出或分享": "Fix the Mermaid syntax before exporting or sharing",
    "放大": "Enlarge",
    "縮小": "Shrink",
    "放大檢視": "Enlarged view",
    "貼上先前匯出的 5 層配方 JSON：": "Paste a 5-layer recipe JSON you exported earlier:",
    "未匯入，JSON 欄位值無效：{0}": "Not imported. Invalid values in: {0}",
    "已成功匯入配方 JSON ✓": "Recipe imported ✓",
    "JSON 格式錯誤，請確認後再試": "That is not valid recipe JSON",
    "為這套自訂材質風格命名：": "Name this style:",
    "為這套自訂材質風格命名（沿用「{0}」會更新原本那套，改名則另存成新的一套）：":
      "Name this style (keep “{0}” to update it, or change the name to save a new one):",
    "我的材質組合 #{0}": "My style #{0}",
    "儲存失敗：瀏覽器空間不足或已停用儲存，請先用「複製 JSON」備份": "Could not save: browser storage is full or disabled. Use Copy JSON as a backup.",
    "已更新「{0}」✓": "Updated “{0}” ✓",
    "已儲存「{0}」到「我的自訂」✓": "Saved “{0}” to My styles ✓",
    "刪除失敗：瀏覽器已停用儲存": "Could not delete: browser storage is disabled",
    "已刪除自訂風格": "Style deleted",
    "自訂材質風格": "Custom material style",
    "使用者於材質工坊自訂組裝": "Built in the Composer",
    "自訂專案架構、流程與時序圖表": "Your own architecture, flow and sequence diagrams",
    "底牆": "Wall", "節點": "Node", "焦點": "Focus", "遠端": "Remote",
    "牆：": "Wall: ", "玻：": "Glass: ", "框：": "Node: ", "光：": "Light: ", "主色：": "Accent: ", "無": "none",

    /* Submit dialog */
    "投稿到圖鑑": "Submit to the gallery",
    "填好後會開啟 GitHub 的投稿單，內容已經幫你帶入，確認後按送出即可。需要 GitHub 帳號，不用 fork 也不用寫程式。":
      "This opens a pre-filled GitHub issue. Check it and press submit. You need a GitHub account, but no fork and no code.",
    "風格名稱": "Style name",
    "靈感來源（一句話）": "Inspiration (one line)",
    "例如：孟菲斯設計團體 1981": "e.g. Memphis Group, 1981",
    "你的 GitHub 帳號（會顯示在卡片上）": "Your GitHub handle (shown on the card)",
    "前往 GitHub 送出": "Continue on GitHub",
    "取消": "Cancel",
    "請填寫風格名稱與靈感來源": "Please fill in the name and inspiration",
    "GitHub 帳號格式不正確": "That does not look like a GitHub handle",

    /* Composer drawer */
    "已鎖定（混搭時不變更）": "Locked (shuffle skips it)",
    "未鎖定": "Unlocked",
    "自訂任意顏色": "Pick any colour",
    "底牆材質": "Wall", "空間光影": "Light & shadow", "玻璃隔間": "Glass zones", "家具與掛飾": "Nodes", "色彩、動線與字體": "Colour & type",
    "底牆色彩（選深色自動切換暗室文字）": "Wall colour (dark walls switch the text automatically)",
    "紋理濃淡": "Texture", "自然採光光束": "Light beams", "光束色溫": "Beam colour", "光束強度": "Beam strength",
    "物件離牆陰影 / 錯版": "Shadow / misregistration", "陰影濃度": "Shadow depth",
    "玻璃著色": "Glass tint", "玻璃霧度": "Haze", "隔間五金樣式": "Hardware", "玻璃框／五金色彩": "Frame colour",
    "無五金": "None", "上下鋁框軌": "Top/bottom rails", "點支角釘": "Corner pins",
    "物件語彙與收邊工藝": "Node style and trim", "主物件表面色（避免被牆吃掉）": "Node surface (keep it distinct from the wall)",
    "核心主件面色": "Focal node surface", "層板／模組條／收邊色": "Shelf / bar / trim colour", "導角造型": "Corners",
    "純直角 0px": "Square 0px", "微倒角 2px": "Slight 2px", "柔圓角 6px": "Soft 6px",
    "建築策展主題配色組合": "Colour pairs", "核心焦點主色": "Accent colour", "遠端 API 連線色": "Remote link colour", "主墨文字色": "Ink colour",
    "連線線寬": "Line weight", "極細 0.9": "Hairline 0.9", "標準 1.1": "Regular 1.1", "粗線 1.6": "Bold 1.6", "地鐵 2.1": "Transit 2.1",
    "標題字體與頁首飾條": "Title font and header bar", "現代無襯線": "Sans", "編輯部襯線": "Serif", "工程等寬": "Mono",
    "無飾條": "No bar", "細黑線": "Thin rule", "長虹條": "Fluted", "茶玻條": "Tea glass", "三材條": "Triad", "光縫線": "Light slit", "木格柵": "Louvre", "清玻線": "Clear glass", "原色條": "Primaries", "海報帶": "Poster band",
    "素面紙": "Plain", "P-cone 清水模": "Tie-hole concrete", "杉板紋板模": "Board-formed", "工程格線": "Grid", "點陣紙": "Dots", "和紙纖維": "Washi", "CRT 掃描": "CRT",
    "無光束": "No beam", "斜射晨光": "Morning light", "雙束天光": "Twin skylights", "藝廊頂光": "Gallery light",
    "無陰影": "No shadow", "離牆軟陰影": "Soft lift", "硬邊日照影": "Hard sun", "Riso 錯版": "Riso offset",
    "無玻璃細線": "No glass", "茶色玻璃": "Tea glass", "玉砂霧玻": "Frosted", "超白清玻": "Clear", "煙燻黑玻": "Smoked",
    "美術館掛畫": "Gallery frame", "實木層板底": "Wood shelf", "檜木紋核心": "Hinoki core", "左側模組條": "Module bar", "極簡扁平框": "Flat", "實心焦點塊": "Solid focus", "角色色塊": "Colour blocks", "手繪白板框": "Sketchy",
    "極簡細線（無玻璃）": "Hairline (no glass)",
    "胡桃 × 板岩藍": "Walnut × slate blue", "玻璃青 × 鋼鐵藍": "Glass teal × steel blue", "耐候鏽 × 冷鋼藍": "Rust × cold steel",
    "抹茶綠 × 焙茶棕": "Matcha × hojicha", "琥珀金 × 月光青": "Amber × moonlight", "風格紅 × 鈷藍": "De Stijl red × cobalt",
    "純清水模": "Plain concrete", "暖灰泥": "Warm plaster", "冷銀灰": "Cool silver", "象牙紙": "Ivory paper", "藍圖淡藍": "Blueprint pale", "泛黃海報": "Aged poster", "玄武黑模": "Basalt", "深夜靛藍": "Midnight indigo",
    "暖晨光": "Warm morning", "純白光": "Pure white", "藝廊琥珀": "Gallery amber", "冷月光": "Cool moonlight",
    "低鐵冰青": "Low-iron ice", "暖煙茶玻": "Smoked tea", "乳白玉砂": "Milky frost", "冷霧灰玻": "Cool fog", "琥珀暖玻": "Amber glass", "煙燻青黑": "Smoked teal",
    "藝廊純白": "Gallery white", "暖灰泥白": "Plaster white", "淺石灰": "Pale limestone", "礦物冷白": "Mineral white", "暗石面": "Dark stone", "深夜靛面": "Indigo face",
    "暖橡木": "Warm oak", "深胡桃": "Dark walnut", "淺鋁灰": "Pale aluminium", "氧化青鋼": "Oxide teal", "包浩斯黃": "Bauhaus yellow", "霧黑鐵": "Matte black iron",
    "霧黑鋁": "Matte black aluminium", "古銅棕": "Bronze", "低鐵青": "Low-iron teal", "陽極銀": "Anodised silver", "月銀白": "Moon silver",
    "棉紙白": "Cotton white", "淡檜木": "Pale hinoki", "冰青白": "Ice white", "柔藍底": "Soft blue", "暗木面": "Dark wood", "深海面": "Deep sea",
    "胡桃褐": "Walnut", "氧化青": "Oxide teal", "耐候鏽": "Rust", "工程藍": "Engineering blue", "抹茶綠": "Matcha green", "琥珀金": "Amber gold",
    "板岩藍": "Slate blue", "鋼鐵藍": "Steel blue", "焙茶棕": "Hojicha brown", "月光青": "Moonlight teal", "原色藍": "Primary blue",
    "炭墨": "Charcoal", "藏青": "Navy", "墨松": "Dark pine", "鈷藍": "Cobalt", "石灰白": "Limestone", "磷光綠": "Phosphor green",

    /* Footer */
    "在 GitHub 給星": "Star on GitHub",
    "投稿風格": "Submit a style",
    "回報問題": "Report a problem",
    "給 AI agent 的索引": "Index for AI agents",
    "所有風格頁面": "All style pages",
    "MIT 授權。所有風格與程式碼都可自由使用。": "MIT licensed. Use every style and all the code freely.",
  };

  function detect() {
    const asked = new URLSearchParams(location.search).get("lang");
    if (asked === "en" || asked === "zh") return asked;
    try {
      const saved = localStorage.getItem(STORAGE_LANG);
      if (saved === "en" || saved === "zh") return saved;
    } catch {}
    return /^zh\b/i.test(navigator.language || "") ? "zh" : "en";
  }

  let lang = detect();
  const listeners = [];

  function t(zh, ...values) {
    const s = lang === "en" && Object.hasOwn(EN, zh) ? EN[zh] : zh;
    return values.length ? s.replace(/\{(\d)\}/g, (m, i) => (values[i] === undefined ? m : values[i])) : s;
  }

  // Remembers the Chinese original of every static node, so switching back needs no reload.
  const originals = new WeakMap();
  const ATTRS = ["title", "placeholder", "aria-label"];

  function translateSlot(holder, key, read, write) {
    let slots = originals.get(holder);
    if (!slots) originals.set(holder, slots = {});
    if (slots[key] === undefined) slots[key] = read();
    const source = slots[key];
    const trimmed = source.trim();
    if (trimmed && Object.hasOwn(EN, trimmed)) write(source.replace(trimmed, () => t(trimmed)));
  }

  function localize(root) {
    const skip = (el) => el.closest("svg, iframe, script, style, [data-raw]");
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.nodeValue.trim() && !skip(node.parentElement)) {
        translateSlot(node, "text", () => node.nodeValue, (v) => { node.nodeValue = v; });
      }
    }
    for (const el of [root, ...root.querySelectorAll("[title], [placeholder], [aria-label]")]) {
      if (!el.getAttribute || skip(el)) continue;
      for (const attr of ATTRS) {
        if (el.hasAttribute(attr)) translateSlot(el, attr, () => el.getAttribute(attr), (v) => el.setAttribute(attr, v));
      }
    }
  }

  function setLang(next) {
    lang = next;
    try { localStorage.setItem(STORAGE_LANG, next); } catch {}
    apply();
    listeners.forEach((fn) => fn());
  }

  function apply() {
    document.documentElement.lang = lang === "en" ? "en" : "zh-Hant";
    localize(document.body);
  }

  window.I18N = {
    t,
    localize,
    apply,
    setLang,
    onChange: (fn) => listeners.push(fn),
    get lang() { return lang; },
    EN,
  };
})();
