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
    "跳到文字框": "Skip to the text box",
    "長按圖片儲存": "Hold the picture to save it",
    "你是在別的 App 裡開啟這個網頁，它不能直接下載。長按下面的圖選「儲存」，或從右上角的選單改用瀏覽器開啟。": "You opened this page inside another app, which cannot download files. Hold the picture below and choose Save, or open the page in your browser from the menu in the corner.",
    "✎ 畫我的圖": "✎ Make my diagram",
    "★ 收藏 ({0})": "★ Saved ({0})",
    "切換語言": "Switch language",

    /* Filters */
    "篩選與切換控制列": "Filters",
    "系統架構圖": "Architecture",
    "Agent 流程圖": "Flowchart",
    "工具時序圖": "Sequence",
    "架構": "Arch",
    "流程": "Flow",
    "時序": "Seq",
    "搜尋風格": "Search styles",
    "淺色": "Light",
    "深色": "Dark",
    "顯示 {0} / {1} 套風格": "{0} of {1} styles",
    "全部風格": "All styles",
    "彩色與生活": "Colourful",
    "清水模建築專題": "Concrete",
    "經典技術預設": "Core presets",
    "藝術與平面史": "Art & print",
    "工業與儀器": "Industrial",
    "特殊技法與互動": "Interactive",
    "客製氛圍配色": "Moods",
    "社群投稿": "Community",
    "✦ 我的自訂": "✦ My styles",

    /* Tags: the English search box matches these */
    "儀器": "Instrument",
    "動畫": "Animated",
    "單色": "Monochrome",
    "奢華": "Luxe",
    "工業": "Industrial",
    "幾何": "Geometric",
    "航太": "Aerospace",
    "藝術": "Art",
    "金屬": "Metal",
    "預設": "Preset",
    "高對比": "High contrast",
    "清水模": "Concrete", "玻璃": "Glass", "木作": "Wood", "光影": "Light", "家具掛飾": "Furniture",
    "印刷": "Print", "互動": "Interactive", "客製": "Custom", "工程": "Engineering", "手繪": "Hand-drawn",
    "極簡": "Minimal", "海報": "Poster", "清玻": "Clear glass", "紋理": "Texture", "終端": "Terminal",
    "編輯部": "Editorial", "自然": "Natural", "茶玻": "Tea glass", "襯線": "Serif", "長虹玻璃": "Fluted glass",
    "霧玻": "Frosted glass",
    "典雅": "Elegant", "可愛": "Cute", "台灣": "Taiwan", "彩色": "Colourful", "復古": "Retro", "東方": "East Asian", "活潑": "Playful",
    "溫暖": "Warm", "獨立刊物": "Zine", "粉彩": "Pastel", "霓虹": "Neon",

    /* Cards */
    "自訂": "Custom",
    "社群": "Community",
    "新": "New",
    "把 Mermaid 變成圖片": "Turn Mermaid into a picture",
    "其他用法": "Other ways to use it",
    "交給你的 AI": "Hand it to your AI",
    "把這句話和你的流程貼給 ChatGPT、Claude 或 Gemini，它會給你一個連結，打開就是畫好的圖。": "Send this sentence and your process to ChatGPT, Claude or Gemini. It answers with a link that opens the finished picture.",
    "請讀 https://seafoamhare.github.io/diagram-style-gallery/llms.txt ，挑一套適合的風格，幫我把這個流程畫成圖：": "Read https://seafoamhare.github.io/diagram-style-gallery/llms.txt , pick a style that fits, and draw this process for me:",
    "複製這句話": "Copy the sentence",
    "怎麼說，結果會更好": "What to say for a better picture",
    "放進 README 和 CI": "For your README and CI",
    "一行指令把 Mermaid 換成淺色和深色兩版 SVG，原始碼收在圖下面。不用安裝 Chromium。": "One command turns Mermaid into SVG for light and dark mode and folds the source away under it. No Chromium to install.",
    "複製指令": "Copy the command",
    "用 GitHub Action 自動更新": "Update it with a GitHub Action",
    "讓 AI 幫你畫": "Let your AI draw it",
    "用指令放進 README": "Use it in a README",
    "Mermaid 主題比較": "Mermaid themes compared",
    "僅 {0}": "{0} only",
    "加入收藏": "Save",
    "取消收藏": "Remove from saved",
    "加入並排對比（最多 4 套）": "Compare side by side (up to 4)",
    "✓ 對比中": "✓ Comparing",
    "＋ 對比": "+ Compare",
    "刪除": "Delete",
    "檢視": "View",
    "由 {0} 投稿": "by {0}",
    "改作自 {0} 的 {1}（MIT 授權）": "Adapted from {1} by {0} (MIT)",
    "沒有符合條件的風格": "No styles match",
    "重設全部篩選": "Reset filters",
    "這裡留給你的風格": "This spot is for your style",
    "開始做一套": "Start building",
    "怎麼投稿": "How it works",

    /* Toasts */
    "已複製 {0}": "Copied {0}",
    "複製失敗，請手動選取": "Copy failed. Please select the text manually.",
    "並排對比最多可選 4 套風格": "You can compare up to 4 styles",
    "找不到連結中的風格": "The style in this link was not found",
    "連結中的配方無法讀取": "The recipe in this link could not be read",
    "已開啟連結裡的圖，你改的是自己的一份": "Opened the diagram in this link. Your changes stay with you",
    "已套用連結裡的風格": "This link's style is in use",
    "主色色碼": "Main colour code",
    "{0} 在這個底色上看不清楚，圖裡改用 {1}": "{0} is hard to read on this background, so the picture uses {1}",
    "色碼要像 #1b4f9c 這樣": "A colour code looks like #1b4f9c",
    "我的舊圖與範本…": "Saved & templates…",
    "我的舊圖": "My earlier diagrams",
    "（刪除全部舊圖）": "(Delete all of these)",
    "刪除清單裡的舊圖嗎？畫面上這張會留著。": "Delete the earlier diagrams in this list? The one on screen stays.",
    "範本": "Templates",
    "用途": "Use",
    "用途不限": "Any use",
    "簡報": "Slides",
    "報告與論文": "Reports & papers",
    "手冊與公告": "Handbooks & notices",
    "技術文件": "Technical docs",
    "教學": "Teaching",
    "貼文與海報": "Posts & posters",
    "列印": "Printing",
    "分享連結": "Share link",
    "連結": "link",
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
    "適用情境：": "Best for: ",
    "CSS 變數": "CSS variables",
    "複製完整規格": "Copy full spec",
    "含尺寸、字級、線寬與可直接貼用的 SVG 定義": "Sizes, type, line weights and paste-ready SVG defs",
    "完整規格": "full spec",
    "＋ 加入對比": "+ Compare",
    "✓ 已在對比": "✓ In compare",
    "☆ 收藏": "☆ Save",
    "★ 已收藏": "★ Saved",
    "下載": "Download",

    /* Composer toolbar & stage */
"↩ 換回我原本的圖": "↩ Back to my diagram",    "復原 (⌘Z)": "Undo (⌘Z)",
    "重做 (⇧⌘Z)": "Redo (⇧⌘Z)",
    "材質": "Materials",
    "已依未鎖定圖層混搭新組合 🎲": "Shuffled the unlocked layers 🎲",
    "節點主字": "Node title", "副標文字": "Node subtitle", "焦點節點": "Focal node", "牆面標籤": "Wall label",
"玻璃內標籤": "Label on glass",

    /* My diagram */
    "換方向": "Flip direction",
    "文字看得懂之後，圖會出現在這裡。": "The picture appears here once the text can be read.",
    "第 {0} 行：{1}": "Line {0}: {1}",
    "還沒有內容": "Nothing here yet",
    "看不懂「{0}」": "Could not read “{0}”",
    "括號或引號沒有收尾：「{0}」": "Unclosed bracket or quote: “{0}”",
    "連線後面缺少節點：「{0}」": "The link has no target node: “{0}”",
    "多了一個 end": "Unexpected end",
    "不能連到包住自己的 subgraph「{0}」": "a box cannot link to the subgraph it is in: “{0}”",
    "subgraph「{0}」缺少 end": "subgraph “{0}” has no end",
    "「{0}」沒有收尾": "“{0}” is never closed",
    "圖太大（{0}），請拆成幾張": "The diagram is too large ({0}). Split it into several.",

    /* Export */
    "全套 3 張 HTML": "All 3 as HTML",
    "正在下載全套 3 份獨立 HTML（架構 / 流程 / 時序）": "Downloading 3 standalone HTML files",
    "5 層配方 JSON": "the 5-layer recipe JSON",
    "文字還有地方看不懂，修好後就能下載或分享": "Part of the text could not be read. Fix it to download or share",
    "放大": "Enlarge",
    "縮小": "Shrink",
    "放大檢視": "Enlarged view",
    "貼上先前匯出的 5 層配方 JSON：": "Paste a 5-layer recipe JSON you exported earlier:",
    "未匯入，JSON 欄位值無效：{0}": "Not imported. Invalid values in: {0}",
    "已成功匯入配方 JSON ✓": "Recipe imported ✓",
    "JSON 格式錯誤，請確認後再試": "That is not valid recipe JSON",
    "儲存失敗：瀏覽器空間不足或已停用儲存，請先用「複製 JSON」備份": "Could not save: browser storage is full or disabled. Use Copy JSON as a backup.",
    "已更新「{0}」✓": "Updated “{0}” ✓",
    "刪除失敗：瀏覽器已停用儲存": "Could not delete: browser storage is disabled",
    "已刪除自訂風格": "Style deleted",
    "自訂材質風格": "Custom material style",
    "使用者於材質工坊自訂組裝": "Built in the Composer",
    "自訂專案架構、流程與時序圖表": "Your own architecture, flow and sequence diagrams",
    "底牆": "Wall", "節點": "Node", "焦點": "Focus", "遠端": "Remote",
    "牆：": "Wall: ", "玻：": "Glass: ", "框：": "Node: ","無": "none",

    /* Submit dialog */
    "投稿到圖鑑": "Submit to the gallery",
    "風格名稱": "Style name",
    "例如：夜市招牌的黃底紅字": "e.g. Night-market signs, red on yellow",
    "前往 GitHub 送出": "Continue on GitHub",
    "取消": "Cancel",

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
    "圖的外框": "Frame around the diagram",
    "素面紙": "Plain", "P-cone 清水模": "Tie-hole concrete", "杉板紋板模": "Board-formed", "工程格線": "Grid", "點陣紙": "Dots", "和紙纖維": "Washi", "CRT 掃描": "CRT",
    "無光束": "No beam", "斜射晨光": "Morning light", "雙束天光": "Twin skylights", "藝廊頂光": "Gallery light",
    "無陰影": "No shadow", "離牆軟陰影": "Soft lift", "硬邊日照影": "Hard sun", "Riso 錯版": "Riso offset",
    "無玻璃細線": "No glass", "茶色玻璃": "Tea glass", "玉砂霧玻": "Frosted", "超白清玻": "Clear", "煙燻黑玻": "Smoked",
    "美術館掛畫": "Gallery frame", "實木層板底": "Wood shelf", "檜木紋核心": "Hinoki core", "左側模組條": "Module bar", "極簡扁平框": "Flat", "實心焦點塊": "Solid focus", "角色色塊": "Colour blocks", "手繪白板框": "Sketchy",
    "極簡細線（無玻璃）": "Hairline (no glass)",
    "胡桃 × 板岩藍": "Walnut × slate blue", "玻璃青 × 鋼鐵藍": "Glass teal × steel blue", "耐候鏽 × 冷鋼藍": "Rust × cold steel",
    "抹茶綠 × 焙茶棕": "Matcha × hojicha", "琥珀金 × 月光青": "Amber × moonlight", "風格紅 × 鈷藍": "De Stijl red × cobalt",
    "純清水模": "Plain concrete", "暖灰泥": "Warm plaster", "冷銀灰": "Cool silver", "象牙紙": "Ivory paper", "藍圖淡藍": "Blueprint pale", "泛黃海報": "Aged poster", "玄武黑模": "Basalt", "深夜靛藍": "Midnight indigo",
    "櫻花粉": "Cherry pink", "檸檬奶": "Lemon cream", "薄荷": "Mint", "晴空藍": "Sky blue", "群青藍": "Ultramarine", "夜紫": "Night violet",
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
    "網站只匿名統計人次和按鈕的使用次數，不用 cookie，也不含你的圖和文字。": "The site only counts visits and button uses, anonymously and without cookies. Your diagrams and text are not part of it.",

    /* Writing, picking and downloading */
    "改名": "Rename",
    "用這套畫我的圖": "Use this for my diagram",
    "改一套成你喜歡的樣子，在「更多」裡按投稿。收錄後會有自己的一頁，卡片標上你的 GitHub 帳號。": "Change a style until you like it, then choose Submit under More. Once accepted it gets a page of its own, and the card carries your GitHub name.",
    "試試別的關鍵字，或清除篩選。": "Try another word, or clear the filters.",
    "完整規格在 {0} ，能開網頁的話請先讀完再畫。": "The full spec is at {0} . If you can open web pages, read it before drawing.",
    "我的圖：": "My diagram:",
    "我的圖：（把你的步驟、系統說明或 Mermaid 貼在這裡）": "My diagram: (paste your steps, system description or Mermaid here)",
    "複製給 AI": "Copy for AI",
    "色票（點一下複製）": "Colors (click to copy)",
    "下載與開發者選項": "Downloads and developer options",
    "下載 SVG": "Download SVG",
    "下載 PNG": "Download PNG",
    "傳送或儲存圖片": "Send or save picture",
    "圖太大，連結放不下，請改傳圖片": "Too large for a link. Send the picture instead.",
    "下載 HTML": "Download HTML",
    "開原始 HTML": "Open source HTML",
    "複製 CSS 變數": "Copy CSS variables",
    "複製 JSON": "Copy JSON",
    "匯入 JSON": "Import JSON",
    "「{0}」的說明，貼給 AI 就能照著畫": "the {0} brief, ready to paste into any AI chat",
    "用這套": "Use this one",
    "新的名稱：": "New name:",
    "貼上 Mermaid，或直接打步驟：": "Paste Mermaid, or just type steps:",
    "現在是範例，貼上或打字就會換成你的。": "This is a sample. Paste or type to replace it.",
    "{0} 個方塊 · {1} 條線": "Boxes: {0} · Lines: {1}",
    "{0} 個角色 · {1} 則訊息": "{0} participants · {1} messages",
    "清空": "Clear",
    "略過 {0} 行不像步驟的文字": "{0} lines left out that are not steps",
    "略過 {0} 行樣式設定，外觀由風格決定": "{0} style lines skipped; the look comes from the style",
    "這裡還不會畫 {0}，可以請 AI 照這個風格畫": "{0} cannot be drawn here yet. An AI can draw it in this style",
    "這裡不會自己想內容，請選一個範本來改，或請 AI 列出步驟再貼上": "This page does not make up content. Start from a template, or ask an AI to list the steps and paste them here",
    "這是用符號拼出來的圖，方塊並排時讀不出誰連到誰，可以請 AI 改寫成步驟": "This is a picture made of characters. With boxes side by side, the links cannot be read. An AI can rewrite it as steps",
    "這是 SVG 圖檔的內容，請貼上原本的步驟或 Mermaid": "This is the content of an SVG file. Paste the original steps or Mermaid instead",
    "請 AI 整理成步驟": "Ask an AI to list the steps",
    "文字裡還有 {0} 張圖，這裡只畫第一張": "{0} more diagrams in this text; only the first is drawn",
    "內容還是一段文章？先請你用的 AI 整理成步驟，再把它的回覆整段貼回來。": "Still a paragraph of prose? Ask your AI assistant to turn it into steps first, then paste its whole reply here.",
    "複製「請整理成步驟」給 AI": "Copy “turn this into steps” for an AI",
    "（把你的內容貼在這裡）": "(paste your text here)",
    "我的 {0}": "My {0}",
    "我的風格": "My style",
    "正在產生圖片…": "Making the picture…",
    "已複製圖片，可以直接貼到簡報": "Picture copied. Paste it into your slides.",
    "覺得好用嗎？傳給也要畫流程圖的人。": "Was this useful? Pass it on to someone who draws flowcharts too.",
    "這套風格是你調出來的，要不要放進圖鑑？": "You made this style. Would you like it in the gallery?",
    "分享這個網站": "Share this site",
    "★ 在 GitHub 給星": "★ Star on GitHub",
    "不用了": "No thanks",
    "這個瀏覽器不能複製圖片，請改用下載 PNG": "This browser can't copy pictures. Use Download PNG instead.",
    "這套和圖鑑裡的一樣，先換個顏色或材質再投稿": "This is identical to a gallery style. Change a color or material before submitting.",
    "請先取個名字": "Please give it a name",
    "寫一句靈感來源，會印在卡片上": "Say in one sentence what inspired it. It is printed on the card.",
    "風格連結": "Style link",
    "沒有 GitHub 帳號？": "No GitHub account?",
    "複製風格連結": "Copy a link to the style",
    "傳給朋友，他們打開就能用你的風格畫圖。": "and send it to friends. They can draw with your style right away.",
    "自訂風格": "Custom style",
    "這是上一版的圖": "This is the previous version",
    "範例": "Sample",
    "有些字看不清楚，幫我修正": "Some text is hard to read. Fix it",
    "原色": "Original",
    "自己選顏色": "Pick any color",
    "藍": "Blue",
    "綠": "Green",
    "橘": "Orange",
    "紅": "Red",
    "紫": "Purple",
    "已換成新貼的圖，舊的可以按「換回」": "Replaced with what you pasted. The old one is a click away.",
    "給 AI 的說明": "the brief for your AI",
    "切換成淺色": "Switch to light",
    "切換成深色": "Switch to dark",
    "已存成「{0}」，在所有風格的最前面": "Saved as {0}, first in the gallery",
    "更新這套風格": "Update this style",
    "存成我的風格": "Save as my style",
    "另存成新的風格": "Save as a new style",
    "免費流程圖產生器｜打字就能畫，43 套風格，免登入": "Free flowchart maker with 43 Mermaid styles, no sign-up",
    "打幾行步驟或貼上 Mermaid，自動排成流程圖，套用藍圖、蒙德里安、清水模等 43 套風格，下載 PNG 或 SVG。免費、免登入。": "Turn plain steps or Mermaid flowcharts into styled diagrams: blueprint, Bauhaus, risograph and 30 more. Download PNG or SVG. Free, no account.",
    "幾行字，變成好看的流程圖": "Turn a few lines of text into a polished flowchart",
    "打幾行步驟或貼上 Mermaid，從 43 套風格挑一套，下載 PNG 或 SVG。免費、免登入、無浮水印。": "Type steps or paste Mermaid, pick one of 43 styles, download PNG or SVG. Free, no sign-up, no watermark.",
    "或從範本開始改": "Or start from a template",
    "全部範本": "All templates",
    "流程圖範本": "Flowchart templates",
    "你打的字": "What you type",
    "看這套風格": "See this style",
    "換一套風格看看": "Try another style",
    "從範本開始": "Start from a template",
    "從範本開始…": "Templates…",
    "日常流程圖": "Everyday process",
    "日常": "Everyday",
    "看日常流程": "Everyday process",
    "← 所有風格": "← All styles",
    "深淺不限": "Light & dark",
    "看架構圖": "Architecture",
    "看流程圖": "Flowchart",
    "看時序圖": "Sequence",
    "複製給 AI 畫": "Copy for an AI to draw",
    "寫法說明": "How to write it",
    "一行一個步驟，或用 -> 連起來。結尾加「？」會變成判斷。「有貨？ -> 出貨：有」會在線上寫「有」。": "One step per line, or join steps with ->. End with ? for a decision. \"In stock? -> Ship: yes\" writes \"yes\" on the line.",
    "編號清單、Excel 表格、Mermaid 的流程圖、時序圖和狀態圖、整段 AI 回覆都可以直接貼。「如果有貨就出貨，否則通知客戶」會畫成兩條路。內容只存在你的瀏覽器。": "Numbered lists, spreadsheet rows, Mermaid flowcharts, sequence and state diagrams, and whole AI replies can be pasted as they are. \"If paid, ship it, otherwise send a reminder\" becomes two paths. Your text stays in your browser.",
    "⤢ 放大": "⤢ Enlarge",
    "⇄ 換方向": "⇄ Flip",
    "複製圖片": "Copy image",
    "更多": "More",
    "點圖中的方塊，可以直接改字、標重點、加下一步。": "Click a box to rename it, highlight it or add a step.",
    "複製成 Mermaid 主題": "Copy as Mermaid theme",
    "給只能顯示 Mermaid 原本樣子的地方，例如 GitHub 和 Notion": "For places that only show Mermaid's own drawing, such as GitHub and Notion",
    "Mermaid 主題，貼在圖的第一行": "the Mermaid theme. Paste it as the first line of the diagram",
    "改這個方塊": "Change this box",
    "版面": "Page shape",
    "版面自動": "Page: auto",
    "簡報 16:9": "Slide 16:9",
    "A4 直式": "A4 portrait",
    "A4 橫式": "A4 landscape",
    "方形貼文": "Square post",
    "限動 9:16": "Story 9:16",
    "放到投影片上字只有 {0} 級，建議拆成兩張": "On a slide the words are only {0} pt. Better split it in two",
    "印在 A4 上字只有 {0} 級，建議拆成兩張": "Printed on A4 the words are only {0} pt. Better split it in two",
    "方塊上的字": "Words in the box",
    "標成重點": "Highlight",
    "＋ 下一步": "+ Next step",
    "完成": "Done",
    "新步驟": "New step",
    "這個字要在文字裡改。": "This one has to be changed in the text.",
    "帶我去": "Take me there",
    "這張圖要在文字裡加步驟。": "Add steps to this one in the text.",
    "「{0}」前面沒有線連過來，是不是「{1}」？": "Nothing leads to “{0}”. Is it “{1}”?",
    "改成同一個": "Make them one",
    "把錯誤複製給 AI": "Copy the error for your AI",
    "連結裡沒有圖的文字，請對方重新傳一次完整的連結": "This link has no diagram in it. Ask for the complete link",
    "這看起來是比較表，不是有先後的流程，畫成流程圖會讓人誤會": "This looks like a comparison table, not steps in order. A flowchart of it would mislead",
    "風格": "Style",
    "隨便換一套": "Surprise me",
    "主色": "Main color",
    "進階設定": "Advanced settings",
    "預覽用的圖": "Preview with",
    "我的圖": "Mine",
    "五層材質": "Five material layers",
    "隨機混搭": "Shuffle",
    "只換沒有鎖定的層": "Only changes unlocked layers",
    "分享": "Share",
    "並排": "Side by side",
    "疊圖": "Overlay",
    "收錄後它會有自己的一頁，卡片標上你的 GitHub 帳號，每個人都能用它畫圖。配方會自動填進 GitHub 投稿單，到那邊按送出就好。": "Once accepted it gets a page of its own, the card carries your GitHub name, and everyone can draw with it. The recipe is filled into a GitHub form for you, where you press submit.",
    "靈感來源，一句話": "Inspiration, in one sentence",
    "明暗": "Light or dark",
    "示範圖": "Sample diagram",
    "你的內容": "Your content",
    "步驟或 Mermaid": "Steps or Mermaid",
    "標題（可不填）": "Title (optional)",
    "預覽與下載": "Preview and download",
    "外觀": "Look",
  };

  // en/index.html is the English home page: it never turns Chinese in place.
  const ROOT = globalThis.document ? document.documentElement.dataset : {}; // tools/build.mjs has no page

  let unsure = false; // the reader's browser prefers another language than the page
  function detect() {
    if (ROOT.home) return "en";
    const asked = new URLSearchParams(location.search).get("lang");
    if (asked === "en" || asked === "zh") return asked;
    try {
      const saved = localStorage.getItem(STORAGE_LANG);
      if (saved === "en" || saved === "zh") return saved;
    } catch {}
    if (/^zh\b/i.test(navigator.language || "")) return "zh";
    // Someone who was sent a link to a diagram or a style gets it in their language. The home page itself stays what its
    // address says, Chinese here and English at en/, so that search engines never index one as the other.
    if (location.hash.length > 1 || !globalThis.document) return "en";
    unsure = true;
    return "zh";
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
    unsure = false;
    try { localStorage.setItem(STORAGE_LANG, next); } catch {}
    if (ROOT.home && next !== "en") { location.href = `${ROOT.home}${location.hash}`; return; }
    apply();
    listeners.forEach((fn) => fn());
  }

  function apply() {
    document.documentElement.lang = lang === "en" ? "en" : "zh-Hant";
    localize(document.querySelector("title"));
    localize(document.body);
  }

  window.I18N = {
    t,
    localize,
    apply,
    setLang,
    onChange: (fn) => listeners.push(fn),
    get lang() { return lang; },
    get unsure() { return unsure; },
    EN,
  };
})();
