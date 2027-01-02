#!/usr/bin/env node
/*
MIT License

Copyright (c) 2026 SeafoamHare

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
/*
MIT License

Copyright (c) 2025 Cathryn Lavery

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
import * as node_fs from "node:fs";
import * as node_path from "node:path";
import * as node_util from "node:util";

const dsgModule0 = (() => {
const FILES = {"config.json":"{\"defaultStyle\":\"blueprint\",\"home\":{\"styles\":[\"porcelain\",\"blueprint\",\"memphis\",\"sketchy\",\"synthwave\"],\"templates\":[\"leave-request\",\"returns\",\"onboarding\",\"research\",\"experiment\",\"order-system\"],\"kinds\":{\"architecture\":\"order-system\",\"sequence\":\"login\",\"state\":\"order-status\"}},\"gallery\":{\"cardsAtATime\":12,\"mix\":[\"city\",\"color\",\"art\",\"color\",\"concrete\",\"city\",\"color\",\"industrial\",\"custom\",\"color\",\"presets\",\"interactive\"],\"boards\":[\"concrete\",\"memphis\",\"porcelain\",\"concrete-light\",\"ukiyoe\",\"bauhaus\"],\"kraft\":[\"concrete-wood\",\"concrete-cedar\",\"mondrian\",\"seventies\",\"matcha\",\"apollo\",\"braun\",\"homework-grid\",\"paris\",\"beijing\",\"risograph\",\"sketchy\"],\"tape\":[\"sketchy\",\"risograph\",\"riso-pink-green\",\"homework-grid\",\"seventies\",\"mono-print\",\"macaron\"]},\"shareCard\":{\"styles\":[\"tokyo\",\"porcelain\",\"sketchy\",\"memphis\"],\"dark\":[\"taipei\",\"blueprint-dark\",\"default-dark\",\"deco-gold\"],\"templates\":[\"order-system\",\"login\",\"leave-request\"]}}","content/gallery.json":"{\"categories\":[{\"id\":\"all\",\"label\":\"全部風格\",\"en\":\"All\"},{\"id\":\"color\",\"label\":\"彩色與生活\",\"en\":\"Colour & Everyday\"},{\"id\":\"city\",\"label\":\"城市\",\"en\":\"Cities\"},{\"id\":\"concrete\",\"label\":\"清水模建築專題\",\"en\":\"Concrete Series\"},{\"id\":\"presets\",\"label\":\"經典技術預設\",\"en\":\"Core Presets\"},{\"id\":\"art\",\"label\":\"藝術與平面史\",\"en\":\"Art & Print\"},{\"id\":\"industrial\",\"label\":\"工業與儀器\",\"en\":\"Industrial & Tech\"},{\"id\":\"interactive\",\"label\":\"特殊技法與互動\",\"en\":\"Special & Interactive\"},{\"id\":\"custom\",\"label\":\"客製氛圍配色\",\"en\":\"Custom Moods\"}],\"diagrams\":[{\"id\":\"everyday\",\"zh\":\"日常流程圖\",\"en\":\"Everyday process\"},{\"id\":\"architecture\",\"zh\":\"架構圖\",\"en\":\"Architecture\"},{\"id\":\"flowchart\",\"zh\":\"流程圖\",\"en\":\"Flowchart\"},{\"id\":\"sequence\",\"zh\":\"時序圖\",\"en\":\"Sequence\"}],\"sources\":{\"diagram-design\":{\"url\":\"https://github.com/cathrynlavery/diagram-design\",\"holder\":\"Cathryn Lavery\",\"copyright\":\"Copyright (c) 2025 Cathryn Lavery\",\"license\":\"LICENSES/diagram-design-MIT.txt\"}},\"styles\":[\"concrete-fluted\",\"concrete-bronze\",\"concrete-frosted\",\"concrete-clear\",\"concrete-atelier\",\"concrete-shadow\",\"concrete-light\",\"concrete-glass\",\"concrete-wood\",\"concrete-cedar\",\"concrete\",\"blueprint\",\"blueprint-dark\",\"default\",\"default-dark\",\"graphite\",\"graphite-dark\",\"mono-print\",\"mono-print-dark\",\"mondrian\",\"constructivism\",\"bauhaus\",\"ukiyoe\",\"risograph\",\"apollo\",\"braun\",\"swiss\",\"crt\",\"matcha\",\"indigo-amber\",\"explore\",\"motion\",\"sketchy\",\"terminal\",\"full-dotted\",\"memphis\",\"porcelain\",\"synthwave\",\"riso-pink-green\",\"macaron\",\"klein-blue\",\"seventies\",\"homework-grid\",\"swiss-red-poster\",\"deco-gold\",\"london\",\"tokyo\",\"paris\",\"new-york\",\"singapore\",\"shanghai\",\"hong-kong\",\"beijing\",\"dubai\",\"sydney\",\"taipei\"],\"templateGroups\":[{\"id\":\"work\",\"zh\":\"工作\",\"en\":\"Work\"},{\"id\":\"shop\",\"zh\":\"開店\",\"en\":\"Shop\"},{\"id\":\"school\",\"zh\":\"學校\",\"en\":\"School\"},{\"id\":\"software\",\"zh\":\"軟體\",\"en\":\"Software\"}],\"templates\":[\"leave-request\",\"overtime\",\"travel-expenses\",\"purchasing\",\"onboarding\",\"org-chart\",\"repairs\",\"event\",\"returns\",\"complaints\",\"order-fulfilment\",\"restaurant\",\"thesis\",\"research\",\"experiment\",\"water-cycle\",\"stuck\",\"order-system\",\"login\",\"order-status\",\"pull-request\"],\"guides\":[\"mermaid-to-image\",\"mermaid-themes\",\"draw-with-ai\",\"mermaid-in-readme\"]}","content/base-recipe.json":"{\"wallTexture\":\"pcone\",\"wallColor\":\"#dad9d4\",\"wallIntensity\":0.13,\"lightMode\":\"none\",\"lightColor\":\"#fff9e8\",\"lightOpacity\":0.24,\"shadowMode\":\"soft\",\"shadowStrength\":0.13,\"glassType\":\"fluted\",\"glassColor\":\"#e4eceb\",\"glassOpacity\":0.54,\"glassBorderColor\":\"#2d3033\",\"glassHardware\":\"rail\",\"nodeStyle\":\"gallery\",\"nodeSurface\":\"#faf9f5\",\"nodeSecondary\":\"#f1f0eb\",\"nodeHeroFill\":\"#faf4ea\",\"nodeRadius\":0,\"trimColor\":\"#cfc9be\",\"inkColor\":\"#1c1d1f\",\"mutedColor\":\"#404347\",\"accentColor\":\"#85421a\",\"linkColor\":\"#27475e\",\"strokeWeight\":1.1,\"titleFont\":\"sans\",\"eyebrowTag\":\"CONCRETE · FLUTED GLASS & GALLERY FRAMES\",\"headerBar\":\"fluted\",\"frame\":\"none\"}","content/styles/apollo/style.json":"{\"name\":{\"zh\":\"NASA 阿波羅技術手冊\",\"en\":\"Apollo Flight Manual Schematic\"},\"category\":\"industrial\",\"mode\":\"light\",\"tags\":[\"工業\",\"工程\",\"航太\",\"紋理\"],\"inspiration\":{\"zh\":\"1969 Apollo 太空飛行系統技術手冊圖紙\",\"en\":\"1969 Apollo flight-system manuals\"},\"summary\":{\"zh\":\"四周是 A–D、1–3 的工程座標圖框，鋪製圖格線，底部有標題欄（TITLE / SHEET / SCALE），像從太空船手冊撕下來的一頁。\",\"en\":\"An A–D / 1–3 coordinate frame, a drafting grid and a title block (TITLE / SHEET / SCALE) along the bottom, like a page torn from a spacecraft manual.\"},\"bestFor\":{\"zh\":\"硬核工程架構、系統規範書、硬體／嵌入式與底層系統\",\"en\":\"Hardcore engineering, specifications, hardware, embedded and systems work\"},\"spec\":{\"zh\":\"舊檔案米紙 #f2efe4 搭配四周 A-D/1-3 座標工程外框、40px 製圖細格與底部工程標題欄，航太橘 #b83f0b 與飛行藍 #1b4d78 標記關鍵通道。\",\"en\":\"Archive paper #f2efe4 inside an A–D / 1–3 coordinate frame, a fine 40px drafting grid and an engineering title block at the bottom; NASA orange #b83f0b and flight blue #1b4d78 mark key channels.\"},\"swatches\":[{\"hex\":\"#f2efe4\",\"zh\":\"檔案紙\",\"en\":\"Archive paper\"},{\"hex\":\"#faf8f1\",\"zh\":\"圖紙白\",\"en\":\"Drawing white\"},{\"hex\":\"#16191d\",\"zh\":\"墨黑\",\"en\":\"Ink black\"},{\"hex\":\"#b83f0b\",\"zh\":\"航太橘\",\"en\":\"Aerospace orange\"},{\"hex\":\"#1b4d78\",\"zh\":\"飛行藍\",\"en\":\"Flight blue\"}],\"recipe\":{\"wallTexture\":\"grid\",\"wallColor\":\"#f2efe4\",\"wallIntensity\":0.08,\"lightMode\":\"none\",\"lightColor\":\"#fff9e8\",\"lightOpacity\":0.22,\"shadowMode\":\"none\",\"shadowStrength\":0.12,\"glassType\":\"none\",\"glassColor\":\"#e4eceb\",\"glassOpacity\":0.45,\"glassBorderColor\":\"#3f444c\",\"glassHardware\":\"none\",\"nodeStyle\":\"flat\",\"nodeSurface\":\"#faf8f1\",\"nodeSecondary\":\"#ebe7d9\",\"nodeHeroFill\":\"#eddfd0\",\"nodeRadius\":0,\"trimColor\":\"#3f444c\",\"inkColor\":\"#16191d\",\"mutedColor\":\"#3f444c\",\"accentColor\":\"#b83f0b\",\"linkColor\":\"#1b4d78\",\"strokeWeight\":1.1,\"titleFont\":\"sans\",\"eyebrowTag\":\"APOLLO FLIGHT MANUAL SCHEMATIC\",\"headerBar\":\"none\",\"frame\":\"coordinates\"}}","content/styles/bauhaus/style.json":"{\"name\":{\"zh\":\"包浩斯德紹\",\"en\":\"Bauhaus Dessau · 1923\"},\"category\":\"art\",\"mode\":\"light\",\"tags\":[\"藝術\",\"幾何\",\"極簡\"],\"inspiration\":{\"zh\":\"德國包浩斯學院（紅圓・藍方・黃三角構成主義）\",\"en\":\"The Bauhaus school: red circle, blue square, yellow triangle\"},\"summary\":{\"zh\":\"溫潤暖紙底配紅圓藍方黃三角標誌，方框左側嵌以 5px 紅／藍／黃模組原色色條，比蒙德里安更節制耐看。\",\"en\":\"Warm paper with the red-circle, blue-square, yellow-triangle mark, and a 5px red, blue or yellow module bar on each box. Calmer than Mondrian.\"},\"bestFor\":{\"zh\":\"現代設計系統、教育型架構圖、設計工程團隊\",\"en\":\"Modern design systems, teaching diagrams, design-engineering teams\"},\"spec\":{\"zh\":\"暖紙底 #f4efe2、純直角白盒、節點左側嵌入 5px 紅／藍／黃模組實色條，頁首附經典三幾何徽標。\",\"en\":\"Warm paper #f4efe2, square white boxes with a 5px solid red, blue or yellow module bar on the left; the header carries the three classic shapes.\"},\"swatches\":[{\"hex\":\"#f4efe2\",\"zh\":\"德紹紙\",\"en\":\"Dessau paper\"},{\"hex\":\"#ffffff\",\"zh\":\"純白\",\"en\":\"Pure white\"},{\"hex\":\"#b82922\",\"zh\":\"包浩斯紅\",\"en\":\"Bauhaus red\"},{\"hex\":\"#1d4c8a\",\"zh\":\"包浩斯藍\",\"en\":\"Bauhaus blue\"},{\"hex\":\"#d9a404\",\"zh\":\"包浩斯黃\",\"en\":\"Bauhaus yellow\"}],\"recipe\":{\"wallTexture\":\"none\",\"wallColor\":\"#f4efe2\",\"wallIntensity\":0.08,\"lightMode\":\"none\",\"lightColor\":\"#ffffff\",\"lightOpacity\":0.15,\"shadowMode\":\"none\",\"shadowStrength\":0.1,\"glassType\":\"none\",\"glassColor\":\"#ffffff\",\"glassOpacity\":0.3,\"glassBorderColor\":\"#161616\",\"glassHardware\":\"none\",\"nodeStyle\":\"stripe\",\"nodeSurface\":\"#ffffff\",\"nodeSecondary\":\"#f0eadc\",\"nodeHeroFill\":\"#f7eae8\",\"nodeRadius\":0,\"trimColor\":\"#d9a404\",\"inkColor\":\"#161616\",\"mutedColor\":\"#42403b\",\"accentColor\":\"#b82922\",\"linkColor\":\"#1d4c8a\",\"strokeWeight\":1.4,\"titleFont\":\"sans\",\"eyebrowTag\":\"BAUHAUS DESSAU · 1923\",\"headerBar\":\"shapes\",\"frame\":\"none\"}}","content/styles/beijing/style.json":"{\"name\":{\"zh\":\"北京・宮牆與琉璃瓦\",\"en\":\"Beijing · Palace Walls & Glazed Tiles\"},\"category\":\"city\",\"mode\":\"light\",\"added\":\"2026-12-27\",\"tags\":[\"城市\",\"東方\",\"襯線\"],\"inspiration\":{\"zh\":\"故宮的黃琉璃瓦、紅牆與門釘，殿前的藍底金字匾額，樑上描金的彩畫\",\"en\":\"The yellow glazed tiles, red walls and studded doors of the Forbidden City, the blue and gold plaques over its halls, and its gilded painted beams\"},\"summary\":{\"zh\":\"每個方塊都有一道黃琉璃瓦的屋簷，兩端微微翹起；重點方塊是釘著金色門釘的朱紅大門。連線是描金的漆線，分組上緣是一道蓋著瓦的宮牆，標題是藍底金框的匾額。底部是天壇、太和殿和長城的天際線。\",\"en\":\"Every box has eaves of yellow glazed tiles with slightly raised ends, and the key box is a vermilion door with gold studs. Lines are gilded lacquer, groups sit under a palace wall topped with tiles, and the title is a blue plaque in a gold frame. A skyline with the Temple of Heaven, the Hall of Supreme Harmony and the Great Wall runs along the bottom.\"},\"bestFor\":{\"zh\":\"文化與歷史主題、組織制度與審批流程、節慶活動\",\"en\":\"Culture and history, approvals and organisational rules, festive events\"},\"spec\":{\"zh\":\"漢白玉底 #f3f1ea，白色方塊配墨框 #2b2320，上緣一排 8px 高的黃琉璃瓦 #e0a92e，兩端各伸出 6px 並微微翹起；主角方塊實心朱紅 #a8322a，左右各一排金色門釘。連線寬 4.8px、直角轉彎，石青 #1f4e79 中間一道細金線，重點路徑用朱紅，選用連線改細虛線。分組細紅框，上緣一道紅牆蓋著瓦。標題是置中的匾額，石青牌面、金框、四角回紋，字為白色。底邊一排 120px 高的淡灰天際線，後面是長城的山稜，屋頂帶朱紅和石青；不要的話把底牆材質換成素面紙。\",\"en\":\"White marble #f3f1ea; white boxes with ink outlines #2b2320 under an 8px row of yellow glazed tiles #e0a92e whose ends reach 6px out and turn up slightly. The key box is solid vermilion #a8322a with a row of gold studs on each side. Lines are 4.8px with square corners, azurite blue #1f4e79 with a fine gold line in the middle, the core path in vermilion, and thin dashes for optional links. Groups have a thin red outline and a tiled red wall along the top. The title is a centred plaque in azurite with a gold frame, fret corners and white lettering. A 120px pale grey skyline runs along the bottom edge, with the ridge of the Great Wall behind it and roofs in soft vermilion and blue. Choose plain paper as the wall to leave it out.\"},\"swatches\":[{\"hex\":\"#f3f1ea\",\"zh\":\"漢白玉\",\"en\":\"White marble\"},{\"hex\":\"#e0a92e\",\"zh\":\"琉璃黃\",\"en\":\"Glazed yellow\"},{\"hex\":\"#a8322a\",\"zh\":\"宮牆紅\",\"en\":\"Palace red\"},{\"hex\":\"#1f4e79\",\"zh\":\"石青\",\"en\":\"Azurite\"},{\"hex\":\"#fffdf7\",\"zh\":\"紙白\",\"en\":\"Paper white\"},{\"hex\":\"#2b2320\",\"zh\":\"墨\",\"en\":\"Ink\"}],\"recipe\":{\"wallTexture\":\"skyline-beijing\",\"wallColor\":\"#f3f1ea\",\"wallIntensity\":0.12,\"lightMode\":\"none\",\"lightColor\":\"#ffffff\",\"lightOpacity\":0.15,\"shadowMode\":\"none\",\"shadowStrength\":0.12,\"glassType\":\"palace-wall\",\"glassColor\":\"#e4ddcd\",\"glassOpacity\":0.6,\"glassBorderColor\":\"#a8322a\",\"glassHardware\":\"none\",\"nodeStyle\":\"palace-gate\",\"nodeSurface\":\"#fffdf7\",\"nodeSecondary\":\"#f1eadb\",\"nodeHeroFill\":\"#f8e0d8\",\"nodeRadius\":0,\"trimColor\":\"#e0a92e\",\"inkColor\":\"#2b2320\",\"mutedColor\":\"#59504a\",\"accentColor\":\"#a8322a\",\"linkColor\":\"#1f4e79\",\"strokeWeight\":2,\"titleFont\":\"serif\",\"eyebrowTag\":\"BEIJING · PALACE\",\"headerBar\":\"plaque\",\"frame\":\"none\",\"lineStyle\":\"lacquer\"}}","content/styles/blueprint/style.json":"{\"name\":{\"zh\":\"工程藍圖（淺）\",\"en\":\"Blueprint · Light Preset\"},\"category\":\"presets\",\"mode\":\"light\",\"basedOn\":\"diagram-design\",\"tags\":[\"工程\",\"預設\",\"極簡\"],\"inspiration\":{\"zh\":\"傳統建築工程藍圖與系統白皮書\",\"en\":\"Classic engineering blueprints and system white papers\"},\"summary\":{\"zh\":\"清爽淡藍紙底與沉穩藏青線條，高辨識度、零干擾，最適合日常工程設計文件與 README。\",\"en\":\"Pale blue paper and steady navy lines. Highly legible, zero distraction, and the best everyday choice for design docs and READMEs.\"},\"bestFor\":{\"zh\":\"系統設計文件、RFC、技術部落格與團隊協作\",\"en\":\"System design docs, RFCs, engineering blogs, team collaboration\"},\"spec\":{\"zh\":\"藍圖淡藍紙底 #f4f7fb、藏青主墨 #1a2744、工程藍強調色 #1b4f9c，簡潔圓角與正交連線。\",\"en\":\"Pale blueprint paper #f4f7fb, navy ink #1a2744 and engineering-blue accent #1b4f9c, with modest rounded corners and orthogonal connectors.\"},\"swatches\":[{\"hex\":\"#f4f7fb\",\"zh\":\"藍圖紙\",\"en\":\"Blueprint paper\"},{\"hex\":\"#ffffff\",\"zh\":\"純白\",\"en\":\"Pure white\"},{\"hex\":\"#1a2744\",\"zh\":\"藏青墨\",\"en\":\"Navy ink\"},{\"hex\":\"#1b4f9c\",\"zh\":\"藍圖藍\",\"en\":\"Blueprint blue\"},{\"hex\":\"#3d4f72\",\"zh\":\"石青灰\",\"en\":\"Azurite grey\"}],\"recipe\":{\"wallTexture\":\"none\",\"wallColor\":\"#f4f7fb\",\"wallIntensity\":0.1,\"lightMode\":\"none\",\"lightColor\":\"#ffffff\",\"lightOpacity\":0.2,\"shadowMode\":\"none\",\"shadowStrength\":0.1,\"glassType\":\"none\",\"glassColor\":\"#e6eef8\",\"glassOpacity\":0.35,\"glassBorderColor\":\"#3d4f72\",\"glassHardware\":\"none\",\"nodeStyle\":\"flat\",\"nodeSurface\":\"#ffffff\",\"nodeSecondary\":\"#eef3f9\",\"nodeHeroFill\":\"#e6effa\",\"nodeRadius\":6,\"trimColor\":\"#cbd5e1\",\"inkColor\":\"#1a2744\",\"mutedColor\":\"#3d4f72\",\"accentColor\":\"#1b4f9c\",\"linkColor\":\"#1b4f9c\",\"strokeWeight\":1.1,\"titleFont\":\"sans\",\"eyebrowTag\":\"ENGINEERING BLUEPRINT\",\"headerBar\":\"none\",\"frame\":\"none\"}}","content/styles/blueprint-dark/style.json":"{\"name\":{\"zh\":\"工程藍圖（深）\",\"en\":\"Blueprint · Dark Preset\"},\"category\":\"presets\",\"mode\":\"dark\",\"basedOn\":\"diagram-design\",\"tags\":[\"工程\",\"預設\",\"深色\"],\"inspiration\":{\"zh\":\"深海藍圖夜覽模式\",\"en\":\"Reading a deep-sea blueprint at night\"},\"summary\":{\"zh\":\"深海軍藍畫布搭配明亮天藍核心線條，長時間閱讀護眼，適合深色主題文件與簡報。\",\"en\":\"Deep navy canvas with bright sky-blue core lines. Easy on the eyes for long sessions, dark-theme docs and slides.\"},\"bestFor\":{\"zh\":\"Dark Mode 技術文件、夜間簡報與系統監控手冊\",\"en\":\"Dark-mode docs, evening presentations, monitoring runbooks\"},\"spec\":{\"zh\":\"深海軍藍底 #1b2436、雪白字 #f4f7fb、天藍強調色 #7eb3f0，所有文字維持 WCAG AA 以上對比。\",\"en\":\"Deep navy background #1b2436, snow-white text #f4f7fb and sky-blue accent #7eb3f0, with every text at WCAG AA contrast or better.\"},\"swatches\":[{\"hex\":\"#1b2436\",\"zh\":\"深藍圖\",\"en\":\"Deep blueprint\"},{\"hex\":\"#243044\",\"zh\":\"深藍卡\",\"en\":\"Navy card\"},{\"hex\":\"#f4f7fb\",\"zh\":\"雪白字\",\"en\":\"Snow text\"},{\"hex\":\"#7eb3f0\",\"zh\":\"天藍光\",\"en\":\"Sky light\"},{\"hex\":\"#b7c3d4\",\"zh\":\"柔藍灰\",\"en\":\"Soft blue grey\"}],\"cssVars\":{\"--color-paper\":\"#1b2436\",\"--color-ink\":\"#f4f7fb\",\"--color-muted\":\"#b7c3d4\",\"--color-accent\":\"#7eb3f0\"},\"recipe\":{\"wallTexture\":\"grid\",\"wallColor\":\"#0d1526\",\"wallIntensity\":0.1,\"lightMode\":\"none\",\"lightColor\":\"#6ba4ff\",\"lightOpacity\":0.1,\"shadowMode\":\"none\",\"shadowStrength\":0.25,\"glassType\":\"smoked\",\"glassColor\":\"#7ba9eb\",\"glassOpacity\":0.1,\"glassBorderColor\":\"#5878ad\",\"glassHardware\":\"none\",\"nodeStyle\":\"flat\",\"nodeSurface\":\"#132038\",\"nodeSecondary\":\"#101b30\",\"nodeHeroFill\":\"#182c4e\",\"nodeRadius\":6,\"trimColor\":\"#365282\",\"inkColor\":\"#e8eef8\",\"mutedColor\":\"#94a9cc\",\"accentColor\":\"#6ba4ff\",\"linkColor\":\"#7ec8e3\",\"strokeWeight\":1.1,\"titleFont\":\"sans\",\"eyebrowTag\":\"ENGINEERING BLUEPRINT · DARK\",\"headerBar\":\"none\",\"frame\":\"none\"}}","content/styles/braun/style.json":"{\"name\":{\"zh\":\"Braun 德國功能主義\",\"en\":\"Braun · Dieter Rams Functionalism\"},\"category\":\"industrial\",\"mode\":\"light\",\"tags\":[\"工業\",\"極簡\"],\"inspiration\":{\"zh\":\"Dieter Rams 1960s 德國百靈經典工業設計\",\"en\":\"Dieter Rams' 1960s Braun products\"},\"summary\":{\"zh\":\"霧面鋁灰底、圓角方塊，右上角是百靈經典的橘紅、綠、黑三顆圓鈕。\",\"en\":\"A matte aluminium ground, rounded boxes, and Braun's orange-red, green and black buttons in the top-right corner.\"},\"bestFor\":{\"zh\":\"極度重視功能清晰與精密感之軟體架構圖\",\"en\":\"Software architecture where functional clarity and precision matter most\"},\"spec\":{\"zh\":\"陽極鋁灰 #e8e7e2 底色搭配頂部精密刻度線與紅／綠／黑三圓鈕徽標；按鈕橘 #b83614 與儀表綠 #205c40 區分焦點與遠端連線。\",\"en\":\"Anodised aluminium grey #e8e7e2 with precise tick marks along the top and a red, green and black three-button mark; button orange #b83614 marks the focus and instrument green #205c40 marks remote links.\"},\"swatches\":[{\"hex\":\"#e8e7e2\",\"zh\":\"鋁殼灰\",\"en\":\"Aluminium\"},{\"hex\":\"#f6f6f3\",\"zh\":\"霧白面\",\"en\":\"Matte white\"},{\"hex\":\"#1f2022\",\"zh\":\"百靈黑\",\"en\":\"Braun black\"},{\"hex\":\"#b83614\",\"zh\":\"按鈕橘\",\"en\":\"Button orange\"},{\"hex\":\"#205c40\",\"zh\":\"儀表綠\",\"en\":\"Instrument green\"}],\"recipe\":{\"wallTexture\":\"none\",\"wallColor\":\"#e8e7e2\",\"wallIntensity\":0.12,\"lightMode\":\"none\",\"lightColor\":\"#fff9e8\",\"lightOpacity\":0.22,\"shadowMode\":\"none\",\"shadowStrength\":0.12,\"glassType\":\"none\",\"glassColor\":\"#e4eceb\",\"glassOpacity\":0.45,\"glassBorderColor\":\"#45474a\",\"glassHardware\":\"none\",\"nodeStyle\":\"flat\",\"nodeSurface\":\"#f6f6f3\",\"nodeSecondary\":\"#dddcd6\",\"nodeHeroFill\":\"#e4d7cf\",\"nodeRadius\":8,\"trimColor\":\"#45474a\",\"inkColor\":\"#1f2022\",\"mutedColor\":\"#45474a\",\"accentColor\":\"#b83614\",\"linkColor\":\"#205c40\",\"strokeWeight\":1.1,\"titleFont\":\"sans\",\"eyebrowTag\":\"BRAUN · DIETER RAMS FUNCTIONALISM\",\"headerBar\":\"dots\",\"frame\":\"none\"}}","content/styles/concrete/style.json":"{\"name\":{\"zh\":\"原版純清水模\",\"en\":\"Pure Exposed Concrete · Baseline\"},\"category\":\"concrete\",\"mode\":\"light\",\"tags\":[\"清水模\",\"極簡\"],\"inspiration\":{\"zh\":\"安藤忠雄純素面清水混凝土 × 耐候鋼鏽紅\",\"en\":\"Tadao Ando's bare concrete × weathering-steel red\"},\"summary\":{\"zh\":\"最樸素的清水模牆，方塊是直角，沒有多餘裝飾，只用鐵鏽紅點出重點。\",\"en\":\"The plainest concrete wall: square corners, no ornament, and rust red for the key box.\"},\"bestFor\":{\"zh\":\"極度克制的技術文件、作為清水模系列的風格基準\",\"en\":\"Very restrained technical docs; the reference for the concrete series\"},\"spec\":{\"zh\":\"素面清水模 #dfdeda 搭配 192×120 模板分割縫與六孔 P-cone，純直角 rx=0，耐候鋼紅鏽 #9e3b20 與冷鋼藍 #2a435c 區分核心與遠端 API。\",\"en\":\"Plain concrete #dfdeda with 192×120 formwork joints and six tie holes, square corners (rx=0); weathering-steel rust #9e3b20 for the core and cold steel blue #2a435c for remote APIs.\"},\"swatches\":[{\"hex\":\"#dfdeda\",\"zh\":\"清水模\",\"en\":\"Concrete\"},{\"hex\":\"#eae9e5\",\"zh\":\"灰白石\",\"en\":\"Pale stone\"},{\"hex\":\"#9e3b20\",\"zh\":\"耐候鏽\",\"en\":\"Weathered rust\"},{\"hex\":\"#2a435c\",\"zh\":\"冷鋼藍\",\"en\":\"Cold steel blue\"},{\"hex\":\"#1c1d1f\",\"zh\":\"深炭\",\"en\":\"Dark charcoal\"}],\"recipe\":{\"wallTexture\":\"pcone\",\"wallColor\":\"#dfdeda\",\"wallIntensity\":0.13,\"lightMode\":\"none\",\"lightColor\":\"#fff9e8\",\"lightOpacity\":0.22,\"shadowMode\":\"none\",\"shadowStrength\":0.12,\"glassType\":\"none\",\"glassColor\":\"#eae9e5\",\"glassOpacity\":0.35,\"glassBorderColor\":\"#44464a\",\"glassHardware\":\"none\",\"nodeStyle\":\"flat\",\"nodeSurface\":\"#eae9e5\",\"nodeSecondary\":\"#e3e2de\",\"nodeHeroFill\":\"#e6dcd6\",\"nodeRadius\":0,\"trimColor\":\"#888a8e\",\"inkColor\":\"#1c1d1f\",\"mutedColor\":\"#44464a\",\"accentColor\":\"#9e3b20\",\"linkColor\":\"#2a435c\",\"strokeWeight\":1.1,\"titleFont\":\"sans\",\"eyebrowTag\":\"PURE EXPOSED CONCRETE · BASELINE\",\"headerBar\":\"rule\",\"frame\":\"none\"}}","content/styles/concrete-atelier/style.json":"{\"name\":{\"zh\":\"清水模 × 光・玻・木極簡總合\",\"en\":\"Concrete Atelier · Light, Glass & Timber\"},\"category\":\"concrete\",\"mode\":\"light\",\"tags\":[\"清水模\",\"光影\",\"玻璃\",\"木作\",\"極簡\"],\"inspiration\":{\"zh\":\"極簡建築工作室（安藤光影 × 低鐵玻璃 × 檜木）\",\"en\":\"A minimalist studio: Ando light × low-iron glass × hinoki\"},\"summary\":{\"zh\":\"清水模牆、一道斜射晨光，重點方塊有檜木的木紋。步驟有分組時，分組底下是磨砂玻璃，層次最豐富。\",\"en\":\"A concrete wall, slanted morning light and a key box with hinoki grain. Groups of steps sit on frosted glass. The richest sense of space in the set.\"},\"bestFor\":{\"zh\":\"旗艦系統總覽圖、對外演講主視覺、品牌技術介紹\",\"en\":\"Flagship system overviews, keynote visuals, brand engineering stories\"},\"spec\":{\"zh\":\"清水模 #dad8d2 基底疊加斜射晨光漸層；分區為低鐵微青磨砂玻璃；核心節點採淡檜木直紋與左側 4.5px 實木收邊 #8b4b1e；搭配 3×4px 建築日照陰影。\",\"en\":\"Concrete #dad8d2 base with a slanted morning-light gradient; zones are low-iron frosted glass with a hint of teal; the core node uses pale straight-grain hinoki with a 4.5px solid-wood left edge #8b4b1e; objects cast a 3×4px sunlight shadow.\"},\"swatches\":[{\"hex\":\"#dad8d2\",\"zh\":\"畫廊灰\",\"en\":\"Gallery grey\"},{\"hex\":\"#f5ebd9\",\"zh\":\"淡檜木\",\"en\":\"Pale hinoki\"},{\"hex\":\"#804218\",\"zh\":\"橡木褐\",\"en\":\"Oak brown\"},{\"hex\":\"#1e545e\",\"zh\":\"玻璃青\",\"en\":\"Glass teal\"},{\"hex\":\"#1a1c1c\",\"zh\":\"炭黑\",\"en\":\"Charcoal\"}],\"recipe\":{\"wallTexture\":\"pcone\",\"wallColor\":\"#dad8d2\",\"wallIntensity\":0.13,\"lightMode\":\"skylight\",\"lightColor\":\"#fffaf0\",\"lightOpacity\":0.28,\"shadowMode\":\"soft\",\"shadowStrength\":0.12,\"glassType\":\"frosted\",\"glassColor\":\"#e4f2f0\",\"glassOpacity\":0.56,\"glassBorderColor\":\"#1e545e\",\"glassHardware\":\"none\",\"nodeStyle\":\"wood-core\",\"nodeSurface\":\"#f3f2ee\",\"nodeSecondary\":\"#eae8e2\",\"nodeHeroFill\":\"#f5ebd9\",\"nodeRadius\":0,\"trimColor\":\"#8b4b1e\",\"inkColor\":\"#1a1c1c\",\"mutedColor\":\"#3e4143\",\"accentColor\":\"#804218\",\"linkColor\":\"#1e545e\",\"strokeWeight\":1.1,\"titleFont\":\"sans\",\"eyebrowTag\":\"CONCRETE ATELIER · LIGHT · GLASS · TIMBER\",\"headerBar\":\"triad\",\"frame\":\"none\"}}","content/styles/concrete-bronze/style.json":"{\"name\":{\"zh\":\"茶色玻璃 × 暖橡木家具\",\"en\":\"Bronze Tea Glass & Oak Furniture\"},\"category\":\"concrete\",\"mode\":\"light\",\"tags\":[\"清水模\",\"玻璃\",\"茶玻\",\"木作\",\"家具掛飾\",\"極簡\"],\"inspiration\":{\"zh\":\"京都建築旅宿 × 煙燻茶玻與實木層板\",\"en\":\"Kyoto design inns × smoked tea glass and oak shelving\"},\"summary\":{\"zh\":\"清水模牆配暖白方塊，每個方塊底下一條橡木收邊，沉靜溫潤。步驟有分組時，分組底下是煙燻茶色玻璃。\",\"en\":\"A concrete wall with warm white boxes, each on a strip of oak. Calm and warm. Groups of steps sit on smoked tea glass.\"},\"bestFor\":{\"zh\":\"產品架構提案、溫潤閱讀體驗文件、作品集\",\"en\":\"Product architecture proposals, comfortable long reads, portfolios\"},\"spec\":{\"zh\":\"純清水模 #dbd9d4 底牆搭配暖煙燻茶色玻璃隔間與斜向暖光折射；節點採不透明暖灰泥 #f9f7f2 與淡橡木核心面 #f6ecdc，底部附 1.8px 實木收邊條 #9c6d42 與柔和離牆陰影。\",\"en\":\"Plain concrete #dbd9d4 wall with warm smoked-bronze glass zones and a diagonal warm sheen; nodes are opaque warm plaster #f9f7f2, the core is pale oak #f6ecdc, each with a 1.8px solid-wood bottom edge #9c6d42 and a soft wall-lift shadow.\"},\"swatches\":[{\"hex\":\"#dbd9d4\",\"zh\":\"清水模\",\"en\":\"Concrete\"},{\"hex\":\"#cdc5b9\",\"zh\":\"茶玻\",\"en\":\"Tea glass\"},{\"hex\":\"#f9f7f2\",\"zh\":\"暖灰泥\",\"en\":\"Warm plaster\"},{\"hex\":\"#7b3d16\",\"zh\":\"深橡木\",\"en\":\"Dark oak\"},{\"hex\":\"#2c4c48\",\"zh\":\"氧化青\",\"en\":\"Oxide green\"}],\"recipe\":{\"wallTexture\":\"pcone\",\"wallColor\":\"#dbd9d4\",\"wallIntensity\":0.13,\"lightMode\":\"none\",\"lightColor\":\"#fff9e8\",\"lightOpacity\":0.24,\"shadowMode\":\"soft\",\"shadowStrength\":0.13,\"glassType\":\"bronze\",\"glassColor\":\"#7a5b3e\",\"glassOpacity\":0.34,\"glassBorderColor\":\"#684a2e\",\"glassHardware\":\"none\",\"nodeStyle\":\"shelf\",\"nodeSurface\":\"#f9f7f2\",\"nodeSecondary\":\"#f1eee7\",\"nodeHeroFill\":\"#f6ecdc\",\"nodeRadius\":0,\"trimColor\":\"#9c6d42\",\"inkColor\":\"#1e1c1a\",\"mutedColor\":\"#423e39\",\"accentColor\":\"#7b3d16\",\"linkColor\":\"#2c4c48\",\"strokeWeight\":1.1,\"titleFont\":\"sans\",\"eyebrowTag\":\"CONCRETE · BRONZE GLASS & OAK FURNITURE\",\"headerBar\":\"bronze\",\"frame\":\"none\"}}","content/styles/concrete-cedar/style.json":"{\"name\":{\"zh\":\"杉板紋板模清水模\",\"en\":\"Board-Formed Cedar Concrete & Black Steel\"},\"category\":\"concrete\",\"mode\":\"light\",\"tags\":[\"清水模\",\"木作\",\"紋理\"],\"inspiration\":{\"zh\":\"傳統杉板紋板模清水混凝土 × 霧黑鐵件與胡桃木\",\"en\":\"Board-formed concrete × black steel and walnut\"},\"summary\":{\"zh\":\"混凝土牆上留著一條條杉木板的印痕，配霧黑鐵件和深胡桃木收邊。\",\"en\":\"Concrete that still shows the cedar boards it was cast in, with matte-black steel and dark walnut edges.\"},\"bestFor\":{\"zh\":\"重視工藝感與穩重結構的底層架構／基礎設施圖\",\"en\":\"Low-level architecture and infrastructure where craft and weight matter\"},\"spec\":{\"zh\":\"水平 36px 交替灰階杉板板模紋路底牆 #dbd8d1，配霧黑鐵件 1.2px 線框、深胡桃木 #6d3a1c 收邊與 2×3px 俐落陰影。\",\"en\":\"Wall #dbd8d1 with alternating 36px horizontal grey bands of board-formed cedar grain; 1.2px matte-black steel outlines, dark walnut #6d3a1c trim and a crisp 2×3px shadow.\"},\"swatches\":[{\"hex\":\"#dbd8d1\",\"zh\":\"杉板灰\",\"en\":\"Cedar grey\"},{\"hex\":\"#f2f0ea\",\"zh\":\"灰泥白\",\"en\":\"Plaster white\"},{\"hex\":\"#6d3a1c\",\"zh\":\"深胡桃\",\"en\":\"Dark walnut\"},{\"hex\":\"#284b63\",\"zh\":\"黑鋼藍\",\"en\":\"Black-steel blue\"},{\"hex\":\"#1d1c1a\",\"zh\":\"霧黑鐵\",\"en\":\"Matte black\"}],\"recipe\":{\"wallTexture\":\"cedar\",\"wallColor\":\"#dbd8d1\",\"wallIntensity\":0.14,\"lightMode\":\"none\",\"lightColor\":\"#fff9e8\",\"lightOpacity\":0.22,\"shadowMode\":\"hard\",\"shadowStrength\":0.11,\"glassType\":\"none\",\"glassColor\":\"#ece9e2\",\"glassOpacity\":0.35,\"glassBorderColor\":\"#1d1c1a\",\"glassHardware\":\"none\",\"nodeStyle\":\"stripe\",\"nodeSurface\":\"#f2f0ea\",\"nodeSecondary\":\"#e8e5de\",\"nodeHeroFill\":\"#ece3d9\",\"nodeRadius\":0,\"trimColor\":\"#43403b\",\"inkColor\":\"#1d1c1a\",\"mutedColor\":\"#43403b\",\"accentColor\":\"#6d3a1c\",\"linkColor\":\"#284b63\",\"strokeWeight\":1.2,\"titleFont\":\"sans\",\"eyebrowTag\":\"BOARD-FORMED CEDAR CONCRETE\",\"headerBar\":\"bronze\",\"frame\":\"none\"}}","content/styles/concrete-clear/style.json":"{\"name\":{\"zh\":\"超白清玻璃 × 黑鐵石材\",\"en\":\"Ultra-Clear Low-Iron Glass & Black Steel\"},\"category\":\"concrete\",\"mode\":\"light\",\"tags\":[\"清水模\",\"玻璃\",\"清玻\",\"家具掛飾\",\"極簡\"],\"inspiration\":{\"zh\":\"極簡點支式玻璃幕牆 × 黑鐵礦物石材量體\",\"en\":\"Point-fixed glass façades × blackened steel and stone\"},\"summary\":{\"zh\":\"冷白方塊配極細的黑鐵框，清爽俐落。步驟有分組時，分組底下是透明玻璃，四個角用不鏽鋼釘固定。\",\"en\":\"Cool white boxes with hairline black frames. Groups of steps sit on clear glass, pinned at the four corners with stainless fixings.\"},\"bestFor\":{\"zh\":\"工程系統藍圖、雲端安全架構、極簡現代科技展示\",\"en\":\"Engineering blueprints, cloud security architecture, minimal tech showcases\"},\"spec\":{\"zh\":\"冷灰清水模 #dadbd9 底牆搭配高透低鐵清玻與四角點支式不鏽鋼圓釘；節點採礦物冷白 #f9fafa 與霧黑鐵細框，核心焦點採氧化青鋼 #185861 雙線框。\",\"en\":\"Cool grey concrete #dadbd9 wall with highly transparent low-iron glass pinned by round stainless fixings at each corner; nodes are mineral white #f9fafa with thin matte-black steel lines; the focal node uses an oxide-teal #185861 double-line frame.\"},\"swatches\":[{\"hex\":\"#dadbd9\",\"zh\":\"冷灰模\",\"en\":\"Cool concrete\"},{\"hex\":\"#dce4e3\",\"zh\":\"清玻青\",\"en\":\"Clear glass\"},{\"hex\":\"#f9fafa\",\"zh\":\"礦物白\",\"en\":\"Mineral white\"},{\"hex\":\"#185861\",\"zh\":\"氧化青\",\"en\":\"Oxide teal\"},{\"hex\":\"#224668\",\"zh\":\"鋼鐵藍\",\"en\":\"Steel blue\"}],\"recipe\":{\"wallTexture\":\"pcone\",\"wallColor\":\"#dadbd9\",\"wallIntensity\":0.13,\"lightMode\":\"none\",\"lightColor\":\"#f4fbfb\",\"lightOpacity\":0.22,\"shadowMode\":\"soft\",\"shadowStrength\":0.12,\"glassType\":\"clear\",\"glassColor\":\"#d6ecec\",\"glassOpacity\":0.5,\"glassBorderColor\":\"#185861\",\"glassHardware\":\"pins\",\"nodeStyle\":\"gallery\",\"nodeSurface\":\"#f9fafa\",\"nodeSecondary\":\"#eff2f1\",\"nodeHeroFill\":\"#f1f7f7\",\"nodeRadius\":0,\"trimColor\":\"#8d9698\",\"inkColor\":\"#181b1d\",\"mutedColor\":\"#3d4448\",\"accentColor\":\"#185861\",\"linkColor\":\"#224668\",\"strokeWeight\":1.1,\"titleFont\":\"sans\",\"eyebrowTag\":\"CONCRETE · ULTRA-CLEAR GLASS & BLACK STEEL\",\"headerBar\":\"clear\",\"frame\":\"none\"}}","content/styles/concrete-fluted/style.json":"{\"name\":{\"zh\":\"長虹玻璃 × 藝廊掛畫\",\"en\":\"Fluted Glass & Gallery Frames\"},\"category\":\"concrete\",\"mode\":\"light\",\"tags\":[\"清水模\",\"玻璃\",\"長虹玻璃\",\"家具掛飾\",\"極簡\"],\"inspiration\":{\"zh\":\"台日極簡清水模住宅 × 美術館無框掛畫\",\"en\":\"Minimalist concrete homes × frameless museum hanging\"},\"summary\":{\"zh\":\"清水模牆配霧黑細框，重點方塊多一圈畫框內襯，像掛在藝廊裡。步驟有分組時，分組底下是直紋的長虹玻璃。\",\"en\":\"A concrete wall with fine matte-black frames, and a picture mat around the key box, as if hung in a gallery. Groups of steps sit on ribbed, fluted glass.\"},\"bestFor\":{\"zh\":\"架構設計書、設計系統展示、高質感技術簡報\",\"en\":\"Architecture design docs, design-system showcases, polished technical decks\"},\"spec\":{\"zh\":\"底牆為純清水模 #dad9d4 配 192×120 模板分割縫與六孔 P-cone；分區隔間使用垂直條紋長虹玻璃與上下黑鋁軌道；節點皆採不透明霧白／淺石灰實體面、底部 1.8px 厚度收邊與微浮雕離牆陰影；主焦點採胡桃褐 #85421a 框與 4px 雙線美術館內襯。\",\"en\":\"Base wall is plain concrete #dad9d4 with 192×120 formwork joints and six tie holes per panel; zones are vertically fluted glass between black aluminium top and bottom rails; nodes are opaque off-white or pale stone with a 1.8px bottom edge and a soft wall-lift shadow; the focal node has a walnut #85421a border with a 4px inset double-line mat.\"},\"swatches\":[{\"hex\":\"#dad9d4\",\"zh\":\"清水模\",\"en\":\"Concrete\"},{\"hex\":\"#faf9f5\",\"zh\":\"藝廊白\",\"en\":\"Gallery white\"},{\"hex\":\"#e4e6e5\",\"zh\":\"長虹玻\",\"en\":\"Fluted glass\"},{\"hex\":\"#85421a\",\"zh\":\"胡桃褐\",\"en\":\"Walnut\"},{\"hex\":\"#27475e\",\"zh\":\"板岩藍\",\"en\":\"Slate blue\"}],\"recipe\":{\"wallTexture\":\"pcone\",\"wallColor\":\"#dad9d4\",\"wallIntensity\":0.13,\"lightMode\":\"none\",\"lightColor\":\"#fff9e8\",\"lightOpacity\":0.24,\"shadowMode\":\"soft\",\"shadowStrength\":0.13,\"glassType\":\"fluted\",\"glassColor\":\"#e4eceb\",\"glassOpacity\":0.54,\"glassBorderColor\":\"#2d3033\",\"glassHardware\":\"rail\",\"nodeStyle\":\"gallery\",\"nodeSurface\":\"#faf9f5\",\"nodeSecondary\":\"#f1f0eb\",\"nodeHeroFill\":\"#faf4ea\",\"nodeRadius\":0,\"trimColor\":\"#cfc9be\",\"inkColor\":\"#1c1d1f\",\"mutedColor\":\"#404347\",\"accentColor\":\"#85421a\",\"linkColor\":\"#27475e\",\"strokeWeight\":1.1,\"titleFont\":\"sans\",\"eyebrowTag\":\"CONCRETE · FLUTED GLASS & GALLERY FRAMES\",\"headerBar\":\"fluted\",\"frame\":\"none\"}}","content/styles/concrete-frosted/style.json":"{\"name\":{\"zh\":\"霧面玉砂玻璃 × 無印白灰\",\"en\":\"Acid-Etched Frosted Glass & Matte Objects\"},\"category\":\"concrete\",\"mode\":\"light\",\"tags\":[\"清水模\",\"玻璃\",\"霧玻\",\"家具掛飾\",\"極簡\"],\"inspiration\":{\"zh\":\"無印極簡建築 × 柔霧玉砂玻璃隔屏\",\"en\":\"Quiet Japanese minimalism × acid-etched screens\"},\"summary\":{\"zh\":\"清水模牆、霧白方塊，只有重點用一點低飽和的紅磚色。步驟有分組時，分組底下是乳白的霧面玻璃。\",\"en\":\"A concrete wall and matte white boxes, with a muted brick red for the key box only. Groups of steps sit on milky etched glass.\"},\"bestFor\":{\"zh\":\"清爽現代技術文件、極簡產品說明、白皮書\",\"en\":\"Clean modern technical docs, minimal product explainers, white papers\"},\"spec\":{\"zh\":\"純清水模 #d9d8d4 底牆搭配柔霧乳白玉砂玻璃隔間與白光頂邊；節點皆為霧白 #ffffff／淺灰白不透明實體＋微浮雕陰影；核心焦點採低飽和磚陶紅 #8d3c1f 雙線畫框。\",\"en\":\"Plain concrete #d9d8d4 wall with soft milky etched-glass zones and a bright top edge; nodes are opaque matte white #ffffff or pale grey with a soft relief shadow; the focal node uses a muted terracotta #8d3c1f double-line frame.\"},\"swatches\":[{\"hex\":\"#d9d8d4\",\"zh\":\"清水模\",\"en\":\"Concrete\"},{\"hex\":\"#ecebe8\",\"zh\":\"玉砂霧\",\"en\":\"Etched frost\"},{\"hex\":\"#ffffff\",\"zh\":\"純霧白\",\"en\":\"Matte white\"},{\"hex\":\"#8d3c1f\",\"zh\":\"磚陶紅\",\"en\":\"Terracotta\"},{\"hex\":\"#24495e\",\"zh\":\"北歐藍\",\"en\":\"Nordic blue\"}],\"recipe\":{\"wallTexture\":\"pcone\",\"wallColor\":\"#d9d8d4\",\"wallIntensity\":0.12,\"lightMode\":\"none\",\"lightColor\":\"#ffffff\",\"lightOpacity\":0.22,\"shadowMode\":\"soft\",\"shadowStrength\":0.12,\"glassType\":\"frosted\",\"glassColor\":\"#f8f8f5\",\"glassOpacity\":0.62,\"glassBorderColor\":\"#606468\",\"glassHardware\":\"none\",\"nodeStyle\":\"gallery\",\"nodeSurface\":\"#ffffff\",\"nodeSecondary\":\"#f3f2ee\",\"nodeHeroFill\":\"#f9f5f0\",\"nodeRadius\":0,\"trimColor\":\"#c9c8c2\",\"inkColor\":\"#1b1c1e\",\"mutedColor\":\"#424448\",\"accentColor\":\"#8d3c1f\",\"linkColor\":\"#24495e\",\"strokeWeight\":1.1,\"titleFont\":\"sans\",\"eyebrowTag\":\"CONCRETE · FROSTED GLASS & MATTE OBJECTS\",\"headerBar\":\"rule\",\"frame\":\"none\"}}","content/styles/concrete-glass/style.json":"{\"name\":{\"zh\":\"清水模 × 清玻璃幕牆\",\"en\":\"Concrete · Low-Iron Frosted Curtain\"},\"category\":\"concrete\",\"mode\":\"light\",\"tags\":[\"清水模\",\"玻璃\",\"極簡\"],\"inspiration\":{\"zh\":\"21_21 Design Sight 銀灰混凝土與低鐵玻璃幕牆\",\"en\":\"21_21 Design Sight: silver concrete and low-iron curtain wall\"},\"summary\":{\"zh\":\"冷銀灰的牆配冰青色重點，清透冷靜。步驟有分組時，分組底下是帶斜反光的冰青玻璃。\",\"en\":\"A cool silver wall with icy teal for the key box. Clear and calm. Groups of steps sit on icy glass with slanted reflections.\"},\"bestFor\":{\"zh\":\"雲端架構、安全邊界隔離與現代 SaaS 系統圖\",\"en\":\"Cloud architecture, security boundaries, modern SaaS diagrams\"},\"spec\":{\"zh\":\"冷銀灰清水模 #d6dbdc 配低鐵微青磨砂玻璃分區、45° 反光條紋與 1px 白色高光頂邊；核心路徑採玻璃青 #175961。\",\"en\":\"Cool silver concrete #d6dbdc with faintly teal low-iron frosted zones, 45° reflection stripes and a 1px white highlight along the top edge; core paths use glass teal #175961.\"},\"swatches\":[{\"hex\":\"#d6dbdc\",\"zh\":\"銀灰模\",\"en\":\"Silver concrete\"},{\"hex\":\"#f2f8f8\",\"zh\":\"冰玻璃\",\"en\":\"Ice glass\"},{\"hex\":\"#175961\",\"zh\":\"玻璃青\",\"en\":\"Glass teal\"},{\"hex\":\"#21486b\",\"zh\":\"冷鋼藍\",\"en\":\"Cold steel blue\"},{\"hex\":\"#172226\",\"zh\":\"墨青\",\"en\":\"Ink teal\"}],\"recipe\":{\"wallTexture\":\"pcone\",\"wallColor\":\"#d6dbdc\",\"wallIntensity\":0.12,\"lightMode\":\"none\",\"lightColor\":\"#fff9e8\",\"lightOpacity\":0.22,\"shadowMode\":\"soft\",\"shadowStrength\":0.12,\"glassType\":\"clear\",\"glassColor\":\"#dff0ef\",\"glassOpacity\":0.5,\"glassBorderColor\":\"#175961\",\"glassHardware\":\"pins\",\"nodeStyle\":\"gallery\",\"nodeSurface\":\"#ffffff\",\"nodeSecondary\":\"#ebedee\",\"nodeHeroFill\":\"#c5cfd1\",\"nodeRadius\":0,\"trimColor\":\"#8d9698\",\"inkColor\":\"#172226\",\"mutedColor\":\"#3a4b52\",\"accentColor\":\"#175961\",\"linkColor\":\"#172226\",\"strokeWeight\":1.1,\"titleFont\":\"sans\",\"eyebrowTag\":\"CONCRETE · LOW-IRON FROSTED CURTAIN\",\"headerBar\":\"clear\",\"frame\":\"none\"}}","content/styles/concrete-light/style.json":"{\"name\":{\"zh\":\"清水模 × 晨光切面\",\"en\":\"Concrete · Skylight & Hard Shadow\"},\"category\":\"concrete\",\"mode\":\"light\",\"tags\":[\"清水模\",\"光影\",\"極簡\"],\"inspiration\":{\"zh\":\"安藤忠雄《光之教堂》斜射天光與硬邊建築陰影\",\"en\":\"Tadao Ando's Church of the Light: slanted sun, hard shadows\"},\"summary\":{\"zh\":\"兩道暖色晨光斜斜切過清水模牆，方塊投下俐落的影子，頁首有一道光縫。\",\"en\":\"Two beams of warm morning light cut across a concrete wall, boxes drop crisp shadows, and a slit of light runs through the header.\"},\"bestFor\":{\"zh\":\"強調空間深度與立體結構的系統架構圖\",\"en\":\"System diagrams that need depth and structure\"},\"spec\":{\"zh\":\"素面清水模 #d9d8d3 搭配兩道斜射暖天光柱與右下微陰影；節點投射 4×5px 硬邊日照陰影；古銅褐 #7c3c0a 與影岩藍 #24435e 強調核心與遠端路徑。\",\"en\":\"Plain concrete #d9d8d3 with two slanted warm light shafts and a faint lower-right shade; nodes cast a hard 4×5px sunlight shadow; bronze #7c3c0a marks the core and shadow-rock blue #24435e marks remote paths.\"},\"swatches\":[{\"hex\":\"#d9d8d3\",\"zh\":\"清水模\",\"en\":\"Concrete\"},{\"hex\":\"#f0efeb\",\"zh\":\"受光面\",\"en\":\"Lit face\"},{\"hex\":\"#fff9e8\",\"zh\":\"暖天光\",\"en\":\"Warm skylight\"},{\"hex\":\"#7c3c0a\",\"zh\":\"古銅褐\",\"en\":\"Bronze\"},{\"hex\":\"#24435e\",\"zh\":\"影岩藍\",\"en\":\"Shadow blue\"}],\"recipe\":{\"wallTexture\":\"pcone\",\"wallColor\":\"#d9d8d3\",\"wallIntensity\":0.14,\"lightMode\":\"dual-beam\",\"lightColor\":\"#fff9e8\",\"lightOpacity\":0.32,\"shadowMode\":\"hard\",\"shadowStrength\":0.15,\"glassType\":\"none\",\"glassColor\":\"#ffffff\",\"glassOpacity\":0.3,\"glassBorderColor\":\"#3d4045\",\"glassHardware\":\"none\",\"nodeStyle\":\"flat\",\"nodeSurface\":\"#f0efeb\",\"nodeSecondary\":\"#e6e5e0\",\"nodeHeroFill\":\"#ebe3d9\",\"nodeRadius\":0,\"trimColor\":\"#9c9a94\",\"inkColor\":\"#18191b\",\"mutedColor\":\"#3d4045\",\"accentColor\":\"#7c3c0a\",\"linkColor\":\"#24435e\",\"strokeWeight\":1.1,\"titleFont\":\"sans\",\"eyebrowTag\":\"CONCRETE · SKYLIGHT & HARD SHADOW\",\"headerBar\":\"light-slit\",\"frame\":\"none\"}}","content/styles/concrete-shadow/style.json":"{\"name\":{\"zh\":\"暗室天光清水模\",\"en\":\"Nocturnal Concrete · Gallery Skylight\"},\"category\":\"concrete\",\"mode\":\"dark\",\"tags\":[\"清水模\",\"光影\",\"玻璃\",\"木作\",\"深色\"],\"inspiration\":{\"zh\":\"Peter Zumthor 瓦爾斯溫泉 × 深夜混凝土藝廊\",\"en\":\"Zumthor's Therme Vals × a concrete gallery at night\"},\"summary\":{\"zh\":\"深色清水模牆，一束暖光斜斜打進來，重點方塊像背光的琥珀木。步驟有分組時，分組底下是煙燻玻璃。\",\"en\":\"Dark concrete lit by one slanted beam of warm light, with a key box like back-lit amber wood. Groups of steps sit on smoked glass.\"},\"bestFor\":{\"zh\":\"深色模式文件、暗場簡報投影、開發者儀表板\",\"en\":\"Dark-mode docs, dim-room presentations, developer dashboards\"},\"spec\":{\"zh\":\"深玄武岩清水模 #1b1d1f 與凹陷暗孔 P-cone；一束斜向藝廊暖光掃過牆面；分區採煙燻玻璃與頂邊微光；核心採背光琥珀木 #e2a45c 與左側實木光條，遠端 API 為月光青 #7ac0cc。\",\"en\":\"Dark basalt concrete #1b1d1f with recessed tie holes; one slanted warm gallery beam crosses the wall; zones are smoked glass with a faint lit top edge; the core is back-lit amber wood #e2a45c with a solid-wood light strip on its left; remote APIs use moonlight teal #7ac0cc.\"},\"swatches\":[{\"hex\":\"#1b1d1f\",\"zh\":\"玄武黑\",\"en\":\"Basalt black\"},{\"hex\":\"#24272a\",\"zh\":\"暗石面\",\"en\":\"Dark stone\"},{\"hex\":\"#eeede9\",\"zh\":\"石灰白\",\"en\":\"Limestone white\"},{\"hex\":\"#e2a45c\",\"zh\":\"暖木金\",\"en\":\"Warm wood gold\"},{\"hex\":\"#7ac0cc\",\"zh\":\"月光青\",\"en\":\"Moonlight teal\"}],\"recipe\":{\"wallTexture\":\"pcone\",\"wallColor\":\"#1b1d1f\",\"wallIntensity\":0.14,\"lightMode\":\"gallery-cone\",\"lightColor\":\"#f6d5a0\",\"lightOpacity\":0.13,\"shadowMode\":\"soft\",\"shadowStrength\":0.35,\"glassType\":\"smoked\",\"glassColor\":\"#cde6eb\",\"glassOpacity\":0.12,\"glassBorderColor\":\"#b8d4da\",\"glassHardware\":\"none\",\"nodeStyle\":\"stripe\",\"nodeSurface\":\"#24272a\",\"nodeSecondary\":\"#1f2225\",\"nodeHeroFill\":\"#2f271e\",\"nodeRadius\":0,\"trimColor\":\"#636870\",\"inkColor\":\"#eeede9\",\"mutedColor\":\"#b6b9be\",\"accentColor\":\"#e2a45c\",\"linkColor\":\"#7ac0cc\",\"strokeWeight\":1.1,\"titleFont\":\"sans\",\"eyebrowTag\":\"NOCTURNAL CONCRETE · SKYLIGHT & SMOKED GLASS\",\"headerBar\":\"light-slit\",\"frame\":\"none\"}}","content/styles/concrete-wood/style.json":"{\"name\":{\"zh\":\"清水模 × 檜木格柵\",\"en\":\"Concrete · Hinoki Timber & Louvers\"},\"category\":\"concrete\",\"mode\":\"light\",\"tags\":[\"清水模\",\"木作\",\"極簡\"],\"inspiration\":{\"zh\":\"隈研吾日式木格柵 × 住宅清水模\",\"en\":\"Kengo Kuma's timber louvres × concrete houses\"},\"summary\":{\"zh\":\"頁首是一排檜木格柵，方塊左側有木條收邊，重點方塊帶淡檜木直紋。\",\"en\":\"A row of hinoki louvres along the top, a wooden edge on every box, and pale straight grain on the key box.\"},\"bestFor\":{\"zh\":\"人文氣息專案、日系產品簡報、親切導覽型架構圖\",\"en\":\"Human-centred projects, Japanese-style decks, friendly guided tours\"},\"spec\":{\"zh\":\"暖灰清水模 #ddd9d0 搭配左右邊緣垂直木格柵與頁首格柵條；核心節點使用淡檜木直紋 #f4e8d4 與左側 4.5px 杉木實木條 #8b4b1e。\",\"en\":\"Warm grey concrete #ddd9d0 with vertical timber louvres on both edges and in the header; the core node uses pale straight-grain hinoki #f4e8d4 with a 4.5px solid cedar strip #8b4b1e on its left.\"},\"swatches\":[{\"hex\":\"#ddd9d0\",\"zh\":\"暖灰模\",\"en\":\"Warm concrete\"},{\"hex\":\"#f4e8d4\",\"zh\":\"淡檜木\",\"en\":\"Pale hinoki\"},{\"hex\":\"#7e4016\",\"zh\":\"杉木褐\",\"en\":\"Cedar brown\"},{\"hex\":\"#2b4b41\",\"zh\":\"苔岩綠\",\"en\":\"Moss green\"},{\"hex\":\"#201d19\",\"zh\":\"墨炭\",\"en\":\"Ink charcoal\"}],\"recipe\":{\"wallTexture\":\"pcone\",\"wallColor\":\"#ddd9d0\",\"wallIntensity\":0.13,\"lightMode\":\"none\",\"lightColor\":\"#fff9e8\",\"lightOpacity\":0.22,\"shadowMode\":\"soft\",\"shadowStrength\":0.1,\"glassType\":\"none\",\"glassColor\":\"#f4e8d4\",\"glassOpacity\":0.35,\"glassBorderColor\":\"#7e4016\",\"glassHardware\":\"none\",\"nodeStyle\":\"wood-core\",\"nodeSurface\":\"#f2efe8\",\"nodeSecondary\":\"#e8e4db\",\"nodeHeroFill\":\"#f4e8d4\",\"nodeRadius\":0,\"trimColor\":\"#8b4b1e\",\"inkColor\":\"#201d19\",\"mutedColor\":\"#46413a\",\"accentColor\":\"#7e4016\",\"linkColor\":\"#2b4b41\",\"strokeWeight\":1.1,\"titleFont\":\"sans\",\"eyebrowTag\":\"CONCRETE · HINOKI TIMBER & LOUVERS\",\"headerBar\":\"wood\",\"frame\":\"none\"}}","content/styles/constructivism/style.json":"{\"name\":{\"zh\":\"蘇式建構主義\",\"en\":\"Soviet Constructivism · 1925\"},\"category\":\"art\",\"mode\":\"light\",\"tags\":[\"藝術\",\"海報\",\"幾何\",\"高對比\"],\"inspiration\":{\"zh\":\"1925 蘇聯構成主義宣傳海報（Rodchenko / El Lissitzky）\",\"en\":\"1925 Soviet Constructivist posters (Rodchenko, El Lissitzky)\"},\"summary\":{\"zh\":\"黑底紅邊重磅標題橫幅、四角幾何紅黑斜切三角，搭配實心深紅與純黑反白塊面，戲劇張力十足。\",\"en\":\"A heavy black banner with a red edge, red and black triangles cutting the corners, and solid red and black blocks with reversed text.\"},\"bestFor\":{\"zh\":\"技術宣言、大型發表會封面、極具記憶點的圖說\",\"en\":\"Technical manifestos, launch covers, diagrams people remember\"},\"spec\":{\"zh\":\"泛黃海報紙 #efe5cf、黑底紅邊頂部橫幅、四角斜切幾何三角，核心與閘道採實心構成紅 #b21b16 與炭黑 #141414 反白呈現。\",\"en\":\"Aged poster paper #efe5cf, a black top banner with a red edge, geometric triangles cutting the four corners; core and gateway are solid constructivist red #b21b16 and charcoal #141414 with reversed text.\"},\"swatches\":[{\"hex\":\"#efe5cf\",\"zh\":\"舊報米\",\"en\":\"Aged newsprint\"},{\"hex\":\"#b21b16\",\"zh\":\"構成紅\",\"en\":\"Constructivist red\"},{\"hex\":\"#141414\",\"zh\":\"炭黑\",\"en\":\"Charcoal\"},{\"hex\":\"#f7f1e1\",\"zh\":\"奶白字\",\"en\":\"Cream text\"},{\"hex\":\"#3f3a32\",\"zh\":\"深褐灰\",\"en\":\"Deep taupe\"}],\"recipe\":{\"wallTexture\":\"none\",\"wallColor\":\"#efe5cf\",\"wallIntensity\":0.08,\"lightMode\":\"none\",\"lightColor\":\"#ffffff\",\"lightOpacity\":0.15,\"shadowMode\":\"none\",\"shadowStrength\":0.12,\"glassType\":\"none\",\"glassColor\":\"#ffffff\",\"glassOpacity\":0.3,\"glassBorderColor\":\"#141414\",\"glassHardware\":\"none\",\"nodeStyle\":\"solid-hero\",\"nodeSurface\":\"#f5eedd\",\"nodeSecondary\":\"#e2d8c2\",\"nodeHeroFill\":\"#b21b16\",\"nodeRadius\":0,\"trimColor\":\"#141414\",\"inkColor\":\"#141414\",\"mutedColor\":\"#3f3a32\",\"accentColor\":\"#b21b16\",\"linkColor\":\"#141414\",\"strokeWeight\":2,\"titleFont\":\"sans\",\"eyebrowTag\":\"SOVIET CONSTRUCTIVISM · 1925\",\"headerBar\":\"poster\",\"frame\":\"corners\"}}","content/styles/crt/style.json":"{\"name\":{\"zh\":\"CRT 螢光示波器\",\"en\":\"Oscilloscope · P31 Phosphor Glass\"},\"category\":\"industrial\",\"mode\":\"dark\",\"tags\":[\"工業\",\"儀器\",\"深色\",\"紋理\"],\"inspiration\":{\"zh\":\"實驗室 P31 綠磷光體陰極射線示波器\",\"en\":\"A lab oscilloscope with a P31 green phosphor tube\"},\"summary\":{\"zh\":\"圓角螢幕邊框、48px 刻度格線與細掃描線，全面等寬字體搭配亮綠磷光與琥珀色觸發告警。\",\"en\":\"A rounded screen bezel, a 48px graticule and fine scan lines, all in monospace, with bright phosphor green and amber triggers.\"},\"bestFor\":{\"zh\":\"資安、監控、低階系統、Retro 開發者簡報\",\"en\":\"Security, monitoring, low-level systems, retro developer talks\"},\"spec\":{\"zh\":\"深綠螢幕 #0a130e 疊加 48px 刻度格線與水平掃描線，全面等寬字體，P31 磷光綠 #86f5ac 配琥珀金 #f2b83e 焦點。\",\"en\":\"Dark green screen #0a130e with a 48px graticule and horizontal scan lines; monospace throughout; P31 phosphor green #86f5ac with amber #f2b83e focus.\"},\"swatches\":[{\"hex\":\"#0a130e\",\"zh\":\"磷光黑\",\"en\":\"Phosphor black\"},{\"hex\":\"#102018\",\"zh\":\"深綠屏\",\"en\":\"Deep green screen\"},{\"hex\":\"#86f5ac\",\"zh\":\"P31綠\",\"en\":\"P31 green\"},{\"hex\":\"#f2b83e\",\"zh\":\"觸發琥珀\",\"en\":\"Trigger amber\"},{\"hex\":\"#5ce0cf\",\"zh\":\"青綠線\",\"en\":\"Cyan line\"}],\"recipe\":{\"wallTexture\":\"crt\",\"wallColor\":\"#0a130e\",\"wallIntensity\":0.16,\"lightMode\":\"none\",\"lightColor\":\"#86f5ac\",\"lightOpacity\":0.08,\"shadowMode\":\"none\",\"shadowStrength\":0.25,\"glassType\":\"smoked\",\"glassColor\":\"#86f5ac\",\"glassOpacity\":0.08,\"glassBorderColor\":\"#4bb875\",\"glassHardware\":\"none\",\"nodeStyle\":\"flat\",\"nodeSurface\":\"#102018\",\"nodeSecondary\":\"#0d1a13\",\"nodeHeroFill\":\"#1e1b10\",\"nodeRadius\":4,\"trimColor\":\"#52cf82\",\"inkColor\":\"#86f5ac\",\"mutedColor\":\"#52cf82\",\"accentColor\":\"#f2b83e\",\"linkColor\":\"#5ce0cf\",\"strokeWeight\":1.1,\"titleFont\":\"mono\",\"eyebrowTag\":\"OSC-CH1 · P31 PHOSPHOR\",\"headerBar\":\"none\",\"frame\":\"bezel\"}}","content/styles/deco-gold/style.json":"{\"name\":{\"zh\":\"裝飾藝術・黑金\",\"en\":\"Art Deco Black & Gold\"},\"category\":\"color\",\"mode\":\"dark\",\"added\":\"2026-12-25\",\"tags\":[\"彩色\",\"深色\",\"奢華\"],\"inspiration\":{\"zh\":\"1925 巴黎博覽會與紐約克萊斯勒大樓\",\"en\":\"The 1925 Paris exposition and New York's Chrysler Building\"},\"summary\":{\"zh\":\"黑底金線加雙層外框，像老飯店的菜單和電影片頭。隆重但不花俏。\",\"en\":\"Gold lines on black inside a double frame, like a grand hotel menu or a film title. Formal without fuss.\"},\"bestFor\":{\"zh\":\"典禮流程、餐酒館與飯店、年終晚會\",\"en\":\"Ceremony run-downs, bars and hotels, year-end galas\"},\"spec\":{\"zh\":\"漆黑底 #12110f、金色 #d8b24a 細線與雙層外框，主角方塊實心金，文字香檳金 #f0dca6，標題用襯線體，直角。\",\"en\":\"Lacquer black #12110f with thin gold #d8b24a lines and a double frame; the key box in solid gold, champagne text #f0dca6, serif title, square corners.\"},\"swatches\":[{\"hex\":\"#12110f\",\"zh\":\"漆黑\",\"en\":\"Lacquer black\"},{\"hex\":\"#1d1b17\",\"zh\":\"暗面\",\"en\":\"Dark panel\"},{\"hex\":\"#d8b24a\",\"zh\":\"金\",\"en\":\"Gold\"},{\"hex\":\"#f0dca6\",\"zh\":\"香檳金\",\"en\":\"Champagne\"},{\"hex\":\"#c9b37c\",\"zh\":\"舊金\",\"en\":\"Old gold\"}],\"recipe\":{\"wallTexture\":\"none\",\"wallColor\":\"#12110f\",\"wallIntensity\":0.12,\"lightMode\":\"gallery-cone\",\"lightColor\":\"#f0cf7a\",\"lightOpacity\":0.1,\"shadowMode\":\"none\",\"shadowStrength\":0.12,\"glassType\":\"none\",\"glassColor\":\"#ffffff\",\"glassOpacity\":0.3,\"glassBorderColor\":\"#111111\",\"glassHardware\":\"none\",\"nodeStyle\":\"solid-hero\",\"nodeSurface\":\"#1d1b17\",\"nodeSecondary\":\"#191713\",\"nodeHeroFill\":\"#d8b24a\",\"nodeRadius\":0,\"trimColor\":\"#d8b24a\",\"inkColor\":\"#f0dca6\",\"mutedColor\":\"#c9b37c\",\"accentColor\":\"#d8b24a\",\"linkColor\":\"#d8b24a\",\"strokeWeight\":1.2,\"titleFont\":\"serif\",\"eyebrowTag\":\"ART DECO · 1925\",\"headerBar\":\"light-slit\",\"frame\":\"double\"}}","content/styles/default/style.json":"{\"name\":{\"zh\":\"編輯部象牙紙（淺）\",\"en\":\"Default Editorial · Light Preset\"},\"category\":\"presets\",\"mode\":\"light\",\"basedOn\":\"diagram-design\",\"tags\":[\"編輯部\",\"預設\",\"襯線\"],\"inspiration\":{\"zh\":\"經典學術論文與設計評論雜誌\",\"en\":\"Academic papers and design criticism magazines\"},\"summary\":{\"zh\":\"淺灰紙底搭配優雅襯線標題與磚橘點綴，呈現沉穩的人文出版質感。\",\"en\":\"Pale grey paper with an elegant serif title and a touch of brick orange: the calm of a well-made journal.\"},\"bestFor\":{\"zh\":\"技術長文、白皮書、架構復盤報告\",\"en\":\"Long technical articles, white papers, architecture retrospectives\"},\"spec\":{\"zh\":\"淺灰紙 #f5f5f5、襯線大標、石板墨 #2d3142 與磚橘 #bf4520 焦點色，遠端連線用鋼藍 #2e5aa8。\",\"en\":\"Pale grey paper #f5f5f5, large serif title, slate ink #2d3142 and brick-orange #bf4520 focal colour; remote links use steel blue #2e5aa8.\"},\"swatches\":[{\"hex\":\"#f5f5f5\",\"zh\":\"淺灰紙\",\"en\":\"Pale paper\"},{\"hex\":\"#ffffff\",\"zh\":\"純白\",\"en\":\"Pure white\"},{\"hex\":\"#2d3142\",\"zh\":\"石板墨\",\"en\":\"Slate ink\"},{\"hex\":\"#bf4520\",\"zh\":\"磚橘\",\"en\":\"Brick orange\"},{\"hex\":\"#2e5aa8\",\"zh\":\"鋼藍\",\"en\":\"Steel blue\"}],\"recipe\":{\"wallTexture\":\"none\",\"wallColor\":\"#f5f5f5\",\"wallIntensity\":0.12,\"lightMode\":\"none\",\"lightColor\":\"#fff9e8\",\"lightOpacity\":0.22,\"shadowMode\":\"none\",\"shadowStrength\":0.12,\"glassType\":\"none\",\"glassColor\":\"#e4eceb\",\"glassOpacity\":0.45,\"glassBorderColor\":\"#4f5d75\",\"glassHardware\":\"none\",\"nodeStyle\":\"flat\",\"nodeSurface\":\"#ffffff\",\"nodeSecondary\":\"#fafafa\",\"nodeHeroFill\":\"#f0e5e2\",\"nodeRadius\":6,\"trimColor\":\"#4f5d75\",\"inkColor\":\"#2d3142\",\"mutedColor\":\"#4f5d75\",\"accentColor\":\"#bf4520\",\"linkColor\":\"#2e5aa8\",\"strokeWeight\":1.1,\"titleFont\":\"serif\",\"eyebrowTag\":\"DEFAULT EDITORIAL · LIGHT PRESET\",\"headerBar\":\"none\",\"frame\":\"none\"}}","content/styles/default-dark/style.json":"{\"name\":{\"zh\":\"編輯部深炭紙（深）\",\"en\":\"Default Editorial · Dark Preset\"},\"category\":\"presets\",\"mode\":\"dark\",\"basedOn\":\"diagram-design\",\"tags\":[\"編輯部\",\"預設\",\"深色\",\"襯線\"],\"inspiration\":{\"zh\":\"深夜書房精裝出版風\",\"en\":\"A hardback edition in a late-night study\"},\"summary\":{\"zh\":\"石板藍底搭配柔白襯線標題與暖亮橘強調色，低刺眼且富有質感。\",\"en\":\"Slate-blue ground with a soft white serif title and a warm bright orange accent. Low glare, high quality.\"},\"bestFor\":{\"zh\":\"深色部落格、演講投影片\",\"en\":\"Dark blogs, talk slides\"},\"spec\":{\"zh\":\"石板藍底 #2d3142、淺灰白 #f5f5f5、亮橘強調色 #f08a59 與襯線標題。\",\"en\":\"Slate-blue background #2d3142, off-white #f5f5f5, bright orange accent #f08a59 and a serif title.\"},\"swatches\":[{\"hex\":\"#2d3142\",\"zh\":\"石板藍\",\"en\":\"Slate blue\"},{\"hex\":\"#393e53\",\"zh\":\"石板卡\",\"en\":\"Slate card\"},{\"hex\":\"#f5f5f5\",\"zh\":\"淺灰白\",\"en\":\"Off-white\"},{\"hex\":\"#f08a59\",\"zh\":\"亮橘\",\"en\":\"Bright orange\"},{\"hex\":\"#739fdf\",\"zh\":\"天藍\",\"en\":\"Sky blue\"}],\"recipe\":{\"wallTexture\":\"none\",\"wallColor\":\"#2d3142\",\"wallIntensity\":0.12,\"lightMode\":\"none\",\"lightColor\":\"#fff9e8\",\"lightOpacity\":0.22,\"shadowMode\":\"none\",\"shadowStrength\":0.12,\"glassType\":\"none\",\"glassColor\":\"#e4eceb\",\"glassOpacity\":0.45,\"glassBorderColor\":\"#bfc0c0\",\"glassHardware\":\"none\",\"nodeStyle\":\"flat\",\"nodeSurface\":\"#3a3d4d\",\"nodeSecondary\":\"#333748\",\"nodeHeroFill\":\"#4a3e45\",\"nodeRadius\":6,\"trimColor\":\"#bfc0c0\",\"inkColor\":\"#f5f5f5\",\"mutedColor\":\"#bfc0c0\",\"accentColor\":\"#f08a59\",\"linkColor\":\"#739fdf\",\"strokeWeight\":1.1,\"titleFont\":\"serif\",\"eyebrowTag\":\"DEFAULT EDITORIAL · DARK PRESET\",\"headerBar\":\"none\",\"frame\":\"none\"}}","content/styles/dubai/style.json":"{\"name\":{\"zh\":\"杜拜・老市集\",\"en\":\"Dubai · The Old Souk\"},\"category\":\"city\",\"mode\":\"light\",\"added\":\"2026-12-27\",\"tags\":[\"城市\",\"幾何\",\"溫暖\"],\"inspiration\":{\"zh\":\"老城風塔與窗上的幾何格柵、貝都因人的流蘇織毯、波斯灣採珠人的珍珠\",\"en\":\"The geometric window screens of the old quarter, the fringed rugs of Bedouin weavers, and the pearls once dived for in the Gulf\"},\"summary\":{\"zh\":\"方塊左右各一道幾何窗花，重點方塊是海灣的青綠色。連線是一串珍珠，分組是左右有流蘇、底邊織著三角紋的地毯，標題上方一排八角星。底部是哈里發塔、帆船飯店和駱駝的天際線。\",\"en\":\"Boxes have a strip of geometric latticework on each side, and the key box is the teal of the Gulf. Lines are strings of pearls, groups are fringed rugs with woven triangles along the bottom, and a row of eight-pointed stars runs above the title. A skyline with Burj Khalifa, Burj Al Arab and a camel runs along the bottom.\"},\"bestFor\":{\"zh\":\"旅遊與零售、供應鏈與採購流程、溫暖色調的簡報\",\"en\":\"Travel and retail, supply chains and purchasing, warm-toned slides\"},\"spec\":{\"zh\":\"沙色底 #f6e9d3，米白方塊配深褐框 #33251a，左右各一道 6px 寬的菱格窗花 #c98a3a；主角方塊實心青綠 #0f7373，窗花改用白線。連線是 1.2px 細線 #9a5a1c，每 9px 串一顆約 5px 的白色珍珠，選用連線的珍珠間隔加倍。分組是織毯：赭紅框 #9a3f2b、左右 5px 流蘇，底邊一排兩色三角織紋。標題上方一條青綠飾帶，排著銅金色八角星。底邊一排 120px 高的沙褐天際線，後面是沙丘；不要的話把底牆材質換成素面紙。\",\"en\":\"Sand #f6e9d3; off-white boxes with dark brown outlines #33251a and a 6px strip of diamond latticework #c98a3a on each side. The key box is solid teal #0f7373 with white latticework. Lines are 1.2px #9a5a1c with a 5px white pearl every 9px, spaced twice as far apart for optional links. Groups are rugs: a red ochre outline #9a3f2b, 5px fringe on the left and right, and a row of two-colour woven triangles along the bottom. A teal band of brass eight-pointed stars runs above the title. A 120px sandy brown skyline runs along the bottom edge with dunes behind it. Choose plain paper as the wall to leave it out.\"},\"swatches\":[{\"hex\":\"#f6e9d3\",\"zh\":\"沙色\",\"en\":\"Sand\"},{\"hex\":\"#fffaf0\",\"zh\":\"灰泥白\",\"en\":\"Plaster white\"},{\"hex\":\"#0f7373\",\"zh\":\"海灣青\",\"en\":\"Gulf teal\"},{\"hex\":\"#c98a3a\",\"zh\":\"銅金\",\"en\":\"Brass\"},{\"hex\":\"#9a3f2b\",\"zh\":\"織毯赭紅\",\"en\":\"Rug red\"},{\"hex\":\"#9a5a1c\",\"zh\":\"椰棗褐\",\"en\":\"Date brown\"}],\"recipe\":{\"wallTexture\":\"skyline-dubai\",\"wallColor\":\"#f6e9d3\",\"wallIntensity\":0.12,\"lightMode\":\"none\",\"lightColor\":\"#ffffff\",\"lightOpacity\":0.15,\"shadowMode\":\"none\",\"shadowStrength\":0.12,\"glassType\":\"rug\",\"glassColor\":\"#ecd3b0\",\"glassOpacity\":0.62,\"glassBorderColor\":\"#9a3f2b\",\"glassHardware\":\"none\",\"nodeStyle\":\"lattice\",\"nodeSurface\":\"#fffaf0\",\"nodeSecondary\":\"#f8ecd6\",\"nodeHeroFill\":\"#d9f0ee\",\"nodeRadius\":2,\"trimColor\":\"#c98a3a\",\"inkColor\":\"#33251a\",\"mutedColor\":\"#634c37\",\"accentColor\":\"#0f7373\",\"linkColor\":\"#9a5a1c\",\"strokeWeight\":2,\"titleFont\":\"sans\",\"eyebrowTag\":\"DUBAI · OLD SOUK\",\"headerBar\":\"stars\",\"frame\":\"none\",\"lineStyle\":\"pearls\"}}","content/styles/explore/style.json":"{\"name\":{\"zh\":\"互動點擊展開（Explore）\",\"en\":\"Interactive Click-to-Inspect Architecture\"},\"category\":\"interactive\",\"mode\":\"light\",\"basedOn\":\"diagram-design\",\"tags\":[\"互動\",\"架構\"],\"inspiration\":{\"zh\":\"互動式技術導覽文件（內建零依賴點擊檢視面板）\",\"en\":\"Interactive technical tours with a built-in inspector\"},\"summary\":{\"zh\":\"點任何一個元件，就會打開它的說明、程式碼位置和安全邊界。適合帶新人認識系統。\",\"en\":\"Click any component to open its notes, source paths and security boundary. Good for showing newcomers a system.\"},\"bestFor\":{\"zh\":\"團隊新人導覽、互動架構文件、線上 Demo\",\"en\":\"Onboarding, interactive architecture docs, live demos\"},\"spec\":{\"zh\":\"在靜態 SVG 上內嵌輕量原生 JS 點擊檢視器，支援點選節點展開詳細說明與高亮相連路徑。\",\"en\":\"A static SVG with a small vanilla-JS click inspector: select a node to expand its description and highlight the paths connected to it.\"},\"swatches\":[{\"hex\":\"#f5f5f5\",\"zh\":\"淺灰紙\",\"en\":\"Pale paper\"},{\"hex\":\"#ffffff\",\"zh\":\"純白\",\"en\":\"Pure white\"},{\"hex\":\"#2d3142\",\"zh\":\"石板墨\",\"en\":\"Slate ink\"},{\"hex\":\"#bf4520\",\"zh\":\"磚橘\",\"en\":\"Brick orange\"},{\"hex\":\"#2e5aa8\",\"zh\":\"連線藍\",\"en\":\"Link blue\"}],\"cssVars\":{\"--color-paper\":\"#f5f5f5\",\"--color-paper-2\":\"#ececec\",\"--color-card\":\"#ffffff\",\"--color-ink\":\"#2d3142\",\"--color-muted\":\"#4f5d75\",\"--color-rule-solid\":\"#bfc0c0\",\"--color-accent\":\"#bf4520\",\"--color-link\":\"#2e5aa8\"}}","content/styles/full-dotted/style.json":"{\"name\":{\"zh\":\"滿版點陣工作紙\",\"en\":\"Full-Bleed Dot-Grid Notebook\"},\"category\":\"interactive\",\"mode\":\"light\",\"basedOn\":\"diagram-design\",\"tags\":[\"紋理\",\"工程\"],\"inspiration\":{\"zh\":\"滿版點陣工程筆記本 × 懸浮卡片排版\",\"en\":\"A full-bleed dot-grid engineering notebook\"},\"summary\":{\"zh\":\"全視窗點陣方格背景搭配居中的細框圖表卡片，適合嵌入全寬網頁展示頁。\",\"en\":\"A dot grid fills the viewport behind a centred, thinly framed diagram card. Works well in full-width pages.\"},\"bestFor\":{\"zh\":\"全螢幕簡報、獨立作品頁、設計工作坊筆記\",\"en\":\"Full-screen slides, standalone project pages, workshop notes\"},\"spec\":{\"zh\":\"滿版 CSS 點陣格線背景承載懸浮白框圖表卡片，保留清晰留白與列印相容性。\",\"en\":\"A full-bleed CSS dot grid carries a floating white-framed diagram card, keeping generous margins and print compatibility.\"},\"swatches\":[{\"hex\":\"#f5f5f5\",\"zh\":\"點陣底\",\"en\":\"Dot-grid ground\"},{\"hex\":\"#ffffff\",\"zh\":\"卡片白\",\"en\":\"Card white\"},{\"hex\":\"#2d3142\",\"zh\":\"石板墨\",\"en\":\"Slate ink\"},{\"hex\":\"#bf4520\",\"zh\":\"磚橘\",\"en\":\"Brick orange\"},{\"hex\":\"#2e5aa8\",\"zh\":\"連線藍\",\"en\":\"Link blue\"}],\"cssVars\":{\"--color-paper\":\"#f5f5f5\",\"--color-paper-2\":\"#ececec\",\"--color-ink\":\"#2d3142\",\"--color-muted\":\"#4f5d75\",\"--color-soft\":\"#5a6580\",\"--color-rule\":\"rgba(45,49,66,0.12)\",\"--color-accent\":\"#bf4520\",\"--color-link\":\"#2e5aa8\"},\"recipe\":{\"wallTexture\":\"dots\",\"wallColor\":\"#f5f5f5\",\"wallIntensity\":0.2,\"lightMode\":\"none\",\"lightColor\":\"#fff9e8\",\"lightOpacity\":0.22,\"shadowMode\":\"none\",\"shadowStrength\":0.12,\"glassType\":\"none\",\"glassColor\":\"#e4eceb\",\"glassOpacity\":0.45,\"glassBorderColor\":\"#4f5d75\",\"glassHardware\":\"none\",\"nodeStyle\":\"flat\",\"nodeSurface\":\"#ffffff\",\"nodeSecondary\":\"#fafafa\",\"nodeHeroFill\":\"#f0e5e2\",\"nodeRadius\":6,\"trimColor\":\"#4f5d75\",\"inkColor\":\"#2d3142\",\"mutedColor\":\"#4f5d75\",\"accentColor\":\"#bf4520\",\"linkColor\":\"#2e5aa8\",\"strokeWeight\":1.1,\"titleFont\":\"sans\",\"eyebrowTag\":\"FULL-BLEED DOT-GRID NOTEBOOK\",\"headerBar\":\"none\",\"frame\":\"none\"}}","content/styles/graphite/style.json":"{\"name\":{\"zh\":\"石墨銅色（淺）\",\"en\":\"Graphite Copper · Light Preset\"},\"category\":\"presets\",\"mode\":\"light\",\"basedOn\":\"diagram-design\",\"tags\":[\"金屬\",\"預設\",\"極簡\"],\"inspiration\":{\"zh\":\"精密製圖石墨筆芯與氧化紅銅\",\"en\":\"Drafting graphite and oxidised copper\"},\"summary\":{\"zh\":\"暖石墨灰紙底搭配沉穩紅銅色與深銅連線，俐落克制的現代工程美學。\",\"en\":\"Warm graphite paper with steady copper and deep-bronze connectors: a crisp, restrained modern engineering look.\"},\"bestFor\":{\"zh\":\"開發工具架構、API 規範、工程團隊簡報\",\"en\":\"Developer-tool architecture, API specs, engineering decks\"},\"spec\":{\"zh\":\"暖石墨紙 #f3f1ec、石墨墨 #1c1b19 與沉穩紅銅 #a2572c 焦點強調。\",\"en\":\"Warm graphite paper #f3f1ec, graphite ink #1c1b19 and steady copper #a2572c for emphasis.\"},\"swatches\":[{\"hex\":\"#f3f1ec\",\"zh\":\"暖石墨紙\",\"en\":\"Warm graphite paper\"},{\"hex\":\"#ffffff\",\"zh\":\"亮白\",\"en\":\"Bright white\"},{\"hex\":\"#1c1b19\",\"zh\":\"石墨墨\",\"en\":\"Graphite ink\"},{\"hex\":\"#a2572c\",\"zh\":\"紅銅\",\"en\":\"Copper\"},{\"hex\":\"#8a4a24\",\"zh\":\"深銅\",\"en\":\"Deep bronze\"}],\"recipe\":{\"wallTexture\":\"none\",\"wallColor\":\"#f3f1ec\",\"wallIntensity\":0.12,\"lightMode\":\"none\",\"lightColor\":\"#fff9e8\",\"lightOpacity\":0.22,\"shadowMode\":\"none\",\"shadowStrength\":0.12,\"glassType\":\"none\",\"glassColor\":\"#e4eceb\",\"glassOpacity\":0.45,\"glassBorderColor\":\"#4f4b44\",\"glassHardware\":\"none\",\"nodeStyle\":\"shelf\",\"nodeSurface\":\"#ffffff\",\"nodeSecondary\":\"#f9f8f6\",\"nodeHeroFill\":\"#ece3db\",\"nodeRadius\":2,\"trimColor\":\"#a2572c\",\"inkColor\":\"#1c1b19\",\"mutedColor\":\"#4f4b44\",\"accentColor\":\"#a2572c\",\"linkColor\":\"#8a4a24\",\"strokeWeight\":1.1,\"titleFont\":\"sans\",\"eyebrowTag\":\"GRAPHITE COPPER · LIGHT PRESET\",\"headerBar\":\"rule\",\"frame\":\"none\"}}","content/styles/graphite-dark/style.json":"{\"name\":{\"zh\":\"石墨銅色（深）\",\"en\":\"Graphite Copper · Dark Preset\"},\"category\":\"presets\",\"mode\":\"dark\",\"basedOn\":\"diagram-design\",\"tags\":[\"金屬\",\"預設\",\"深色\"],\"inspiration\":{\"zh\":\"陽極氧化深灰鋁與亮銅光澤\",\"en\":\"Anodised dark aluminium with bright copper\"},\"summary\":{\"zh\":\"高質感深石墨底搭配溫潤亮銅強調線，兼具科技感與精緻度。\",\"en\":\"Deep graphite ground with warm bright-copper accent lines. Technical and refined at once.\"},\"bestFor\":{\"zh\":\"開發者工具官網、深色產品介紹頁\",\"en\":\"Developer-tool sites, dark product pages\"},\"spec\":{\"zh\":\"深石墨底 #1c1b19、暖白字 #f3f1ec 與溫潤亮銅 #e89a5c 焦點線條。\",\"en\":\"Deep graphite background #1c1b19, warm white text #f3f1ec and warm bright-copper #e89a5c focal lines.\"},\"swatches\":[{\"hex\":\"#1c1b19\",\"zh\":\"深石墨\",\"en\":\"Deep graphite\"},{\"hex\":\"#2a2824\",\"zh\":\"石墨卡\",\"en\":\"Graphite card\"},{\"hex\":\"#f3f1ec\",\"zh\":\"暖白字\",\"en\":\"Warm white\"},{\"hex\":\"#e89a5c\",\"zh\":\"亮銅\",\"en\":\"Bright copper\"},{\"hex\":\"#e8a070\",\"zh\":\"淺銅\",\"en\":\"Light bronze\"}],\"recipe\":{\"wallTexture\":\"none\",\"wallColor\":\"#1c1b19\",\"wallIntensity\":0.12,\"lightMode\":\"none\",\"lightColor\":\"#fff9e8\",\"lightOpacity\":0.22,\"shadowMode\":\"none\",\"shadowStrength\":0.12,\"glassType\":\"none\",\"glassColor\":\"#e4eceb\",\"glassOpacity\":0.45,\"glassBorderColor\":\"#c8c3b8\",\"glassHardware\":\"none\",\"nodeStyle\":\"shelf\",\"nodeSurface\":\"#2a2927\",\"nodeSecondary\":\"#232220\",\"nodeHeroFill\":\"#3b2e23\",\"nodeRadius\":2,\"trimColor\":\"#e89a5c\",\"inkColor\":\"#f3f1ec\",\"mutedColor\":\"#c8c3b8\",\"accentColor\":\"#e89a5c\",\"linkColor\":\"#e8a070\",\"strokeWeight\":1.1,\"titleFont\":\"sans\",\"eyebrowTag\":\"GRAPHITE COPPER · DARK PRESET\",\"headerBar\":\"rule\",\"frame\":\"none\"}}","content/styles/homework-grid/style.json":"{\"name\":{\"zh\":\"國語作業簿\",\"en\":\"Homework Notebook\"},\"category\":\"color\",\"mode\":\"light\",\"added\":\"2026-12-25\",\"tags\":[\"彩色\",\"台灣\",\"手繪\"],\"inspiration\":{\"zh\":\"台灣小學的綠格作業簿與老師的紅筆\",\"en\":\"The green-grid notebooks of Taiwanese schools, and the teacher's red pen\"},\"summary\":{\"zh\":\"淺綠格子紙、鉛筆感的綠線，重點用老師的紅筆圈起來。在台灣讀過小學的人都認得。\",\"en\":\"Pale green grid paper with pencil-like lines, and the teacher's red pen around what matters. Every child in Taiwan knows it.\"},\"bestFor\":{\"zh\":\"教學講義、班級公告、懷舊主題\",\"en\":\"Lesson handouts, class notices, nostalgic themes\"},\"spec\":{\"zh\":\"淺綠格子紙 #eef6e6，手繪線條用作業綠 #2c7a4b，主角方塊以紅筆 #d02a1e 斜線標出，文字墨綠 #1d4a30。\",\"en\":\"Pale green grid paper #eef6e6; hand-drawn lines in notebook green #2c7a4b, the key box hatched in red pen #d02a1e, dark green text #1d4a30.\"},\"swatches\":[{\"hex\":\"#eef6e6\",\"zh\":\"格子紙\",\"en\":\"Grid paper\"},{\"hex\":\"#fbfef7\",\"zh\":\"紙白\",\"en\":\"Paper white\"},{\"hex\":\"#2c7a4b\",\"zh\":\"作業綠\",\"en\":\"Notebook green\"},{\"hex\":\"#d02a1e\",\"zh\":\"紅筆\",\"en\":\"Red pen\"},{\"hex\":\"#1d4a30\",\"zh\":\"墨綠\",\"en\":\"Dark green\"}],\"recipe\":{\"wallTexture\":\"grid\",\"wallColor\":\"#eef6e6\",\"wallIntensity\":0.22,\"lightMode\":\"none\",\"lightColor\":\"#ffffff\",\"lightOpacity\":0.15,\"shadowMode\":\"none\",\"shadowStrength\":0.12,\"glassType\":\"none\",\"glassColor\":\"#ffffff\",\"glassOpacity\":0.3,\"glassBorderColor\":\"#111111\",\"glassHardware\":\"none\",\"nodeStyle\":\"sketchy\",\"nodeSurface\":\"#fbfef7\",\"nodeSecondary\":\"#e2f0d6\",\"nodeHeroFill\":\"#fde9e6\",\"nodeRadius\":4,\"trimColor\":\"#2c7a4b\",\"inkColor\":\"#1d4a30\",\"mutedColor\":\"#2c6242\",\"accentColor\":\"#d02a1e\",\"linkColor\":\"#2c7a4b\",\"strokeWeight\":1.6,\"titleFont\":\"sans\",\"eyebrowTag\":\"HOMEWORK NOTEBOOK\",\"headerBar\":\"none\",\"frame\":\"line\"}}","content/styles/hong-kong/style.json":"{\"name\":{\"zh\":\"香港・霓虹與竹棚\",\"en\":\"Hong Kong · Neon & Bamboo\"},\"category\":\"city\",\"mode\":\"dark\",\"added\":\"2026-12-27\",\"tags\":[\"城市\",\"深色\",\"霓虹\"],\"inspiration\":{\"zh\":\"彌敦道上的霓虹招牌、大樓外牆的竹棚、港島街上的雙層電車\",\"en\":\"Neon signs over Nathan Road, the bamboo scaffolding around buildings, and the double-deck trams of Hong Kong Island\"},\"summary\":{\"zh\":\"方塊是夜裡的霓虹招牌，外框是發亮的青綠燈管；重點方塊換成桃紅雙管，上緣停一台雙層小電車。連線也是燈管，分組是四角用繩綁好的竹棚，標題吊在兩根桿子下面。底部是維多利亞港的夜景。\",\"en\":\"Boxes are neon signs at night, outlined with a glowing turquoise tube. The key box has two pink tubes and a small double-deck tram parked on it. Lines are neon tubes too, groups are bamboo scaffolds lashed at the corners, and the title hangs from two rods. Victoria Harbour at night runs along the bottom.\"},\"bestFor\":{\"zh\":\"活動宣傳、社群貼文、深色簡報與夜間主題\",\"en\":\"Event promotion, social posts, dark slides and night-time themes\"},\"spec\":{\"zh\":\"夜色墨綠 #101a1f，牌面 #15242a，方塊外框是 1.8px 青綠燈管 #3fe0c0，外面一圈淡淡光暈、內側一圈細管；主角方塊用桃紅 #ff5c8a 雙管，底色 #3a1528。光暈是一道半透明粗線，不用模糊濾鏡。連線是 2.5px 燈管，中間一道近白色的芯，選用連線改成一段一段的。分組是竹竿 #b99a5b，四角出頭、綁成十字。標題吊在兩根桿子下，桃紅外管配青綠內管。整張圖只有一台 30px 寬的綠色雙層小電車，停在第一個重點方塊上緣，不含標誌、文字或特定車款；旁邊有連線擋住就不畫。底邊一排 120px 高的夜景天際線，天星小輪、招牌和紅帆船有顏色；不要的話把底牆材質換成素面紙。\",\"en\":\"Night green #101a1f; panels #15242a outlined with a 1.8px turquoise tube #3fe0c0, a faint halo outside and a finer tube inside. The key box has two pink tubes #ff5c8a on #3a1528. The halo is a wide translucent stroke, not a blur filter. Lines are 2.5px tubes with a near-white core, broken into lengths for optional links. Groups are bamboo poles #b99a5b that run past the corners and are tied with crossed cord. The title hangs from two rods, with a pink tube outside and a turquoise one inside. There is one green 30px double-deck tram on the top edge of the first key box, with no logo, lettering or particular model; it is left out where a connector is in the way. A 120px night skyline runs along the bottom edge, with colour on the ferry, a street sign and the red-sailed junk. Choose plain paper as the wall to leave it out.\"},\"swatches\":[{\"hex\":\"#101a1f\",\"zh\":\"維港夜\",\"en\":\"Harbour night\"},{\"hex\":\"#15242a\",\"zh\":\"牌面墨綠\",\"en\":\"Sign green\"},{\"hex\":\"#3fe0c0\",\"zh\":\"霓虹青\",\"en\":\"Neon turquoise\"},{\"hex\":\"#ff5c8a\",\"zh\":\"霓虹桃紅\",\"en\":\"Neon pink\"},{\"hex\":\"#b99a5b\",\"zh\":\"竹竿黃\",\"en\":\"Bamboo\"},{\"hex\":\"#1f7a55\",\"zh\":\"電車綠\",\"en\":\"Tram green\"}],\"recipe\":{\"wallTexture\":\"skyline-hong-kong\",\"wallColor\":\"#101a1f\",\"wallIntensity\":0.14,\"lightMode\":\"none\",\"lightColor\":\"#ffffff\",\"lightOpacity\":0.15,\"shadowMode\":\"none\",\"shadowStrength\":0.12,\"glassType\":\"scaffold\",\"glassColor\":\"#1d2f33\",\"glassOpacity\":0.7,\"glassBorderColor\":\"#b99a5b\",\"glassHardware\":\"none\",\"nodeStyle\":\"neon-sign\",\"nodeSurface\":\"#15242a\",\"nodeSecondary\":\"#1c2f35\",\"nodeHeroFill\":\"#3a1528\",\"nodeRadius\":8,\"trimColor\":\"#ffd166\",\"inkColor\":\"#f3f7f4\",\"mutedColor\":\"#b9ccc9\",\"accentColor\":\"#ff5c8a\",\"linkColor\":\"#3fe0c0\",\"strokeWeight\":2,\"titleFont\":\"sans\",\"eyebrowTag\":\"HONG KONG · NEON\",\"headerBar\":\"hanging\",\"frame\":\"none\",\"lineStyle\":\"neon\",\"focusMark\":\"tram\"}}","content/styles/indigo-amber/style.json":"{\"name\":{\"zh\":\"深夜靛藍 × 琥珀金\",\"en\":\"Midnight Indigo & Warm Amber Gold\"},\"category\":\"custom\",\"mode\":\"dark\",\"tags\":[\"客製\",\"深色\",\"奢華\"],\"inspiration\":{\"zh\":\"深夜靛藍夜空 × 溫潤琥珀金微光\",\"en\":\"A midnight indigo sky with amber light\"},\"summary\":{\"zh\":\"沉邃午夜靛藍畫布配琥珀金核心路徑與晴空藍遠端連線，高雅且科技感十足。\",\"en\":\"Deep midnight indigo with an amber-gold core path and clear-sky blue remote links. Elegant and technical.\"},\"bestFor\":{\"zh\":\"AI 產品官網、主題演講簡報、深色技術文件\",\"en\":\"AI product sites, keynotes, dark technical docs\"},\"spec\":{\"zh\":\"深夜靛藍 #141b2d 底色搭配月白字 #eef1f8、琥珀金 #e5a93c 核心路徑與晴空藍 #7aa2e3 遠端連線。\",\"en\":\"Midnight indigo background #141b2d, moon-white text #eef1f8, amber gold #e5a93c core path and clear-sky blue #7aa2e3 remote links.\"},\"swatches\":[{\"hex\":\"#141b2d\",\"zh\":\"深夜靛\",\"en\":\"Midnight indigo\"},{\"hex\":\"#1c2640\",\"zh\":\"靛藍卡\",\"en\":\"Indigo card\"},{\"hex\":\"#eef1f8\",\"zh\":\"月白字\",\"en\":\"Moon white\"},{\"hex\":\"#e5a93c\",\"zh\":\"琥珀金\",\"en\":\"Amber gold\"},{\"hex\":\"#7aa2e3\",\"zh\":\"晴空藍\",\"en\":\"Clear-sky blue\"}],\"cssVars\":{\"--color-paper\":\"#141b2d\",\"--color-ink\":\"#eef1f8\",\"--color-muted\":\"#b4bfd8\",\"--color-accent\":\"#e5a93c\"},\"recipe\":{\"wallTexture\":\"dots\",\"wallColor\":\"#0f1629\",\"wallIntensity\":0.14,\"lightMode\":\"gallery-cone\",\"lightColor\":\"#e8a838\",\"lightOpacity\":0.1,\"shadowMode\":\"soft\",\"shadowStrength\":0.32,\"glassType\":\"smoked\",\"glassColor\":\"#67c1d6\",\"glassOpacity\":0.1,\"glassBorderColor\":\"#4a6596\",\"glassHardware\":\"none\",\"nodeStyle\":\"gallery\",\"nodeSurface\":\"#17223d\",\"nodeSecondary\":\"#131c33\",\"nodeHeroFill\":\"#26221c\",\"nodeRadius\":4,\"trimColor\":\"#3b4c73\",\"inkColor\":\"#eef2fa\",\"mutedColor\":\"#a2b0cc\",\"accentColor\":\"#e8a838\",\"linkColor\":\"#67c1d6\",\"strokeWeight\":1.1,\"titleFont\":\"sans\",\"eyebrowTag\":\"MIDNIGHT INDIGO & AMBER GOLD\",\"headerBar\":\"light-slit\",\"frame\":\"none\"}}","content/styles/klein-blue/style.json":"{\"name\":{\"zh\":\"克萊因藍\",\"en\":\"Klein Blue\"},\"category\":\"color\",\"mode\":\"dark\",\"added\":\"2026-12-25\",\"tags\":[\"彩色\",\"深色\",\"極簡\"],\"inspiration\":{\"zh\":\"Yves Klein 的單色藍畫\",\"en\":\"Yves Klein's blue monochromes\"},\"summary\":{\"zh\":\"整張純粹的群青藍，白線白字，只有重點是一塊金黃。投影出來非常搶眼。\",\"en\":\"One sheet of pure ultramarine with white lines and words, and gold only where it matters. Very striking on a projector.\"},\"bestFor\":{\"zh\":\"開場頁、展覽文宣、品牌提案\",\"en\":\"Opening slides, exhibition notices, brand pitches\"},\"spec\":{\"zh\":\"滿版群青藍 #0a2fa8，方塊同色只留白線 1.6px，主角方塊金黃 #f2c230，文字純白 #ffffff，標題用襯線體。\",\"en\":\"Full ultramarine #0a2fa8; boxes in the same blue with 1.6px white outlines, the key box in gold #f2c230, white text #ffffff and a serif title.\"},\"swatches\":[{\"hex\":\"#0a2fa8\",\"zh\":\"群青藍\",\"en\":\"Ultramarine\"},{\"hex\":\"#f2c230\",\"zh\":\"金黃\",\"en\":\"Gold\"},{\"hex\":\"#ffffff\",\"zh\":\"純白\",\"en\":\"White\"},{\"hex\":\"#dfe6ff\",\"zh\":\"霧白\",\"en\":\"Mist white\"}],\"recipe\":{\"wallTexture\":\"none\",\"wallColor\":\"#0a2fa8\",\"wallIntensity\":0.12,\"lightMode\":\"none\",\"lightColor\":\"#ffffff\",\"lightOpacity\":0.15,\"shadowMode\":\"none\",\"shadowStrength\":0.12,\"glassType\":\"none\",\"glassColor\":\"#ffffff\",\"glassOpacity\":0.3,\"glassBorderColor\":\"#111111\",\"glassHardware\":\"none\",\"nodeStyle\":\"solid-hero\",\"nodeSurface\":\"#0a2fa8\",\"nodeSecondary\":\"#0a2fa8\",\"nodeHeroFill\":\"#f2c230\",\"nodeRadius\":0,\"trimColor\":\"#ffffff\",\"inkColor\":\"#ffffff\",\"mutedColor\":\"#dfe6ff\",\"accentColor\":\"#f2c230\",\"linkColor\":\"#ffffff\",\"strokeWeight\":1.6,\"titleFont\":\"serif\",\"eyebrowTag\":\"INTERNATIONAL BLUE\",\"headerBar\":\"none\",\"frame\":\"none\"}}","content/styles/london/style.json":"{\"name\":{\"zh\":\"倫敦・路網與街牌\",\"en\":\"London · Lines & Street Signs\"},\"category\":\"city\",\"mode\":\"light\",\"added\":\"2026-12-27\",\"tags\":[\"城市\",\"彩色\",\"高對比\"],\"inspiration\":{\"zh\":\"1933 年 Harry Beck 的地鐵路網圖、倫敦街道名牌、柯芬園市場的玻璃拱頂與紅色雙層巴士\",\"en\":\"Harry Beck's 1933 Underground diagram, London street nameplates, the glass arches of Covent Garden market and red double-decker buses\"},\"summary\":{\"zh\":\"每條分支是一條有顏色的路線，一路跟到會合處。方塊是轉乘站，分組是有一排玻璃小拱的市場大棚，標題是街道名牌，起點的角上掛一頂紳士帽，最後的結束掛一頂花飾禮帽，重點方塊上停一台雙層巴士。底部是淡灰的倫敦天際線。\",\"en\":\"Every branch is a coloured line that you can follow until it meets the others. Boxes are interchanges, groups are market halls under a row of small glass arches, the title is a street nameplate, a bowler hat hangs on the corner of the starting box and a flower-trimmed one on the last end box, and a double-decker bus is parked on the key box. A pale London skyline runs along the bottom.\"},\"bestFor\":{\"zh\":\"分支多的流程、使用者旅程、系統串接總圖\",\"en\":\"Processes with many branches, user journeys, integration overviews\"},\"spec\":{\"zh\":\"近白底 #fafaf7，方塊白底配 2.8px 墨框 #111318，主角方塊實心紅 #cf2027。連線粗 5px、45° 轉角，分支依序用藍 #1c3f94、紅 #cf2027、綠 #0b7a3b，起點是空心圓站。最外層分組上緣一排單數的玻璃小拱，高 9.5px，連線畫在拱的前面。整張圖只有一對墨色帽子：圓頂禮帽掛在起點方塊左上角，帽簷一側上翻、配一小簇花的禮帽掛在最後一個結束的右上角；也只有一台 34px 寬的雙層小巴士，停在第一個重點方塊右上緣，不含標誌、文字或特定車款。底邊一排 120px 高的淡灰天際線，後排房子更淡，只有巴士和旗子帶淡紅；不要的話把底牆材質換成素面紙。\",\"en\":\"Near-white #fafaf7; white boxes with 2.8px ink outlines #111318 and the key box in solid red #cf2027. Lines are 5px with 45° corners; branches take blue #1c3f94, red #cf2027 and green #0b7a3b in turn, each starting at an open ring. Outer groups carry an odd number of small glass arches, 9.5px high, with the lines drawn in front of them. There is one pair of ink hats: a bowler on the top left of the starting box, and one with an upturned brim and a small cluster of flowers on the top right of the last end box. A single 34px double-decker bus stands on the top right edge of the first key box, with no logo, lettering or particular model. A 120px pale grey skyline runs along the bottom edge, with a fainter row of houses behind it and only the bus and the flag in soft red; choose plain paper as the wall to leave it out.\"},\"swatches\":[{\"hex\":\"#fafaf7\",\"zh\":\"紙白\",\"en\":\"Paper white\"},{\"hex\":\"#111318\",\"zh\":\"墨黑\",\"en\":\"Ink\"},{\"hex\":\"#1c3f94\",\"zh\":\"路線藍\",\"en\":\"Line blue\"},{\"hex\":\"#cf2027\",\"zh\":\"路線紅\",\"en\":\"Line red\"},{\"hex\":\"#0b7a3b\",\"zh\":\"路線綠\",\"en\":\"Line green\"},{\"hex\":\"#dfe4ea\",\"zh\":\"大棚灰\",\"en\":\"Hall grey\"}],\"recipe\":{\"wallTexture\":\"skyline-london\",\"wallColor\":\"#fafaf7\",\"wallIntensity\":0.12,\"lightMode\":\"none\",\"lightColor\":\"#ffffff\",\"lightOpacity\":0.15,\"shadowMode\":\"none\",\"shadowStrength\":0.12,\"glassType\":\"market\",\"glassColor\":\"#d9dfe7\",\"glassOpacity\":0.8,\"glassBorderColor\":\"#111318\",\"glassHardware\":\"none\",\"nodeStyle\":\"interchange\",\"nodeSurface\":\"#ffffff\",\"nodeSecondary\":\"#eef0f3\",\"nodeHeroFill\":\"#fbe7e7\",\"nodeRadius\":8,\"trimColor\":\"#0b7a3b\",\"inkColor\":\"#111318\",\"mutedColor\":\"#434a57\",\"accentColor\":\"#cf2027\",\"linkColor\":\"#1c3f94\",\"strokeWeight\":2,\"titleFont\":\"sans\",\"eyebrowTag\":\"LONDON · LINES\",\"headerBar\":\"nameplate\",\"frame\":\"none\",\"lineStyle\":\"metro\",\"focusMark\":\"bus\",\"endMarks\":\"hats\"}}","content/styles/macaron/style.json":"{\"name\":{\"zh\":\"馬卡龍手帳\",\"en\":\"Macaron Planner\"},\"category\":\"color\",\"mode\":\"light\",\"added\":\"2026-12-25\",\"tags\":[\"彩色\",\"可愛\",\"粉彩\"],\"inspiration\":{\"zh\":\"甜點櫥窗與手帳貼紙\",\"en\":\"Pastry windows and planner stickers\"},\"summary\":{\"zh\":\"奶油底、圓圓的方塊，配草莓粉、檸檬黃和薄荷綠。柔軟、可愛，字還是看得清楚。\",\"en\":\"Cream background and round boxes in strawberry pink, lemon and mint. Soft and cute, and still easy to read.\"},\"bestFor\":{\"zh\":\"班級公告、手帳與社團、親子活動\",\"en\":\"Class notices, planners and clubs, family events\"},\"spec\":{\"zh\":\"奶油底 #fff7ef 加淡點陣，圓角 22px；主角草莓粉 #ffc2d4、判斷檸檬黃 #ffe08a、起點與連線薄荷綠 #3c9c80，文字葡萄紫 #53365c。\",\"en\":\"Cream #fff7ef with faint dots and 22px corners; strawberry pink #ffc2d4 for the key box, lemon #ffe08a for decisions, mint #3c9c80 for the start and connectors, grape text #53365c.\"},\"swatches\":[{\"hex\":\"#fff7ef\",\"zh\":\"奶油\",\"en\":\"Cream\"},{\"hex\":\"#ffb3cb\",\"zh\":\"草莓粉\",\"en\":\"Strawberry pink\"},{\"hex\":\"#ffe08a\",\"zh\":\"檸檬黃\",\"en\":\"Lemon\"},{\"hex\":\"#3c9c80\",\"zh\":\"薄荷綠\",\"en\":\"Mint green\"},{\"hex\":\"#53365c\",\"zh\":\"葡萄紫\",\"en\":\"Grape purple\"}],\"recipe\":{\"wallTexture\":\"dots\",\"wallColor\":\"#fff7ef\",\"wallIntensity\":0.12,\"lightMode\":\"none\",\"lightColor\":\"#ffffff\",\"lightOpacity\":0.15,\"shadowMode\":\"soft\",\"shadowStrength\":0.12,\"glassType\":\"none\",\"glassColor\":\"#ffffff\",\"glassOpacity\":0.3,\"glassBorderColor\":\"#111111\",\"glassHardware\":\"none\",\"nodeStyle\":\"color-block\",\"nodeSurface\":\"#ffffff\",\"nodeSecondary\":\"#fdeaf1\",\"nodeHeroFill\":\"#ffc2d4\",\"nodeRadius\":22,\"trimColor\":\"#ffe08a\",\"inkColor\":\"#53365c\",\"mutedColor\":\"#6e4f76\",\"accentColor\":\"#ffb3cb\",\"linkColor\":\"#3c9c80\",\"strokeWeight\":1.8,\"titleFont\":\"sans\",\"eyebrowTag\":\"MACARON PLANNER\",\"headerBar\":\"none\",\"frame\":\"none\"}}","content/styles/matcha/style.json":"{\"name\":{\"zh\":\"抹茶綠 × 米白紙\",\"en\":\"Matcha Green & Warm Cream Paper\"},\"category\":\"custom\",\"mode\":\"light\",\"tags\":[\"客製\",\"自然\",\"極簡\"],\"inspiration\":{\"zh\":\"京都抹茶茶室 × 溫暖手工棉紙\",\"en\":\"Kyoto tea rooms × warm handmade paper\"},\"summary\":{\"zh\":\"柔和米白紙底配深抹茶綠與青松綠連線，閱讀久了最不疲勞的溫潤自然風格。\",\"en\":\"Soft cream paper with deep matcha and pine-green connectors: a warm, natural style that stays easy to read.\"},\"bestFor\":{\"zh\":\"知識庫、個人筆記、輕鬆閱讀型技術文章\",\"en\":\"Knowledge bases, personal notes, relaxed technical reads\"},\"spec\":{\"zh\":\"米白紙底 #f6f4ec、墨松綠主字 #232d25、抹茶綠 #2f6b3e 焦點與青松綠 #2a614f 連線。\",\"en\":\"Cream paper #f6f4ec, dark pine text #232d25, matcha green #2f6b3e focus and pine-teal #2a614f connectors.\"},\"swatches\":[{\"hex\":\"#f6f4ec\",\"zh\":\"米白紙\",\"en\":\"Cream paper\"},{\"hex\":\"#ffffff\",\"zh\":\"純白\",\"en\":\"Pure white\"},{\"hex\":\"#232d25\",\"zh\":\"墨松綠\",\"en\":\"Dark pine\"},{\"hex\":\"#2f6b3e\",\"zh\":\"抹茶綠\",\"en\":\"Matcha green\"},{\"hex\":\"#2a614f\",\"zh\":\"青松綠\",\"en\":\"Pine teal\"}],\"cssVars\":{\"--color-paper\":\"#f6f4ec\",\"--color-ink\":\"#232d25\",\"--color-muted\":\"#445347\",\"--color-accent\":\"#2f6b3e\"},\"recipe\":{\"wallTexture\":\"washi\",\"wallColor\":\"#f7f5ee\",\"wallIntensity\":0.12,\"lightMode\":\"none\",\"lightColor\":\"#fffdf5\",\"lightOpacity\":0.2,\"shadowMode\":\"soft\",\"shadowStrength\":0.08,\"glassType\":\"frosted\",\"glassColor\":\"#fbfaf5\",\"glassOpacity\":0.55,\"glassBorderColor\":\"#56705d\",\"glassHardware\":\"none\",\"nodeStyle\":\"shelf\",\"nodeSurface\":\"#fdfcf8\",\"nodeSecondary\":\"#f2efe4\",\"nodeHeroFill\":\"#ebf2ec\",\"nodeRadius\":4,\"trimColor\":\"#88a48e\",\"inkColor\":\"#1f2e24\",\"mutedColor\":\"#46594c\",\"accentColor\":\"#2f6b47\",\"linkColor\":\"#7a5230\",\"strokeWeight\":1.1,\"titleFont\":\"serif\",\"eyebrowTag\":\"MATCHA GREEN & CREAM PAPER\",\"headerBar\":\"rule\",\"frame\":\"none\"}}","content/styles/memphis/style.json":"{\"name\":{\"zh\":\"孟菲斯 1981\",\"en\":\"Memphis 1981\"},\"category\":\"color\",\"mode\":\"light\",\"added\":\"2026-12-25\",\"tags\":[\"彩色\",\"活潑\",\"復古\"],\"inspiration\":{\"zh\":\"孟菲斯設計團體，米蘭 1981\",\"en\":\"The Memphis Group, Milan 1981\"},\"summary\":{\"zh\":\"粉紅點點牆配黃色菱形、紅色方塊和土耳其綠線條，右上角三個幾何小圖。熱鬧、好笑，一眼就記得。\",\"en\":\"Dotted pink wall, yellow diamonds, red blocks and teal lines, with three little shapes in the corner. Loud, funny and hard to forget.\"},\"bestFor\":{\"zh\":\"活動海報、社群貼文、創意課程\",\"en\":\"Event posters, social posts, creative classes\"},\"spec\":{\"zh\":\"粉紅底 #ffd9e8 加點陣、黑色粗框線 2.1px 與硬陰影；主角方塊番茄紅 #d3203f、判斷檸檬黃 #ffd400、連線土耳其綠 #0b7f80。\",\"en\":\"Pink canvas #ffd9e8 with a dot pattern, heavy 2.1px black outlines and hard shadows; tomato red #d3203f for the key box, lemon yellow #ffd400 for decisions, teal #0b7f80 connectors.\"},\"swatches\":[{\"hex\":\"#ffd9e8\",\"zh\":\"粉紅牆\",\"en\":\"Pink wall\"},{\"hex\":\"#d3203f\",\"zh\":\"番茄紅\",\"en\":\"Tomato red\"},{\"hex\":\"#ffd400\",\"zh\":\"檸檬黃\",\"en\":\"Lemon yellow\"},{\"hex\":\"#0b7f80\",\"zh\":\"土耳其綠\",\"en\":\"Teal\"},{\"hex\":\"#161616\",\"zh\":\"墨黑\",\"en\":\"Ink black\"}],\"recipe\":{\"wallTexture\":\"dots\",\"wallColor\":\"#ffd9e8\",\"wallIntensity\":0.3,\"lightMode\":\"none\",\"lightColor\":\"#ffffff\",\"lightOpacity\":0.15,\"shadowMode\":\"hard\",\"shadowStrength\":0.4,\"glassType\":\"none\",\"glassColor\":\"#ffffff\",\"glassOpacity\":0.3,\"glassBorderColor\":\"#111111\",\"glassHardware\":\"none\",\"nodeStyle\":\"color-block\",\"nodeSurface\":\"#ffffff\",\"nodeSecondary\":\"#fff3b8\",\"nodeHeroFill\":\"#d3203f\",\"nodeRadius\":6,\"trimColor\":\"#ffd400\",\"inkColor\":\"#161616\",\"mutedColor\":\"#3b2a3c\",\"accentColor\":\"#d3203f\",\"linkColor\":\"#0b7f80\",\"strokeWeight\":2.1,\"titleFont\":\"sans\",\"eyebrowTag\":\"MEMPHIS · MILAN 1981\",\"headerBar\":\"shapes\",\"frame\":\"heavy\"}}","content/styles/mondrian/style.json":"{\"name\":{\"zh\":\"蒙德里安風格派\",\"en\":\"De Stijl · Neo-Plasticism\"},\"category\":\"art\",\"mode\":\"light\",\"tags\":[\"藝術\",\"幾何\",\"高對比\"],\"inspiration\":{\"zh\":\"荷蘭風格派 De Stijl（蒙德里安三原色正交構成）\",\"en\":\"De Stijl: Mondrian's primary-colour grid\"},\"summary\":{\"zh\":\"2px 粗黑正交網格框線鎖定純實心紅／黃／藍原色方塊，頁首附三原色比例條，視覺衝擊極強。\",\"en\":\"A 2px heavy black orthogonal grid locks in solid red, yellow and blue blocks, with a three-primary bar in the header. Maximum impact.\"},\"bestFor\":{\"zh\":\"創意分享演講、高辨識度重點架構海報\",\"en\":\"Creative talks, highly recognisable architecture posters\"},\"spec\":{\"zh\":\"暖白畫布 #f6f4ec、純直角粗黑框線 #111111，以純實心紅 #c21e26、黃 #f2c900、藍 #184799 鎖定核心角色方塊。\",\"en\":\"Warm white canvas #f6f4ec, square corners and heavy black lines #111111; solid red #c21e26, yellow #f2c900 and blue #184799 mark the key role blocks.\"},\"swatches\":[{\"hex\":\"#f6f4ec\",\"zh\":\"畫布白\",\"en\":\"Canvas white\"},{\"hex\":\"#c21e26\",\"zh\":\"風格紅\",\"en\":\"De Stijl red\"},{\"hex\":\"#f2c900\",\"zh\":\"原色黃\",\"en\":\"Primary yellow\"},{\"hex\":\"#184799\",\"zh\":\"原色藍\",\"en\":\"Primary blue\"},{\"hex\":\"#111111\",\"zh\":\"純黑格\",\"en\":\"Grid black\"}],\"recipe\":{\"wallTexture\":\"none\",\"wallColor\":\"#f6f4ec\",\"wallIntensity\":0.08,\"lightMode\":\"none\",\"lightColor\":\"#ffffff\",\"lightOpacity\":0.15,\"shadowMode\":\"none\",\"shadowStrength\":0.12,\"glassType\":\"none\",\"glassColor\":\"#ffffff\",\"glassOpacity\":0.3,\"glassBorderColor\":\"#111111\",\"glassHardware\":\"none\",\"nodeStyle\":\"color-block\",\"nodeSurface\":\"#ffffff\",\"nodeSecondary\":\"#edebe3\",\"nodeHeroFill\":\"#c21e26\",\"nodeRadius\":0,\"trimColor\":\"#f2c900\",\"inkColor\":\"#111111\",\"mutedColor\":\"#383838\",\"accentColor\":\"#c21e26\",\"linkColor\":\"#184799\",\"strokeWeight\":1.9,\"titleFont\":\"sans\",\"eyebrowTag\":\"DE STIJL · NEO-PLASTICISM\",\"headerBar\":\"primaries\",\"frame\":\"heavy\"}}","content/styles/mono-print/style.json":"{\"name\":{\"zh\":\"黑白印刷（淺）\",\"en\":\"Mono-Print · Light Preset\"},\"category\":\"presets\",\"mode\":\"light\",\"basedOn\":\"diagram-design\",\"tags\":[\"單色\",\"印刷\",\"預設\"],\"inspiration\":{\"zh\":\"黑白雷射影印與經典教科書圖版\",\"en\":\"Laser copies and textbook plates\"},\"summary\":{\"zh\":\"純粹黑白灰階，僅靠線寬、虛實與填充密度分層，黑白列印也 100% 不失真。\",\"en\":\"Pure greyscale. Line weight, dashes and fill density do all the layering, so a black-and-white printout loses nothing.\"},\"bestFor\":{\"zh\":\"PDF 論文、可列印規格書、專利附圖\",\"en\":\"PDF papers, printable specs, patent figures\"},\"spec\":{\"zh\":\"100% 無彩色黑白灰階，純黑 #111111 與線寬、虛線樣式建立資訊層級，完全相容黑白列印。\",\"en\":\"Fully achromatic greyscale; pure black #111111, line weight and dash patterns carry the hierarchy, so it survives black-and-white printing.\"},\"swatches\":[{\"hex\":\"#f7f7f4\",\"zh\":\"印刷紙\",\"en\":\"Print paper\"},{\"hex\":\"#ffffff\",\"zh\":\"純白\",\"en\":\"Pure white\"},{\"hex\":\"#2b2b2b\",\"zh\":\"炭灰字\",\"en\":\"Charcoal text\"},{\"hex\":\"#111111\",\"zh\":\"純黑墨\",\"en\":\"Pure black\"},{\"hex\":\"#4a4a4a\",\"zh\":\"中灰\",\"en\":\"Mid grey\"}],\"recipe\":{\"wallTexture\":\"none\",\"wallColor\":\"#f7f7f4\",\"wallIntensity\":0.12,\"lightMode\":\"none\",\"lightColor\":\"#fff9e8\",\"lightOpacity\":0.22,\"shadowMode\":\"none\",\"shadowStrength\":0.12,\"glassType\":\"none\",\"glassColor\":\"#e4eceb\",\"glassOpacity\":0.45,\"glassBorderColor\":\"#4a4a4a\",\"glassHardware\":\"none\",\"nodeStyle\":\"solid-hero\",\"nodeSurface\":\"#ffffff\",\"nodeSecondary\":\"#fbfbfa\",\"nodeHeroFill\":\"#e2e2e0\",\"nodeRadius\":0,\"trimColor\":\"#4a4a4a\",\"inkColor\":\"#2b2b2b\",\"mutedColor\":\"#4a4a4a\",\"accentColor\":\"#111111\",\"linkColor\":\"#4a4a4a\",\"strokeWeight\":1.4,\"titleFont\":\"sans\",\"eyebrowTag\":\"MONO-PRINT · LIGHT PRESET\",\"headerBar\":\"rule\",\"frame\":\"line\"}}","content/styles/mono-print-dark/style.json":"{\"name\":{\"zh\":\"黑白印刷（深）\",\"en\":\"Mono-Print · Dark Preset\"},\"category\":\"presets\",\"mode\":\"dark\",\"basedOn\":\"diagram-design\",\"tags\":[\"單色\",\"印刷\",\"預設\",\"深色\"],\"inspiration\":{\"zh\":\"反相底片與高對比黑白版畫\",\"en\":\"Film negatives and high-contrast woodcuts\"},\"summary\":{\"zh\":\"純粹深黑底搭配俐落純白線條與灰階區塊，極致俐落的無彩色深色版本。\",\"en\":\"Near-black ground with crisp white lines and grey blocks: an uncompromising achromatic dark version.\"},\"bestFor\":{\"zh\":\"極簡暗色簡報、黑白視覺主題站\",\"en\":\"Minimal dark decks, black-and-white sites\"},\"spec\":{\"zh\":\"無彩色炭黑底 #1c1c1c 配亮白 #f0f0f0 線條與灰階階層。\",\"en\":\"Achromatic charcoal background #1c1c1c with bright #f0f0f0 lines and a greyscale hierarchy.\"},\"swatches\":[{\"hex\":\"#1c1c1c\",\"zh\":\"炭黑底\",\"en\":\"Charcoal\"},{\"hex\":\"#262626\",\"zh\":\"深灰卡\",\"en\":\"Dark grey card\"},{\"hex\":\"#f2f2f0\",\"zh\":\"柔白字\",\"en\":\"Soft white\"},{\"hex\":\"#f0f0f0\",\"zh\":\"亮白線\",\"en\":\"Bright line\"},{\"hex\":\"#c8c8c8\",\"zh\":\"銀灰\",\"en\":\"Silver grey\"}],\"recipe\":{\"wallTexture\":\"none\",\"wallColor\":\"#1c1c1c\",\"wallIntensity\":0.12,\"lightMode\":\"none\",\"lightColor\":\"#fff9e8\",\"lightOpacity\":0.22,\"shadowMode\":\"none\",\"shadowStrength\":0.12,\"glassType\":\"none\",\"glassColor\":\"#e4eceb\",\"glassOpacity\":0.45,\"glassBorderColor\":\"#c8c8c8\",\"glassHardware\":\"none\",\"nodeStyle\":\"solid-hero\",\"nodeSurface\":\"#2a2a2a\",\"nodeSecondary\":\"#232323\",\"nodeHeroFill\":\"#3c3c3c\",\"nodeRadius\":0,\"trimColor\":\"#c8c8c8\",\"inkColor\":\"#f2f2f0\",\"mutedColor\":\"#c8c8c8\",\"accentColor\":\"#f0f0f0\",\"linkColor\":\"#c8c8c8\",\"strokeWeight\":1.4,\"titleFont\":\"sans\",\"eyebrowTag\":\"MONO-PRINT · DARK PRESET\",\"headerBar\":\"rule\",\"frame\":\"line\"}}","content/styles/motion/style.json":"{\"name\":{\"zh\":\"動態流動演示（Motion）\",\"en\":\"Animated Flow & Sequence Playback\"},\"category\":\"interactive\",\"mode\":\"light\",\"basedOn\":\"diagram-design\",\"tags\":[\"互動\",\"動畫\"],\"inspiration\":{\"zh\":\"逐步引導式動畫流程與時序圖\",\"en\":\"Step-by-step animated flows and sequences\"},\"summary\":{\"zh\":\"虛線會流動、步驟會依序亮起，一眼看懂資料往哪裡走。系統設定減少動態時會停下來。\",\"en\":\"Dashes flow and steps light up in turn, so you see at a glance where the data goes. It holds still when the system asks for reduced motion.\"},\"bestFor\":{\"zh\":\"簡報現場演示、非同步時序教學、產品頁動態圖\",\"en\":\"Live presentations, teaching async sequences, animated product pages\"},\"spec\":{\"zh\":\"純 CSS 路徑流動與階段揭示動畫，支援播放/暫停與 prefers-reduced-motion 無障礙回退。\",\"en\":\"Pure-CSS path flow and staged reveal animation, with play and pause and a prefers-reduced-motion fallback.\"},\"swatches\":[{\"hex\":\"#f5f5f5\",\"zh\":\"淺灰紙\",\"en\":\"Pale paper\"},{\"hex\":\"#ffffff\",\"zh\":\"純白\",\"en\":\"Pure white\"},{\"hex\":\"#2d3142\",\"zh\":\"石板墨\",\"en\":\"Slate ink\"},{\"hex\":\"#bf4520\",\"zh\":\"流動橘\",\"en\":\"Flow orange\"},{\"hex\":\"#2e5aa8\",\"zh\":\"連線藍\",\"en\":\"Link blue\"}],\"cssVars\":{\"--color-paper\":\"#f5f5f5\",\"--color-ink\":\"#2d3142\",\"--color-muted\":\"#4f5d75\",\"--color-soft\":\"#5a6580\",\"--color-accent\":\"#bf4520\",\"--color-rule\":\"rgba(45,49,66,0.12)\"}}","content/styles/new-york/style.json":"{\"name\":{\"zh\":\"紐約・地鐵與街頭\",\"en\":\"New York · Subway & Street\"},\"category\":\"city\",\"mode\":\"dark\",\"added\":\"2026-12-27\",\"tags\":[\"城市\",\"深色\",\"高對比\"],\"inspiration\":{\"zh\":\"地鐵站的黑底白線指示牌與馬賽克牆磚、大道上的雙線標線、街上的黃色計程車\",\"en\":\"Black subway signs with a white line, mosaic station walls, the double lines painted on the avenues and the yellow cabs that queue along them\"},\"summary\":{\"zh\":\"方塊是地下鐵的黑色指示牌，上緣一道白線；重點方塊換成計程車黃，底部有棋盤格，上緣停一台小計程車。連線是馬路上的雙線標線，分組上緣是兩排馬賽克小方磚。深色底，底部是紐約天際線。\",\"en\":\"Boxes are black subway signs with a white line near the top. The key box turns taxi yellow with checkers along the bottom and a small cab parked on it. Lines are the double markings of an avenue, and groups carry two rows of mosaic tiles. A New York skyline runs along the bottom of the dark page.\"},\"bestFor\":{\"zh\":\"簡報投影、系統與維運流程、需要一眼看到重點的圖\",\"en\":\"Slides, system and operations flows, diagrams where one step must stand out\"},\"spec\":{\"zh\":\"柏油灰 #24282d，黑色牌面 #0d0e10，上緣一道 1.5px 白線；主角方塊實心黃 #f7c32e，底部兩排棋盤格，判斷菱形內側一圈黃線。連線寬 4.8px，是兩條平行實線，一般用路面白 #e9e6dc，重點路徑用黃；選用連線改單條虛線。分組上緣兩排 3.4px 的彩色小方磚。標題是整寬的地鐵站牌，右側三個色圓，不含字母或真實路線標誌。整張圖只有一台 40px 寬的黃色小計程車，停在第一個重點方塊上緣，不含標誌、文字或特定車款；旁邊有連線擋住就不畫。底邊一排 120px 高的灰色天際線，火炬和計程車帶黃。不要的話把底牆材質換成素面紙。\",\"en\":\"Asphalt grey #24282d; black panels #0d0e10 with a 1.5px white line near the top. The key box is solid yellow #f7c32e with two rows of checkers, and decisions have a yellow line inside. Lines are 4.8px wide and made of two parallel strokes, in road white #e9e6dc, with the core path in yellow; optional links are a single dashed line. Groups carry two rows of 3.4px coloured tiles along the top. The title is a full-width subway board with three coloured discs and no letters or real route marks. There is one yellow 40px cab on the top edge of the first key box, with no logo, lettering or particular model; it is left out where a connector is in the way. A 120px grey skyline runs along the bottom edge, with the torch and the cab in yellow. Choose plain paper as the wall to leave it out.\"},\"swatches\":[{\"hex\":\"#24282d\",\"zh\":\"柏油灰\",\"en\":\"Asphalt\"},{\"hex\":\"#0d0e10\",\"zh\":\"牌面黑\",\"en\":\"Sign black\"},{\"hex\":\"#f7c32e\",\"zh\":\"計程車黃\",\"en\":\"Taxi yellow\"},{\"hex\":\"#e9e6dc\",\"zh\":\"路面白\",\"en\":\"Road white\"},{\"hex\":\"#5fa8e6\",\"zh\":\"磁磚藍\",\"en\":\"Tile blue\"},{\"hex\":\"#f6f5f0\",\"zh\":\"字白\",\"en\":\"Lettering white\"}],\"recipe\":{\"wallTexture\":\"skyline-new-york\",\"wallColor\":\"#24282d\",\"wallIntensity\":0.12,\"lightMode\":\"none\",\"lightColor\":\"#ffffff\",\"lightOpacity\":0.15,\"shadowMode\":\"none\",\"shadowStrength\":0.12,\"glassType\":\"mosaic\",\"glassColor\":\"#3a4047\",\"glassOpacity\":0.6,\"glassBorderColor\":\"#7b848d\",\"glassHardware\":\"none\",\"nodeStyle\":\"subway-sign\",\"nodeSurface\":\"#0d0e10\",\"nodeSecondary\":\"#181b1f\",\"nodeHeroFill\":\"#3a3216\",\"nodeRadius\":2,\"trimColor\":\"#5fa8e6\",\"inkColor\":\"#f6f5f0\",\"mutedColor\":\"#c3c8cc\",\"accentColor\":\"#f7c32e\",\"linkColor\":\"#e9e6dc\",\"strokeWeight\":2,\"titleFont\":\"sans\",\"eyebrowTag\":\"NEW YORK · SUBWAY\",\"headerBar\":\"subway\",\"frame\":\"none\",\"lineStyle\":\"avenue\",\"focusMark\":\"taxi\"}}","content/styles/paris/style.json":"{\"name\":{\"zh\":\"巴黎・陽台與路牌\",\"en\":\"Paris · Balconies & Plaques\"},\"category\":\"city\",\"mode\":\"light\",\"added\":\"2026-12-27\",\"tags\":[\"城市\",\"彩色\",\"溫暖\"],\"inspiration\":{\"zh\":\"奧斯曼大樓的鐵欄杆陽台與巴黎藍底綠框的琺瑯路牌\",\"en\":\"The iron balconies of Haussmann buildings and Paris's blue-and-green enamel street plaques\"},\"summary\":{\"zh\":\"方塊是有石簷和鐵欄杆的陽台，連線是鍛鐵細線，分組圍著鐵柵。只有標題和重點掛上藍色琺瑯路牌。底部是石灰色的巴黎天際線。\",\"en\":\"Boxes are balconies with a stone cornice and an iron railing, joined by wrought-iron lines, and groups stand behind iron fences. Only the title and the key step get a blue enamel plaque. A stone-coloured Paris skyline runs along the bottom.\"},\"bestFor\":{\"zh\":\"品牌故事、旅遊與餐飲、展覽與活動流程\",\"en\":\"Brand stories, travel and dining, exhibitions and events\"},\"spec\":{\"zh\":\"石灰岩底 #e9dfca，方塊米白 #fbf5e6，上緣石簷、下緣 9px 鐵欄杆 #22302c。標題與主角是琺瑯牌：藍 #1f3d8a、3.6px 綠框 #2f6b4c、內側細白線。連線為 1.6px 深綠 #2b5745，箭頭是矛尖。底邊一排 120px 高的石灰色天際線，後排屋頂更淡，風車用淡綠；不要的話把底牆材質換成素面紙。\",\"en\":\"Limestone #e9dfca; cream boxes #fbf5e6 with a cornice on top and a 9px iron railing #22302c below. The title and the key box are enamel plaques: blue #1f3d8a, a 3.6px green rim #2f6b4c and a fine white inner line. Lines are 1.6px dark green #2b5745 with spear-point arrowheads. A 120px stone-coloured skyline runs along the bottom edge, with fainter roofs behind it and the windmill in soft green; choose plain paper as the wall to leave it out.\"},\"swatches\":[{\"hex\":\"#e9dfca\",\"zh\":\"石灰岩\",\"en\":\"Limestone\"},{\"hex\":\"#fbf5e6\",\"zh\":\"米白\",\"en\":\"Cream\"},{\"hex\":\"#1f3d8a\",\"zh\":\"琺瑯藍\",\"en\":\"Enamel blue\"},{\"hex\":\"#2f6b4c\",\"zh\":\"路牌綠\",\"en\":\"Plaque green\"},{\"hex\":\"#22302c\",\"zh\":\"鑄鐵黑\",\"en\":\"Cast iron\"}],\"recipe\":{\"wallTexture\":\"skyline-paris\",\"wallColor\":\"#e9dfca\",\"wallIntensity\":0.12,\"lightMode\":\"none\",\"lightColor\":\"#ffffff\",\"lightOpacity\":0.15,\"shadowMode\":\"none\",\"shadowStrength\":0.12,\"glassType\":\"fence\",\"glassColor\":\"#f6eedd\",\"glassOpacity\":0.6,\"glassBorderColor\":\"#22302c\",\"glassHardware\":\"none\",\"nodeStyle\":\"balcony\",\"nodeSurface\":\"#fbf5e6\",\"nodeSecondary\":\"#f0e5cb\",\"nodeHeroFill\":\"#e4e9f5\",\"nodeRadius\":0,\"trimColor\":\"#2f6b4c\",\"inkColor\":\"#22302c\",\"mutedColor\":\"#5a513f\",\"accentColor\":\"#1f3d8a\",\"linkColor\":\"#2b5745\",\"strokeWeight\":1.6,\"titleFont\":\"sans\",\"eyebrowTag\":\"PARIS · BALCONIES\",\"headerBar\":\"enamel\",\"frame\":\"none\",\"lineStyle\":\"iron\"}}","content/styles/porcelain/style.json":"{\"name\":{\"zh\":\"青花瓷\",\"en\":\"Blue-and-White Porcelain\"},\"category\":\"color\",\"mode\":\"light\",\"added\":\"2026-12-25\",\"tags\":[\"彩色\",\"東方\",\"典雅\"],\"inspiration\":{\"zh\":\"明代青花瓷，鈷藍畫在白釉上\",\"en\":\"Ming porcelain: cobalt painted on white glaze\"},\"summary\":{\"zh\":\"白釉底、鈷藍線條和雙線外框，右上角一方小印。只用一種藍，安靜又有份量。\",\"en\":\"White glaze, cobalt lines, a double border and a small seal. A single blue, calm but with presence.\"},\"bestFor\":{\"zh\":\"文化活動、茶館與餐飲、正式簡報\",\"en\":\"Cultural events, tea houses and restaurants, formal slides\"},\"spec\":{\"zh\":\"白釉底 #f6f9fb、鈷藍 #1746a2 的雙線外框、連線與主角方塊，深青文字 #0f2f78，標題用襯線體，右上角印章。\",\"en\":\"White glaze #f6f9fb; cobalt #1746a2 for the double border, connectors and key box; deep blue text #0f2f78, serif title and a seal at the top right.\"},\"swatches\":[{\"hex\":\"#f6f9fb\",\"zh\":\"白釉\",\"en\":\"White glaze\"},{\"hex\":\"#ffffff\",\"zh\":\"純白\",\"en\":\"White\"},{\"hex\":\"#e6eef8\",\"zh\":\"淡青\",\"en\":\"Pale blue\"},{\"hex\":\"#1746a2\",\"zh\":\"鈷藍\",\"en\":\"Cobalt\"},{\"hex\":\"#0f2f78\",\"zh\":\"深青\",\"en\":\"Deep blue\"}],\"recipe\":{\"wallTexture\":\"none\",\"wallColor\":\"#f6f9fb\",\"wallIntensity\":0.12,\"lightMode\":\"none\",\"lightColor\":\"#ffffff\",\"lightOpacity\":0.15,\"shadowMode\":\"none\",\"shadowStrength\":0.12,\"glassType\":\"none\",\"glassColor\":\"#ffffff\",\"glassOpacity\":0.3,\"glassBorderColor\":\"#111111\",\"glassHardware\":\"none\",\"nodeStyle\":\"solid-hero\",\"nodeSurface\":\"#ffffff\",\"nodeSecondary\":\"#e6eef8\",\"nodeHeroFill\":\"#1746a2\",\"nodeRadius\":2,\"trimColor\":\"#1746a2\",\"inkColor\":\"#0f2f78\",\"mutedColor\":\"#2f4f8f\",\"accentColor\":\"#1746a2\",\"linkColor\":\"#1746a2\",\"strokeWeight\":1.4,\"titleFont\":\"serif\",\"eyebrowTag\":\"BLUE AND WHITE PORCELAIN\",\"headerBar\":\"seal\",\"frame\":\"double\"}}","content/styles/riso-pink-green/style.json":"{\"name\":{\"zh\":\"Riso 螢光粉 × 森林綠\",\"en\":\"Riso Pink & Forest Green\"},\"category\":\"color\",\"mode\":\"light\",\"added\":\"2026-12-25\",\"tags\":[\"彩色\",\"印刷\",\"獨立刊物\"],\"inspiration\":{\"zh\":\"獨立刊物常用的兩色孔版印刷\",\"en\":\"Two-colour risograph printing, as in independent zines\"},\"summary\":{\"zh\":\"只用螢光粉和森林綠兩個版，邊緣帶一點套印錯位。像剛從孔版機印出來的小誌。\",\"en\":\"Only two inks, fluorescent pink and forest green, slightly out of register, like a zine fresh off the press.\"},\"bestFor\":{\"zh\":\"小誌、市集文宣、課程講義\",\"en\":\"Zines, market flyers, course handouts\"},\"spec\":{\"zh\":\"米紙底 #f6f1e4，森林綠 #00594c 印文字與線條，螢光粉 #ff62b0 印重點，兩版略為錯位，線寬 2.1px。\",\"en\":\"Cream paper #f6f1e4; forest green #00594c for text and lines, fluorescent pink #ff62b0 for highlights, the two plates slightly misregistered, 2.1px strokes.\"},\"swatches\":[{\"hex\":\"#f6f1e4\",\"zh\":\"米紙\",\"en\":\"Cream paper\"},{\"hex\":\"#fffbf0\",\"zh\":\"奶白\",\"en\":\"Milk white\"},{\"hex\":\"#ff62b0\",\"zh\":\"螢光粉\",\"en\":\"Fluorescent pink\"},{\"hex\":\"#00594c\",\"zh\":\"森林綠\",\"en\":\"Forest green\"},{\"hex\":\"#e6efe4\",\"zh\":\"淺綠\",\"en\":\"Pale green\"}],\"recipe\":{\"wallTexture\":\"dots\",\"wallColor\":\"#f6f1e4\",\"wallIntensity\":0.2,\"lightMode\":\"none\",\"lightColor\":\"#ffffff\",\"lightOpacity\":0.15,\"shadowMode\":\"riso\",\"shadowStrength\":0.22,\"glassType\":\"none\",\"glassColor\":\"#ffffff\",\"glassOpacity\":0.3,\"glassBorderColor\":\"#111111\",\"glassHardware\":\"none\",\"nodeStyle\":\"solid-hero\",\"nodeSurface\":\"#fffbf0\",\"nodeSecondary\":\"#e6efe4\",\"nodeHeroFill\":\"#ff62b0\",\"nodeRadius\":6,\"trimColor\":\"#00594c\",\"inkColor\":\"#00594c\",\"mutedColor\":\"#1c6659\",\"accentColor\":\"#ff62b0\",\"linkColor\":\"#00594c\",\"strokeWeight\":2.1,\"titleFont\":\"sans\",\"eyebrowTag\":\"RISO · FLUO PINK + FOREST GREEN\",\"headerBar\":\"none\",\"frame\":\"none\"}}","content/styles/risograph/style.json":"{\"name\":{\"zh\":\"Risograph 雙色油印\",\"en\":\"Risograph · 2-Ink Cobalt & Coral\"},\"category\":\"art\",\"mode\":\"light\",\"tags\":[\"藝術\",\"印刷\",\"紋理\",\"襯線\"],\"inspiration\":{\"zh\":\"獨立出版孔版雙色油印（鈷藍＋珊瑚紅錯版套印）\",\"en\":\"Indie two-ink risograph printing, slightly out of register\"},\"summary\":{\"zh\":\"再生米紙網點肌理，僅用鈷藍與珊瑚紅兩色油墨印製，每個節點皆帶 4px 錯版紅墨位移套印效果。\",\"en\":\"Dotted recycled paper printed with only cobalt and coral. Every node carries a 4px misregistered red plate.\"},\"bestFor\":{\"zh\":\"創意獨立專案、技術電子報、活潑有溫度的架構圖\",\"en\":\"Creative side projects, tech newsletters, lively architecture diagrams\"},\"spec\":{\"zh\":\"再生米紙 #f7f2e7 疊加雙色細網點，全圖僅用鈷藍 #1d4499 與珊瑚紅 #c43326 雙墨，節點套用 4px 錯版紅墨偏移濾鏡。\",\"en\":\"Recycled paper #f7f2e7 with a fine two-colour dot grain; only cobalt #1d4499 and coral #c43326 inks are used; nodes have a 4px misregistration filter in translucent red.\"},\"swatches\":[{\"hex\":\"#f7f2e7\",\"zh\":\"再生紙\",\"en\":\"Recycled paper\"},{\"hex\":\"#fcf9f2\",\"zh\":\"淡米白\",\"en\":\"Pale cream\"},{\"hex\":\"#1d4499\",\"zh\":\"鈷藍墨\",\"en\":\"Cobalt ink\"},{\"hex\":\"#c43326\",\"zh\":\"珊瑚紅\",\"en\":\"Coral ink\"},{\"hex\":\"#2b4f9e\",\"zh\":\"藍灰墨\",\"en\":\"Blue-grey ink\"}],\"recipe\":{\"wallTexture\":\"dots\",\"wallColor\":\"#f7f2e7\",\"wallIntensity\":0.14,\"lightMode\":\"none\",\"lightColor\":\"#ffffff\",\"lightOpacity\":0.15,\"shadowMode\":\"riso\",\"shadowStrength\":0.16,\"glassType\":\"none\",\"glassColor\":\"#fcf9f2\",\"glassOpacity\":0.35,\"glassBorderColor\":\"#1d4499\",\"glassHardware\":\"none\",\"nodeStyle\":\"flat\",\"nodeSurface\":\"#fcf9f2\",\"nodeSecondary\":\"#f4efe2\",\"nodeHeroFill\":\"#faeae6\",\"nodeRadius\":6,\"trimColor\":\"#c43326\",\"inkColor\":\"#1d4499\",\"mutedColor\":\"#2b4f9e\",\"accentColor\":\"#c43326\",\"linkColor\":\"#1d4499\",\"strokeWeight\":1.1,\"titleFont\":\"serif\",\"eyebrowTag\":\"RISOGRAPH · 2-INK COBALT & CORAL\",\"headerBar\":\"none\",\"frame\":\"none\"}}","content/styles/seventies/style.json":"{\"name\":{\"zh\":\"七〇年代客廳\",\"en\":\"Seventies Living Room\"},\"category\":\"color\",\"mode\":\"light\",\"added\":\"2026-12-25\",\"tags\":[\"彩色\",\"復古\",\"溫暖\"],\"inspiration\":{\"zh\":\"1970 年代的壁紙、鍋具和唱片封套\",\"en\":\"1970s wallpaper, enamel pots and record sleeves\"},\"summary\":{\"zh\":\"焦糖底配酪梨綠、南瓜橘和蜂蜜黃，頂上一條色帶。溫暖的復古感。\",\"en\":\"Caramel cream with avocado green, burnt orange and honey yellow under a striped band. Warm and retro.\"},\"bestFor\":{\"zh\":\"餐廳與選物店、品牌故事、懷舊活動\",\"en\":\"Restaurants and shops, brand stories, retro events\"},\"spec\":{\"zh\":\"焦糖米底 #f6e2bd，圓角 14px；主角南瓜橘 #b8431a、判斷蜂蜜黃 #f0a51f、起點與連線酪梨綠 #6b7a1e，文字可可棕 #3b1d0e，頂部三色帶。\",\"en\":\"Caramel cream #f6e2bd with 14px corners; burnt orange #b8431a for the key box, honey yellow #f0a51f for decisions, avocado green #6b7a1e for the start and connectors, cocoa text #3b1d0e, colour band on top.\"},\"swatches\":[{\"hex\":\"#f6e2bd\",\"zh\":\"焦糖米\",\"en\":\"Caramel cream\"},{\"hex\":\"#b8431a\",\"zh\":\"南瓜橘\",\"en\":\"Burnt orange\"},{\"hex\":\"#f0a51f\",\"zh\":\"蜂蜜黃\",\"en\":\"Honey yellow\"},{\"hex\":\"#6b7a1e\",\"zh\":\"酪梨綠\",\"en\":\"Avocado green\"},{\"hex\":\"#3b1d0e\",\"zh\":\"可可棕\",\"en\":\"Cocoa brown\"}],\"recipe\":{\"wallTexture\":\"none\",\"wallColor\":\"#f6e2bd\",\"wallIntensity\":0.12,\"lightMode\":\"none\",\"lightColor\":\"#ffffff\",\"lightOpacity\":0.15,\"shadowMode\":\"none\",\"shadowStrength\":0.12,\"glassType\":\"none\",\"glassColor\":\"#ffffff\",\"glassOpacity\":0.3,\"glassBorderColor\":\"#111111\",\"glassHardware\":\"none\",\"nodeStyle\":\"color-block\",\"nodeSurface\":\"#fff3d9\",\"nodeSecondary\":\"#edd2a0\",\"nodeHeroFill\":\"#b8431a\",\"nodeRadius\":14,\"trimColor\":\"#f0a51f\",\"inkColor\":\"#3b1d0e\",\"mutedColor\":\"#5e3a22\",\"accentColor\":\"#b8431a\",\"linkColor\":\"#6b7a1e\",\"strokeWeight\":2.1,\"titleFont\":\"sans\",\"eyebrowTag\":\"LIVING ROOM · 1974\",\"headerBar\":\"primaries\",\"frame\":\"none\"}}","content/styles/shanghai/style.json":"{\"name\":{\"zh\":\"上海・石庫門與外灘\",\"en\":\"Shanghai · Stone Gates & the Bund\"},\"category\":\"city\",\"mode\":\"light\",\"added\":\"2026-12-27\",\"tags\":[\"城市\",\"典雅\",\"復古\",\"襯線\"],\"inspiration\":{\"zh\":\"外灘的裝飾藝術建築、弄堂石庫門的石框與半圓拱花、1930 年代戲院的門牌\",\"en\":\"The art deco buildings of the Bund, the stone door frames and half-round pediments of the lane houses, and the cinema fronts of the 1930s\"},\"summary\":{\"zh\":\"方塊四角各切一階，內側一圈金線，是外灘老樓的裝飾藝術線條；重點方塊是胭脂紅。連線是直角的墨綠細線，轉角鑲一顆菱形；分組是石庫門，門楣正中有一片拱花；標題是戲院門牌。底部是外灘和東方明珠的天際線。\",\"en\":\"Boxes have stepped corners and a fine gold line inside, after the art deco fronts of the Bund, and the key box is rouge. Lines are fine dark green with a diamond set in each corner, groups are stone gates with a pediment over the lintel, and the title is a cinema marquee. A skyline from the Bund to the Oriental Pearl runs along the bottom.\"},\"bestFor\":{\"zh\":\"品牌與文化活動、展覽與典禮流程、正式簡報\",\"en\":\"Brand and cultural events, exhibitions and ceremonies, formal presentations\"},\"spec\":{\"zh\":\"米粉底 #f8efe6，象牙白方塊配墨框 #2d1c1f，四角切 4px 的階梯，內側一圈 0.9px 金線 #b98a3c；主角方塊實心胭脂紅 #9c2740，底部一個小尖拱。連線是 1.6px 的墨綠細線 #1f6059，轉角保持直角、鑲一顆空心菱形，箭頭後面多一道尖角。分組是細雙線石框 #6b4f45，上緣正中一個 9px 高、帶放射線的半圓拱花。標題是置中的階梯切角牌，兩側各三條流線。底邊一排 120px 高的米灰天際線，只有東方明珠的球和一座尖頂有顏色；不要的話把底牆材質換成素面紙。\",\"en\":\"Powder cream #f8efe6; ivory boxes with ink outlines #2d1c1f, 4px stepped corners and a 0.9px gold line #b98a3c inside. The key box is solid rouge #9c2740 with a small peak at the bottom. Lines are 1.6px dark green #1f6059 with square corners, an open diamond in each and a second chevron behind the arrowhead. Groups are fine double stone frames #6b4f45 with a 9px half-round pediment and rays in the middle of the top edge. The title sits on a centred, stepped marquee with three speed lines on each side. A 120px cream-grey skyline runs along the bottom edge, with colour only on the spheres of the Oriental Pearl and one spire. Choose plain paper as the wall to leave it out.\"},\"swatches\":[{\"hex\":\"#f8efe6\",\"zh\":\"米粉\",\"en\":\"Powder cream\"},{\"hex\":\"#fffaf3\",\"zh\":\"象牙白\",\"en\":\"Ivory\"},{\"hex\":\"#9c2740\",\"zh\":\"胭脂紅\",\"en\":\"Rouge\"},{\"hex\":\"#1f6059\",\"zh\":\"玉綠\",\"en\":\"Jade green\"},{\"hex\":\"#b98a3c\",\"zh\":\"銅金\",\"en\":\"Brass gold\"},{\"hex\":\"#6b4f45\",\"zh\":\"石框褐\",\"en\":\"Stone brown\"}],\"recipe\":{\"wallTexture\":\"skyline-shanghai\",\"wallColor\":\"#f8efe6\",\"wallIntensity\":0.12,\"lightMode\":\"none\",\"lightColor\":\"#ffffff\",\"lightOpacity\":0.15,\"shadowMode\":\"none\",\"shadowStrength\":0.12,\"glassType\":\"stone-gate\",\"glassColor\":\"#ead9c8\",\"glassOpacity\":0.62,\"glassBorderColor\":\"#6b4f45\",\"glassHardware\":\"none\",\"nodeStyle\":\"stepped\",\"nodeSurface\":\"#fffaf3\",\"nodeSecondary\":\"#f3e6d8\",\"nodeHeroFill\":\"#f7dcd9\",\"nodeRadius\":0,\"trimColor\":\"#b98a3c\",\"inkColor\":\"#2d1c1f\",\"mutedColor\":\"#634a45\",\"accentColor\":\"#9c2740\",\"linkColor\":\"#1f6059\",\"strokeWeight\":1.8,\"titleFont\":\"serif\",\"eyebrowTag\":\"SHANGHAI · THE BUND\",\"headerBar\":\"marquee\",\"frame\":\"none\",\"lineStyle\":\"inlay\"}}","content/styles/singapore/style.json":"{\"name\":{\"zh\":\"新加坡・花磚店屋\",\"en\":\"Singapore · Tiled Shophouses\"},\"category\":\"city\",\"mode\":\"light\",\"added\":\"2026-12-27\",\"tags\":[\"城市\",\"自然\",\"彩色\"],\"inspiration\":{\"zh\":\"如切路店屋牆上的娘惹花磚、花園城市的樹籬與藤蔓、國花胡姬花的紫紅色\",\"en\":\"Peranakan tiles on the shophouses of Joo Chiat, the hedges and creepers of the garden city, and the magenta of its national orchid\"},\"summary\":{\"zh\":\"方塊底部是一排店屋牆上的娘惹花磚，重點方塊是胡姬花的紫紅色。連線是長著葉子的藤蔓，分組是一塊底邊有樹籬的花園，標題兩端各有一列花磚。底部是金沙酒店、擎天樹和魚尾獅的天際線。\",\"en\":\"Boxes have a row of Peranakan tiles from the shophouses along the bottom, and the key box is orchid magenta. Lines are vines with leaves, groups are gardens with a hedge along the lower edge, and the title has a column of tiles at each end. A skyline with Marina Bay Sands, the supertrees and the Merlion runs along the bottom.\"},\"bestFor\":{\"zh\":\"餐飲旅遊、環境與永續主題、活動流程與教學講義\",\"en\":\"Food and travel, environment and sustainability, event plans and handouts\"},\"spec\":{\"zh\":\"薄荷白 #f3f8f1，白色方塊配深綠框 #17352b，底部一排 9px 花磚，紫紅 #b8286f 與青綠 #2a9d8f 菱形交錯；主角方塊實心紫紅。連線是 2px 綠色細線 #2f7d55，左右交錯長出約 7px 的小葉子，選用連線改虛線。分組無框、圓角 10px，底邊兩層圓弧樹籬。標題是整寬白牌，左右各一列直式花磚，字置中。底邊一排 120px 高的淡綠灰天際線，擎天樹是綠色、店屋帶紫紅；不要的話把底牆材質換成素面紙。\",\"en\":\"Mint white #f3f8f1; white boxes with dark green outlines #17352b and a 9px row of tiles along the bottom, magenta #b8286f and teal #2a9d8f diamonds in turn; the key box is solid magenta. Lines are 2px green #2f7d55 with 7px leaves on alternating sides, dashed for optional links. Groups have no outline, 10px corners and two layers of rounded hedge along the bottom. The title sits in the middle of a full-width white board with a column of tiles at each end. A 120px pale green-grey skyline runs along the bottom edge, with green supertrees and touches of magenta on the shophouses. Choose plain paper as the wall to leave it out.\"},\"swatches\":[{\"hex\":\"#f3f8f1\",\"zh\":\"薄荷白\",\"en\":\"Mint white\"},{\"hex\":\"#ffffff\",\"zh\":\"磚面白\",\"en\":\"Tile white\"},{\"hex\":\"#b8286f\",\"zh\":\"胡姬花紫紅\",\"en\":\"Orchid magenta\"},{\"hex\":\"#2a9d8f\",\"zh\":\"花磚青\",\"en\":\"Tile teal\"},{\"hex\":\"#2f7d55\",\"zh\":\"藤蔓綠\",\"en\":\"Vine green\"},{\"hex\":\"#17352b\",\"zh\":\"深葉綠\",\"en\":\"Deep leaf\"}],\"recipe\":{\"wallTexture\":\"skyline-singapore\",\"wallColor\":\"#f3f8f1\",\"wallIntensity\":0.12,\"lightMode\":\"none\",\"lightColor\":\"#ffffff\",\"lightOpacity\":0.15,\"shadowMode\":\"none\",\"shadowStrength\":0.12,\"glassType\":\"garden\",\"glassColor\":\"#cfe8d3\",\"glassOpacity\":0.6,\"glassBorderColor\":\"#2f7d55\",\"glassHardware\":\"none\",\"nodeStyle\":\"peranakan\",\"nodeSurface\":\"#ffffff\",\"nodeSecondary\":\"#eaf5ee\",\"nodeHeroFill\":\"#fbe6f0\",\"nodeRadius\":4,\"trimColor\":\"#2a9d8f\",\"inkColor\":\"#17352b\",\"mutedColor\":\"#3d574c\",\"accentColor\":\"#b8286f\",\"linkColor\":\"#2f7d55\",\"strokeWeight\":2,\"titleFont\":\"sans\",\"eyebrowTag\":\"SINGAPORE · SHOPHOUSE\",\"headerBar\":\"tiled\",\"frame\":\"none\",\"lineStyle\":\"vine\"}}","content/styles/sketchy/style.json":"{\"name\":{\"zh\":\"手繪白板風（Sketchy）\",\"en\":\"Hand-Drawn Whiteboard Filter\"},\"category\":\"interactive\",\"mode\":\"light\",\"basedOn\":\"diagram-design\",\"tags\":[\"手繪\",\"紋理\"],\"inspiration\":{\"zh\":\"Excalidraw / 團隊白板草圖手感\",\"en\":\"Excalidraw and team whiteboard sketches\"},\"summary\":{\"zh\":\"線條像用白板筆畫的，微微抖動，親切沒有距離感。適合還在討論的草案。\",\"en\":\"Lines wobble slightly, as if drawn with a whiteboard marker. Friendly and informal. Good for a draft that is still being discussed.\"},\"bestFor\":{\"zh\":\"腦力激盪提案、早期架構討論、輕鬆教學文章\",\"en\":\"Brainstorms, early architecture discussions, relaxed tutorials\"},\"spec\":{\"zh\":\"透過 SVG feTurbulence + feDisplacementMap 產生手繪線條筆觸，保留清晰文字不被扭曲。\",\"en\":\"Hand-drawn strokes from SVG feTurbulence plus feDisplacementMap, applied to shapes only so text stays sharp.\"},\"swatches\":[{\"hex\":\"#f5f5f5\",\"zh\":\"白板灰\",\"en\":\"Whiteboard grey\"},{\"hex\":\"#ffffff\",\"zh\":\"純白\",\"en\":\"Pure white\"},{\"hex\":\"#2d3142\",\"zh\":\"石板墨\",\"en\":\"Slate ink\"},{\"hex\":\"#bf4520\",\"zh\":\"橘紅筆\",\"en\":\"Orange-red pen\"},{\"hex\":\"#2e5aa8\",\"zh\":\"藍筆\",\"en\":\"Blue pen\"}],\"cssVars\":{\"--color-paper\":\"#f5f5f5\",\"--color-ink\":\"#2d3142\",\"--color-muted\":\"#4f5d75\",\"--color-accent\":\"#bf4520\"},\"recipe\":{\"wallTexture\":\"dots\",\"wallColor\":\"#faf9f5\",\"wallIntensity\":0.1,\"lightMode\":\"none\",\"lightColor\":\"#ffffff\",\"lightOpacity\":0.15,\"shadowMode\":\"none\",\"shadowStrength\":0.1,\"glassType\":\"none\",\"glassColor\":\"#ffffff\",\"glassOpacity\":0.3,\"glassBorderColor\":\"#4a4a4a\",\"glassHardware\":\"none\",\"nodeStyle\":\"sketchy\",\"nodeSurface\":\"#ffffff\",\"nodeSecondary\":\"#f3f1ea\",\"nodeHeroFill\":\"#fbece9\",\"nodeRadius\":6,\"trimColor\":\"#4a4a4a\",\"inkColor\":\"#232323\",\"mutedColor\":\"#505050\",\"accentColor\":\"#b8352a\",\"linkColor\":\"#1e56a0\",\"strokeWeight\":1.3,\"titleFont\":\"serif\",\"eyebrowTag\":\"SKETCHY WHITEBOARD\",\"headerBar\":\"none\",\"frame\":\"none\"}}","content/styles/swiss/style.json":"{\"name\":{\"zh\":\"瑞士國際主義地鐵圖\",\"en\":\"Swiss International · Transit System\"},\"category\":\"industrial\",\"mode\":\"light\",\"tags\":[\"工業\",\"高對比\",\"極簡\"],\"inspiration\":{\"zh\":\"Massimo Vignelli 紐約地鐵圖與瑞士國際排印風格\",\"en\":\"Vignelli's New York subway map and Swiss typography\"},\"summary\":{\"zh\":\"頂部 5px 重黑橫條、加粗軌道連線、黑底與紅底反白車站膠囊標籤，掃描效率與視覺秩序滿分。\",\"en\":\"A heavy 5px top bar, bold track lines, and reversed black and red station pills. Fast to scan and strictly ordered.\"},\"bestFor\":{\"zh\":\"多節點資料流、微服務拓撲、營運流程總圖\",\"en\":\"Multi-node data flows, microservice topologies, operations overviews\"},\"spec\":{\"zh\":\"亮灰白 #f5f5f3 配頂部 5px 黑線、反白車站標籤膠囊與加粗 2.2px 訊號紅 #c22020／地鐵藍 #184f94 路線箭頭。\",\"en\":\"Bright off-white #f5f5f3 with a 5px black top bar, reversed station-pill tags and bold 2.2px route arrows in signal red #c22020 and subway blue #184f94.\"},\"swatches\":[{\"hex\":\"#f5f5f3\",\"zh\":\"亮灰白\",\"en\":\"Off-white\"},{\"hex\":\"#ffffff\",\"zh\":\"純白\",\"en\":\"Pure white\"},{\"hex\":\"#111111\",\"zh\":\"軌道黑\",\"en\":\"Track black\"},{\"hex\":\"#c22020\",\"zh\":\"訊號紅\",\"en\":\"Signal red\"},{\"hex\":\"#184f94\",\"zh\":\"地鐵藍\",\"en\":\"Subway blue\"}],\"recipe\":{\"wallTexture\":\"none\",\"wallColor\":\"#f5f5f3\",\"wallIntensity\":0.08,\"lightMode\":\"none\",\"lightColor\":\"#ffffff\",\"lightOpacity\":0.15,\"shadowMode\":\"none\",\"shadowStrength\":0.1,\"glassType\":\"none\",\"glassColor\":\"#ffffff\",\"glassOpacity\":0.3,\"glassBorderColor\":\"#111111\",\"glassHardware\":\"none\",\"nodeStyle\":\"flat\",\"nodeSurface\":\"#ffffff\",\"nodeSecondary\":\"#ecece8\",\"nodeHeroFill\":\"#f7e8e8\",\"nodeRadius\":2,\"trimColor\":\"#184f94\",\"inkColor\":\"#111111\",\"mutedColor\":\"#454545\",\"accentColor\":\"#c22020\",\"linkColor\":\"#c22020\",\"strokeWeight\":2.1,\"titleFont\":\"sans\",\"eyebrowTag\":\"SWISS INTERNATIONAL TRANSIT\",\"headerBar\":\"tags\",\"frame\":\"none\"}}","content/styles/swiss-red-poster/style.json":"{\"name\":{\"zh\":\"瑞士海報・滿版紅\",\"en\":\"Swiss Poster Red\"},\"category\":\"color\",\"mode\":\"dark\",\"added\":\"2026-12-25\",\"tags\":[\"彩色\",\"海報\",\"極簡\"],\"inspiration\":{\"zh\":\"蘇黎世 1950–60 年代的網格海報\",\"en\":\"Zurich grid posters of the 1950s and 60s\"},\"summary\":{\"zh\":\"滿版正紅、白線、白色主角方塊，沒有任何裝飾。貼在牆上隔著走廊也看得到。\",\"en\":\"Solid red, white lines and a white key box, no ornament at all. Readable from across the corridor.\"},\"bestFor\":{\"zh\":\"公告海報、緊急流程、重點宣傳\",\"en\":\"Posters, emergency procedures, bold announcements\"},\"spec\":{\"zh\":\"滿版正紅 #c8102e，一般方塊深紅 #b00d27 配 2.1px 白線，主角方塊全白，文字純白 #ffffff，直角無陰影。\",\"en\":\"Full signal red #c8102e; plain boxes in deep red #b00d27 with 2.1px white outlines, a solid white key box, white text #ffffff, square corners and no shadow.\"},\"swatches\":[{\"hex\":\"#c8102e\",\"zh\":\"正紅\",\"en\":\"Signal red\"},{\"hex\":\"#b00d27\",\"zh\":\"深紅\",\"en\":\"Deep red\"},{\"hex\":\"#ffffff\",\"zh\":\"純白\",\"en\":\"White\"},{\"hex\":\"#ffe9ec\",\"zh\":\"淡粉\",\"en\":\"Pale pink\"}],\"recipe\":{\"wallTexture\":\"none\",\"wallColor\":\"#c8102e\",\"wallIntensity\":0.12,\"lightMode\":\"none\",\"lightColor\":\"#ffffff\",\"lightOpacity\":0.15,\"shadowMode\":\"none\",\"shadowStrength\":0.12,\"glassType\":\"none\",\"glassColor\":\"#ffffff\",\"glassOpacity\":0.3,\"glassBorderColor\":\"#111111\",\"glassHardware\":\"none\",\"nodeStyle\":\"solid-hero\",\"nodeSurface\":\"#b00d27\",\"nodeSecondary\":\"#b00d27\",\"nodeHeroFill\":\"#ffffff\",\"nodeRadius\":0,\"trimColor\":\"#ffffff\",\"inkColor\":\"#ffffff\",\"mutedColor\":\"#ffe9ec\",\"accentColor\":\"#ffffff\",\"linkColor\":\"#ffffff\",\"strokeWeight\":2.1,\"titleFont\":\"sans\",\"eyebrowTag\":\"SWISS POSTER · ZÜRICH\",\"headerBar\":\"rule\",\"frame\":\"none\"}}","content/styles/sydney/style.json":"{\"name\":{\"zh\":\"雪梨・港灣與海浪\",\"en\":\"Sydney · Harbour & Surf\"},\"category\":\"city\",\"mode\":\"light\",\"added\":\"2026-12-27\",\"tags\":[\"城市\",\"自然\",\"活潑\"],\"inspiration\":{\"zh\":\"雪梨歌劇院的白色帆殼、港灣大橋的鋼拱、邦代海灘的浪與綠白渡輪\",\"en\":\"The white shells of the Opera House, the steel arch of the Harbour Bridge, the surf at Bondi and the green and cream ferries\"},\"summary\":{\"zh\":\"圓角方塊的底部有兩層海浪，重點方塊是帆船的橘紅色，上緣停一艘小渡輪。連線像船的航跡一樣起伏，分組上緣橫跨一座鋼拱橋，標題右邊是三片白色帆殼。底部是歌劇院和港灣大橋的天際線。\",\"en\":\"Rounded boxes have two layers of surf along the bottom. The key box is sail red with a small ferry moored on it. Lines rise and fall like the wake of a boat, a steel arch bridge spans the top of every group, and three white shells stand beside the title. A skyline with the Opera House and the Harbour Bridge runs along the bottom.\"},\"bestFor\":{\"zh\":\"旅遊與活動行程、教學講義、輕鬆的團隊流程\",\"en\":\"Travel and event plans, handouts, relaxed team processes\"},\"spec\":{\"zh\":\"晴空淺藍 #e8f4fa，白色圓角方塊配深藍框 #12303f，底部兩層約 9px 高的海浪；主角方塊實心橘紅 #c8402a，浪改用淡色。連線是 2.3px 的海藍波浪線 #14719e，上下起伏約 2px，轉角圓滑，選用連線改虛線。分組無框，上緣一座 10px 高的鋼桁拱橋 #4a6273，兩端各一座橋塔。標題右側三片白色帆殼，下方一道波浪線。整張圖只有一艘 44px 寬、綠身米白艙的小渡輪，停在第一個重點方塊上緣，不含標誌、文字或特定船型；旁邊有連線擋住就不畫。底邊一排 120px 高的藍灰天際線，旗子、風帆和燈塔帶橘紅；不要的話把底牆材質換成素面紙。\",\"en\":\"Clear sky #e8f4fa; white rounded boxes with deep blue outlines #12303f and two layers of surf about 9px high along the bottom. The key box is solid sail red #c8402a with pale waves. Lines are 2.3px wavy strokes in harbour blue #14719e that rise and fall by about 2px, with smooth corners, dashed for optional links. Groups have no outline and carry a 10px steel truss arch #4a6273 along the top with a pylon at each end. Three white shells stand to the right of the title above a wavy line. There is one 44px ferry with a green hull and cream cabin on the top edge of the first key box, with no logo, lettering or particular model; it is left out where a connector is in the way. A 120px blue-grey skyline runs along the bottom edge, with the flags, a sail and the lighthouse in soft red. Choose plain paper as the wall to leave it out.\"},\"swatches\":[{\"hex\":\"#e8f4fa\",\"zh\":\"晴空藍\",\"en\":\"Clear sky\"},{\"hex\":\"#ffffff\",\"zh\":\"帆殼白\",\"en\":\"Shell white\"},{\"hex\":\"#c8402a\",\"zh\":\"風帆紅\",\"en\":\"Sail red\"},{\"hex\":\"#14719e\",\"zh\":\"港灣藍\",\"en\":\"Harbour blue\"},{\"hex\":\"#4a6273\",\"zh\":\"鋼橋灰\",\"en\":\"Bridge steel\"},{\"hex\":\"#12303f\",\"zh\":\"深海藍\",\"en\":\"Deep sea\"}],\"recipe\":{\"wallTexture\":\"skyline-sydney\",\"wallColor\":\"#e8f4fa\",\"wallIntensity\":0.12,\"lightMode\":\"none\",\"lightColor\":\"#ffffff\",\"lightOpacity\":0.15,\"shadowMode\":\"none\",\"shadowStrength\":0.12,\"glassType\":\"bridge\",\"glassColor\":\"#c6e2ef\",\"glassOpacity\":0.62,\"glassBorderColor\":\"#4a6273\",\"glassHardware\":\"none\",\"nodeStyle\":\"surf\",\"nodeSurface\":\"#ffffff\",\"nodeSecondary\":\"#eef7fb\",\"nodeHeroFill\":\"#fde6df\",\"nodeRadius\":10,\"trimColor\":\"#f2b134\",\"inkColor\":\"#12303f\",\"mutedColor\":\"#3f5a68\",\"accentColor\":\"#c8402a\",\"linkColor\":\"#14719e\",\"strokeWeight\":2,\"titleFont\":\"sans\",\"eyebrowTag\":\"SYDNEY · HARBOUR\",\"headerBar\":\"sails\",\"frame\":\"none\",\"lineStyle\":\"wave\",\"focusMark\":\"ferry\"}}","content/styles/synthwave/style.json":"{\"name\":{\"zh\":\"合成波夜色\",\"en\":\"Synthwave Night\"},\"category\":\"color\",\"mode\":\"dark\",\"added\":\"2026-12-25\",\"tags\":[\"彩色\",\"深色\",\"霓虹\"],\"inspiration\":{\"zh\":\"80 年代合成器唱片封面與霓虹招牌\",\"en\":\"1980s synthesiser album covers and neon signs\"},\"summary\":{\"zh\":\"深紫夜空打上粉紅斜光，配電光藍連線和螢光粉重點。適合晚上看的圖。\",\"en\":\"A deep violet night with a slant of pink light, electric-blue connectors and hot-pink highlights. Made for dark rooms.\"},\"bestFor\":{\"zh\":\"遊戲與音樂企劃、直播畫面、深色簡報\",\"en\":\"Game and music projects, streams, dark slides\"},\"spec\":{\"zh\":\"夜紫底 #1a0b2e 加細網格與粉紅斜光，方塊暗紫 #2a1450，連線電光藍 #3fe0ff，重點螢光粉 #ff5fae，標題用等寬字。\",\"en\":\"Night violet #1a0b2e with a fine grid and a pink beam; violet panels #2a1450, electric-blue connectors #3fe0ff, hot-pink #ff5fae highlights, monospaced title.\"},\"swatches\":[{\"hex\":\"#1a0b2e\",\"zh\":\"夜紫\",\"en\":\"Night violet\"},{\"hex\":\"#2a1450\",\"zh\":\"暗紫面\",\"en\":\"Violet panel\"},{\"hex\":\"#ff5fae\",\"zh\":\"螢光粉\",\"en\":\"Hot pink\"},{\"hex\":\"#3fe0ff\",\"zh\":\"電光藍\",\"en\":\"Electric blue\"},{\"hex\":\"#f7ecff\",\"zh\":\"月白\",\"en\":\"Moon white\"}],\"recipe\":{\"wallTexture\":\"grid\",\"wallColor\":\"#1a0b2e\",\"wallIntensity\":0.3,\"lightMode\":\"gallery-cone\",\"lightColor\":\"#ff4fa3\",\"lightOpacity\":0.2,\"shadowMode\":\"none\",\"shadowStrength\":0.12,\"glassType\":\"none\",\"glassColor\":\"#ffffff\",\"glassOpacity\":0.3,\"glassBorderColor\":\"#111111\",\"glassHardware\":\"none\",\"nodeStyle\":\"flat\",\"nodeSurface\":\"#2a1450\",\"nodeSecondary\":\"#22103f\",\"nodeHeroFill\":\"#4a1450\",\"nodeRadius\":10,\"trimColor\":\"#7b5cff\",\"inkColor\":\"#f7ecff\",\"mutedColor\":\"#c9b0ee\",\"accentColor\":\"#ff5fae\",\"linkColor\":\"#3fe0ff\",\"strokeWeight\":1.6,\"titleFont\":\"mono\",\"eyebrowTag\":\"SYNTHWAVE · 1985\",\"headerBar\":\"none\",\"frame\":\"bezel\"}}","content/styles/taipei/style.json":"{\"name\":{\"zh\":\"台北・夜市與高樓\",\"en\":\"Taipei · Night Market & Tower\"},\"category\":\"city\",\"mode\":\"dark\",\"added\":\"2026-12-28\",\"tags\":[\"城市\",\"深色\",\"溫暖\"],\"inspiration\":{\"zh\":\"夜市的珍珠奶茶、一籠小籠包、路邊的公共自行車、迪化街的騎樓與元宵的燈籠\",\"en\":\"Bubble tea from the night market, a steamer of soup dumplings, the city's shared bicycles, the covered arcades of Dihua Street and the lanterns of the Lantern Festival\"},\"summary\":{\"zh\":\"方塊是一杯珍珠奶茶：上面有杯蓋和吸管，杯底沉著珍珠；重點方塊是奶茶色，上面放一籠小籠包。起點停著一台公共自行車。連線是一節一節的竹子，分組是紅磚騎樓，標題上方掛著一串燈籠。深藍夜色，底部是北門到貓空纜車的天際線。\",\"en\":\"Each box is a cup of bubble tea with a lid, a straw and pearls at the bottom. The key box is the colour of milk tea and has a small steamer of soup dumplings on it, and a shared bicycle is parked on the start. Lines are jointed bamboo, groups are red brick arcades, and a string of lanterns hangs above the title. A skyline from the North Gate to the Maokong Gondola runs along the bottom of the dark blue page.\"},\"bestFor\":{\"zh\":\"餐飲與活動企劃、社群貼文、深色簡報\",\"en\":\"Food and event planning, social posts, dark slides\"},\"spec\":{\"zh\":\"夜色深藍 #20233f，方塊是紅茶色 #55393a，外框 1.4px 米白 #f8f1e4，杯身往下每邊收窄約 3px，下方兩角是大圓角。上緣一道 5px 高的米白杯蓋，兩端各伸出 3px；右上插一根 4px 寬的燈籠橘 #ff8f5a 吸管，露出約 8px。蓋下有一排奶白色波紋，杯底一排直徑約 6px 的深色珍珠；有小標籤的方塊只在左右兩角放珍珠，讓出文字。主角方塊實心奶茶色 #e3ae78。連線是竹綠 #6fd0a8，寬 3.8px、圓角轉彎，每隔約 15px 一道竹節，中間一道較深的細線；選用連線改成一段一段、沒有竹節。分組上緣是一排 9px 高的紅磚小拱 #b65c40，左右各一道 4px 磚柱。標題上方一條垂繩，橘、黃兩色圓燈籠交錯，光暈是半透明的圓，不用模糊濾鏡。起點上緣停一台 36px 寬的黃色自行車，第一個重點方塊上放一籠 30px 寬、冒著熱氣的小籠包，各只有一個，不含標誌或文字；旁邊有連線擋住就不畫。底邊一排 120px 高的灰紫天際線，後面是一道山稜，台北 101 是綠色，紅樓、圓山大飯店和機車帶橘色；不要的話把底牆材質換成素面紙。\",\"en\":\"Night blue #20233f; boxes are black tea brown #55393a with a 1.4px cream outline #f8f1e4, sides that narrow by about 3px each towards the base, and large round lower corners. A 5px cream lid runs along the upper edge and reaches 3px out at each end. A 4px straw in lantern orange #ff8f5a stands at the upper right and shows for about 8px. There is a milky ripple under the lid and a row of dark pearls, about 6px across, at the bottom; boxes with a small tag keep pearls in the two corners only, to leave room for the text. The key box is solid milk tea #e3ae78. Lines are bamboo green #6fd0a8, 3.8px with rounded corners, a bamboo joint about every 15px and a finer, darker streak in the middle; optional links are broken into lengths without joints. Groups carry a 9px row of small red brick arches #b65c40 along the top and a 4px brick pier on each side. Round lanterns in orange and yellow take turns on a slack cord above the title; their glow is a translucent circle, not a blur filter. One 36px yellow bicycle is parked on the start and one 30px steamer of soup dumplings sits on the first key box, with no logo or lettering; either is left out where a connector is in the way. A 120px grey-violet skyline runs along the bottom edge with a mountain ridge behind it. Taipei 101 is green, and the Red House, the Grand Hotel and the scooter have touches of orange. Choose plain paper as the wall to leave it out.\"},\"swatches\":[{\"hex\":\"#20233f\",\"zh\":\"夜色藍\",\"en\":\"Night blue\"},{\"hex\":\"#55393a\",\"zh\":\"紅茶色\",\"en\":\"Black tea\"},{\"hex\":\"#ff8f5a\",\"zh\":\"燈籠橘\",\"en\":\"Lantern orange\"},{\"hex\":\"#6fd0a8\",\"zh\":\"竹綠\",\"en\":\"Bamboo green\"},{\"hex\":\"#e3ae78\",\"zh\":\"奶茶色\",\"en\":\"Milk tea\"},{\"hex\":\"#b65c40\",\"zh\":\"磚紅\",\"en\":\"Brick red\"}],\"recipe\":{\"wallTexture\":\"skyline-taipei\",\"wallColor\":\"#20233f\",\"wallIntensity\":0.14,\"lightMode\":\"none\",\"lightColor\":\"#ffe2b0\",\"lightOpacity\":0.15,\"shadowMode\":\"none\",\"shadowStrength\":0.12,\"glassType\":\"arcade\",\"glassColor\":\"#8d86c4\",\"glassOpacity\":0.14,\"glassBorderColor\":\"#b65c40\",\"glassHardware\":\"none\",\"nodeStyle\":\"boba-cup\",\"nodeSurface\":\"#55393a\",\"nodeSecondary\":\"#292d50\",\"nodeHeroFill\":\"#5a3a3c\",\"nodeRadius\":0,\"trimColor\":\"#e3ae78\",\"inkColor\":\"#f8f1e4\",\"mutedColor\":\"#bdbcd8\",\"accentColor\":\"#ff8f5a\",\"linkColor\":\"#6fd0a8\",\"strokeWeight\":2,\"titleFont\":\"sans\",\"eyebrowTag\":\"TAIPEI · NIGHT\",\"headerBar\":\"lanterns\",\"frame\":\"none\",\"lineStyle\":\"bamboo\",\"focusMark\":\"soup-dumplings\",\"endMarks\":\"share-bike\"}}","content/styles/terminal/style.json":"{\"name\":{\"zh\":\"終端機 ASCII 面板\",\"en\":\"CLI Terminal / TUI Box Drawing\"},\"category\":\"interactive\",\"mode\":\"dark\",\"basedOn\":\"diagram-design\",\"tags\":[\"終端\",\"深色\",\"極簡\"],\"inspiration\":{\"zh\":\"現代 CLI / TUI 終端機視窗介面\",\"en\":\"Modern CLI and TUI windows\"},\"summary\":{\"zh\":\"深墨終端機視窗框架搭配等寬字體與單一亮橘強調色，與 CLI 開發工具氣質天然契合。\",\"en\":\"A dark terminal window frame with monospace type and a single bright orange accent. A natural match for command-line tools.\"},\"bestFor\":{\"zh\":\"CLI 工具 README、終端機開發者社群分享\",\"en\":\"CLI tool READMEs, posts for terminal people\"},\"spec\":{\"zh\":\"macOS/Linux 終端機視窗外框、深墨底 #141414、全等寬字體與單一亮橘 #ff5a36 強調色。\",\"en\":\"A macOS/Linux terminal window frame, dark ink background #141414, monospace throughout and one bright orange #ff5a36 accent.\"},\"swatches\":[{\"hex\":\"#141414\",\"zh\":\"終端黑\",\"en\":\"Terminal black\"},{\"hex\":\"#1b1b1b\",\"zh\":\"標題列灰\",\"en\":\"Title-bar grey\"},{\"hex\":\"#f5f5f5\",\"zh\":\"亮白字\",\"en\":\"Bright text\"},{\"hex\":\"#ff5a36\",\"zh\":\"亮橘\",\"en\":\"Bright orange\"},{\"hex\":\"#9a9a9a\",\"zh\":\"訊號灰\",\"en\":\"Signal grey\"}],\"cssVars\":{\"--color-page\":\"#0a0a0a\",\"--color-paper\":\"#141414\",\"--color-bar\":\"#1b1b1b\",\"--color-border\":\"#2b2b2b\",\"--color-ink\":\"#f5f5f5\",\"--color-muted\":\"#9a9a9a\",\"--color-soft\":\"#5c5c5c\",\"--color-accent\":\"#ff5a36\",\"--color-accent-tint\":\"rgba(255,90,54,0.12)\"},\"recipe\":{\"wallTexture\":\"none\",\"wallColor\":\"#141414\",\"wallIntensity\":0.12,\"lightMode\":\"none\",\"lightColor\":\"#fff9e8\",\"lightOpacity\":0.22,\"shadowMode\":\"none\",\"shadowStrength\":0.12,\"glassType\":\"none\",\"glassColor\":\"#e4eceb\",\"glassOpacity\":0.45,\"glassBorderColor\":\"#9a9a9a\",\"glassHardware\":\"none\",\"nodeStyle\":\"flat\",\"nodeSurface\":\"#1b1b1b\",\"nodeSecondary\":\"#141414\",\"nodeHeroFill\":\"#2d1a15\",\"nodeRadius\":4,\"trimColor\":\"#ff5a36\",\"inkColor\":\"#f5f5f5\",\"mutedColor\":\"#9a9a9a\",\"accentColor\":\"#ff5a36\",\"linkColor\":\"#c8c8c8\",\"strokeWeight\":1.1,\"titleFont\":\"mono\",\"eyebrowTag\":\"CLI TERMINAL / TUI BOX DRAWING\",\"headerBar\":\"window\",\"frame\":\"window\"}}","content/styles/tokyo/style.json":"{\"name\":{\"zh\":\"東京・車站月台\",\"en\":\"Tokyo · Station Platform\"},\"category\":\"city\",\"mode\":\"light\",\"added\":\"2026-12-27\",\"tags\":[\"城市\",\"彩色\",\"高對比\"],\"inspiration\":{\"zh\":\"日本車站的站名牌、地圖上的鐵道符號、黃色導盲磚、硬紙車票與車站紀念章\",\"en\":\"Japanese station signs, the railway symbol on maps, yellow tactile paving, card tickets and station stamps\"},\"summary\":{\"zh\":\"方塊是站名牌，底部色帶指向下一站；連線是地圖上的黑白鐵道，判斷用警示黃，圖的底邊鋪一排導盲磚。起點掛一張剪過的車票，重點方塊上停一節小電車，最後的結束蓋一枚櫻花紀念章。導盲磚上方是淡灰的東京天際線和富士山。\",\"en\":\"Boxes are station signs whose bands point to the next stop. Lines are the black-and-white railways of a map, decisions are warning yellow, and a row of tactile paving runs along the bottom. A punched ticket hangs on the starting box, a small railway car stops on the key box and the last end box gets a cherry blossom stamp. A pale Tokyo skyline with Mount Fuji stands above the paving.\"},\"bestFor\":{\"zh\":\"有固定順序的流程、交通與物流、新人上手指南\",\"en\":\"Step-by-step processes, transport and logistics, onboarding guides\"},\"spec\":{\"zh\":\"月台灰 #e9ecea，白色站名牌配墨框 #1b1d1f 與 7px 綠色帶 #15803d，主角方塊實心綠。連線是 5.6px 黑白相間的鐵道線，判斷菱形實心黃 #ffd21f。整張圖只有一張硬紙車票，掛在起點方塊左上角；一節 40px 寬的白色小電車，停在第一個重點方塊右上緣；一枚直徑 26px 的朱紅 #c8402f 櫻花圓章，蓋在最後一個結束的右上角。三樣都不含標誌、文字或特定車款。導盲磚上方一排 120px 高的淡灰天際線，後排房子更淡，鐵塔和鳥居用淡綠；不要的話把底牆材質換成素面紙。\",\"en\":\"Platform grey #e9ecea; white station signs with ink outlines #1b1d1f and a 7px green band #15803d, the key box in solid green. Lines are 5.6px black-and-white railway tracks and decisions are solid yellow #ffd21f. There is one card ticket on the top left of the starting box, one white 40px railway car on the top right edge of the first key box, and one round 26px cherry blossom stamp in vermilion #c8402f on the top right of the last end box, with no logo, lettering or particular model. A 120px pale grey skyline stands above the tactile paving, with a fainter row of houses behind it and the tower and torii in soft green; choose plain paper as the wall to leave it out.\"},\"swatches\":[{\"hex\":\"#e9ecea\",\"zh\":\"月台灰\",\"en\":\"Platform grey\"},{\"hex\":\"#ffffff\",\"zh\":\"牌面白\",\"en\":\"Sign white\"},{\"hex\":\"#15803d\",\"zh\":\"路線綠\",\"en\":\"Line green\"},{\"hex\":\"#ffd21f\",\"zh\":\"警示黃\",\"en\":\"Warning yellow\"},{\"hex\":\"#1b1d1f\",\"zh\":\"軌道黑\",\"en\":\"Track black\"},{\"hex\":\"#c8402f\",\"zh\":\"印章朱\",\"en\":\"Stamp vermilion\"}],\"recipe\":{\"wallTexture\":\"skyline-tokyo\",\"wallColor\":\"#e9ecea\",\"wallIntensity\":0.12,\"lightMode\":\"none\",\"lightColor\":\"#ffffff\",\"lightOpacity\":0.15,\"shadowMode\":\"none\",\"shadowStrength\":0.12,\"glassType\":\"platform\",\"glassColor\":\"#ffffff\",\"glassOpacity\":0.55,\"glassBorderColor\":\"#7d8583\",\"glassHardware\":\"none\",\"nodeStyle\":\"station-sign\",\"nodeSurface\":\"#ffffff\",\"nodeSecondary\":\"#eef1ef\",\"nodeHeroFill\":\"#e3f2e8\",\"nodeRadius\":2,\"trimColor\":\"#ffd21f\",\"inkColor\":\"#1b1d1f\",\"mutedColor\":\"#474d4b\",\"accentColor\":\"#15803d\",\"linkColor\":\"#1b1d1f\",\"strokeWeight\":2,\"titleFont\":\"sans\",\"eyebrowTag\":\"TOKYO · PLATFORM\",\"headerBar\":\"platform\",\"frame\":\"tactile\",\"lineStyle\":\"rail\",\"focusMark\":\"train\",\"endMarks\":\"ticket\"}}","content/styles/ukiyoe/style.json":"{\"name\":{\"zh\":\"浮世繪和紙版畫\",\"en\":\"Ukiyo-e · Washi Woodblock Print\"},\"category\":\"art\",\"mode\":\"light\",\"tags\":[\"藝術\",\"印刷\",\"紋理\",\"襯線\"],\"inspiration\":{\"zh\":\"江戶木版浮世繪・藍染與朱紅落款印章\",\"en\":\"Edo woodblock prints: indigo dye and a vermilion seal\"},\"summary\":{\"zh\":\"和紙紋理的底、藍染雙層外框、明體標題，右上角蓋一方朱紅印章，刻的是標題的第一個字。\",\"en\":\"Washi-paper texture, a double indigo frame and a serif title, signed in the top-right corner with a vermilion seal that carries the title's first letter.\"},\"bestFor\":{\"zh\":\"東方美學簡報、技術專文插圖、品牌故事化介紹\",\"en\":\"East-Asian aesthetics decks, article illustrations, brand storytelling\"},\"spec\":{\"zh\":\"纖維和紙底 #f4ebd9 配雙層江戶藍外框 #1b2a41、明朝襯線大標、朱紅 #ae3120 焦點與落款方印。\",\"en\":\"Fibrous washi paper #f4ebd9 with double Edo-indigo outlines #1b2a41, a large Ming-style serif title, vermilion #ae3120 focus and a square signature seal.\"},\"swatches\":[{\"hex\":\"#f4ebd9\",\"zh\":\"和紙底\",\"en\":\"Washi\"},{\"hex\":\"#fbf5e8\",\"zh\":\"淡和紙\",\"en\":\"Light washi\"},{\"hex\":\"#1b2a41\",\"zh\":\"江戶藍\",\"en\":\"Edo indigo\"},{\"hex\":\"#ae3120\",\"zh\":\"朱紅印\",\"en\":\"Vermilion seal\"},{\"hex\":\"#1f4875\",\"zh\":\"群青藍\",\"en\":\"Ultramarine\"}],\"recipe\":{\"wallTexture\":\"washi\",\"wallColor\":\"#f4ebd9\",\"wallIntensity\":0.16,\"lightMode\":\"none\",\"lightColor\":\"#fff9e8\",\"lightOpacity\":0.22,\"shadowMode\":\"none\",\"shadowStrength\":0.12,\"glassType\":\"none\",\"glassColor\":\"#e4eceb\",\"glassOpacity\":0.45,\"glassBorderColor\":\"#3b4d63\",\"glassHardware\":\"none\",\"nodeStyle\":\"flat\",\"nodeSurface\":\"#fbf5e8\",\"nodeSecondary\":\"#efe4cd\",\"nodeHeroFill\":\"#f7e2d6\",\"nodeRadius\":0,\"trimColor\":\"#ae3120\",\"inkColor\":\"#1b2a41\",\"mutedColor\":\"#3b4d63\",\"accentColor\":\"#ae3120\",\"linkColor\":\"#1f4875\",\"strokeWeight\":1.1,\"titleFont\":\"serif\",\"eyebrowTag\":\"UKIYO-E · WASHI WOODBLOCK PRINT\",\"headerBar\":\"seal\",\"frame\":\"double\"}}","content/community/_template.json":"{\"name\":\"Style name\",\"inspiration\":\"One sentence on what inspired it\",\"author\":\"your-github-handle\",\"recipe\":{}}","content/i18n/errors.json":"{\"empty\":{\"zh\":\"還沒有內容\",\"en\":\"Nothing here yet\"},\"unsupported\":{\"zh\":\"這裡還不會畫 {0}，可以請 AI 照這個風格畫\",\"en\":\"{0} cannot be drawn here yet. An AI can draw it in this style\"},\"syntax\":{\"zh\":\"看不懂「{0}」\",\"en\":\"Could not read “{0}”\"},\"unclosed\":{\"zh\":\"括號或引號沒有收尾：「{0}」\",\"en\":\"Unclosed bracket or quote: “{0}”\"},\"dangling\":{\"zh\":\"連線後面缺少節點：「{0}」\",\"en\":\"The link has no target node: “{0}”\"},\"end\":{\"zh\":\"多了一個 end\",\"en\":\"Unexpected end\"},\"noend\":{\"zh\":\"subgraph「{0}」缺少 end\",\"en\":\"subgraph “{0}” has no end\"},\"noblockend\":{\"zh\":\"「{0}」沒有收尾\",\"en\":\"“{0}” is never closed\"},\"inside\":{\"zh\":\"不能連到包住自己的 subgraph「{0}」\",\"en\":\"a box cannot link to the subgraph it is in: “{0}”\"},\"toobig\":{\"zh\":\"圖太大（{0}），請拆成幾張\",\"en\":\"The diagram is too large ({0}). Split it into several.\"},\"wish\":{\"zh\":\"這裡不會自己想內容，請選一個範本來改，或請 AI 列出步驟再貼上\",\"en\":\"This page does not make up content. Start from a template, or ask an AI to list the steps and paste them here\"},\"compare\":{\"zh\":\"這看起來是比較表，不是有先後的流程，畫成流程圖會讓人誤會\",\"en\":\"This looks like a comparison table, not steps in order. A flowchart of it would mislead\"},\"boxart\":{\"zh\":\"這是用符號拼出來的圖，方塊並排時讀不出誰連到誰，可以請 AI 改寫成步驟\",\"en\":\"This is a picture made of characters. With boxes side by side, the links cannot be read. An AI can rewrite it as steps\"},\"picture\":{\"zh\":\"這是 SVG 圖檔的內容，請貼上原本的步驟或 Mermaid\",\"en\":\"This is the content of an SVG file. Paste the original steps or Mermaid instead\"}}"};

function readText(path) {
  if (!Object.hasOwn(FILES, path)) throw new Error(`${path} is not in draw.mjs`);
  return FILES[path];
}

const listFolder = (path) => Object.keys(FILES).filter((name) => name.startsWith(`${path}/`)).map((name) => name.slice(path.length + 1)).filter((name) => !name.includes("/"));
return { readText, listFolder };
})();

const dsgModule1 = (() => {
const { listFolder, readText } = dsgModule0;

const readFile = (path) => JSON.parse(readText(path));

const readJson = (path) => readFile(`content/${path}`);
const config = readFile("config.json");

const submitted = () => listFolder("content/community")
  .filter((name) => name.endsWith(".json") && !name.startsWith("_"))
  .sort()
  .map((name) => ({ id: name.slice(0, -".json".length), ...readJson(`community/${name}`) }));
return { readJson, config, submitted };
})();

const dsgModule2 = (() => {
const { readJson } = dsgModule1;

const chinese = /^zh/i.test(process.env.LC_ALL || process.env.LC_MESSAGES || process.env.LANG || "");
const errors = readJson("i18n/errors.json");

const LANG = chinese ? "zh" : "en";
const say = (zh, en) => (chinese ? zh : en);

function explain({ code, detail }) {
  const { zh, en } = errors[code];
  return say(zh, en).replace("{0}", () => detail ?? "{0}");
}

class UsageError extends Error {}
function wrong(zh, en) { throw new UsageError(say(zh, en)); }
return { LANG, say, explain, UsageError, wrong };
})();

const dsgModule3 = (() => {
const SITE = "https://seafoamhare.github.io/diagram-style-gallery/";
const REPO = "https://github.com/SeafoamHare/diagram-style-gallery";
const COMMAND = "npx --yes --allow-git=root github:SeafoamHare/diagram-style-gallery";
return { SITE, REPO, COMMAND };
})();

const dsgModule4 = (() => {
const FONT = { title: 13, sub: 11, label: 11 };
const LINE = { title: 18, sub: 15 };

const WIDE = /[\u1100-\u115f\u2e80-\ua4cf\uac00-\ud7a3\uf900-\ufaff\ufe30-\ufe4f\uff00-\uff60\uffe0-\uffe6]/;

function textWidth(text, size, latinEm) {
  let em = 0;
  for (const ch of text) em += WIDE.test(ch) || ch.codePointAt(0) > 0xffff ? 1.02 : latinEm;
  return em * size;
}

function wrapText(text, size, latinEm, maxWidth) {
  const pieces = text.match(/[\u2e80-\ua4cf\uac00-\ud7a3\uf900-\ufaff\uff00-\uff60]|[^\s\u2e80-\ua4cf\uac00-\ud7a3\uf900-\ufaff\uff00-\uff60]+|\s+/g) || [];
  const lines = [];
  let cur = "";
  for (const piece of pieces) {
    if (cur.trim() && textWidth(cur + piece, size, latinEm) > maxWidth) {
      lines.push(cur.trim());
      cur = piece.trim() ? piece : "";
    } else {
      cur += piece;
    }
  }
  if (cur.trim()) lines.push(cur.trim());
  return lines.length ? lines : [""];
}

const CJK = /[\u3040-\u30ff\u3400-\u9fff]/;
const FULL_WIDTH = /[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7a3]/;

function escapeHtml(value) {
  return String(value)
    .replace(/[\0-\x08\x0b\x0c\x0e-\x1f]/g, "")
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
return { FONT, LINE, WIDE, textWidth, wrapText, CJK, FULL_WIDTH, escapeHtml };
})();

const dsgModule5 = (() => {
const RECIPE = {
  "required": [
    "wallTexture",
    "wallColor",
    "wallIntensity",
    "lightMode",
    "lightColor",
    "lightOpacity",
    "shadowMode",
    "shadowStrength",
    "glassType",
    "glassHardware",
    "glassColor",
    "glassBorderColor",
    "glassOpacity",
    "nodeStyle",
    "nodeSurface",
    "nodeSecondary",
    "nodeHeroFill",
    "nodeRadius",
    "linkColor",
    "strokeWeight",
    "titleFont",
    "headerBar",
    "eyebrowTag",
    "frame",
    "inkColor",
    "mutedColor",
    "accentColor",
    "trimColor"
  ],
  "properties": {
    "wallTexture": {
      "enum": [
        "none",
        "pcone",
        "cedar",
        "grid",
        "dots",
        "washi",
        "crt",
        "skyline-london",
        "skyline-new-york",
        "skyline-tokyo",
        "skyline-paris",
        "skyline-singapore",
        "skyline-shanghai",
        "skyline-hong-kong",
        "skyline-beijing",
        "skyline-dubai",
        "skyline-sydney",
        "skyline-taipei"
      ]
    },
    "wallColor": {
      "type": "string",
      "pattern": "^#[0-9a-fA-F]{6}$"
    },
    "wallIntensity": {
      "type": "number",
      "minimum": 0.02,
      "maximum": 0.35
    },
    "lightMode": {
      "enum": [
        "none",
        "skylight",
        "dual-beam",
        "gallery-cone"
      ]
    },
    "lightColor": {
      "type": "string",
      "pattern": "^#[0-9a-fA-F]{6}$"
    },
    "lightOpacity": {
      "type": "number",
      "minimum": 0.04,
      "maximum": 0.55
    },
    "shadowMode": {
      "enum": [
        "none",
        "soft",
        "hard",
        "riso"
      ]
    },
    "shadowStrength": {
      "type": "number",
      "minimum": 0.04,
      "maximum": 0.45
    },
    "glassType": {
      "enum": [
        "none",
        "fluted",
        "bronze",
        "frosted",
        "clear",
        "smoked",
        "zone",
        "market",
        "platform",
        "fence",
        "mosaic",
        "garden",
        "stone-gate",
        "scaffold",
        "palace-wall",
        "rug",
        "bridge",
        "arcade"
      ]
    },
    "glassHardware": {
      "enum": [
        "none",
        "rail",
        "pins"
      ]
    },
    "glassEdge": {
      "enum": [
        "none",
        "fluted",
        "bronze",
        "frosted",
        "clear",
        "smoked",
        "zone",
        "market",
        "platform",
        "fence",
        "mosaic",
        "garden",
        "stone-gate",
        "scaffold",
        "palace-wall",
        "rug",
        "bridge",
        "arcade"
      ]
    },
    "glassColor": {
      "type": "string",
      "pattern": "^#[0-9a-fA-F]{6}$"
    },
    "glassBorderColor": {
      "type": "string",
      "pattern": "^#[0-9a-fA-F]{6}$"
    },
    "glassOpacity": {
      "type": "number",
      "minimum": 0.08,
      "maximum": 0.92
    },
    "zoneFace": {
      "enum": [
        "light",
        "wood",
        "accent",
        "link",
        "trim",
        "ink"
      ]
    },
    "zoneRadius": {
      "type": "number",
      "minimum": 0,
      "maximum": 24
    },
    "nodeStyle": {
      "enum": [
        "flat",
        "gallery",
        "shelf",
        "stripe",
        "wood-core",
        "solid-hero",
        "color-block",
        "sketchy",
        "interchange",
        "station-sign",
        "balcony",
        "subway-sign",
        "peranakan",
        "stepped",
        "neon-sign",
        "palace-gate",
        "lattice",
        "surf",
        "boba-cup"
      ]
    },
    "nodeFill": {
      "enum": [
        "flat",
        "gallery",
        "shelf",
        "stripe",
        "wood-core",
        "solid-hero",
        "color-block",
        "sketchy",
        "interchange",
        "station-sign",
        "balcony",
        "subway-sign",
        "peranakan",
        "stepped",
        "neon-sign",
        "palace-gate",
        "lattice",
        "surf",
        "boba-cup"
      ]
    },
    "heroFace": {
      "enum": [
        "light",
        "wood",
        "accent",
        "link",
        "trim",
        "ink",
        "tint",
        "none",
        "fluted",
        "bronze",
        "frosted",
        "clear",
        "smoked"
      ]
    },
    "boxFace": {
      "enum": [
        "light",
        "wood",
        "accent",
        "link",
        "trim",
        "ink",
        "tint",
        "none",
        "fluted",
        "bronze",
        "frosted",
        "clear",
        "smoked"
      ]
    },
    "nodeSurface": {
      "type": "string",
      "pattern": "^#[0-9a-fA-F]{6}$"
    },
    "nodeSecondary": {
      "type": "string",
      "pattern": "^#[0-9a-fA-F]{6}$"
    },
    "nodeHeroFill": {
      "type": "string",
      "pattern": "^#[0-9a-fA-F]{6}$"
    },
    "nodeRadius": {
      "type": "number",
      "minimum": 0,
      "maximum": 24
    },
    "nodeGlassOpacity": {
      "type": "number",
      "minimum": 0.08,
      "maximum": 0.92
    },
    "lineStyle": {
      "enum": [
        "none",
        "metro",
        "rail",
        "iron",
        "avenue",
        "vine",
        "inlay",
        "neon",
        "lacquer",
        "pearls",
        "wave",
        "bamboo"
      ]
    },
    "linkColor": {
      "type": "string",
      "pattern": "^#[0-9a-fA-F]{6}$"
    },
    "strokeWeight": {
      "type": "number",
      "minimum": 0.5,
      "maximum": 4
    },
    "titleFont": {
      "enum": [
        "sans",
        "serif",
        "mono"
      ]
    },
    "headerBar": {
      "enum": [
        "none",
        "rule",
        "fluted",
        "bronze",
        "triad",
        "light-slit",
        "wood",
        "clear",
        "primaries",
        "poster",
        "seal",
        "shapes",
        "nameplate",
        "platform",
        "enamel",
        "subway",
        "tiled",
        "marquee",
        "hanging",
        "plaque",
        "stars",
        "sails",
        "lanterns",
        "dots",
        "tags",
        "window"
      ]
    },
    "eyebrowTag": {
      "type": "string",
      "maxLength": 80
    },
    "frame": {
      "enum": [
        "none",
        "line",
        "heavy",
        "double",
        "corners",
        "coordinates",
        "bezel",
        "window",
        "tactile"
      ]
    },
    "focusMark": {
      "enum": [
        "none",
        "bus",
        "train",
        "taxi",
        "tram",
        "ferry",
        "bubble-tea",
        "soup-dumplings"
      ]
    },
    "endMarks": {
      "enum": [
        "none",
        "hats",
        "ticket",
        "share-bike"
      ]
    },
    "inkColor": {
      "type": "string",
      "pattern": "^#[0-9a-fA-F]{6}$"
    },
    "mutedColor": {
      "type": "string",
      "pattern": "^#[0-9a-fA-F]{6}$"
    },
    "accentColor": {
      "type": "string",
      "pattern": "^#[0-9a-fA-F]{6}$"
    },
    "trimColor": {
      "type": "string",
      "pattern": "^#[0-9a-fA-F]{6}$"
    }
  }
};

const MATERIALS = {
  "wallTexture": {
    "none": {
      "zh": "素面純紙",
      "en": "Plain paper",
      "eyebrow": "PLAIN PAPER",
      "menu": {
        "zh": "素面紙",
        "en": "Plain"
      }
    },
    "pcone": {
      "zh": "P-cone 模板清水模（192×120 分割縫＋六孔拉桿孔）",
      "en": "Tie-hole concrete (192×120 formwork joints, six tie holes per panel)",
      "eyebrow": "CONCRETE",
      "menu": {
        "zh": "P-cone 清水模",
        "en": "Tie-hole concrete"
      }
    },
    "cedar": {
      "zh": "水平杉板紋板模清水模",
      "en": "Horizontal board-formed concrete",
      "eyebrow": "CEDAR CONCRETE",
      "menu": {
        "zh": "杉板紋板模",
        "en": "Board-formed"
      }
    },
    "grid": {
      "zh": "40px 工程製圖格線",
      "en": "40px engineering grid",
      "eyebrow": "ENGINEERING GRID",
      "menu": {
        "zh": "工程格線",
        "en": "Grid"
      }
    },
    "dots": {
      "zh": "20px 點陣工作紙",
      "en": "20px dot grid",
      "eyebrow": "DOT GRID",
      "menu": {
        "zh": "點陣紙",
        "en": "Dots"
      }
    },
    "washi": {
      "zh": "纖維紋理和紙",
      "en": "Washi paper with fibre texture",
      "eyebrow": "WASHI",
      "menu": {
        "zh": "和紙纖維",
        "en": "Washi"
      }
    },
    "crt": {
      "zh": "CRT 示波器刻度格線與掃描線",
      "en": "CRT graticule with scan lines",
      "eyebrow": "CRT",
      "menu": {
        "zh": "CRT 掃描",
        "en": "CRT"
      }
    },
    "skyline-london": {
      "zh": "倫敦天際線（底邊整排剪影，高 120px：碎片大廈、倫敦塔橋、大笨鐘、倫敦眼、聖保羅大教堂）",
      "en": "London skyline (silhouettes 120px tall across the bottom edge: the Shard, Tower Bridge, Big Ben, the London Eye, St Paul's)",
      "eyebrow": "LONDON SKYLINE"
    },
    "skyline-new-york": {
      "zh": "紐約天際線（底邊整排剪影，高 120px：自由女神、布魯克林大橋、帝國大廈、克萊斯勒大樓、計程車）",
      "en": "New York skyline (silhouettes 120px tall across the bottom edge: the Statue of Liberty, Brooklyn Bridge, the Empire State and Chrysler buildings, a taxi)",
      "eyebrow": "NEW YORK SKYLINE"
    },
    "skyline-tokyo": {
      "zh": "東京天際線（底邊整排剪影，高 120px：富士山、晴空塔、東京鐵塔、五重塔、鳥居、新幹線）",
      "en": "Tokyo skyline (silhouettes 120px tall across the bottom edge: Mount Fuji, Skytree, Tokyo Tower, a pagoda, a torii, a bullet train)",
      "eyebrow": "TOKYO SKYLINE"
    },
    "skyline-paris": {
      "zh": "巴黎天際線（底邊整排剪影，高 120px：凱旋門、聖心堂、艾菲爾鐵塔、羅浮宮金字塔、聖母院、紅磨坊）",
      "en": "Paris skyline (silhouettes 120px tall across the bottom edge: the Arc de Triomphe, Sacré-Cœur, the Eiffel Tower, the Louvre pyramid, Notre-Dame, a red windmill)",
      "eyebrow": "PARIS SKYLINE"
    },
    "skyline-singapore": {
      "zh": "新加坡天際線（底邊整排剪影，高 120px：摩天觀景輪、擎天樹、金沙酒店、藝術科學館、魚尾獅、彩色店屋）",
      "en": "Singapore skyline (silhouettes 120px tall across the bottom edge: the Flyer, supertrees, Marina Bay Sands, the ArtScience Museum, the Merlion, shophouses)",
      "eyebrow": "SINGAPORE SKYLINE"
    },
    "skyline-shanghai": {
      "zh": "上海天際線（底邊整排剪影，高 120px：外灘、和平飯店、東方明珠、金茂大廈、環球金融中心、上海中心）",
      "en": "Shanghai skyline (silhouettes 120px tall across the bottom edge: the Bund, the Peace Hotel, the Oriental Pearl, Jin Mao, the World Financial Center, Shanghai Tower)",
      "eyebrow": "SHANGHAI SKYLINE"
    },
    "skyline-hong-kong": {
      "zh": "香港天際線（底邊整排剪影，高 120px：太平山、天星小輪、中銀大廈、匯豐總行、霓虹招牌、叮叮車、紅帆船）",
      "en": "Hong Kong skyline (silhouettes 120px tall across the bottom edge: the Peak, the Star Ferry, the Bank of China and HSBC buildings, neon signs, a tram, a red-sailed junk)",
      "eyebrow": "HONG KONG SKYLINE"
    },
    "skyline-beijing": {
      "zh": "北京天際線（底邊整排剪影，高 120px：長城、中國尊、白塔、天壇、太和殿、鳥巢）",
      "en": "Beijing skyline (silhouettes 120px tall across the bottom edge: the Great Wall, CITIC Tower, the White Dagoba, the Temple of Heaven, the Forbidden City, the Bird's Nest)",
      "eyebrow": "BEIJING SKYLINE"
    },
    "skyline-dubai": {
      "zh": "杜拜天際線（底邊整排剪影，高 120px：沙丘、帆船飯店、哈里發塔、杜拜之框、未來博物館、駱駝）",
      "en": "Dubai skyline (silhouettes 120px tall across the bottom edge: dunes, Burj Al Arab, Burj Khalifa, the Dubai Frame, the Museum of the Future, a camel)",
      "eyebrow": "DUBAI SKYLINE"
    },
    "skyline-sydney": {
      "zh": "雪梨天際線（底邊整排剪影，高 120px：燈塔、港灣大橋、雪梨歌劇院、雪梨塔、渡輪與帆船）",
      "en": "Sydney skyline (silhouettes 120px tall across the bottom edge: a lighthouse, the Harbour Bridge, the Opera House, Sydney Tower, a ferry and a sailing boat)",
      "eyebrow": "SYDNEY SKYLINE"
    },
    "skyline-taipei": {
      "zh": "台北天際線（底邊整排剪影，高 120px，後面是一道山稜：北門、西門紅樓、屋頂摩天輪、台北 101、圓山大飯店、貓空纜車與機車）",
      "en": "Taipei skyline (silhouettes 120px tall across the bottom edge, with a mountain ridge behind: the North Gate, the Red House, a rooftop Ferris wheel, Taipei 101, the Grand Hotel, the Maokong Gondola and a scooter)",
      "eyebrow": "TAIPEI SKYLINE"
    }
  },
  "lightMode": {
    "none": {
      "zh": "無額外光束",
      "en": "No light beam",
      "menu": {
        "zh": "無光束",
        "en": "No beam"
      }
    },
    "skylight": {
      "zh": "單道斜射晨光柱（光之教堂風）",
      "en": "One slanted shaft of morning light",
      "menu": {
        "zh": "斜射晨光",
        "en": "Morning light"
      }
    },
    "dual-beam": {
      "zh": "雙束 35° 斜射天光",
      "en": "Two 35° beams of daylight",
      "menu": {
        "zh": "雙束天光",
        "en": "Twin skylights"
      }
    },
    "gallery-cone": {
      "zh": "藝廊斜射頂光",
      "en": "Slanted gallery top light",
      "menu": {
        "zh": "藝廊頂光",
        "en": "Gallery light"
      }
    }
  },
  "shadowMode": {
    "none": {
      "zh": "扁平無陰影",
      "en": "Flat, no shadow",
      "menu": {
        "zh": "無陰影",
        "en": "No shadow"
      }
    },
    "soft": {
      "zh": "柔和離牆微浮雕陰影（如掛畫懸浮）",
      "en": "Soft wall-lift shadow, like a hung picture",
      "menu": {
        "zh": "離牆軟陰影",
        "en": "Soft lift"
      }
    },
    "hard": {
      "zh": "4×5px 硬邊日照建築陰影",
      "en": "Hard 4×5px sunlight shadow",
      "menu": {
        "zh": "硬邊日照影",
        "en": "Hard sun"
      }
    },
    "riso": {
      "zh": "4px Risograph 錯版色塊位移",
      "en": "4px risograph misregistration",
      "menu": {
        "zh": "Riso 錯版",
        "en": "Riso offset"
      }
    }
  },
  "glassType": {
    "none": {
      "zh": "極簡細線隔間（無玻璃）",
      "en": "Hairline zones, no glass",
      "eyebrow": "",
      "menu": {
        "zh": "無玻璃細線",
        "en": "No glass"
      }
    },
    "fluted": {
      "zh": "垂直條紋長虹壓花玻璃",
      "en": "Vertically fluted glass",
      "eyebrow": "FLUTED GLASS",
      "menu": {
        "zh": "長虹玻璃",
        "en": "Fluted glass"
      },
      "look": {
        "glassColor": "#e4eceb",
        "glassOpacity": 0.54,
        "glassBorderColor": "#2d3033",
        "glassHardware": "rail"
      }
    },
    "bronze": {
      "zh": "暖煙燻茶色玻璃",
      "en": "Warm smoked tea glass",
      "eyebrow": "TEA GLASS",
      "menu": {
        "zh": "茶色玻璃",
        "en": "Tea glass"
      },
      "look": {
        "glassColor": "#7a5b3e",
        "glassOpacity": 0.34,
        "glassBorderColor": "#684a2e",
        "glassHardware": "none"
      }
    },
    "frosted": {
      "zh": "柔霧噴砂玉砂玻璃",
      "en": "Soft acid-etched glass",
      "eyebrow": "FROSTED GLASS",
      "menu": {
        "zh": "玉砂霧玻",
        "en": "Frosted"
      },
      "look": {
        "glassColor": "#f8f8f5",
        "glassOpacity": 0.62,
        "glassBorderColor": "#606468",
        "glassHardware": "none"
      }
    },
    "clear": {
      "zh": "高透低鐵超白清玻璃",
      "en": "Low-iron clear glass",
      "eyebrow": "CLEAR GLASS",
      "menu": {
        "zh": "超白清玻",
        "en": "Clear"
      },
      "look": {
        "glassColor": "#d6ecec",
        "glassOpacity": 0.5,
        "glassBorderColor": "#185861",
        "glassHardware": "pins"
      }
    },
    "smoked": {
      "zh": "暗色煙燻玻璃",
      "en": "Dark smoked glass",
      "eyebrow": "SMOKED GLASS",
      "menu": {
        "zh": "煙燻黑玻",
        "en": "Smoked"
      },
      "look": {
        "glassColor": "#2a3940",
        "glassOpacity": 0.28,
        "glassBorderColor": "#b8d4da",
        "glassHardware": "none"
      }
    },
    "zone": {
      "zh": "路網分區（無框淡色塊，區與區之間留 2.5px 縫）",
      "en": "Map zones (flat tint without an outline, 2.5px gap between zones)",
      "eyebrow": "MAP ZONES",
      "look": {
        "glassColor": "#d9dfe7",
        "glassOpacity": 0.8,
        "glassBorderColor": "#2d3033",
        "glassHardware": "none"
      }
    },
    "market": {
      "zh": "市場大棚（無框淡色塊，上緣一排扇形窗的玻璃小拱，連線畫在拱的前面）",
      "en": "Market hall (flat tint without an outline, a row of small glass arches with fan windows along the top, connectors drawn in front of them)",
      "eyebrow": "MARKET HALL",
      "look": {
        "glassColor": "#d9dfe7",
        "glassOpacity": 0.8,
        "glassBorderColor": "#2d3033",
        "glassHardware": "none"
      }
    },
    "platform": {
      "zh": "月台（細框，底邊一道 4px 警戒線）",
      "en": "Platform (thin outline, a 4px warning line along the bottom edge)",
      "eyebrow": "PLATFORM",
      "menu": {
        "zh": "月台警戒線",
        "en": "Platform line"
      },
      "look": {
        "glassColor": "#ffffff",
        "glassOpacity": 0.55,
        "glassBorderColor": "#606468",
        "glassHardware": "none"
      }
    },
    "fence": {
      "zh": "鐵柵圍欄（細鐵框，上緣一排矛尖）",
      "en": "Iron fence (thin iron outline, a row of spear points along the top)",
      "eyebrow": "IRON FENCE",
      "look": {
        "glassColor": "#f6eedd",
        "glassOpacity": 0.6,
        "glassBorderColor": "#2d3033",
        "glassHardware": "none"
      }
    },
    "mosaic": {
      "zh": "地鐵馬賽克（細框，上緣兩排彩色小方磚）",
      "en": "Mosaic (thin outline, two rows of small coloured tiles along the top)",
      "eyebrow": "MOSAIC",
      "menu": {
        "zh": "地鐵馬賽克",
        "en": "Subway mosaic"
      },
      "look": {
        "glassColor": "#d9dfe7",
        "glassOpacity": 0.6,
        "glassBorderColor": "#606468",
        "glassHardware": "none"
      }
    },
    "garden": {
      "zh": "花園（無框淡色塊，底邊兩層圓弧樹籬）",
      "en": "Garden (flat tint without an outline, two layers of rounded hedge along the bottom)",
      "eyebrow": "GARDEN",
      "menu": {
        "zh": "花園樹籬",
        "en": "Garden hedge"
      },
      "look": {
        "glassColor": "#cfe8d3",
        "glassOpacity": 0.6,
        "glassBorderColor": "#2f7d55",
        "glassHardware": "none"
      }
    },
    "stone-gate": {
      "zh": "石庫門（細雙線石框，門楣正中一個帶放射線的半圓拱花）",
      "en": "Stone gate (fine double stone outline, a half-round pediment with rays in the middle of the lintel)",
      "eyebrow": "STONE GATE",
      "look": {
        "glassColor": "#ead9c8",
        "glassOpacity": 0.62,
        "glassBorderColor": "#6b4f45",
        "glassHardware": "none"
      }
    },
    "scaffold": {
      "zh": "竹棚（四邊是出頭的竹竿，有竹節，四角用繩綁成十字）",
      "en": "Bamboo scaffold (jointed bamboo poles that run past each corner, lashed together with crossed ties)",
      "eyebrow": "BAMBOO SCAFFOLD",
      "look": {
        "glassColor": "#ece3cf",
        "glassOpacity": 0.6,
        "glassBorderColor": "#b99a5b",
        "glassHardware": "none"
      }
    },
    "palace-wall": {
      "zh": "宮牆（細框，上緣一道紅牆壓著一排瓦）",
      "en": "Palace wall (thin outline, a red wall under a row of roof tiles along the top)",
      "eyebrow": "PALACE WALL",
      "look": {
        "glassColor": "#e4ddcd",
        "glassOpacity": 0.6,
        "glassBorderColor": "#a8322a",
        "glassHardware": "none"
      }
    },
    "rug": {
      "zh": "織毯（左右兩邊流蘇，底邊一排兩色三角織紋）",
      "en": "Woven rug (fringe on the left and right, a row of two-colour triangles along the bottom)",
      "eyebrow": "WOVEN RUG",
      "menu": {
        "zh": "流蘇織毯",
        "en": "Fringed rug"
      },
      "look": {
        "glassColor": "#ecd3b0",
        "glassOpacity": 0.62,
        "glassBorderColor": "#9a3f2b",
        "glassHardware": "none"
      }
    },
    "bridge": {
      "zh": "拱橋（上緣橫跨一座鋼桁拱橋，兩端各一座橋塔）",
      "en": "Arch bridge (a steel truss arch spans the top, with a pylon at each end)",
      "eyebrow": "ARCH BRIDGE",
      "menu": {
        "zh": "鋼拱橋",
        "en": "Arch bridge"
      },
      "look": {
        "glassColor": "#c6e2ef",
        "glassOpacity": 0.62,
        "glassBorderColor": "#4a6273",
        "glassHardware": "none"
      }
    },
    "arcade": {
      "zh": "騎樓（上緣一排紅磚小拱，左右各一道磚柱）",
      "en": "Brick arcade (a row of small red brick arches along the top, a brick pier on the left and right)",
      "eyebrow": "BRICK ARCADE",
      "menu": {
        "zh": "紅磚騎樓",
        "en": "Brick arcade"
      },
      "look": {
        "glassColor": "#ead2c4",
        "glassOpacity": 0.5,
        "glassBorderColor": "#b65c40",
        "glassHardware": "none"
      }
    }
  },
  "glassHardware": {
    "none": {
      "zh": "無五金",
      "en": "none",
      "menu": {
        "zh": "無五金",
        "en": "None"
      }
    },
    "rail": {
      "zh": "上下細鋁框軌道",
      "en": "thin aluminium rails top and bottom",
      "menu": {
        "zh": "上下鋁框軌",
        "en": "Top/bottom rails"
      }
    },
    "pins": {
      "zh": "四角點支式不鏽鋼五金角釘",
      "en": "round stainless fixings at the four corners",
      "menu": {
        "zh": "點支角釘",
        "en": "Corner pins"
      }
    }
  },
  "glassEdge": {
    "none": {
      "zh": "極簡細線隔間（無玻璃）",
      "en": "Hairline zones, no glass",
      "eyebrow": "",
      "menu": {
        "zh": "無玻璃細線",
        "en": "No glass"
      }
    },
    "fluted": {
      "zh": "垂直條紋長虹壓花玻璃",
      "en": "Vertically fluted glass",
      "eyebrow": "FLUTED GLASS",
      "menu": {
        "zh": "長虹玻璃",
        "en": "Fluted glass"
      },
      "look": {
        "glassColor": "#e4eceb",
        "glassOpacity": 0.54,
        "glassBorderColor": "#2d3033",
        "glassHardware": "rail"
      }
    },
    "bronze": {
      "zh": "暖煙燻茶色玻璃",
      "en": "Warm smoked tea glass",
      "eyebrow": "TEA GLASS",
      "menu": {
        "zh": "茶色玻璃",
        "en": "Tea glass"
      },
      "look": {
        "glassColor": "#7a5b3e",
        "glassOpacity": 0.34,
        "glassBorderColor": "#684a2e",
        "glassHardware": "none"
      }
    },
    "frosted": {
      "zh": "柔霧噴砂玉砂玻璃",
      "en": "Soft acid-etched glass",
      "eyebrow": "FROSTED GLASS",
      "menu": {
        "zh": "玉砂霧玻",
        "en": "Frosted"
      },
      "look": {
        "glassColor": "#f8f8f5",
        "glassOpacity": 0.62,
        "glassBorderColor": "#606468",
        "glassHardware": "none"
      }
    },
    "clear": {
      "zh": "高透低鐵超白清玻璃",
      "en": "Low-iron clear glass",
      "eyebrow": "CLEAR GLASS",
      "menu": {
        "zh": "超白清玻",
        "en": "Clear"
      },
      "look": {
        "glassColor": "#d6ecec",
        "glassOpacity": 0.5,
        "glassBorderColor": "#185861",
        "glassHardware": "pins"
      }
    },
    "smoked": {
      "zh": "暗色煙燻玻璃",
      "en": "Dark smoked glass",
      "eyebrow": "SMOKED GLASS",
      "menu": {
        "zh": "煙燻黑玻",
        "en": "Smoked"
      },
      "look": {
        "glassColor": "#2a3940",
        "glassOpacity": 0.28,
        "glassBorderColor": "#b8d4da",
        "glassHardware": "none"
      }
    },
    "zone": {
      "zh": "路網分區（無框淡色塊，區與區之間留 2.5px 縫）",
      "en": "Map zones (flat tint without an outline, 2.5px gap between zones)",
      "eyebrow": "MAP ZONES",
      "look": {
        "glassColor": "#d9dfe7",
        "glassOpacity": 0.8,
        "glassBorderColor": "#2d3033",
        "glassHardware": "none"
      }
    },
    "market": {
      "zh": "市場大棚（無框淡色塊，上緣一排扇形窗的玻璃小拱，連線畫在拱的前面）",
      "en": "Market hall (flat tint without an outline, a row of small glass arches with fan windows along the top, connectors drawn in front of them)",
      "eyebrow": "MARKET HALL",
      "look": {
        "glassColor": "#d9dfe7",
        "glassOpacity": 0.8,
        "glassBorderColor": "#2d3033",
        "glassHardware": "none"
      }
    },
    "platform": {
      "zh": "月台（細框，底邊一道 4px 警戒線）",
      "en": "Platform (thin outline, a 4px warning line along the bottom edge)",
      "eyebrow": "PLATFORM",
      "menu": {
        "zh": "月台警戒線",
        "en": "Platform line"
      },
      "look": {
        "glassColor": "#ffffff",
        "glassOpacity": 0.55,
        "glassBorderColor": "#606468",
        "glassHardware": "none"
      }
    },
    "fence": {
      "zh": "鐵柵圍欄（細鐵框，上緣一排矛尖）",
      "en": "Iron fence (thin iron outline, a row of spear points along the top)",
      "eyebrow": "IRON FENCE",
      "look": {
        "glassColor": "#f6eedd",
        "glassOpacity": 0.6,
        "glassBorderColor": "#2d3033",
        "glassHardware": "none"
      }
    },
    "mosaic": {
      "zh": "地鐵馬賽克（細框，上緣兩排彩色小方磚）",
      "en": "Mosaic (thin outline, two rows of small coloured tiles along the top)",
      "eyebrow": "MOSAIC",
      "menu": {
        "zh": "地鐵馬賽克",
        "en": "Subway mosaic"
      },
      "look": {
        "glassColor": "#d9dfe7",
        "glassOpacity": 0.6,
        "glassBorderColor": "#606468",
        "glassHardware": "none"
      }
    },
    "garden": {
      "zh": "花園（無框淡色塊，底邊兩層圓弧樹籬）",
      "en": "Garden (flat tint without an outline, two layers of rounded hedge along the bottom)",
      "eyebrow": "GARDEN",
      "menu": {
        "zh": "花園樹籬",
        "en": "Garden hedge"
      },
      "look": {
        "glassColor": "#cfe8d3",
        "glassOpacity": 0.6,
        "glassBorderColor": "#2f7d55",
        "glassHardware": "none"
      }
    },
    "stone-gate": {
      "zh": "石庫門（細雙線石框，門楣正中一個帶放射線的半圓拱花）",
      "en": "Stone gate (fine double stone outline, a half-round pediment with rays in the middle of the lintel)",
      "eyebrow": "STONE GATE",
      "look": {
        "glassColor": "#ead9c8",
        "glassOpacity": 0.62,
        "glassBorderColor": "#6b4f45",
        "glassHardware": "none"
      }
    },
    "scaffold": {
      "zh": "竹棚（四邊是出頭的竹竿，有竹節，四角用繩綁成十字）",
      "en": "Bamboo scaffold (jointed bamboo poles that run past each corner, lashed together with crossed ties)",
      "eyebrow": "BAMBOO SCAFFOLD",
      "look": {
        "glassColor": "#ece3cf",
        "glassOpacity": 0.6,
        "glassBorderColor": "#b99a5b",
        "glassHardware": "none"
      }
    },
    "palace-wall": {
      "zh": "宮牆（細框，上緣一道紅牆壓著一排瓦）",
      "en": "Palace wall (thin outline, a red wall under a row of roof tiles along the top)",
      "eyebrow": "PALACE WALL",
      "look": {
        "glassColor": "#e4ddcd",
        "glassOpacity": 0.6,
        "glassBorderColor": "#a8322a",
        "glassHardware": "none"
      }
    },
    "rug": {
      "zh": "織毯（左右兩邊流蘇，底邊一排兩色三角織紋）",
      "en": "Woven rug (fringe on the left and right, a row of two-colour triangles along the bottom)",
      "eyebrow": "WOVEN RUG",
      "menu": {
        "zh": "流蘇織毯",
        "en": "Fringed rug"
      },
      "look": {
        "glassColor": "#ecd3b0",
        "glassOpacity": 0.62,
        "glassBorderColor": "#9a3f2b",
        "glassHardware": "none"
      }
    },
    "bridge": {
      "zh": "拱橋（上緣橫跨一座鋼桁拱橋，兩端各一座橋塔）",
      "en": "Arch bridge (a steel truss arch spans the top, with a pylon at each end)",
      "eyebrow": "ARCH BRIDGE",
      "menu": {
        "zh": "鋼拱橋",
        "en": "Arch bridge"
      },
      "look": {
        "glassColor": "#c6e2ef",
        "glassOpacity": 0.62,
        "glassBorderColor": "#4a6273",
        "glassHardware": "none"
      }
    },
    "arcade": {
      "zh": "騎樓（上緣一排紅磚小拱，左右各一道磚柱）",
      "en": "Brick arcade (a row of small red brick arches along the top, a brick pier on the left and right)",
      "eyebrow": "BRICK ARCADE",
      "menu": {
        "zh": "紅磚騎樓",
        "en": "Brick arcade"
      },
      "look": {
        "glassColor": "#ead2c4",
        "glassOpacity": 0.5,
        "glassBorderColor": "#b65c40",
        "glassHardware": "none"
      }
    }
  },
  "zoneFace": {
    "light": {
      "zh": "淺色面（用分區的底色，不透明）",
      "en": "Light face (the zone colour, not see-through)",
      "menu": {
        "zh": "淺色",
        "en": "Light"
      }
    },
    "wood": {
      "zh": "檜木直紋面（分區的底色上加淡淡的直紋）",
      "en": "Hinoki grain (faint straight grain over the zone colour)",
      "menu": {
        "zh": "檜木紋",
        "en": "Hinoki"
      }
    },
    "accent": {
      "zh": "主色實心",
      "en": "Solid in the accent colour",
      "menu": {
        "zh": "主色實心",
        "en": "Solid accent"
      }
    },
    "link": {
      "zh": "連線色實心",
      "en": "Solid in the connector colour",
      "menu": {
        "zh": "連線色實心",
        "en": "Solid connector"
      }
    },
    "trim": {
      "zh": "收邊色實心",
      "en": "Solid in the trim colour",
      "menu": {
        "zh": "收邊色實心",
        "en": "Solid trim"
      }
    },
    "ink": {
      "zh": "主墨色實心",
      "en": "Solid in the ink colour",
      "menu": {
        "zh": "主墨色實心",
        "en": "Solid ink"
      }
    }
  },
  "nodeStyle": {
    "flat": {
      "zh": "簡約扁平細框",
      "en": "Flat with a thin outline",
      "eyebrow": "HAIRLINE FRAME",
      "menu": {
        "zh": "極簡扁平框",
        "en": "Flat"
      }
    },
    "gallery": {
      "zh": "美術館掛畫（主焦點附 4px 雙線畫框內襯與微浮雕）",
      "en": "Gallery frame (4px inset double-line mat on the focal node, soft relief shadow)",
      "eyebrow": "GALLERY FRAME"
    },
    "shelf": {
      "zh": "極簡家具（底部 2.4px 實木／石材層板收邊）",
      "en": "Minimal furniture (2.4px solid wood or stone bottom edge)",
      "eyebrow": "WOOD SHELF",
      "menu": {
        "zh": "實木層板底",
        "en": "Wood shelf"
      }
    },
    "stripe": {
      "zh": "包浩斯左側 4.5px 原色模組條",
      "en": "Bauhaus module bar, 4.5px on the left edge",
      "eyebrow": "MODULE BAR",
      "menu": {
        "zh": "左側模組條",
        "en": "Module bar"
      }
    },
    "wood-core": {
      "zh": "淡檜木直紋核心塊＋左側實木條",
      "en": "Straight-grain hinoki core with a solid-wood left bar",
      "eyebrow": "HINOKI CORE",
      "edgeAs": "stripe"
    },
    "solid-hero": {
      "zh": "實心飽和色塊主焦點反白字",
      "en": "Solid saturated focal block with reversed text",
      "eyebrow": "SOLID FOCUS",
      "edgeAs": "flat"
    },
    "color-block": {
      "zh": "依角色上色的實心色塊與粗外框",
      "en": "Solid colour blocks by role with heavy outlines",
      "eyebrow": "COLOUR BLOCKS",
      "edgeAs": "flat"
    },
    "sketchy": {
      "zh": "手繪白板位移抖動筆觸",
      "en": "Hand-drawn whiteboard wobble",
      "eyebrow": "SKETCH",
      "menu": {
        "zh": "手繪白板框",
        "en": "Sketchy"
      }
    },
    "interchange": {
      "zh": "轉乘站框（2.8px 粗墨框白底，主焦點實心反白）",
      "en": "Interchange (white with a heavy 2.8px ink outline, focal node solid with reversed text)",
      "eyebrow": "INTERCHANGE"
    },
    "station-sign": {
      "zh": "站名牌（底部 7px 路線色帶，右端尖角、中央一格標記，判斷菱形用警示色實心）",
      "en": "Station sign (7px line-colour band along the bottom, pointed at the right with a square marker in the middle; decisions solid in the warning colour)",
      "eyebrow": "STATION SIGN"
    },
    "balcony": {
      "zh": "陽台立面（上緣石簷、底部鐵欄杆，主焦點是包邊琺瑯牌）",
      "en": "Balcony front (stone cornice on top, iron railing along the bottom; the focal node is a rimmed enamel plaque)",
      "eyebrow": "BALCONY FRONT",
      "menu": {
        "zh": "鐵欄杆陽台",
        "en": "Iron balcony"
      }
    },
    "subway-sign": {
      "zh": "地下鐵指示牌（深色牌面，上緣一道 1.5px 白線，主焦點是黃色實心牌、底部兩排棋盤格）",
      "en": "Subway sign (dark panel with a 1.5px white line near the top; the focal node is a solid yellow panel with two rows of checkers along the bottom)",
      "eyebrow": "SUBWAY SIGN"
    },
    "peranakan": {
      "zh": "娘惹花磚（底部一排 9px 菱形花磚，主焦點實心）",
      "en": "Peranakan tiles (a 9px row of diamond-patterned tiles along the bottom, focal node solid)",
      "eyebrow": "PERANAKAN TILES"
    },
    "stepped": {
      "zh": "階梯切角框（四角各切一階，內側再一圈金色細線，主焦點實心、底部一個小尖拱）",
      "en": "Stepped corners (one step cut from each corner, a fine gold line inside; the focal node is solid with a small peak at the bottom)",
      "eyebrow": "STEPPED CORNERS"
    },
    "neon-sign": {
      "zh": "霓虹招牌（深色牌面，1.8px 發亮燈管外框加淡淡光暈，內側再一圈細管，主焦點換成重點色雙管）",
      "en": "Neon sign (dark panel, a 1.8px glowing tube as the outline with a faint halo and a finer tube inside; the focal node has two tubes in the accent colour)",
      "eyebrow": "NEON SIGN"
    },
    "palace-gate": {
      "zh": "琉璃瓦屋簷（上緣一排瓦當，兩端微微翹起，主焦點是釘著金色門釘的實心門）",
      "en": "Glazed eaves (a row of roof tiles along the top with slightly raised ends; the focal node is a solid door with gold studs)",
      "eyebrow": "GLAZED EAVES"
    },
    "lattice": {
      "zh": "幾何窗花（左右各一道 6px 菱格窗花，主焦點實心）",
      "en": "Lattice screen (a 6px strip of diamond latticework on the left and right, focal node solid)",
      "eyebrow": "LATTICE SCREEN"
    },
    "surf": {
      "zh": "海浪（圓角節點，底部兩層波浪，主焦點實心）",
      "en": "Surf (rounded node with two layers of waves along the bottom, focal node solid)",
      "eyebrow": "SURF"
    },
    "boba-cup": {
      "zh": "珍珠奶茶杯（節點是一杯奶茶：上緣一道比杯身寬的杯蓋，右上插一根主色吸管，蓋下有奶白色波紋，杯底一排深色珍珠，杯身往下微微收窄；主焦點是收邊色的實心奶茶色）",
      "en": "Bubble tea cup (the node is a cup of milk tea: a lid slightly wider than the cup along the top, a straw in the accent colour at the upper right, a milky ripple under the lid, a row of dark pearls at the bottom, and sides that narrow a little towards the base; focal node solid in the trim colour)",
      "eyebrow": "BUBBLE TEA CUP"
    }
  },
  "nodeFill": {
    "flat": {
      "zh": "簡約扁平細框",
      "en": "Flat with a thin outline",
      "eyebrow": "HAIRLINE FRAME",
      "menu": {
        "zh": "極簡扁平框",
        "en": "Flat"
      }
    },
    "gallery": {
      "zh": "美術館掛畫（主焦點附 4px 雙線畫框內襯與微浮雕）",
      "en": "Gallery frame (4px inset double-line mat on the focal node, soft relief shadow)",
      "eyebrow": "GALLERY FRAME"
    },
    "shelf": {
      "zh": "極簡家具（底部 2.4px 實木／石材層板收邊）",
      "en": "Minimal furniture (2.4px solid wood or stone bottom edge)",
      "eyebrow": "WOOD SHELF",
      "menu": {
        "zh": "實木層板底",
        "en": "Wood shelf"
      }
    },
    "stripe": {
      "zh": "包浩斯左側 4.5px 原色模組條",
      "en": "Bauhaus module bar, 4.5px on the left edge",
      "eyebrow": "MODULE BAR",
      "menu": {
        "zh": "左側模組條",
        "en": "Module bar"
      }
    },
    "wood-core": {
      "zh": "淡檜木直紋核心塊＋左側實木條",
      "en": "Straight-grain hinoki core with a solid-wood left bar",
      "eyebrow": "HINOKI CORE",
      "edgeAs": "stripe"
    },
    "solid-hero": {
      "zh": "實心飽和色塊主焦點反白字",
      "en": "Solid saturated focal block with reversed text",
      "eyebrow": "SOLID FOCUS",
      "edgeAs": "flat"
    },
    "color-block": {
      "zh": "依角色上色的實心色塊與粗外框",
      "en": "Solid colour blocks by role with heavy outlines",
      "eyebrow": "COLOUR BLOCKS",
      "edgeAs": "flat"
    },
    "sketchy": {
      "zh": "手繪白板位移抖動筆觸",
      "en": "Hand-drawn whiteboard wobble",
      "eyebrow": "SKETCH",
      "menu": {
        "zh": "手繪白板框",
        "en": "Sketchy"
      }
    },
    "interchange": {
      "zh": "轉乘站框（2.8px 粗墨框白底，主焦點實心反白）",
      "en": "Interchange (white with a heavy 2.8px ink outline, focal node solid with reversed text)",
      "eyebrow": "INTERCHANGE"
    },
    "station-sign": {
      "zh": "站名牌（底部 7px 路線色帶，右端尖角、中央一格標記，判斷菱形用警示色實心）",
      "en": "Station sign (7px line-colour band along the bottom, pointed at the right with a square marker in the middle; decisions solid in the warning colour)",
      "eyebrow": "STATION SIGN"
    },
    "balcony": {
      "zh": "陽台立面（上緣石簷、底部鐵欄杆，主焦點是包邊琺瑯牌）",
      "en": "Balcony front (stone cornice on top, iron railing along the bottom; the focal node is a rimmed enamel plaque)",
      "eyebrow": "BALCONY FRONT",
      "menu": {
        "zh": "鐵欄杆陽台",
        "en": "Iron balcony"
      }
    },
    "subway-sign": {
      "zh": "地下鐵指示牌（深色牌面，上緣一道 1.5px 白線，主焦點是黃色實心牌、底部兩排棋盤格）",
      "en": "Subway sign (dark panel with a 1.5px white line near the top; the focal node is a solid yellow panel with two rows of checkers along the bottom)",
      "eyebrow": "SUBWAY SIGN"
    },
    "peranakan": {
      "zh": "娘惹花磚（底部一排 9px 菱形花磚，主焦點實心）",
      "en": "Peranakan tiles (a 9px row of diamond-patterned tiles along the bottom, focal node solid)",
      "eyebrow": "PERANAKAN TILES"
    },
    "stepped": {
      "zh": "階梯切角框（四角各切一階，內側再一圈金色細線，主焦點實心、底部一個小尖拱）",
      "en": "Stepped corners (one step cut from each corner, a fine gold line inside; the focal node is solid with a small peak at the bottom)",
      "eyebrow": "STEPPED CORNERS"
    },
    "neon-sign": {
      "zh": "霓虹招牌（深色牌面，1.8px 發亮燈管外框加淡淡光暈，內側再一圈細管，主焦點換成重點色雙管）",
      "en": "Neon sign (dark panel, a 1.8px glowing tube as the outline with a faint halo and a finer tube inside; the focal node has two tubes in the accent colour)",
      "eyebrow": "NEON SIGN"
    },
    "palace-gate": {
      "zh": "琉璃瓦屋簷（上緣一排瓦當，兩端微微翹起，主焦點是釘著金色門釘的實心門）",
      "en": "Glazed eaves (a row of roof tiles along the top with slightly raised ends; the focal node is a solid door with gold studs)",
      "eyebrow": "GLAZED EAVES"
    },
    "lattice": {
      "zh": "幾何窗花（左右各一道 6px 菱格窗花，主焦點實心）",
      "en": "Lattice screen (a 6px strip of diamond latticework on the left and right, focal node solid)",
      "eyebrow": "LATTICE SCREEN"
    },
    "surf": {
      "zh": "海浪（圓角節點，底部兩層波浪，主焦點實心）",
      "en": "Surf (rounded node with two layers of waves along the bottom, focal node solid)",
      "eyebrow": "SURF"
    },
    "boba-cup": {
      "zh": "珍珠奶茶杯（節點是一杯奶茶：上緣一道比杯身寬的杯蓋，右上插一根主色吸管，蓋下有奶白色波紋，杯底一排深色珍珠，杯身往下微微收窄；主焦點是收邊色的實心奶茶色）",
      "en": "Bubble tea cup (the node is a cup of milk tea: a lid slightly wider than the cup along the top, a straw in the accent colour at the upper right, a milky ripple under the lid, a row of dark pearls at the bottom, and sides that narrow a little towards the base; focal node solid in the trim colour)",
      "eyebrow": "BUBBLE TEA CUP"
    }
  },
  "heroFace": {
    "light": {
      "zh": "淺色面（用這組節點自己的面色，深色字）",
      "en": "Light face (in this group's own node colour, with dark text)",
      "menu": {
        "zh": "淺色",
        "en": "Light"
      }
    },
    "wood": {
      "zh": "檜木直紋面（這組節點的面色上加淡淡的直紋）",
      "en": "Hinoki grain (faint straight grain over this group's node colour)",
      "menu": {
        "zh": "檜木紋",
        "en": "Hinoki"
      }
    },
    "accent": {
      "zh": "主色實心（反白字）",
      "en": "Solid in the accent colour (reversed text)",
      "menu": {
        "zh": "主色實心",
        "en": "Solid accent"
      }
    },
    "link": {
      "zh": "連線色實心（反白字）",
      "en": "Solid in the connector colour (reversed text)",
      "menu": {
        "zh": "連線色實心",
        "en": "Solid connector"
      }
    },
    "trim": {
      "zh": "收邊色實心（反白字）",
      "en": "Solid in the trim colour (reversed text)",
      "menu": {
        "zh": "收邊色實心",
        "en": "Solid trim"
      }
    },
    "ink": {
      "zh": "主墨色實心（反白字）",
      "en": "Solid in the ink colour (reversed text)",
      "menu": {
        "zh": "主墨色實心",
        "en": "Solid ink"
      }
    },
    "tint": {
      "zh": "淡色塊（這組節點的面色淡淡地混進牆色，深淺照玻璃霧度）",
      "en": "Flat tint (this group's node colour mixed into the wall, as strong as the haze)"
    },
    "none": {
      "zh": "無玻璃細線（看得到牆面，只留細框）",
      "en": "No glass (the wall shows through, with a thin edge)"
    },
    "fluted": {
      "zh": "長虹玻璃面（這組節點的面色當玻璃著色）",
      "en": "Fluted glass (this group's node colour tints the glass)",
      "menu": {
        "zh": "長虹玻璃",
        "en": "Fluted glass"
      }
    },
    "bronze": {
      "zh": "茶色玻璃面（這組節點的面色當玻璃著色）",
      "en": "Tea glass (this group's node colour tints the glass)",
      "menu": {
        "zh": "茶色玻璃",
        "en": "Tea glass"
      }
    },
    "frosted": {
      "zh": "玉砂霧玻面（這組節點的面色當玻璃著色）",
      "en": "Frosted glass (this group's node colour tints the glass)",
      "menu": {
        "zh": "玉砂霧玻",
        "en": "Frosted"
      }
    },
    "clear": {
      "zh": "超白清玻面（這組節點的面色當玻璃著色）",
      "en": "Clear glass (this group's node colour tints the glass)",
      "menu": {
        "zh": "超白清玻",
        "en": "Clear"
      }
    },
    "smoked": {
      "zh": "煙燻黑玻面（這組節點的面色當玻璃著色）",
      "en": "Smoked glass (this group's node colour tints the glass)",
      "menu": {
        "zh": "煙燻黑玻",
        "en": "Smoked"
      }
    }
  },
  "boxFace": {
    "light": {
      "zh": "淺色面（用這組節點自己的面色，深色字）",
      "en": "Light face (in this group's own node colour, with dark text)",
      "menu": {
        "zh": "淺色",
        "en": "Light"
      }
    },
    "wood": {
      "zh": "檜木直紋面（這組節點的面色上加淡淡的直紋）",
      "en": "Hinoki grain (faint straight grain over this group's node colour)",
      "menu": {
        "zh": "檜木紋",
        "en": "Hinoki"
      }
    },
    "accent": {
      "zh": "主色實心（反白字）",
      "en": "Solid in the accent colour (reversed text)",
      "menu": {
        "zh": "主色實心",
        "en": "Solid accent"
      }
    },
    "link": {
      "zh": "連線色實心（反白字）",
      "en": "Solid in the connector colour (reversed text)",
      "menu": {
        "zh": "連線色實心",
        "en": "Solid connector"
      }
    },
    "trim": {
      "zh": "收邊色實心（反白字）",
      "en": "Solid in the trim colour (reversed text)",
      "menu": {
        "zh": "收邊色實心",
        "en": "Solid trim"
      }
    },
    "ink": {
      "zh": "主墨色實心（反白字）",
      "en": "Solid in the ink colour (reversed text)",
      "menu": {
        "zh": "主墨色實心",
        "en": "Solid ink"
      }
    },
    "tint": {
      "zh": "淡色塊（這組節點的面色淡淡地混進牆色，深淺照玻璃霧度）",
      "en": "Flat tint (this group's node colour mixed into the wall, as strong as the haze)"
    },
    "none": {
      "zh": "無玻璃細線（看得到牆面，只留細框）",
      "en": "No glass (the wall shows through, with a thin edge)"
    },
    "fluted": {
      "zh": "長虹玻璃面（這組節點的面色當玻璃著色）",
      "en": "Fluted glass (this group's node colour tints the glass)",
      "menu": {
        "zh": "長虹玻璃",
        "en": "Fluted glass"
      }
    },
    "bronze": {
      "zh": "茶色玻璃面（這組節點的面色當玻璃著色）",
      "en": "Tea glass (this group's node colour tints the glass)",
      "menu": {
        "zh": "茶色玻璃",
        "en": "Tea glass"
      }
    },
    "frosted": {
      "zh": "玉砂霧玻面（這組節點的面色當玻璃著色）",
      "en": "Frosted glass (this group's node colour tints the glass)",
      "menu": {
        "zh": "玉砂霧玻",
        "en": "Frosted"
      }
    },
    "clear": {
      "zh": "超白清玻面（這組節點的面色當玻璃著色）",
      "en": "Clear glass (this group's node colour tints the glass)",
      "menu": {
        "zh": "超白清玻",
        "en": "Clear"
      }
    },
    "smoked": {
      "zh": "煙燻黑玻面（這組節點的面色當玻璃著色）",
      "en": "Smoked glass (this group's node colour tints the glass)",
      "menu": {
        "zh": "煙燻黑玻",
        "en": "Smoked"
      }
    }
  },
  "lineStyle": {
    "none": {
      "zh": "細線與三角箭頭",
      "en": "Fine lines with triangle arrowheads"
    },
    "metro": {
      "zh": "路網粗線（45° 轉角，每條分支一個路線色，起點是空心圓站）",
      "en": "Route lines (heavy, 45° corners, one line colour per branch, an open ring where each starts)"
    },
    "rail": {
      "zh": "鐵道線（黑白相間的軌道符號，圓角轉彎）",
      "en": "Railway lines (black-and-white track symbol, rounded corners)"
    },
    "iron": {
      "zh": "鍛鐵線（細線配矛尖箭頭）",
      "en": "Wrought iron (fine lines with spear-point arrowheads)"
    },
    "avenue": {
      "zh": "大道標線（兩條平行實線，圓角轉彎）",
      "en": "Avenue marking (two parallel solid lines, rounded corners)"
    },
    "vine": {
      "zh": "藤蔓（細線兩側交錯長葉子）",
      "en": "Vine (a fine line with leaves on alternating sides)"
    },
    "inlay": {
      "zh": "金線鑲嵌（直角細線，轉角一顆空心菱形，箭頭後面多一道尖角）",
      "en": "Gold inlay (fine right-angled lines, an open diamond at each corner, a second chevron behind the arrowhead)"
    },
    "neon": {
      "zh": "霓虹燈管（亮線外一圈光暈，中間一道近白色的芯）",
      "en": "Neon tube (a bright line with a halo and a near-white core)"
    },
    "lacquer": {
      "zh": "描金漆線（粗線直角轉彎，中間一道細金線）",
      "en": "Gilded lacquer (heavy right-angled lines with a fine gold line in the middle)"
    },
    "pearls": {
      "zh": "珍珠串（細線上等距串著圓珠）",
      "en": "String of pearls (round beads evenly spaced on a fine line)"
    },
    "wave": {
      "zh": "波浪線（像航跡一樣上下起伏）",
      "en": "Wavy line (rises and falls like the wake of a boat)"
    },
    "bamboo": {
      "zh": "竹節線（粗線上每隔一段一道竹節，中間一道淡色亮線，圓角轉彎）",
      "en": "Bamboo cane (a heavy line with evenly spaced joints and a pale streak in the middle, rounded corners)"
    }
  },
  "titleFont": {
    "sans": {
      "zh": "現代無襯線（Geist / Noto Sans TC）",
      "en": "Modern sans (Geist / Noto Sans TC)",
      "menu": {
        "zh": "現代無襯線",
        "en": "Sans"
      }
    },
    "serif": {
      "zh": "編輯部襯線（Instrument Serif / Noto Serif TC）",
      "en": "Editorial serif (Instrument Serif / Noto Serif TC)",
      "menu": {
        "zh": "編輯部襯線",
        "en": "Serif"
      }
    },
    "mono": {
      "zh": "工程等寬（Geist Mono）",
      "en": "Engineering mono (Geist Mono)",
      "menu": {
        "zh": "工程等寬",
        "en": "Mono"
      }
    }
  },
  "headerBar": {
    "none": {
      "zh": "無飾條",
      "en": "No bar"
    },
    "rule": {
      "zh": "細墨線（標題上方 2px）",
      "en": "Thin rule (2px above the title)"
    },
    "fluted": {
      "zh": "長虹玻璃條",
      "en": "Fluted glass bar"
    },
    "bronze": {
      "zh": "木色與茶玻璃雙段條",
      "en": "Wood and tea glass bar"
    },
    "triad": {
      "zh": "木、玻璃、灰泥三段條",
      "en": "Wood, glass and plaster bar"
    },
    "light-slit": {
      "zh": "細墨線中間一道光縫",
      "en": "Rule with a slit of light"
    },
    "wood": {
      "zh": "木格柵條",
      "en": "Wood louvre bar"
    },
    "clear": {
      "zh": "清玻璃線",
      "en": "Clear glass line"
    },
    "primaries": {
      "zh": "紅黃藍白四段條（2px 墨框）",
      "en": "Red, yellow, blue and white blocks (2px ink outline)"
    },
    "poster": {
      "zh": "海報帶（標題反白在墨色帶上，左側紅方塊、底部 5px 紅線）",
      "en": "Poster band (title reversed on an ink band, red square at the left, 5px red line below)"
    },
    "seal": {
      "zh": "落款印（標題右側方框朱印，刻標題第一個字）",
      "en": "Seal (red outlined stamp right of the title, holding its first letter)"
    },
    "shapes": {
      "zh": "圓方三角（標題右側三原形，下方 2px 線）",
      "en": "Circle, square, triangle (right of the title, 2px line below)"
    },
    "nameplate": {
      "zh": "街道名牌（白牌雙線墨框，四角鉚釘）",
      "en": "Street nameplate (white plate, double ink border, four rivets)"
    },
    "platform": {
      "zh": "月台站名牌（整寬白牌，標題置中，底部箭頭色帶）",
      "en": "Platform sign (full-width white board, centred title, arrow band below)"
    },
    "enamel": {
      "zh": "琺瑯路牌（主色牌面、收邊色外框、內側細白線與鉚釘）",
      "en": "Enamel plaque (plate in the main colour, rim in the trim colour, fine white inner line and rivets)"
    },
    "subway": {
      "zh": "地鐵站牌（整寬深色牌，上緣一道白線，右側三個色圓）",
      "en": "Subway board (full-width dark board, a white line near the top, three coloured discs at the right)"
    },
    "tiled": {
      "zh": "花磚匾（整寬白牌，左右各一排直式花磚，標題置中）",
      "en": "Tiled board (full-width white board with a column of patterned tiles at each end, centred title)"
    },
    "marquee": {
      "zh": "戲院門牌（主色階梯切角牌面，兩側放射線與三條流線，標題置中）",
      "en": "Cinema marquee (stepped plate in the main colour, rays inside each end, three speed lines on both sides, centred title)"
    },
    "hanging": {
      "zh": "懸掛霓虹招牌（兩根吊桿吊著，重點色燈管外框加光暈，內側一圈細管）",
      "en": "Hanging neon sign (hung from two rods, a glowing tube in the accent colour and a finer tube inside)"
    },
    "plaque": {
      "zh": "匾額（深色牌面配金框，四角回紋，標題置中）",
      "en": "Hall plaque (dark board in a gold frame, fret corners, centred title)"
    },
    "stars": {
      "zh": "八角星飾帶（標題上方一排八角星）",
      "en": "Star band (a row of eight-pointed stars above the title)"
    },
    "sails": {
      "zh": "船帆貝殼（標題右側三片白色帆殼，下方一道波浪線）",
      "en": "Sail shells (three white shells right of the title, a wavy line below)"
    },
    "lanterns": {
      "zh": "燈籠串（標題上方一條垂繩，掛著兩色圓燈籠）",
      "en": "Lantern string (round lanterns in two colours on a slack cord above the title)"
    },
    "dots": {
      "zh": "三顆按鈕點（標題右側，下方細線）",
      "en": "Three button dots (right of the title, hairline below)"
    },
    "tags": {
      "zh": "路線標（標題上方粗線，右側三個小色標）",
      "en": "Route tags (thick rule above the title, three small colour tags at the right)"
    },
    "window": {
      "zh": "視窗列（頂端 34px 標題列與三顆圓點）",
      "en": "Window bar (34px title bar with three dots)"
    }
  },
  "frame": {
    "none": {
      "zh": "無外框",
      "en": "No frame"
    },
    "line": {
      "zh": "細框",
      "en": "Thin frame"
    },
    "heavy": {
      "zh": "粗墨框（2px）",
      "en": "Heavy frame (2px ink)"
    },
    "double": {
      "zh": "雙線框（2px 加內側 0.8px）",
      "en": "Double frame (2px plus 0.8px inside)"
    },
    "corners": {
      "zh": "切角框（2px 墨框，右上紅色三角、左下墨色三角）",
      "en": "Cut corners (2px ink frame, red triangle top right, ink triangle bottom left)"
    },
    "coordinates": {
      "zh": "工程圖框（A–D、1–3 座標與底部標題欄）",
      "en": "Drawing sheet (A–D and 1–3 marks, title block at the bottom)"
    },
    "bezel": {
      "zh": "螢幕框（深色邊與圓角亮線）",
      "en": "Screen bezel (dark edge, rounded glowing line)"
    },
    "window": {
      "zh": "視窗邊",
      "en": "Window edge"
    },
    "tactile": {
      "zh": "導盲磚（底邊一排凸點磚）",
      "en": "Tactile paving (a row of studded tiles along the bottom)"
    }
  },
  "focusMark": {
    "none": {
      "zh": "無標記",
      "en": "No marker"
    },
    "bus": {
      "zh": "雙層巴士（一台主色小巴士停在第一個重點節點上緣，方正車身配兩排窗，不含標誌、文字或特定車款，並避開連線與文字）",
      "en": "Double-decker bus (one small bus in the accent colour on the top edge of the first key node: a plain boxy body with two rows of windows, no logo, lettering or particular model, clear of connectors and text)"
    },
    "train": {
      "zh": "小電車（一節白色電車配主色色帶，停在第一個重點節點上緣，兩扇車門，不含標誌、文字或特定車款，並避開連線與文字）",
      "en": "Railway car (one small white car with a band in the accent colour on the top edge of the first key node: two doors, no logo, lettering or particular model, clear of connectors and text)"
    },
    "taxi": {
      "zh": "計程車（一台黃色小計程車停在第一個重點節點上緣，車身一排棋盤格，不含標誌、文字或特定車款，並避開連線與文字）",
      "en": "Taxi (one small yellow cab on the top edge of the first key node: a row of checkers along its side, no logo, lettering or particular model, clear of connectors and text)"
    },
    "tram": {
      "zh": "雙層電車（一台綠色窄身雙層小電車停在第一個重點節點上緣，兩排窗，不含標誌、文字或特定車款，並避開連線與文字）",
      "en": "Double-deck tram (one small, narrow green tram on the top edge of the first key node: two rows of windows, no logo, lettering or particular model, clear of connectors and text)"
    },
    "ferry": {
      "zh": "渡輪（一艘綠身米白艙的小渡輪停在第一個重點節點上緣，船下一道波浪，不含標誌、文字或特定船型，並避開連線與文字）",
      "en": "Ferry (one small ferry with a green hull and a cream cabin on the top edge of the first key node: a wave below it, no logo, lettering or particular model, clear of connectors and text)"
    },
    "bubble-tea": {
      "zh": "珍珠奶茶（一杯小珍珠奶茶放在第一個重點節點上緣，杯底一層珍珠、插一根吸管，不含標誌或文字，並避開連線與文字）",
      "en": "Bubble tea (one small cup on the top edge of the first key node: pearls at the bottom and a straw, no logo or lettering, clear of connectors and text)"
    },
    "soup-dumplings": {
      "zh": "小籠包（一籠冒著熱氣的小籠包放在第一個重點節點上緣，竹蒸籠裡三顆、頂上捏出摺子，不含標誌或文字，並避開連線與文字）",
      "en": "Soup dumplings (one small bamboo steamer on the top edge of the first key node: three pleated dumplings with a little steam, no logo or lettering, clear of connectors and text)"
    }
  },
  "endMarks": {
    "none": {
      "zh": "無標記",
      "en": "No markers"
    },
    "hats": {
      "zh": "一對帽子（圓頂禮帽掛在起點左上角，同墨色的花飾禮帽掛在最後一個結束的右上角，各一頂，並避開連線與文字）",
      "en": "Pair of hats (a bowler on the top left of the starting box and a flower-trimmed hat in the same ink on the top right of the last end box, one of each, clear of connectors and text)"
    },
    "ticket": {
      "zh": "車票與紀念章（剪過票的硬紙車票掛在起點左上角，朱紅色櫻花圓章蓋在最後一個結束的右上角，各一個，不含文字或標誌，並避開連線與文字）",
      "en": "Ticket and stamp (a punched card ticket on the top left of the starting box and a round vermilion cherry blossom stamp on the top right of the last end box, one of each, no lettering or logo, clear of connectors and text)"
    },
    "share-bike": {
      "zh": "公共自行車（一台前面有籃子的黃色自行車停在起點上緣，只放一台，不含標誌或文字，並避開連線與文字）",
      "en": "Shared bicycle (one yellow bicycle with a front basket on the top edge of the starting box, no logo or lettering, clear of connectors and text)"
    }
  },
  "decoration": {
    "none": {
      "zh": "不加",
      "en": "None"
    },
    "bowler": {
      "zh": "圓頂禮帽",
      "en": "Bowler hat"
    },
    "flower-hat": {
      "zh": "花飾禮帽",
      "en": "Flowered hat"
    },
    "bus": {
      "zh": "雙層巴士",
      "en": "Double-decker bus"
    },
    "train": {
      "zh": "小電車",
      "en": "Railway car"
    },
    "ticket": {
      "zh": "車票",
      "en": "Punched ticket"
    },
    "taxi": {
      "zh": "計程車",
      "en": "Taxi"
    },
    "tram": {
      "zh": "雙層電車",
      "en": "Double-deck tram"
    },
    "ferry": {
      "zh": "渡輪",
      "en": "Ferry"
    },
    "bubble-tea": {
      "zh": "珍珠奶茶",
      "en": "Bubble tea"
    },
    "share-bike": {
      "zh": "公共自行車",
      "en": "Shared bicycle"
    },
    "soup-dumplings": {
      "zh": "小籠包",
      "en": "Soup dumplings"
    },
    "stamp": {
      "zh": "櫻花章",
      "en": "Cherry blossom stamp"
    }
  }
};
return { RECIPE, MATERIALS };
})();

const dsgModule6 = (() => {
const { MATERIALS } = dsgModule5;

function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

function hexToRgb(hex) {
  let h = String(hex || "#000000").trim().replace(/^#/, "");
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  if (h.length !== 6 || !/^[0-9a-fA-F]{6}$/.test(h)) return [28, 29, 31];
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

function rgbToHex(r, g, b) {
  const f = (n) => clamp(Math.round(n), 0, 255).toString(16).padStart(2, "0");
  return `#${f(r)}${f(g)}${f(b)}`;
}

function hexToRgbStr(hex) {
  const [r, g, b] = hexToRgb(hex);
  return `${r},${g},${b}`;
}

function blendHex(bgHex, fgHex, alpha) {
  const [br, bg, bb] = hexToRgb(bgHex);
  const [fr, fg, fb] = hexToRgb(fgHex);
  const a = clamp(Number(alpha) || 0, 0, 1);
  return rgbToHex(br * (1 - a) + fr * a, bg * (1 - a) + fg * a, bb * (1 - a) + fb * a);
}

function relLum(hex) {
  const [r, g, b] = hexToRgb(hex).map((c) => {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(c1, c2) {
  const l1 = relLum(c1);
  const l2 = relLum(c2);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function isDarkHex(hex) {
  return relLum(hex) < 0.22;
}

function adjustForContrast(fgHex, bgHex, targetRatio) {
  if (contrastRatio(fgHex, bgHex) >= targetRatio) return fgHex;
  const bgDark = isDarkHex(bgHex);
  const target = bgDark ? "#f4f3ef" : "#141517";
  for (let step = 1; step <= 20; step++) {
    const cand = blendHex(fgHex, target, step / 20);
    if (contrastRatio(cand, bgHex) >= targetRatio) return cand;
  }
  return target;
}

const legible = (color, bg) => adjustForContrast(color, bg, 5.6);

const lampOf = (r) => blendHex(r.accentColor, "#ffe39a", 0.75);

const fillStyleOf = (r) => r.nodeFill || r.nodeStyle;
const FACE_COLOURS = { accent: "accentColor", link: "linkColor", trim: "trimColor", ink: "inkColor" };
const isPaint = (id) => id === "light" || id === "wood" || Object.hasOwn(FACE_COLOURS, id);
const edgeStyleOf = (id) => MATERIALS.nodeStyle[id]?.edgeAs ?? id;

function onSolid(fill) {
  return contrastRatio("#f9f8f4", fill) >= contrastRatio("#141517", fill)
    ? { title: "#f9f8f4", sub: contrastRatio("#f1eee6", fill) >= 4.5 ? "#f1eee6" : "#ffffff", tag: "#ffffff", line: "rgba(255,255,255,0.75)" }
    : { title: "#141517", sub: "#1f2124", tag: "#141517", line: "rgba(20,21,23,0.6)" };
}
return { clamp, hexToRgb, rgbToHex, hexToRgbStr, blendHex, contrastRatio, isDarkHex, adjustForContrast, legible, lampOf, fillStyleOf, FACE_COLOURS, isPaint, edgeStyleOf, onSolid };
})();

const dsgModule7 = (() => {
const FONT_SANS = "'Geist', 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif";
const FONT_SERIF = "'Instrument Serif', 'Noto Serif', 'Noto Serif TC', serif";
const FONT_MONO = "'Geist Mono', ui-monospace, monospace";
const GOOGLE_FONTS_LINK =
  "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@400;500;600;700" +
  "&family=Geist+Mono:wght@400;500;600&family=Noto+Serif:ital@0;1&family=Noto+Sans+TC:wght@400;500;600;700" +
  "&family=Noto+Serif+TC:wght@400;600&display=swap";
return { FONT_SANS, FONT_SERIF, FONT_MONO, GOOGLE_FONTS_LINK };
})();

const dsgModule8 = (() => {
function handLine(points, closed, seed) {
  let n = Math.abs(Math.round(seed)) % 2147483646 + 1;
  const off = (size) => { n = (n * 48271) % 2147483647; return +(((n / 2147483647) * 2 - 1) * size).toFixed(2); };
  const pts = closed ? [...points, points[0]] : points;
  const f = (v) => +v.toFixed(1);
  const strokes = [];
  for (let pass = 0; pass < 2; pass++) {
    for (let i = 1; i < pts.length; i++) {
      const [[x1, y1], [x2, y2]] = [pts[i - 1], pts[i]];
      const len = Math.hypot(x2 - x1, y2 - y1);
      if (len < 1) continue;
      const bend = Math.min(3.2, len / 26);
      const slip = Math.min(1.6, len / 30);
      const at = (t) => [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t];
      const [[ax, ay], [bx, by]] = [at(0.33), at(0.68)];
      strokes.push(`M${f(x1 + off(slip))} ${f(y1 + off(slip))}C${f(ax + off(bend))} ${f(ay + off(bend))} ${f(bx + off(bend))} ${f(by + off(bend))} ${f(x2 + off(slip))} ${f(y2 + off(slip))}`);
    }
  }
  return strokes.join("");
}

function handOutline({ x, y, w, h, shape }, rx, ry, hx) {
  const seed = x * 7 + y * 13;
  if (shape === "hex") return handLine([[x + hx, y], [x + w - hx, y], [x + w, y + h / 2], [x + w - hx, y + h], [x + hx, y + h], [x, y + h / 2]], true, seed);
  const cy = shape === "store" ? ry : Math.min(rx, h / 2);
  if (cy < 6) return handLine([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], true, seed);
  const cx = shape === "store" ? w / 2 : cy;
  const f = (v) => +v.toFixed(1);
  const loop = (k) => {
    const [l, t, rr, b] = [x - 1.2 * k, y + 0.9 * k, x + w + 1.4 * k, y + h - 1.1 * k];
    const bend = 1.6 * k;
    return `M${f(l + cx)} ${f(t)}Q${f((l + rr) / 2)} ${f(t - bend)} ${f(rr - cx)} ${f(t + bend / 2)}`
      + `A${f(cx + k)} ${f(cy)} 0 0 1 ${f(rr)} ${f(t + cy)}L${f(rr - bend / 2)} ${f(b - cy)}A${f(cx)} ${f(cy + k)} 0 0 1 ${f(rr - cx)} ${f(b)}`
      + `Q${f((l + rr) / 2)} ${f(b + bend)} ${f(l + cx)} ${f(b - bend / 2)}A${f(cx - k)} ${f(cy)} 0 0 1 ${f(l)} ${f(b - cy)}L${f(l + bend / 2)} ${f(t + cy)}`
      + `A${f(cx)} ${f(cy - k)} 0 0 1 ${f(l + cx + 7 * k)} ${f(t - 0.8 * k)}`;
  };
  return loop(0.5) + loop(-0.9);
}

function roundedPath(points, radius) {
  const pts = points.filter((q, i) => i === 0 || Math.hypot(q[0] - points[i - 1][0], q[1] - points[i - 1][1]) > 0.5);
  const f = (n) => +n.toFixed(1);
  let d = `M ${f(pts[0][0])},${f(pts[0][1])}`;
  for (let i = 1; i < pts.length; i++) {
    const [x, y] = pts[i];
    if (i === pts.length - 1) { d += ` L ${f(x)},${f(y)}`; break; }
    const [px, py] = pts[i - 1];
    const [nx, ny] = pts[i + 1];
    const a = Math.hypot(x - px, y - py);
    const b = Math.hypot(nx - x, ny - y);
    const k = Math.min(radius, a / 2, b / 2);
    d += ` L ${f(x - ((x - px) / a) * k)},${f(y - ((y - py) / a) * k)} Q ${f(x)},${f(y)} ${f(x + ((nx - x) / b) * k)},${f(y + ((ny - y) / b) * k)}`;
  }
  return d;
}

function bevelledPath(points, size) {
  const f = (n) => +n.toFixed(1);
  const corners = points.slice(1, -1).map(([x, y], i) => {
    const [[ax, ay], [bx, by]] = [points[i], points[i + 2]];
    const [a, b] = [Math.hypot(x - ax, y - ay), Math.hypot(bx - x, by - y)];
    const cut = Math.min(size, a / 2, b / 2);
    if (cut < 0.5) return `L${f(x)} ${f(y)}`;
    return `L${f(x + ((ax - x) / a) * cut)} ${f(y + ((ay - y) / a) * cut)}L${f(x + ((bx - x) / b) * cut)} ${f(y + ((by - y) / b) * cut)}`;
  });
  const [from, to] = [points[0], points[points.length - 1]];
  return `M${f(from[0])} ${f(from[1])}${corners.join("")}L${f(to[0])} ${f(to[1])}`;
}

function handPath(points) {
  const pts = points.filter((q, i) => i === 0 || Math.hypot(q[0] - points[i - 1][0], q[1] - points[i - 1][1]) > 0.5);
  const f = (n) => +n.toFixed(1);
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  let from = pts[0];
  for (let i = 1; i < pts.length; i++) {
    const [x, y] = pts[i];
    const last = i === pts.length - 1;
    const [px, py] = from;
    const len = Math.hypot(x - px, y - py);
    const cut = last ? 0 : Math.min(12, len / 2, Math.hypot(pts[i + 1][0] - x, pts[i + 1][1] - y) / 2);
    const [ex, ey] = [x - ((x - px) / len) * cut, y - ((y - py) / len) * cut];
    const bend = Math.min(3, len / 28) * (Math.round(px + py * 3 + i) % 2 ? 1 : -1);
    const [nx, ny] = [-(y - py) / len, (x - px) / len];
    d += `C${f(px + (ex - px) * 0.35 + nx * bend)} ${f(py + (ey - py) * 0.35 + ny * bend)} ${f(px + (ex - px) * 0.7 - nx * bend * 0.8)} ${f(py + (ey - py) * 0.7 - ny * bend * 0.8)} ${f(ex)} ${f(ey)}`;
    if (last) break;
    const [qx, qy] = pts[i + 1];
    const next = Math.hypot(qx - x, qy - y);
    from = [x + ((qx - x) / next) * cut, y + ((qy - y) / next) * cut];
    d += `Q${f(x)} ${f(y)} ${f(from[0])} ${f(from[1])}`;
  }
  return d;
}

const piecesOf = (points) => points.slice(1).map(([x2, y2], i) => {
  const [x1, y1] = points[i];
  return { x: Math.min(x1, x2), y: Math.min(y1, y2), w: Math.abs(x2 - x1), h: Math.abs(y2 - y1) };
});
return { handLine, handOutline, roundedPath, bevelledPath, handPath, piecesOf };
})();

const dsgModule9 = (() => {
const f = (n) => +n.toFixed(1);
const rect = (x, y, w, h, fill, more = "") => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${fill}"${more}/>`;

const rivets = ({ x, y, w, h }, inset, size, fill) => [[x + inset, y + inset], [x + w - inset, y + inset], [x + inset, y + h - inset], [x + w - inset, y + h - inset]]
  .map(([cx, cy]) => `<circle cx="${f(cx)}" cy="${f(cy)}" r="${size}" fill="${fill}"/>`).join("");

function enamelRim({ x, y, w, h }, line, hasRivets = true) {
  return rect(x + 4.5, y + 4.5, w - 9, h - 9, "none", ` stroke="${line}" stroke-width="1.1"`) + (hasRivets ? rivets({ x, y, w, h }, 9.5, 1.3, line) : "");
}

function nameplateRim({ x, y, w, h }, ink) {
  return rect(x + 4, y + 4, w - 8, h - 8, "none", ` stroke="${ink}" stroke-width="2.4"`) + rivets({ x, y, w, h }, 11, 1.5, ink);
}

function stationBand({ x, y, w }, thick, strip, spot) {
  const [end, middle] = [x + w, y + thick / 2];
  return `<path d="M${f(x)} ${f(y)}H${f(end - thick * 0.9)}L${f(end)} ${f(middle)}L${f(end - thick * 0.9)} ${f(y + thick)}H${f(x)}Z" fill="${strip}"/>${rect(x + w / 2 - thick / 2, y, thick, thick, spot)}`;
}

function balcony({ x, y, w, h }, rail, { stone, moulding, iron }) {
  const top = y + h - rail;
  const step = (w + 4) / Math.round((w + 4) / 5);
  const bars = Array.from({ length: Math.round((w + 4) / step) + 1 }, (_, i) => `M${f(x - 2 + i * step)} ${f(top)}v${rail}`).join("");
  return rect(x - 4, y - 1.4, w + 8, 3.2, stone, ` stroke="${moulding}" stroke-width="0.8"`) + rect(x - 1, y + 2.2, w + 2, 1.6, moulding, ' fill-opacity="0.4"')
    + `<path d="${bars}" stroke="${iron}" stroke-width="0.9"/>`
    + rect(x - 4, top - 0.8, w + 8, 1.7, iron) + rect(x - 2, top + rail * 0.38, w + 4, 0.8, iron) + rect(x - 4, y + h - 1, w + 8, 1.7, iron);
}

function railing({ x, y, w }, iron) {
  const count = Math.max(4, Math.round(w / 13));
  const spears = Array.from({ length: count + 1 }, (_, i) => {
    const at = x + (w * i) / count;
    return `M${f(at)} ${f(y)}v-3.4l-1.9 -1.8l1.9 -4.2l1.9 4.2l-1.9 1.8`;
  });
  return `<path d="${spears.join("")}" fill="${iron}" stroke="${iron}" stroke-width="0.8" stroke-linejoin="round"/>`;
}

function tactileStrip(W, H, thick, tile, ink) {
  const count = Math.max(1, Math.round(W / thick));
  const step = W / count;
  const y = H - thick;
  const dots = [];
  for (let i = 0; i < count; i++) for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) dots.push(`M${f(i * step + step * (0.24 + a * 0.26))} ${f(y + thick * (0.24 + b * 0.26))}h0`);
  const joints = Array.from({ length: count - 1 }, (_, i) => `M${f((i + 1) * step)} ${y}v${thick}`).join("");
  return rect(0, y, W, thick, tile) + `<path d="${joints}" stroke="${ink}" stroke-opacity="0.25" stroke-width="0.8"/><path d="${dots.join("")}" stroke="${ink}" stroke-opacity="0.28" stroke-width="3.6" stroke-linecap="round"/>`;
}

function hat({ x, y, lean }, felt, wall, trim) {
  return `<g transform="translate(${f(x)} ${f(y)}) rotate(${lean})" style="pointer-events:none">`
    + `<path d="${felt.shape}" fill="${wall}" stroke="${wall}" stroke-width="4" stroke-linejoin="round"/><path d="${felt.shape}" fill="${felt.ink}" stroke="${felt.ink}" stroke-width="0.8" stroke-linejoin="round"/>`
    + `${trim}</g>`;
}

function bowlerHat(place, ink, band, wall) {
  const crown = "M-10.4 -2.6V-6.4C-10.4 -11.6 -6.4 -14 0 -14S10.4 -11.6 10.4 -6.4V-2.6Z";
  const brim = "M-16.6 -5C-14.8 -0.4 -9 -0.6 0 -0.6S14.8 -0.4 16.6 -5C12.6 -2.9 9 -3.4 0 -3.4S-12.6 -2.9 -16.6 -5Z";
  return hat(place, { shape: `${crown}${brim}`, ink }, wall, `<path d="M-10.4 -5.2H10.4" stroke="${band}" stroke-width="1.1"/>`);
}

function flowerHat(place, ink, band, bloom, wall) {
  const crown = "M-9 -4.4C-9.2 -8 -9 -11 -8 -13C-6.8 -15.6 -3.6 -16.4 0 -16.4S6.8 -15.6 8 -13C9 -11 9.2 -8 9 -4.4Z";
  const brim = "M-17.4 -7.6C-15.6 -5 -9.6 -4.6 0 -4.6S13 -4.2 18.4 0.8C13.4 0 8 -0.4 0 -0.4S-15.4 -0.6 -17.4 -7.6Z";
  const flower = (cx, cy, size) => [0, 72, 144, 216, 288].map((a) => (a * Math.PI) / 180)
    .map((a) => `<circle cx="${f(cx + size * Math.cos(a))}" cy="${f(cy + size * Math.sin(a))}" r="${f(size * 0.86)}" fill="${bloom}"/>`).join("")
    + `<circle cx="${cx}" cy="${cy}" r="${f(size * 0.6)}" fill="${ink}"/>`;
  return hat(place, { shape: `${crown}${brim}`, ink }, wall, `<path d="M-9 -6.4C-4 -5.8 4 -5.8 9 -6.4" fill="none" stroke="${band}" stroke-width="1.5"/>${flower(-7.2, -8, 2.1)}${flower(-3, -6.2, 1.5)}`);
}

const petal = (turn, fill) => `<path transform="rotate(${turn})" d="M0 -1.2C-4.6 -3.6 -4.8 -8 -1.9 -10L0 -8.3L1.9 -10C4.8 -8 4.6 -3.6 0 -1.2Z" fill="${fill}"/>`;

function punchedTicket({ x, y }, { paper, ink, band, wall }) {
  const card = "M-16 -17.5H4.4V-13.6L7 -15.4L9.6 -13.6V-17.5H16V-0.5H-16Z";
  return `<g transform="translate(${f(x)} ${f(y)}) rotate(-22)" style="pointer-events:none">`
    + `<path d="${card}" fill="${wall}" stroke="${wall}" stroke-width="4" stroke-linejoin="round"/><path d="${card}" fill="${paper}" stroke="${ink}" stroke-width="1.3" stroke-linejoin="round"/>`
    + `<path d="M-15.3 -2.9H15.3" stroke="${band}" stroke-width="3.4"/><path d="M-9 -9.2H4" stroke="${ink}" stroke-width="1.8"/><path d="M3 -12L8 -9.2L3 -6.4Z" fill="${ink}"/></g>`;
}

function cherryStamp({ x, y }, { red, paper, wall }) {
  return `<g transform="translate(${f(x + 2.2)} ${f(y - 8.7)}) rotate(6)" style="pointer-events:none"><circle r="15.5" fill="${wall}"/><circle r="13" fill="${paper}" stroke="${red}" stroke-width="1.7"/>`
    + `${[0, 72, 144, 216, 288].map((turn) => petal(turn, red)).join("")}<circle r="1.7" fill="${paper}"/></g>`;
}

function glassArches({ x, y, w }, { glass, shine, bar, rim }) {
  const [inset, bay, rise] = [10, 34, 9.5];
  const span = w - inset * 2;
  const count = Math.max(3, 2 * Math.round((span / bay - 1) / 2) + 1);
  const half = span / count / 2;
  const radius = (half * half + rise * rise) / (2 * rise);
  const topAt = (share) => f(y - rise + radius - Math.sqrt(radius * radius - (share * half) ** 2));
  const curve = (cx, from, to) => `${f(cx + from * half)} ${topAt(from)}A${f(radius)} ${f(radius)} 0 0 1 ${f(cx + to * half)} ${topAt(to)}`;
  const each = (draw) => Array.from({ length: count }, (_, i) => draw(x + inset + (2 * i + 1) * half)).join("");
  return `<g style="pointer-events:none"><path d="${each((cx) => `M${curve(cx, -1, 1)}Z`)}" fill="${glass}" fill-opacity="0.75"/>`
    + `<path d="${each((cx) => `M${f(cx - 0.7 * half)} ${f(y)}L${curve(cx, -0.7, -0.38)}V${f(y)}Z`)}" fill="#ffffff" fill-opacity="${shine}"/>`
    + `<path d="${each((cx) => [-0.55, 0, 0.55].map((share) => `M${f(cx)} ${f(y)}L${f(cx + share * half)} ${topAt(share)}`).join(""))}" stroke="${bar}" stroke-width="0.7"/>`
    + `<path d="${each((cx) => `M${curve(cx, -1, 1)}`)}" fill="none" stroke="${rim}" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></g>`;
}

const BUS = { w: 34, h: 22.5 };
function doubleDecker({ x, y }, { body, ink, glass, hub }) {
  const pane = (dx, dy, h) => `M${f(x + dx)} ${f(y + dy)}h4.8v${h}h-4.8z`;
  const row = (count, dy, h) => Array.from({ length: count }, (_, i) => pane(2.6 + i * 6, dy, h)).join("");
  const wheels = (radius, fill) => [8, 22].map((dx) => `<circle cx="${f(x + dx)}" cy="${f(y + BUS.h - 3.4)}" r="${radius}" fill="${fill}"/>`).join("");
  return `<g style="pointer-events:none"><rect x="${f(x)}" y="${f(y)}" width="${BUS.w}" height="19.5" rx="2.6" fill="${body}" stroke="${ink}" stroke-width="1.3"/>`
    + `<path d="${row(5, 2.8, 4.6)}${row(4, 10, 4.2)}${pane(26.6, 10, 8)}" fill="${glass}"/>${wheels(3.4, ink)}${wheels(1.2, hub)}</g>`;
}

const TRAIN = { w: 40, h: 18.5 };
function railCar({ x, y }, { body, ink, glass, band }) {
  const doors = [7.6, 23.4];
  const pane = (dx, w) => `M${dx} 3.8h${w}v4.8h${-w}z`;
  return `<g transform="translate(${f(x)} ${f(y)})" style="pointer-events:none"><path d="M2 0.8H35.4Q39 0.8 39.2 5V15.2H0.8V2Q0.8 0.8 2 0.8Z" fill="${body}" stroke="${ink}" stroke-width="1.3" stroke-linejoin="round"/>`
    + `<path d="M1.4 11.6H38.6" stroke="${band}" stroke-width="2.6"/><path d="${pane(2.6, 3.6)}${pane(14.8, 7)}M31.4 3.8H34.8Q37 3.8 37.2 6V8.6H31.4Z" fill="${glass}"/>`
    + `<path d="${doors.map((dx) => `M${dx} 3.4h5.6v11.6h-5.6zM${f(dx + 2.8)} 3.4v11.6`).join("")}" fill="${body}" stroke="${ink}" stroke-width="0.7"/><path d="${doors.flatMap((dx) => [dx + 0.9, dx + 3.5]).map((dx) => `M${f(dx)} 4.8h1.2v3.6h-1.2z`).join("")}" fill="${glass}"/>`
    + `${[7.5, 13, 27, 32.5].map((cx) => `<circle cx="${cx}" cy="16.3" r="2" fill="${ink}"/>`).join("")}</g>`;
}

const TAXI = { w: 40, h: 17.5 };
function taxi({ x, y }, { body, ink, glass, hub }) {
  const squares = Array.from({ length: 13 }, (_, i) => `M${f(1.6 + i * 2.8)} ${i % 2 ? 9.6 : 8.2}h2.8v1.4h-2.8z`).join("");
  return `<g transform="translate(${f(x)} ${f(y)})" style="pointer-events:none"><path d="M17 0.6H23V3H17Z" fill="${hub}" stroke="${ink}" stroke-width="0.8"/>`
    + `<path d="M0.8 13.6V9.4Q0.8 7.6 3 7.4L8.6 7L12 3.6Q12.8 2.8 14 2.8H26Q27.2 2.8 28 3.6L31.4 7L36.4 7.8Q39.2 8.4 39.2 10.6V13.6Z" fill="${body}" stroke="${ink}" stroke-width="1.2" stroke-linejoin="round"/>`
    + `<path d="M10.8 7L13.2 4.4H18.9V7ZM20.5 4.4H26L28.8 7H20.5Z" fill="${glass}"/><path d="${squares}" fill="${ink}"/>`
    + `${[9.4, 30.6].map((cx) => `<circle cx="${cx}" cy="13.8" r="3.2" fill="${ink}"/><circle cx="${cx}" cy="13.8" r="1.2" fill="${hub}"/>`).join("")}</g>`;
}

const TRAM = { w: 30, h: 26 };
function doubleDeckTram({ x, y }, { body, ink, glass, band }) {
  const panes = (dy) => [3, 8.4, 13.8, 19.2].map((dx) => `M${dx} ${dy}h4v4.6h-4z`).join("");
  return `<g transform="translate(${f(x)} ${f(y)})" style="pointer-events:none"><path d="M15 3.4L20.5 0.6" stroke="${ink}" stroke-width="1"/>`
    + `<path d="M2 3.4H26.4Q28 3.4 28 5.2V22.4H1.4V4.4Q1.4 3.4 2 3.4Z" fill="${body}" stroke="${ink}" stroke-width="1.2" stroke-linejoin="round"/><path d="M1.6 12.4H27.8" stroke="${band}" stroke-width="1.8"/>`
    + `<path d="${panes(5.8)}${panes(14.6)}M24.2 5.8H26.4V10.4H24.2ZM24.2 14.6H26.4V21.4H24.2Z" fill="${glass}"/><path d="M4 23.4H25.4" stroke="${ink}" stroke-width="2"/>`
    + `${[9, 20.4].map((cx) => `<circle cx="${cx}" cy="23.6" r="2.2" fill="${ink}"/>`).join("")}</g>`;
}

const FERRY = { w: 44, h: 19 };
function ferry({ x, y }, { hull, cabin, ink, glass, sea }) {
  const panes = (from, count, dy) => Array.from({ length: count }, (_, i) => `M${f(from + i * 4.4)} ${dy}h2.8v2.4h-2.8z`).join("");
  return `<g transform="translate(${f(x)} ${f(y)})" style="pointer-events:none"><path d="M20 0.8H25V4.4H20Z" fill="${hull}" stroke="${ink}" stroke-width="0.9"/><path d="M11 4.2H33V7.8H37.4V12H6.6V7.8H11Z" fill="${cabin}" stroke="${ink}" stroke-width="1" stroke-linejoin="round"/>`
    + `<path d="${panes(12.8, 5, 5)}${panes(8.8, 6, 8.7)}" fill="${glass}"/><path d="M1.4 11.6H42.6L39.4 17H4.6Z" fill="${hull}" stroke="${ink}" stroke-width="1.1" stroke-linejoin="round"/>`
    + `<path d="M0.6 17.8q2.7 -2.4 5.4 0t5.4 0t5.4 0t5.4 0t5.4 0t5.4 0t5.4 0t5.4 0" fill="none" stroke="${sea}" stroke-width="1.5"/></g>`;
}

const TEA = { w: 19, h: 29 };
function bubbleTea({ x, y }, { tea, milk, pearl, ink, straw, glass }) {
  const pearls = [[6.6, 25], [9.6, 25.4], [12.4, 24.9], [5.9, 22.3], [8.8, 22.7], [11.7, 22.2], [13.4, 22.6]].map(([cx, cy]) => `M${cx} ${cy}h0`).join("");
  return `<g transform="translate(${f(x)} ${f(y)})" style="pointer-events:none"><path d="M9.2 9L12.4 0.8" stroke="${ink}" stroke-width="3.6" stroke-linecap="round"/><path d="M9.2 9L12.4 0.8" stroke="${straw}" stroke-width="1.9" stroke-linecap="round"/>`
    + `<path d="M1.8 9.6H17.2L15 27.6Q14.9 28.4 14 28.4H5Q4.1 28.4 4 27.6Z" fill="${tea}"/><path d="M2.4 13.6L1.9 9.6H17.1L16.6 13.6Q12 15.8 9.5 13.8T2.4 13.6Z" fill="${milk}"/><path d="${pearls}" stroke="${pearl}" stroke-width="2.9" stroke-linecap="round"/>`
    + `<path d="M1.8 9.6H17.2L15 27.6Q14.9 28.4 14 28.4H5Q4.1 28.4 4 27.6Z" fill="none" stroke="${ink}" stroke-width="1.2" stroke-linejoin="round"/><path d="M0.8 7.4H18.2V9.8H0.8Z" fill="${glass}" stroke="${ink}" stroke-width="1" stroke-linejoin="round"/></g>`;
}

const BIKE = { w: 36, h: 24 };
function shareBike({ x, y }, { body, ink, tyre }) {
  const frame = "M8 16.6L13.6 7.4M13 10.6Q17 16.8 20 16.4Q23.4 15.6 25.6 5.4L28.4 16.6M8 16.6L19.4 16.6";
  const guards = "M2 14.4A6.6 6.6 0 0 1 13.4 13.2M22.9 13.4A6.6 6.6 0 0 1 32.6 11.8";
  return `<g transform="translate(${f(x)} ${f(y)})" fill="none" stroke-linecap="round" stroke-linejoin="round" style="pointer-events:none">`
    + `<path d="M8 11.4a5.4 5.4 0 1 0 0.01 0ZM28.4 11.4a5.4 5.4 0 1 0 0.01 0Z" stroke="${tyre}" stroke-width="1.7"/><path d="M8 12.6V21M3.8 16.8H12.2M28.4 12.6V21M24.2 16.8H32.6" stroke="${tyre}" stroke-opacity="0.5" stroke-width="0.6"/>`
    + `<path d="${frame}${guards}" stroke="${ink}" stroke-width="3.6"/><path d="${frame}${guards}" stroke="${body}" stroke-width="2.1"/>`
    + `<path d="M10.4 6.2H16.6" stroke="${tyre}" stroke-width="2.6"/><path d="M25.8 5.6L24.8 2.6L21.8 2.2" stroke="${tyre}" stroke-width="1.6"/>`
    + `<path d="M27.2 3.6H34.6L33.4 9.2H28.4Z" fill="${body}" stroke="${ink}" stroke-width="0.9"/><path d="M29.7 4.2L30 8.6M32.1 4.2L31.8 8.6" stroke="${ink}" stroke-width="0.7"/><circle cx="19.6" cy="16.6" r="1.9" fill="${tyre}"/></g>`;
}

const STEAMER = { w: 30.4, h: 20.8 };
function soupDumplings({ x, y }, { cane, dark, dough, ink, steam }) {
  const bun = (cx, top) => `<path d="M${cx - 6.2} 16.4Q${cx - 6.6} ${top + 3.6} ${cx - 1} ${top + 1.2}Q${cx} ${top - 0.6} ${cx + 1} ${top + 1.2}Q${cx + 6.6} ${top + 3.6} ${cx + 6.2} 16.4Z" fill="${dough}" stroke="${ink}" stroke-width="0.9" stroke-linejoin="round"/><path d="M${cx - 0.9} ${top + 1.6}Q${cx - 3.6} ${top + 3} ${cx - 3.8} ${top + 5.6}M${cx} ${top + 1.6}V${top + 5.4}M${cx + 0.9} ${top + 1.6}Q${cx + 3.6} ${top + 3} ${cx + 3.8} ${top + 5.6}" fill="none" stroke="${dark}" stroke-width="0.7" stroke-linecap="round"/>`;
  const slats = Array.from({ length: 8 }, (_, i) => `M${f(5.4 + i * 3.9)} 17.6V23`).join("");
  return `<g transform="translate(${f(x)} ${f(y)}) scale(0.8)" style="pointer-events:none"><path d="M12.4 5.2q-1.8 -1.4 0 -2.6t0 -2M25.6 5.2q-1.8 -1.4 0 -2.6t0 -2" fill="none" stroke="${steam}" stroke-opacity="0.6" stroke-width="1.1" stroke-linecap="round"/>`
    + `${bun(9.4, 7.6)}${bun(28.6, 7.6)}${bun(19, 6.2)}<path d="M1.4 14.8H36.6V24Q36.6 25.4 35 25.4H3Q1.4 25.4 1.4 24Z" fill="${cane}" stroke="${ink}" stroke-width="1.1" stroke-linejoin="round"/><path d="${slats}" stroke="${dark}" stroke-opacity="0.6" stroke-width="0.7"/><path d="M1.8 17.2H36.2M1.8 23.2H36.2" stroke="${dark}" stroke-width="0.9"/></g>`;
}
return { f, rect, rivets, enamelRim, nameplateRim, stationBand, balcony, railing, tactileStrip, bowlerHat, flowerHat, punchedTicket, cherryStamp, glassArches, BUS, doubleDecker, TRAIN, railCar, TAXI, taxi, TRAM, doubleDeckTram, FERRY, ferry, TEA, bubbleTea, BIKE, shareBike, STEAMER, soupDumplings };
})();

const dsgModule10 = (() => {
const { blendHex } = dsgModule6;
const { f, rect } = dsgModule9;

const evenly = (length, size) => {
  const count = Math.max(1, Math.round(length / size));
  return Array.from({ length: count }, (_, i) => ({ at: (length * i) / count, size: length / count, i }));
};
const CORNERS = { zone: 10, market: 10, garden: 10, bridge: 2 };

const plain = ({ x, y, w, h }, look, more) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" ${more} ${look}/>`;
const lines = (d, color, width, more = "") => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}"${more}/>`;

function mosaic(r, box, look) {
  const { x, y, w } = box;
  const bits = evenly(w, 5);
  const row = (dy, colours) => colours.map((color, turn) => `<path d="${bits.filter(({ i }) => i % colours.length === turn).map(({ at, size }) => `M${f(x + at + 0.5)} ${f(y + dy)}h${f(size - 1)}v3.4h${f(1 - size)}z`).join("")}" fill="${color}"/>`).join("");
  const soft = blendHex(r.wallColor, r.inkColor, 0.42);
  return plain(box, look, `stroke="${r.glassBorderColor}" stroke-width="1"`) + rect(x, y - 9, w, 9, r.wallColor) + row(-8.6, [r.linkColor, soft]) + row(-4.2, [soft, r.trimColor]);
}

function garden(r, box, look) {
  const { x, y, w, h } = box;
  const hedge = (size, tall, from) => {
    const bushes = evenly(w - 20, size).map((one) => `a${f(one.size / 2)} ${tall} 0 0 1 ${f(one.size)} 0`).join("");
    return `M${f(x + 10)} ${f(y + h)}a10 10 0 0 1 -10 -10v${f(-from)}h10${bushes}h10v${f(from)}a10 10 0 0 1 -10 10Z`;
  };
  const [back, front] = [0.34, 0.62].map((share) => blendHex(r.glassColor, r.glassBorderColor, share));
  return plain(box, look, `rx="${CORNERS.garden}" stroke="${r.wallColor}" stroke-width="2.5"`) + `<path d="${hedge(22, 5, 0)}" fill="${back}"/><path d="${hedge(14, 3.6, -5)}" fill="${front}"/>`;
}

function stoneGate(r, box, look) {
  const { x, y, w, h } = box;
  const [line, middle] = [r.glassBorderColor, x + w / 2];
  const rays = [-60, -30, 0, 30, 60].map((turn) => (turn * Math.PI) / 180).map((turn) => `M${f(middle + 5 * Math.sin(turn))} ${f(y - 5 * Math.cos(turn) * 0.62)}L${f(middle + 20 * Math.sin(turn))} ${f(y - 9 * Math.cos(turn))}`).join("");
  return plain(box, look, `stroke="${line}" stroke-width="1.4"`) + lines(`M${f(x + 3.5)} ${f(y + h)}V${f(y + 3.5)}H${f(x + w - 3.5)}V${f(y + h)}`, line, 0.7)
    + `<path d="M${f(middle - 24)} ${f(y)}A28 16 0 0 1 ${f(middle + 24)} ${f(y)}Z" fill="${blendHex(r.wallColor, r.glassColor, r.glassOpacity)}" stroke="${line}" stroke-width="1.2"/>${lines(rays, line, 0.8)}`
    + rect(x - 3, y - 1.6, w + 6, 3.2, line);
}

function scaffold(r, box, look) {
  const { x, y, w, h } = box;
  const [cane, joint] = [r.glassBorderColor, blendHex(r.glassBorderColor, "#000000", 0.45)];
  const across = [y, y + h].map((at) => `M${f(x - 8)} ${f(at)}H${f(x + w + 8)}`).join("");
  const down = [x, x + w].map((at) => `M${f(at)} ${f(y - 8)}V${f(y + h + 5)}`).join("");
  const knots = [y, y + h].flatMap((at) => evenly(w, 34).slice(1).map((one) => `M${f(x + one.at)} ${f(at - 2)}v4`)).join("") + [x, x + w].flatMap((at) => evenly(h, 34).slice(1).map((one) => `M${f(at - 2)} ${f(y + one.at)}h4`)).join("");
  const ties = [x, x + w].flatMap((cx) => [y, y + h].map((cy) => `M${f(cx - 3)} ${f(cy - 3)}l6 6m0 -6l-6 6`)).join("");
  return plain(box, look, "") + lines(down, cane, 3.4, ' stroke-linecap="round"') + lines(across, cane, 3.4, ' stroke-linecap="round"') + lines(knots, joint, 1.1) + lines(ties, r.inkColor, 1.3);
}

function palaceWall(r, box, look) {
  const { x, y, w } = box;
  const tiles = evenly(w + 8, 7).map(({ size }) => `a${f(size / 2)} 2.6 0 0 1 ${f(-size)} 0`).join("");
  return plain(box, look, `stroke="${r.glassBorderColor}" stroke-width="1.2"`) + rect(x - 0.6, y - 5, w + 1.2, 6, r.glassBorderColor)
    + `<path d="M${f(x - 1)} ${f(y - 9.6)}H${f(x + w + 1)}L${f(x + w + 4)} ${f(y - 5.6)}${tiles}Z" fill="${r.trimColor}" stroke="${r.inkColor}" stroke-width="0.7" stroke-linejoin="round"/>`;
}

function rug(r, box, look) {
  const { x, y, w, h } = box;
  const line = r.glassBorderColor;
  const fringe = evenly(h - 4, 5).map(({ at, size }) => `M${f(x)} ${f(y + 2 + at + size / 2)}h-5M${f(x + w)} ${f(y + 2 + at + size / 2)}h5`).join("");
  const peaks = evenly(w - 8, 12);
  const row = (tall, wanted) => peaks.filter(({ i }) => i % 2 === wanted).map(({ at, size }) => `M${f(x + 4 + at)} ${f(y + h - 2.6)}l${f(size / 2)} ${-tall}l${f(size / 2)} ${tall}z`).join("");
  return lines(fringe, line, 1.1) + plain(box, look, `stroke="${line}" stroke-width="1.6"`)
    + `<path d="${row(6.4, 0)}" fill="${line}"/><path d="${row(6.4, 1)}" fill="${r.trimColor}"/>` + lines(`M${f(x + 4)} ${f(y + h - 2.6)}H${f(x + w - 4)}`, line, 0.8);
}

function harbourBridge(r, box, look) {
  const { x, y, w } = box;
  const [line, from, to] = [r.glassBorderColor, x + 12, x + w - 12];
  const span = to - from;
  const topAt = (share, rise) => y - 1 - rise * 4 * share * (1 - share);
  const arch = (rise) => `M${f(from)} ${f(y - 1)}Q${f(from + span / 2)} ${f(y - 1 - rise * 2)} ${f(to)} ${f(y - 1)}`;
  const bays = evenly(span, 13);
  const web = bays.map(({ i }) => {
    const [a, b] = [i / bays.length, (i + 1) / bays.length];
    const flip = i < bays.length / 2;
    return `M${f(from + span * a)} ${f(topAt(a, flip ? 5.6 : 9))}L${f(from + span * b)} ${f(topAt(b, flip ? 9 : 5.6))}`;
  }).join("");
  const hangers = bays.slice(1).map(({ at, i }) => `M${f(from + at)} ${f(topAt(i / bays.length, 5.6))}V${f(y)}`).join("");
  const pylons = [x + 4, x + w - 12].map((at) => rect(at, y - 7, 8, 8, blendHex(r.wallColor, line, 0.45))).join("");
  return plain(box, look, `rx="${CORNERS.bridge}" stroke="${r.wallColor}" stroke-width="2.5"`) + pylons + lines(arch(9), line, 1.3) + lines(arch(5.6), line, 0.9) + lines(web, line, 0.6) + lines(hangers, line, 0.6) + rect(x, y - 1, w, 2.4, line);
}

function arcade(r, box, look) {
  const { x, y, w, h } = box;
  const [brick, joint] = [r.glassBorderColor, blendHex(r.glassBorderColor, r.wallColor, 0.5)];
  const bays = evenly(w - 4, 27);
  const arches = bays.map(({ at, size }) => `M${f(x + 4 + at)} ${f(y + 1)}V${f(y - 1)}A${f((size - 4) / 2)} 6.2 0 0 1 ${f(x + at + size)} ${f(y - 1)}V${f(y + 1)}Z`).join("");
  const keys = bays.map(({ at, size }) => `M${f(x + 2 + at + size / 2 - 1.5)} ${f(y - 9)}h3l-0.7 3h-1.6z`).join("");
  const courses = [x - 2, x + w - 2].flatMap((left) => evenly(h, 5).slice(1).map(({ at }) => `M${f(left)} ${f(y + at)}h4`)).join("");
  return plain(box, look, "") + rect(x - 2, y - 9, w + 4, 10, brick) + `<path d="${arches}" fill="${blendHex(r.wallColor, r.glassColor, r.glassOpacity)}"/><path d="${keys}" fill="${blendHex(r.glassBorderColor, "#ffffff", 0.7)}"/>`
    + rect(x - 2, y, 4, h, brick) + rect(x + w - 2, y, 4, h, brick) + lines(courses, joint, 0.8) + rect(x - 4, y + h - 1, w + 8, 2.4, brick);
}
return { CORNERS, mosaic, garden, stoneGate, scaffold, palaceWall, rug, harbourBridge, arcade };
})();

const dsgModule11 = (() => {
const times = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join("");
const disc = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 1 ${r * 2} 0a${r} ${r} 0 1 1 ${-r * 2} 0z`;
const box = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}z`;
const grid = (x, y, columns, rows, [w, h], [dx, dy]) => times(columns * rows, (i) => box(x + (i % columns) * dx, y + Math.floor(i / columns) * dy, w, h));
const aroundWheel = (x, y, r, count, draw) => times(count, (i) => {
  const angle = (i * 2 * Math.PI) / count;
  return draw(+(x + r * Math.cos(angle)).toFixed(1), +(y + r * Math.sin(angle)).toFixed(1));
});
const wheel = (x, y, r, spokes) => ({
  line: disc(x, y, r) + disc(x, y, r - 3) + aroundWheel(x, y, r - 3, spokes, (ex, ey) => `M${x} ${y}L${ex} ${ey}`) + `M${x - r * 0.38} 0L${x} ${y}L${x + r * 0.38} 0`,
  main: disc(x, y, 3) + aroundWheel(x, y, r + 0.6, spokes * 2, (ex, ey) => disc(ex, ey, 1.9)),
});
const eaves = (x, y, half, rise) => `M${x - half} ${y - 2}Q${x - half * 0.6} ${y - 2} ${x - half * 0.5} ${y - rise}H${x + half * 0.5}Q${x + half * 0.6} ${y - 2} ${x + half} ${y - 2}L${x + half * 0.9} ${y}H${x - half * 0.9}z`;

const london = {
  row: { width: 190, height: 18, path: "h10l8 -8 8 8h12v-7h20v-5h4v5h10v9h14l7 -7 7 7v-4h22v-6h16v9h8l9 -9 9 9h14v-5h12v4z" },
  landmarks: [
    { width: 36, main: "M3 0L16 -110L18 -116L19.5 -108L33 0z", seam: "M18 -98L14 0M18.6 -84L24 0" },
    {
      width: 128,
      main: "M0 0v-24h9V0zM119 0v-24h9V0zM0 -15h128v5H0zM27 0v-8h26V0zM75 0v-8h26V0zM49 -46h30v3H49zM49 -40h30v2H49z"
        + [31, 79].map((x) => `M${x + 1} 0v-50h-1v-3h18v3h-1V0zM${x + 2} -53l7 -22 7 22zM${x} -53l2 -11 2 11zM${x + 14} -53l2 -11 2 11z`).join(""),
      line: "M9 -21Q23 -23 31 -46M119 -21Q105 -23 97 -46M15 -23v8M21 -28v13M26 -35v20M113 -23v8M107 -28v13M102 -35v20",
      gap: "M37 -15v-8a3 3 0 0 1 6 0v8zM85 -15v-8a3 3 0 0 1 6 0v8zM37.5 -34h5v7h-5zM85.5 -34h5v7h-5z",
    },
    {
      width: 34,
      accent: "M0 -3v-19a3 3 0 0 1 3 -3h28a3 3 0 0 1 3 3v19z",
      gap: grid(3, -21.5, 4, 2, [5.6, 5], [7.2, 9]),
      main: disc(8, -3, 3.2) + disc(26, -3, 3.2),
    },
    {
      width: 118,
      main: `M4 0v-56H2v-19h20v19h-2v32h78v-28h18V0zM4 -75v-5h16v5zM3 -80L12 -106L21 -80zM11.4 -104v-9h1.2v9zM52 -24l6 -28 6 28z${times(7, (i) => `M${25 + i * 10.5} -24l1.8 -8 1.8 8z`)}M98 -52l1.8 -9 1.8 9zM112.4 -52l1.8 -9 1.8 9z`,
      gap: disc(12, -65.5, 6.4),
      seam: `M8 -4v-48M12 -4v-48M16 -4v-48${times(7, (i) => `M${27 + i * 10.5} -4v-14`)}M103 -6v-40M107 -6v-40M111 -6v-40`,
      line: "M12 -70v4.5l3.2 1.6M107 -52v-17",
      accent: "M107 -69h9v5h-9z",
    },
    { width: 80, ...wheel(40, -43, 38, 10) },
    {
      width: 92,
      main: "M6 0v-26h80V0zM32 -26v-16h28v16zM30 -42h32v-2H30zM31 -44a15 17 0 0 1 30 0zM43 -60v-7h6v7zM43.5 -67l2.5 -9 2.5 9zM8 -26v-13h10v13zM8.5 -39l4.5 -13 4.5 13zM74 -26v-13h10v13zM74.5 -39l4.5 -13 4.5 13z",
      seam: `${times(6, (i) => `M${35 + i * 4.4} -28v-12`)}${times(9, (i) => `M${14 + i * 8} -4v-17`)}M46 -46v-13M39 -46q1 -8 5 -12M53 -46q-1 -8 -5 -12`,
    },
    {
      width: 28,
      main: "M3 0C-2 -26 2 -60 14 -80C26 -60 30 -26 25 0z",
      seam: "M1.5 -12Q16 -28 20 -68M1 -32Q12 -46 16 -76M6 0Q24 -18 25.5 -46M26.5 -12Q12 -28 8 -68M27 -32Q16 -46 12 -76M22 0Q4 -18 2.5 -46",
    },
  ],
};

const newYork = {
  row: { width: 214, height: 26, path: "h12v-14h14v-10h12v20h10v-22h16v30h12v-18h10v-14h12v24h14v-10h12v-16h8v-6h8v26h16v-12h14v18h12v-20h16v10h16v14z" },
  landmarks: [
    {
      width: 34,
      main: `M4 0v-9h26V0zM8 -9v-20h18v20zM6.5 -29v-3h21v3zM12 -32C11 -45 12 -53 14 -58h8C24.5 -52 25 -44 23.5 -32z${disc(18, -62, 3.6)}M13 -54L8.4 -77h2.8L17 -58zM6.8 -77h6l-1.4 -4h-3.2zM21 -56l6 2-3 11-5 -2z`,
      line: "M15.2 -64.5l-4 -3.5M16.5 -65.8l-2 -5M18.3 -66.3v-5.5M20 -65.8l2 -5M21.3 -64.5l4 -3.5",
      accent: "M9.8 -93c-4.5 5 -3.5 11 0 12c3.5 -1 4.5 -7 0 -12z",
    },
    { width: 34, main: "M2 0v-10L7 -96h20l5 86V0zM16.3 -96v-22h1.4v22z", seam: "M2 -10L17 -96L32 -10M9.5 -8L7.5 -90M24.5 -8L26.5 -90" },
    {
      width: 164,
      main: `M0 -19h164v4H0z${[40, 106].map((x) => `M${x} 0v-62h-1v-4h20v4h-1V0z`).join("")}`,
      gap: [40, 106].map((x) => `M${x + 3} -19v-26q2.6 -7 5.2 0v26zM${x + 9.8} -19v-26q2.6 -7 5.2 0v26z`).join(""),
      line: `M0 -22Q30 -26 40 -64M58 -64Q82 -6 106 -64M124 -64Q134 -26 164 -22${[[10, 24], [18, 28], [26, 35], [33, 45], [64, 50], [70, 41], [76, 36.5], [82, 35], [88, 36.5], [94, 41], [100, 50], [131, 45], [138, 35], [146, 28], [154, 24]].map(([x, top]) => `M${x} ${-top}V-19`).join("")}`,
    },
    {
      width: 44,
      main: "M0 0v-30h6v-14h4v-44h4v-6h3v-6h3v-8h4v8h3v6h3v6h4v44h4v14h6V0zM21.3 -108v-10h1.4v10z",
      seam: "M14.5 -4v-82M18.2 -4v-92M22 -4v-98M25.8 -4v-92M29.5 -4v-82M5 -4v-22M39 -4v-22",
    },
    {
      width: 42,
      accent: "M2 -4v-6q0 -2.5 3 -3l6 -1 5 -6h13l6 6 4 1q2 .5 2 3v6z",
      gap: "M14.5 -14l3.5 -4h4v4zM24 -18h4l4 4h-8z",
      main: `${disc(11, -4, 3.6)}${disc(32, -4, 3.6)}M18.5 -20v-3h7v3z${times(6, (i) => box(5 + i * 5, -10 + (i % 2) * 2, 2.5, 2))}`,
    },
    {
      width: 34,
      main: "M0 0v-44h5v-30h24v30h5V0zM5 -74c0 -9 3 -11 5 -15c2.5 -5 5 -9 6.5 -28h1c1.5 19 4 23 6.5 28c2 4 5 6 5 15z",
      seam: "M8 -75a9 11 0 0 1 18 0M10.5 -83a6.5 8 0 0 1 13 0M13 -91a4 6 0 0 1 8 0M12 -4v-66M17 -4v-66M22 -4v-66",
    },
    {
      width: 34,
      main: "M0 0v-40h34V0zM8 -48v-14h18v14zM6.5 -62L17 -70L27.5 -62z",
      line: "M10 -40v-8M24 -40v-8M10 -40l14 -8M24 -40l-14 -8",
      seam: "M8 -52h18M8 -58h18",
      gap: grid(5, -34, 4, 4, [3.5, 4.5], [7, 8]),
    },
  ],
};

const tokyo = {
  distance: { width: 360, shift: -44, path: "M0 0C80 -10 134 -56 164 -96h32C226 -56 280 -10 360 0z", snow: "M164 -96h32q8 11 18 22l-9 -4-8 11-9 -10-9 13-9 -12-9 9-7 -10-14 3q14 -12 24 -22z" },
  row: { width: 200, height: 20, path: "h10v-12h12v6h10v-18h10v-4h6v4h6v20h12v-8h14v-10h10v12h12v8h10v-16h14v-6h10v16h12v-10h14v12h12v-8h12v10h14v4z" },
  landmarks: [
    {
      width: 26,
      main: "M4 0L10.5 -90h5L22 0zM5.5 -70h15l-2.5 8h-10zM7.5 -84h11l-2 5h-7zM12.2 -90v-28h1.6v28z",
      seam: "M7 -10L18 -26M19 -10L8 -26M9 -32L17 -48M17 -32L9 -48",
    },
    {
      width: 52,
      main: "M0 0v-44h10v-28h3v-8h8v8h3v28h4v-28h3v-8h8v8h3v28h10V0z",
      seam: "M13.5 -4v-66M17 -4v-72M20.5 -4v-66M31.5 -4v-66M35 -4v-72M38.5 -4v-66M5 -4v-36M47 -4v-36",
    },
    {
      width: 50,
      main: `${times(5, (i) => eaves(25, -9 - i * 12, 24 - i * 2.6, 6) + box(25 - 12 + i * 1.3, -9 - i * 12, 24 - i * 2.6, 9))}M24.3 -61v-18h1.4v18z${disc(25, -69, 1.8)}`,
      seam: times(5, (i) => `M${15 + i * 1.3} ${-4.5 - i * 12}H${35 - i * 1.3}`),
    },
    {
      width: 50,
      accent: "M0 -43q25 6 50 0l-1 6q-24 4 -48 0zM5 -31h40v4H5zM9 0l2.5 -38h4.5L14 0zM36 0L34 -38h4.5L41 0zM23.5 -37h3v7h-3z",
    },
    {
      width: 60,
      accent: "M3 0C16 -18 24 -50 27.5 -88h5C36 -50 44 -18 57 0h-9C43 -9 37 -13 30 -13S17 -9 12 0zM29.2 -88v-28h1.6v28z",
      light: "M19.5 -46h21v6h-21zM25 -72h10v4H25z",
      seam: "M14 -13L37 -26M46 -13L23 -26M21 -28L38 -38M39 -28L22 -38M24.5 -49L34 -58M35.5 -49L26 -58M26 -60L33 -67M34 -60L27 -67",
    },
    {
      width: 30,
      main: "M3 0C0 -30 6 -66 15 -86C24 -66 30 -30 27 0z",
      seam: "M3 -10Q18 -40 16 -80M27 -10Q12 -40 14 -80M2.5 -30Q12 -50 13 -76M27.5 -30Q18 -50 17 -76M9 0Q22 -20 25.5 -46M21 0Q8 -20 4.5 -46",
    },
    {
      width: 126,
      light: "M0 -3v-13h86c14 0 28 5 38 10c2.5 1.5 2 3 -1 3z",
      main: `M0 -3h123l-3 3H0z${times(10, (i) => box(5 + i * 7.4, -13, 4, 3.4))}M88 -13.5q9 0 16 4H90z`,
      accent: "M0 -7.5h118l3 1.6H0z",
    },
  ],
};

const paris = {
  row: { width: 173, height: 20, path: "l3 -9h7v-6h4v6h17v-6h4v6h6l3 9l3 -11h9v-6h4v6h24l3 11l3 -9h12v-7h5v7h12v-7h4v7h5l3 9l3 -10h8v-6h4v6h22l5 10z" },
  landmarks: [
    {
      width: 58,
      main: "M3 0v-34H1v-4h56v4h-2V0H38v-17a9 9 0 0 0 -18 0V0zM5 -38v-9h48v9zM3.5 -47v-2.5h51v2.5z",
      seam: "M8 -29h8M42 -29h8M8 -8h8v-14H8zM42 -8v-14h8v14zM8 -42.5h42",
    },
    {
      width: 88,
      main: "M0 0l10 -9h68l10 9zM16 -9v-20h56v20zM33 -29v-11h22v11zM33 -40C33 -57 39 -62 44 -70C49 -62 55 -57 55 -40zM42.8 -69v-8h2.4v8zM17 -29v-6h12v6zM17 -35c0 -9 3.5 -12 6 -17c2.5 5 6 8 6 17zM59 -29v-6h12v6zM59 -35c0 -9 3.5 -12 6 -17c2.5 5 6 8 6 17z",
      gap: "M30 -9v-8a3 3 0 0 1 6 0v8zM41 -9v-8a3 3 0 0 1 6 0v8zM52 -9v-8a3 3 0 0 1 6 0v8z",
      seam: "M37 -30v-8M41.6 -30v-8M46.4 -30v-8M51 -30v-8M44 -43v-22M38.5 -43q1 -10 4 -16M49.5 -43q-1 -10 -4 -16",
    },
    {
      width: 68,
      main: "M0 0C15 -12 25 -44 30 -88h8C43 -44 53 -12 68 0H56C52 -14 42 -19 34 -19S16 -14 12 0zM11 -26h46v4H11zM21 -50h26v4H21zM30.5 -93h7v5h-7zM33.2 -93v-24h1.6v24z",
      gap: "M26 -26L30.5 -46h7L42 -26z",
      seam: "M10 -10L24 -21M58 -10L44 -21M20 -28L27 -38M48 -28L41 -38M29 -53L38 -64M39 -53L30 -64M30 -66L37 -78M38 -66L31 -78",
    },
    { width: 64, light: "M0 0L32 -31L64 0z", line: "M0 0L32 -31L64 0M32 -31L16 0M32 -31L48 0M32 -31V0M10.7 -10.3H53.3M21.3 -20.7H42.7M0 0H64" },
    {
      width: 54,
      main: "M0 0v-58h18V0zM36 0v-58h18V0zM18 0v-37h18V0zM25.8 -36L27 -76L28.2 -36z",
      gap: `${disc(27, -26, 5)}M4 -40v-12q2 -4 4 0v12zM10 -40v-12q2 -4 4 0v12zM40 -40v-12q2 -4 4 0v12zM46 -40v-12q2 -4 4 0v12zM6 0v-9q3 -5 6 0v9zM24 0v-9q3 -5 6 0v9zM42 0v-9q3 -5 6 0v9z`,
      seam: "M0 -18h54M0 -36h54",
    },
    {
      width: 52,
      link: "M15 0L19 -32h14L37 0zM18 -32q8 -13 16 0z",
      linkLine: `M26 -37L8 -57M26 -37L44 -57M26 -37L8 -17M26 -37L44 -17${[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, y]) => `M${26 + x * 6.5} ${-37 + y * 7.2}l${x * 3.5} ${-y * 3} ${x * 11.5} ${y * 12.8} ${-x * 3.5} ${y * 3}M${26 + x * 13.8} ${-37 + y * 8.5}l${-x * 3.5} ${y * 3.4}M${26 + x * 17.5} ${-37 + y * 12.6}l${-x * 3.5} ${y * 3.4}`).join("")}`,
      gap: "M23.5 0v-7a2.5 2.5 0 0 1 5 0v7zM23.5 -24h5v6h-5z",
    },
  ],
};

const shophouse = (x) => ({
  face: `M${x + 1} 0v-24h22V0z`,
  roof: `M${x - 0.5} -24l3.5 -7h18l3.5 7z`,
  gap: `${times(3, (i) => `M${x + 4 + i * 6} -11v-7a2 2 0 0 1 4 0v7z`)}M${x + 4} 0v-7h5v7zM${x + 15} 0v-7h5v7z`,
});
const shophouses = [0, 24, 48, 72].map(shophouse);
const supertree = (x, height) => ({
  trunk: `M${x - 2} 0C${x - 2} ${-height * 0.6} ${x - 4} ${-height * 0.76} ${x - height * 0.27} ${-height}H${x + height * 0.27}C${x + 4} ${-height * 0.76} ${x + 2} ${-height * 0.6} ${x + 2} 0z`,
  branches: times(7, (i) => `M${x} ${-height * 0.62}L${+(x + (i - 3) * height * 0.13).toFixed(1)} ${+(-height - 5 + Math.abs(i - 3) * 1.4).toFixed(1)}`),
});
const supertrees = [supertree(22, 66), supertree(50, 48), supertree(72, 56)];
const singapore = {
  row: { width: 206, height: 18, path: "h10v-10h12v-14h10v16h12v-8h10v-16h12v20h10v-6h12v-12h10v-8h8v24h14v-10h10v12h14v-14h12v-10h10v18h12v-8h14v16h14v10z" },
  landmarks: [
    { width: 74, ...wheel(37, -41, 36, 9) },
    { width: 92, link: supertrees.map((t) => t.trunk).join(""), linkLine: supertrees.map((t) => t.branches).join("") },
    {
      width: 124,
      main: `${[8, 47, 86].map((x) => `M${x} 0L${x + 5} -62h20L${x + 30} 0H${x + 21}L${x + 15} -34L${x + 9} 0z`).join("")}M0 -72C34 -77 92 -77 124 -71C122 -65 118 -62 112 -62H14C7 -62 2 -66 0 -72z${times(9, (i) => disc(22 + i * 10, -75.6, 1.6))}`,
      seam: [8, 47, 86].map((x) => `M${x + 9} -56h13M${x + 8.5} -48h14M${x + 8} -40h15`).join(""),
    },
    {
      width: 70,
      light: "M27 0C12 -4 2 -14 0 -28C14 -26 26 -16 31 -3zM43 0C58 -4 68 -14 70 -28C56 -26 44 -16 39 -3zM30 0C18 -10 13 -24 15 -36C26 -30 33 -18 34 -2zM40 0C52 -10 57 -24 55 -36C44 -30 37 -18 36 -2zM35 0C26 -14 26 -30 35 -42C44 -30 44 -14 35 0z",
      line: "M27 0C12 -4 2 -14 0 -28C14 -26 26 -16 31 -3zM43 0C58 -4 68 -14 70 -28C56 -26 44 -16 39 -3zM30 0C18 -10 13 -24 15 -36C26 -30 33 -18 34 -2zM40 0C52 -10 57 -24 55 -36C44 -30 37 -18 36 -2zM35 0C26 -14 26 -30 35 -42C44 -30 44 -14 35 0z",
      main: "M22 0v-3h26v3z",
    },
    {
      width: 50,
      main: "M4 0q3 -7 8 -4q4 -6 9 -1q5 -5 9 1l3 4zM11 -4C6 -14 7 -24 12 -30C8 -33 8 -38 11 -41C10 -46 15 -51 20 -50C24 -53 30 -51 32 -47C35 -46 36 -43 35 -41L37 -38L35 -36.5C35 -33 33 -31 30 -31C31 -26 33 -22 32 -15C32 -10 30 -7 28 -4z",
      gap: disc(29, -43.5, 1.2),
      seam: "M12 -25q5 3 9 0t9 0M10.5 -18q5 3 10 0t11 0M10.5 -11q5 3 10 0t11 0M22 -46q-4 4 -2 9t-3 8",
      linkLine: "M37 -36q9 1 11 30M36.5 -35q7 3 7.5 29",
    },
    {
      width: 96,
      accent: shophouses[0].face,
      light: shophouses[1].face,
      link: shophouses[2].face,
      main: shophouses.map((s) => s.roof).join("") + shophouses[3].face,
      gap: [0, 2, 3].map((i) => shophouses[i].gap).join(""),
      accentLine: shophouses[1].gap,
    },
  ],
};

const shanghai = {
  row: { width: 220, height: 18, path: "h12v-12h14v-10h10v14h12v-20h12v-6h8v18h14v8h12v-14h14v-12h10v22h12v-8h12v-14h12v18h14v-6h12v-10h10v22h16v6h14v4z" },
  landmarks: [
    {
      width: 76,
      main: "M0 0v-28h76V0zM24 -28v-7h28v7zM27 -35a11 11 0 0 1 22 0zM36.8 -45v-7h2.4v7zM2 -28v-3h12v3zM62 -28v-3h12v3z",
      seam: `${times(6, (i) => `M${28 + i * 4} -6v-18`)}${times(4, (i) => `M${5 + i * 5} -5v-6M${5 + i * 5} -15v-7M${56 + i * 5} -5v-6M${56 + i * 5} -15v-7`)}`,
    },
    {
      width: 44,
      main: "M0 0v-32h44V0zM13 -32v-27h18v27zM15 -59v-6h14v6zM17.5 -65h9l-4.5 -9z",
      gap: disc(22, -48, 6),
      line: "M22 -52v4l3 1.5",
      seam: `${times(7, (i) => `M${5 + i * 5.7} -5v-8M${5 + i * 5.7} -17v-9`)}M13 -37h18`,
    },
    {
      width: 38,
      main: "M0 0v-36h38V0zM6 -36v-7h26v7z",
      link: "M7 -43L18.3 -70h1.4L31 -43z",
      seam: times(6, (i) => `M${6 + i * 5.2} -5v-10M${6 + i * 5.2} -19v-12`),
    },
    {
      width: 48,
      line: "M8 0L20 -36M40 0L28 -36",
      main: "M17.5 0v-90h2.6V0zM22.7 0v-90h2.6V0zM27.9 0v-90h2.6V0zM22.9 -90v-28h2.2v28z",
      accent: disc(24, -34, 12.5) + disc(24, -74, 8.5) + disc(24, -91, 3.4) + disc(24, -48.5, 2.2) + disc(24, -55, 2.2) + disc(24, -61.5, 2.2) + disc(8.5, -2.5, 2.5) + disc(39.5, -2.5, 2.5),
      seam: "M12.2 -31h23.6M12.5 -36h23M16 -73h16",
    },
    {
      width: 28,
      main: "M0 0v-30h2v-20h2v-16h2v-11h2v-7h2v-5h3v-7h2v7h3v5h2v7h2v11h2v16h2v20h2V0zM13.3 -96v-10h1.4v10z",
      seam: "M2 -30h24M4 -50h20M6 -66h16M8 -77h12M9 -4v-68M14 -4v-80M19 -4v-68",
    },
    { width: 30, main: "M2 0L6.5 -106h17L28 0z", gap: "M10 -101h10l1 12H9z", seam: "M15 -84V0" },
    { width: 32, main: "M3 0C4 -40 6 -80 9 -115q8 -5 14 3C25 -78 28 -40 29 0z", seam: "M5 -30Q17 -60 13 -115M10 0Q26 -50 19 -115M4 -10Q12 -50 10 -112M20 0Q30 -40 23 -108" },
    {
      width: 66,
      main: `${eaves(33, -16, 32, 9)}${eaves(33, -31, 23, 10)}M14 0v-16h38V0zM20 -25v-6h26v6zM31.8 -41v-6h2.4v6z${disc(33, -47, 2)}`,
      gap: times(4, (i) => box(18 + i * 8.4, -11, 5, 8)),
    },
  ],
};

const hongKong = {
  distance: { width: 560, path: "M0 0C40 -26 78 -30 120 -52C150 -68 172 -62 206 -74C240 -86 262 -66 300 -60C350 -52 372 -66 410 -50C460 -30 510 -22 560 0z" },
  row: { width: 214, height: 28, path: "h8v-18h10v-14h9v24h8v-30h10v14h9v-22h8v34h8v-12h10v-20h9v28h10v-10h9v-24h10v36h8v-22h10v10h9v-18h10v28h9v-14h10v-8h9v26h10v-16h11v20h10v8z" },
  landmarks: [
    {
      width: 66,
      link: "M1 -8h64l-7 8H8z",
      light: "M7 -15h52v7H7zM12 -23h42v6H12z",
      main: `M10 -17h46v2H10zM15 -25h36v2H15zM29 -32h8v7h-8z${times(8, (i) => box(11 + i * 5.6, -13, 3.2, 3))}${times(6, (i) => box(16 + i * 5.8, -21.5, 3.4, 3))}`,
    },
    { width: 30, main: "M0 0l2 -104h2v-10h22v10h2l2 104z", seam: "M8 -4v-104M15 -4v-106M22 -4v-104M2 -34h26M2 -70h26" },
    {
      width: 34,
      main: "M0 0v-46l8.5 -9v-13l8.5 -9v-13l17 -12V0zM21 -94h1.3v-22H21zM28 -98h1.3v-20H28z",
      seam: "M0 0L17 -23L34 0M0 -46L17 -23L34 -46M8.5 -55L34 -46M17 -77L34 -62L17 -46M17 -90V0M34 -76L17 -62",
    },
    {
      width: 40,
      main: "M0 0v-58h6v-7h28v7h6V0zM12 -65v-6h3v6zM25 -65v-6h3v6z",
      seam: `${[10, 26, 42].map((y) => `M3 ${-y}l8.5 -7 8.5 7 8.5 -7 8.5 7M2 ${-y - 8.5}h36`).join("")}M13 -4v-50M27 -4v-50`,
    },
    {
      width: 44,
      main: "M0 0v-74h32V0zM5 -74v-7h9v7zM32 -66h10v1.6H32zM32 -31h10v1.6H32z",
      gap: "M30 -64h13v33H30z" + grid(4, -68, 3, 6, [5, 5], [8, 11]),
      accentLine: "M31.5 -62.5h10v30h-10zM34 -57a2.5 2.5 0 0 1 5 0a2.5 2.5 0 0 1 -5 0zM34 -50.5h5M34 -46.5h5M36.5 -43v7M34 -38.5l2.5 2.5 2.5 -2.5",
      linkLine: "M3 -70h22v9H3zM6 -64l2.7 -3 2.7 3 2.7 -3 2.7 3 2.7 -3 2.7 3",
    },
    {
      width: 28,
      main: "M0 0v-92h2v-6h2v-5h2v-4h16v4h2v5h2v6h2V0zM6 -107v-6h2v6zM10.5 -107v-6h2v6zM15.5 -107v-6h2v6zM20 -107v-6h2v6z",
      seam: "M7 -4v-96M14 -4v-98M21 -4v-96M0 -30h28M0 -62h28",
    },
    {
      width: 26,
      link: "M1 -4v-25a2 2 0 0 1 2 -2h20a2 2 0 0 1 2 2v25z",
      gap: grid(4, -28, 3, 2, [5, 6.5], [6.6, 12]),
      main: "M4 -4h18l-2 4H6z",
      line: "M13 -31l4 -8M10 -39h14",
    },
    {
      width: 66,
      main: "M3 -13q28 9 52 -1l8 -5-5 14q-24 8 -48 0zM29.2 -12v-44h1.6v44zM14 -12h1.4v-32H14zM54 -14h1.3v-22H54z",
      accent: "M31 -15L31 -54Q50 -44 52 -16zM10 -14L15 -42Q27 -32 28 -14zM55.5 -17V-34Q63 -28 64 -19z",
      seam: "M31 -24l20 0M31 -33l17 -1M31 -43l11 -1M11.5 -22l15 -1M13 -31l11 -2",
    },
  ],
};

const beijing = {
  distance: {
    width: 640,
    path: "M0 0C60 -12 96 -44 150 -44C200 -44 226 -66 280 -64C330 -62 360 -34 414 -38C470 -42 500 -58 540 -46C580 -34 610 -10 640 0zM140 -42v-15h20v15zM270 -62v-15h20v15zM404 -36v-15h20v15zM526 -46v-15h20v15z",
    battlements: "M30 -9C80 -26 106 -45 150 -45C200 -45 226 -67 280 -65C330 -63 360 -35 414 -39C470 -43 500 -59 540 -47C566 -39 590 -24 608 -12M140 -58h20M270 -78h20M404 -52h20M526 -62h20",
  },
  row: { width: 180, height: 9, path: "l4 -6h26l4 6h6l5 -8h32l5 8h8l4 -6h24l4 6h8l5 -9h28l5 9h12z" },
  landmarks: [
    { width: 28, main: "M3 0C6 -34 6 -62 1 -112h26C22 -62 22 -34 25 0z", seam: "M8.5 0Q9.5 -50 7 -108M14 0V-108M19.5 0Q18.5 -50 21 -108" },
    {
      width: 50,
      light: "M4 0v-6h42V0zM8 -6v-6h34v6zM12 -12C4 -28 14 -40 25 -40S46 -28 38 -12zM20 -40L23.5 -62h3L30 -40z",
      line: "M4 0v-6h42V0M8 -6v-6h34v6M12 -12C4 -28 14 -40 25 -40S46 -28 38 -12M20 -40L23.5 -62h3L30 -40M21 -46h8M22 -52h6M22.8 -57h4.4",
      accent: `M19 -62h12v2.5H19z${disc(25, -65, 2.4)}M22 -20h6v8h-6z`,
    },
    {
      width: 88,
      light: "M2 0v-5h84V0zM10 -5v-5h68v5zM18 -10v-5h52v5z",
      main: `M26 -15v-13h36v13zM30 -34v-6h28v6zM35 -46v-6h18v6z`,
      accentLine: "M31 -15v-11M37.5 -15v-11M44 -15v-11M50.5 -15v-11M57 -15v-11",
      link: "M17 -27q15 -2 19 -9h16q4 7 19 9l-1 2H18zM23 -39q12 -2 15 -8h12q3 6 15 8l-1 2H24zM29 -51q11 -4 15 -19q4 15 15 19l-1 2H30z",
      accent: disc(44, -72, 2.8),
      seam: "M2 -5h84M10 -10h68",
    },
    {
      width: 150,
      light: "M2 0v-6h146V0zM14 -6v-5h122v5z",
      main: `M24 -11v-17h102v17zM38 -36v-8h74v8z`,
      accentLine: times(11, (i) => `M${29 + i * 9.2} -11v-15`),
      accent: "M8 -28q14 -1 19 -9h96q5 8 19 9l-2 3H10zM24 -43q15 -2 20 -15h62q5 13 20 15l-2 3H26zM42 -62l5 -1v5h-5zM108 -62l-5 -1v5h5z",
      seam: "M2 -6h146M66 -51h18M66 -47h18",
    },
    {
      width: 66,
      main: "M4 0L13 -64L47 -74L65 -62L62 -38L51 -35L54 0H38L37.5 -11L21 -7L20 0z",
      gap: "M23 -18L27 -50L44 -55L47 -46L45 -34L38 -32L37.5 -22z",
      seam: "M13 -64L27 -50M47 -74L44 -55L65 -62M8 -28L25 -34M10 -44L23 -18M6 -12L23 -18M51 -35L38 -22M52 -20L38 -11M45 -34L62 -38M20 -69L44 -55",
    },
    {
      width: 98,
      main: "M3 0C-3 -14 2 -26 12 -30Q49 -15 86 -30C96 -26 101 -14 95 0z",
      seam: "M4 -20L30 0M8 -28L48 0M12 -2L30 -24M1 -8L20 -28M34 0L62 -23M22 -25L66 0M44 -22L84 0M52 0L76 -27M68 0L90 -27M56 -22L97 -8M78 0L97 -18M24 0L46 -22",
    },
  ],
};

const palm = (x, height) => ({
  line: `M${x} 0q-2 ${-height / 2} 1 ${-height}`,
  main: [[-13, 3], [-11, -5], [-4, -10], [6, -10], [12, -4], [13, 4]].map(([dx, dy]) => `M${x + 1} ${-height}q${dx * 0.4} ${dy - 7} ${dx} ${dy}q${-dx * 0.5} -1.5 ${-dx} ${-dy}z`).join(""),
});
const palms = [palm(16, 34), palm(38, 25)];
const dubai = {
  distance: { width: 520, path: "M0 0v-22h12v-14h10v26h14v-30h10v-8h8v34h16v-18h12v-22h10v30h26v-12h12v-18h10v26h40v-10h12v-26h10v-8h8v36h50v-16h12v-20h10v28h22v-24h12v-10h10v30h28v-14h10v-22h12v30h22v-20h14v-12h10v24h14V0z" },
  row: { width: 260, height: 7, path: "c34 -2 52 -13 92 -11c40 2 60 14 96 12c26 -1 46 -3 72 -1z" },
  landmarks: [
    { width: 54, main: palms.map((p) => p.main).join(""), line: palms.map((p) => p.line).join("") },
    {
      width: 48,
      light: "M8 0V-82C34 -68 44 -32 44 0z",
      accentLine: "M8 -66Q22 -58 30 -44M8 -48Q26 -42 38 -26M8 -30Q28 -24 42 -10M8 -12Q28 -8 43.5 -4",
      line: "M8 0V-82C34 -68 44 -32 44 0",
      main: "M5.5 0v-100h2.6V0zM30 -58h12v2.4H31z",
    },
    {
      width: 56,
      main: "M0 0v-14h5v-12h4v-14h4v-14h4v-16h4v-14h3v-12h2.5v-22h3v24h2.5v10h3v14h4v16h4v12h4v14h4v12h5V0z",
      seam: "M10 -4v-20M14.5 -4v-34M19 -4v-48M23.5 -4v-72M28 -4v-86M32.5 -4v-72M37 -4v-52M41.5 -4v-36M46 -4v-22",
    },
    {
      width: 54,
      main: "M0 0v-60L20 -86V0zM30 0v-46L50 -70V0zM18.8 -84v-14h1.2v14zM48.8 -68H50v-14h-1.2z",
      gap: "M4 -57L16 -73v16zM34 -43L46 -58v15z",
      seam: "M10 -4v-50M40 -4v-36",
    },
    { width: 46, link: "M0 0v-66h46V0H38v-57H8V0z", seam: "M4 -3v-59h38v59" },
    {
      width: 58,
      main: "M0 0q8 -8 18 -9h24q10 1 16 9z",
      light: "M30 -50C46 -50 54 -38 52 -25C51 -14 42 -8 30 -8S8 -14 7 -24C6 -36 16 -50 30 -50zM34 -40C24 -40 17 -32 18 -25C19 -20 25 -18 32 -18C39 -18 43 -21 43 -27C43 -34 41 -40 34 -40z",
      line: "M30 -50C46 -50 54 -38 52 -25C51 -14 42 -8 30 -8S8 -14 7 -24C6 -36 16 -50 30 -50zM34 -40C24 -40 17 -32 18 -25C19 -20 25 -18 32 -18C39 -18 43 -21 43 -27C43 -34 41 -40 34 -40zM14 -36q4 -6 11 -9M12 -20q5 7 15 8M46 -40q4 6 3 14M36 -46l6 2",
    },
    { width: 26, main: "M3 0C10 -26 -2 -52 4 -80h18C28 -52 17 -26 23 0z", seam: "M8 0C15 -26 4 -52 10 -80M14 0C20 -26 10 -52 16 -80M3 -20h18M2 -40h20M2 -60h21" },
    {
      width: 48,
      main: "M9 0L10.5 -15C7 -19 7 -24 11 -26C14 -28 17 -34 21 -34C25 -34 27 -28 31 -26C35 -25 36 -28 37 -34C37.5 -39 41 -40 44 -38.5L48 -36.5L46.5 -34L42 -34C42 -26 40 -19 34 -17L34.5 0H32L30.5 -15L28 -15.5L28.5 0H26L24.5 -15H17L14.5 -10L15 0H12.5L12 -10L11.5 0z",
    },
  ],
};

const shell = (x, base, w, h) => `M${x} ${base}C${x + w * 0.02} ${base - h * 0.5} ${x + w * 0.4} ${base - h * 0.92} ${x + w} ${base - h}C${x + w * 0.8} ${base - h * 0.62} ${x + w * 0.8} ${base - h * 0.28} ${x + w * 0.94} ${base}z`;
const shells = [shell(12, -9, 26, 24), shell(28, -9, 32, 38), shell(50, -9, 36, 50)].join("") + "M136 -9C134 -24 124 -33 108 -37C112 -26 111 -17 106 -9zM112 -9C110 -30 98 -44 78 -52C84 -36 85 -22 82 -9z";
const sydney = {
  row: { width: 218, height: 19, path: "h10v-10h10v-14h12v18h10v-12h12v-16h10v24h12v-8h10v-18h12v-6h8v26h12v-12h12v16h12v-20h10v-6h10v18h12v-8h12v14h14v6h18v8z" },
  landmarks: [
    {
      width: 20,
      light: "M5 0L7 -34h6L15 0z",
      line: "M5 0L7 -34M13 -34L15 0",
      accent: "M6 -14h8.2l.5 7H5.5zM7 -30h6l.4 7H6.6zM6.5 -42q3.5 -6 7 0z",
      main: "M5 -36h10v2H5zM7.5 -42h5v6h-5z",
    },
    {
      width: 238,
      main: "M0 -22h238v5H0zM22 0v-38h14V0zM202 0v-38h14V0zM21 -38h16v-3H21zM201 -38v-3h16v3zM40 -22Q119 -122 198 -22h-9Q119 -98 49 -22z",
      seam: "M53 -30l3 -8M61 -39l4 -10M70 -47l3 -10M80 -53l2 -10M92 -58l1 -10M105 -60v-11M119 -61v-11M133 -60v-11M146 -58l-1 -10M158 -53l-2 -10M168 -47l-3 -10M177 -39l-4 -10M185 -30l-3 -8",
      line: times(13, (i) => {
        const t = (i + 1) / 14;
        return `M${+(49 + 140 * t).toFixed(1)} ${+(-22 - 152 * t * (1 - t)).toFixed(1)}V-20`;
      }) + "M112 -72v-10M126 -72v-10",
      accent: "M112 -82h9v5h-9zM126 -82h9v5h-9z",
    },
    {
      width: 40,
      main: "M4 -7h32l-5 7H9zM19.3 -7v-38h1.4v38z",
      accent: "M22 -9V-44Q33 -26 34 -9z",
      light: "M18 -9V-38Q9 -22 6 -9z",
      line: "M18 -9V-38Q9 -22 6 -9z",
    },
    { width: 146, light: shells, line: shells, main: "M0 0l4 -9h138l4 9z", seam: "M4 -5h138" },
    {
      width: 24,
      main: "M10.3 0v-78h3.4V0zM5 -78h14l3 -7H2zM3 -85h18v-5H3zM7 -90h10v-4H7zM11.3 -94v-22h1.4v22z",
      line: "M4 -78L10.5 -18M20 -78L13.5 -18",
    },
    { width: 28, main: "M3 0C1 -40 7 -76 19 -98C27 -72 28 -36 25 0z", seam: "M9 0C8 -40 12 -72 19 -96M17 0C17 -40 18 -70 20 -92" },
    {
      width: 66,
      link: "M0 -9h66l-6 9H6zM10 -17h46v2H10z",
      light: "M8 -15h50v6H8zM16 -23h34v6H16z",
      main: `M18 -25h30v2H18zM30 -31h7v6h-7z${times(8, (i) => box(11 + i * 5.6, -13.5, 3.4, 3))}${times(5, (i) => box(19 + i * 5.8, -21.5, 3.6, 3))}`,
    },
  ],
};

const towerTiers = times(8, (i) => `M14.5 ${-26 - i * 8}L12 ${-34 - i * 8}H32L29.5 ${-26 - i * 8}z`);
const taipei = {
  distance: {
    width: 640,
    path: "M0 0C40 -14 70 -46 118 -50C150 -52 168 -30 200 -34C236 -40 262 -78 318 -80C372 -82 392 -46 430 -42C470 -38 498 -62 540 -58C584 -54 612 -16 640 0z",
  },
  row: { width: 206, height: 20, path: "h12v-8h4v-4h7v4h9v14h14v-12h16v-6h5v6h13v10h10v-16h18v5h12v13h14v-9h5v-5h8v5h11v7h12v-13h18v11h12v-2h6z" },
  landmarks: [
    {
      width: 58,
      main: "M7 0v-25h44v25zM5 -25h48v-3H5zM1 -45Q9 -43 14 -53H44Q49 -43 57 -45L51 -39H7zM13 -53Q16 -56 14 -58Q29 -52 44 -58Q42 -56 45 -53z",
      accent: "M11 -39v11h36v-11z",
      gap: `M23.5 0v-10a5.5 5.5 0 0 1 11 0v10z${disc(20, -33.5, 2)}${disc(38, -33.5, 2)}M26.4 -36h5.2v5h-5.2z`,
      seam: "M8 -8h14M36 -8h14M8 -16h14M36 -16h14M14 -47h30",
    },
    {
      width: 56,
      accent: "M5 0v-26h46v26z",
      main: "M1 -26L15 -41H41L55 -26zM20 -41v-7h16v7zM17 -48L28 -58L39 -48zM27.4 -64h1.2v7h-1.2z",
      light: "M5 -14h46v2H5zM5 -24h46v2H5z",
      gap: [9, 17, 33, 41].map((x) => `M${x} -3v-5a3 3 0 0 1 6 0v5zM${x + 1} -16v-4h4v4z`).join("") + "M24.5 0v-7a3.5 3.5 0 0 1 7 0v7z",
      seam: "M15 -41L12 -26M23 -41L22 -26M33 -41L34 -26M41 -41L44 -26",
    },
    {
      width: 84,
      line: wheel(42, -60, 33, 12).line,
      accent: aroundWheel(42, -60, 33.6, 12, (x, y) => disc(x, y, 2.3)),
      main: `${disc(42, -60, 3.4)}M2 0v-20h80v20zM10 -20v-5h22v5z`,
      gap: grid(7, -15, 10, 2, [4.4, 3.6], [7.3, 6.4]),
    },
    {
      width: 44,
      link: `M6 0L13.5 -26H30.5L38 0z${towerTiers}M15 -90h14v-6H15zM17.5 -96h9v-6h-9z`,
      main: "M20 -102h4v-5h-4zM21.3 -107h1.4v-13h-1.4z",
      seam: `${times(9, (i) => `M12 ${-26 - i * 8}h20`)}M18.5 -4L19.5 -24M25.5 -4L24.5 -24`,
      light: `${disc(22, -28.5, 2.4)}M12 -34h20v-1H12zM12 -58h20v-1H12zM12 -90h20v-1H12z`,
    },
    {
      width: 28,
      main: "M3 0v-66h22v66zM5 -66v-6h18v6zM5 -72L14 -88L23 -72zM13.4 -96h1.2v9h-1.2z",
      gap: grid(6, -60, 4, 8, [2.6, 3.6], [4.5, 7]),
    },
    {
      width: 118,
      light: "M14 -5v-38h90v38z",
      main: "M4 0v-6h110V0zM22 -57v-6h74v6z",
      accentLine: times(11, (i) => `M${18 + i * 8.2} -6v-36`),
      line: "M14 -14h90M14 -23h90M14 -32h90",
      accent: "M4 -46Q12 -45 17 -57H101Q106 -45 114 -46L109 -41H9zM12 -65Q21 -64 27 -80H91Q97 -64 106 -65L101 -60H17z",
      seam: "M20 -50h78M29 -73h60",
    },
    {
      width: 104,
      main: "M0 0Q14 -13 30 -9Q48 -22 70 -12Q88 -15 104 0zM18 -8h3.4v-52H18zM80 -10h3.4v-64H80zM12 -61h15.4v2.6H12zM74 -75h15.4v2.6H74z",
      line: "M0 -52L14 -60Q48 -52 76 -74L104 -82M14 -60h12M76 -74h12M36 -61v6M58 -66v6",
      accent: "M30.5 -55h11v7.4a2 2 0 0 1 -2 2h-7a2 2 0 0 1 -2 -2zM52.5 -60h11v7.4a2 2 0 0 1 -2 2h-7a2 2 0 0 1 -2 -2z",
      gap: "M32.5 -53h7v3.6h-7zM54.5 -58h7v3.6h-7z",
    },
    {
      width: 40,
      main: `${disc(8, -5, 5)}${disc(32, -5, 5)}M29.6 -5L25 -25h-4v-2h5.6L31.8 -5zM6 -18h14v-3.4H6z`,
      accent: "M3 -9Q4 -17 10 -17.6H20Q21 -10 25 -9.6L23.6 -22Q28 -20 29.6 -9L27 -5H14Q12 -11 3 -9z",
      gap: disc(8, -5, 2) + disc(32, -5, 2),
      light: disc(26.6, -20.6, 1.8),
    },
  ],
};

const CITIES = {
  "skyline-london": london,
  "skyline-new-york": newYork,
  "skyline-tokyo": tokyo,
  "skyline-paris": paris,
  "skyline-singapore": singapore,
  "skyline-shanghai": shanghai,
  "skyline-hong-kong": hongKong,
  "skyline-beijing": beijing,
  "skyline-dubai": dubai,
  "skyline-sydney": sydney,
  "skyline-taipei": taipei,
};
return { CITIES };
})();

const dsgModule12 = (() => {
const { CITIES } = dsgModule11;
const { blendHex, clamp, isDarkHex } = dsgModule6;

const TALLEST = 120;
const GROUND = 8;
const LEAST_GAP = 8;
const ICONS = {
  "skyline-london": [3, 5], "skyline-new-york": [3, 6], "skyline-tokyo": [3, 5], "skyline-paris": [2, 4], "skyline-singapore": [2, 4],
  "skyline-shanghai": [3, 7], "skyline-hong-kong": [1, 5], "skyline-beijing": [2, 4], "skyline-dubai": [1, 3], "skyline-sydney": [3, 4], "skyline-taipei": [3, 5],
};
const INSIDE = {
  line: { side: 20, below: 20 }, heavy: { side: 20, below: 20 }, double: { side: 25, below: 25 }, corners: { side: 20, below: 20 },
  coordinates: { side: 34, below: 34 }, bezel: { side: 14, below: 14 }, tactile: { side: 0, below: 21 },
};

const round = (n) => +n.toFixed(3);
const isSkyline = (wallTexture) => Object.hasOwn(CITIES, wallTexture);
const roomIn = (frame) => INSIDE[frame] ?? { side: 0, below: 0 };

function measure(r, width) {
  const { landmarks } = CITIES[r.wallTexture];
  const taken = landmarks.reduce((sum, landmark) => sum + landmark.width, 0);
  const scale = Math.min(1, width / (taken + LEAST_GAP * (landmarks.length + 1)));
  return { scale, gap: (width / scale - taken) / (landmarks.length + 1), height: Math.round(TALLEST * scale) + GROUND };
}

const skylineHeight = (r, width) => (isSkyline(r.wallTexture) ? measure(r, width).height : 0);

function coloursOf(r) {
  const sky = r.wallColor;
  const strength = clamp(Number(r.wallIntensity) || 0.12, 0.02, 0.35);
  const main = blendHex(sky, r.inkColor, 0.12 + strength * 1.6);
  const vivid = Math.min(1, 0.35 + strength * 2.5);
  return {
    sky, main,
    accent: blendHex(sky, r.accentColor, vivid),
    link: blendHex(sky, r.linkColor, vivid),
    light: isDarkHex(sky) ? blendHex(sky, r.inkColor, vivid) : r.nodeSurface,
    snow: isDarkHex(sky) ? blendHex(sky, r.inkColor, 0.5) : blendHex(sky, "#ffffff", 0.7),
  };
}

function drawLandmark(landmark, { sky, main, accent, link, light }) {
  const paint = {
    main: `fill="${main}"`,
    accent: `fill="${accent}"`,
    link: `fill="${link}"`,
    light: `fill="${light}" fill-rule="evenodd"`,
    gap: `fill="${sky}"`,
    line: `fill="none" stroke="${main}" stroke-width="1.2"`,
    accentLine: `fill="none" stroke="${accent}" stroke-width="1.5"`,
    linkLine: `fill="none" stroke="${link}" stroke-width="1.3"`,
    seam: `fill="none" stroke="${sky}" stroke-width="0.8" stroke-opacity="0.7"`,
  };
  return Object.entries(landmark).filter(([part]) => paint[part]).map(([part, path]) => `<path d="${path}" ${paint[part]}/>`).join("");
}

/**
 * @param {import("../types.d.ts").Recipe} r
 * @param {string} p
 * @param {{ x: number, bottom: number, width: number }} place
 * @returns {string}
 */
function renderSkyline(r, p, { x, bottom, width }) {
  if (!isSkyline(r.wallTexture)) return "";
  const { landmarks, row, distance } = CITIES[r.wallTexture];
  const { scale, gap } = measure(r, width);
  const colours = coloursOf(r);
  const { sky, main } = colours;
  const wide = width / scale;
  const tiles = Math.max(1, Math.round(wide / row.width));
  const tile = row.path.replace(/z$/, "");
  const fit = distance ? Math.min(1, wide / distance.width) : 1;
  const far = distance ? [
    `<g transform="translate(${round((wide - distance.width * fit) / 2 + (distance.shift || 0) * fit)} 0) scale(${round(fit)})">`,
    `<path d="${distance.path}" fill="${blendHex(sky, main, 0.2)}"/>`,
    distance.snow ? `<path d="${distance.snow}" fill="${colours.snow}"/>` : "",
    distance.battlements ? `<path d="${distance.battlements}" fill="none" stroke="${blendHex(sky, main, 0.34)}" stroke-width="3" stroke-dasharray="3 2"/>` : "",
    "</g>",
  ].join("") : "";
  let at = gap;
  const drawn = landmarks.map((landmark) => {
    const placed = `<g transform="translate(${round(at)} 0)">${drawLandmark(landmark, colours)}</g>`;
    at += landmark.width + gap;
    return placed;
  });
  return `<g id="${p}-skyline" data-layer="wall" style="cursor:pointer"><g transform="translate(${x} ${bottom - GROUND}) scale(${round(scale)})">${far}`
    + `<path transform="scale(${round(wide / (tiles * row.width))} 1)" d="M0 0v${-row.height}${tile.repeat(tiles)}V0z" fill="${blendHex(sky, main, 0.4)}"/>`
    + `${drawn.join("")}</g><rect x="${x}" y="${bottom - GROUND}" width="${width}" height="${GROUND}" fill="${main}"/></g>`;
}

/**
 * @param {import("../types.d.ts").Recipe} recipe
 * @param {string} wallTexture
 * @returns {string}
 */
function skylineIcon(recipe, wallTexture) {
  const landmarks = CITIES[wallTexture].landmarks.slice(...ICONS[wallTexture]);
  const colours = coloursOf({ ...recipe, wallIntensity: 0.28 });
  let at = LEAST_GAP;
  const drawn = landmarks.map((landmark) => {
    const placed = `<g transform="translate(${at} 0)">${drawLandmark(landmark, colours)}</g>`;
    at += landmark.width + LEAST_GAP;
    return placed;
  });
  return `<svg viewBox="0 -124 ${at} 124" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${drawn.join("")}</svg>`;
}
return { isSkyline, roomIn, skylineHeight, renderSkyline, skylineIcon };
})();

const dsgModule13 = (() => {
const { MATERIALS } = dsgModule5;
const { FACE_COLOURS, blendHex, clamp, fillStyleOf, hexToRgbStr, isDarkHex, isPaint } = dsgModule6;
const { CORNERS, arcade, garden, harbourBridge, mosaic, palaceWall, rug, scaffold, stoneGate } = dsgModule10;
const { glassArches, railing } = dsgModule9;
const { isSkyline } = dsgModule12;

const hasTexture = (r) => r.wallTexture !== "none" && !isSkyline(r.wallTexture);

function renderWall(r, p) {
  return `<rect width="100%" height="100%" fill="${r.wallColor}" data-layer="wall" style="cursor:pointer"/>
        ${hasTexture(r) ? `<rect width="100%" height="100%" fill="url(#${p}-wall-tex)" data-layer="wall" style="cursor:pointer"/>` : ""}`;
}

const flatZone = (r, { x, y, w, h }, look) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${CORNERS.zone}" stroke="${r.wallColor}" stroke-width="2.5" ${look}/>`;
const GROUNDS = {
  zone: flatZone,
  market: flatZone,
  platform: (r, { x, y, w, h }, look) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" stroke="${r.glassBorderColor}" stroke-width="1.2" ${look}/>`
    + `<path d="M${x + 5} ${y + h - 5.5}h${+(w - 10).toFixed(1)}" stroke="${r.trimColor}" stroke-width="4"/>`,
  fence: (r, { x, y, w, h }, look) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" stroke="${r.glassBorderColor}" stroke-width="1.4" ${look}/>${railing({ x, y, w }, r.glassBorderColor)}`,
  mosaic, garden, "stone-gate": stoneGate, scaffold, "palace-wall": palaceWall, rug, bridge: harbourBridge, arcade,
};
const isGround = (r) => Object.hasOwn(GROUNDS, r.glassType);
const edgeOf = (r) => (isGround(r) ? r.glassType : Object.hasOwn(GROUNDS, r.glassEdge ?? "") ? r.glassEdge : "");
const TINT = "tint";
const isGlass = (id) => id !== "none" && Object.hasOwn(MATERIALS.glassType, id) && !Object.hasOwn(GROUNDS, id);
const faceOfZone = (r) => (isPaint(r.zoneFace) ? r.zoneFace : "");
const zoneFillOf = (r) => faceOfZone(r) || (isGround(r) ? TINT : r.glassType);

function zoneWith(fill, edge) {
  const drawn = edge === "none" ? "" : edge;
  if (isPaint(fill)) return { zoneFace: fill, glassType: drawn || "none", glassEdge: undefined };
  if (fill === TINT) return { zoneFace: undefined, glassType: drawn || "zone", glassEdge: undefined };
  return { zoneFace: undefined, glassType: fill, glassEdge: drawn || undefined };
}
const glassFactor = (id) => (id === TINT ? 0.85 : id === "clear" ? 0.38 : id === "bronze" || id === "smoked" ? 0.62 : 0.8);
const paintOf = (r, p) => (faceOfZone(r) === "wood" ? `url(#${p}-zone-grain)` : r[FACE_COLOURS[faceOfZone(r)]] ?? r.glassColor);
const roundOf = (r) => r.zoneRadius ?? (r.nodeRadius > 0 ? Math.min(r.nodeRadius, 4) : 0);
const hairlineOf = (r) => {
  const darkWall = isDarkHex(r.wallColor);
  const heavy = fillStyleOf(r) === "color-block";
  return `stroke="${heavy ? r.inkColor : darkWall ? "rgba(255,255,255,0.14)" : "rgba(26,28,32,0.14)"}" stroke-width="${heavy ? r.strokeWeight : 0.9}"`;
};

/**
 * @param {import("../types.d.ts").Recipe} r
 * @param {any[]} groups
 * @param {(group: any) => import("../types.d.ts").Recipe} [recipeOf]
 */
function renderRoofs(r, groups, recipeOf = (_group) => r) {
  const holds = (a, b) => a !== b && b.x >= a.x && b.y >= a.y && b.x + b.w <= a.x + a.w && b.y + b.h <= a.y + a.h;
  const lookOf = (rg) => ({
    glass: blendHex(rg.glassColor, "#9fcfdc", 0.45),
    shine: isDarkHex(rg.wallColor) ? 0.2 : 0.6,
    bar: blendHex(rg.glassBorderColor, rg.glassColor, 0.6),
    rim: blendHex(rg.glassBorderColor, rg.glassColor, 0.45),
  });
  const outer = groups.filter((g) => !groups.some((other) => holds(other, g)));
  return outer.map((g) => [g, recipeOf(g)]).map(([g, rg]) => (edgeOf(rg) === "market" ? glassArches(g, lookOf(rg)) : "")).join("");
}

function renderGlassPane(r, p, x, y, w, h) {
  const edge = edgeOf(r);
  const darkWall = isDarkHex(r.wallColor);
  const hit = `data-layer="glass" style="cursor:pointer"`;
  if (faceOfZone(r) || r.glassType === "none") {
    const fill = faceOfZone(r) ? paintOf(r, p) : darkWall ? "rgba(255,255,255,0.03)" : "rgba(26,28,32,0.025)";
    if (edge) return GROUNDS[edge](r, { x, y, w, h }, `fill="${fill}" ${hit}`);
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${roundOf(r)}" fill="${fill}" ${hairlineOf(r)} ${hit}/>`;
  }
  if (isGround(r)) return GROUNDS[r.glassType](r, { x, y, w, h }, `fill="${getGlassMaskColor(r)}" ${hit}`);
  const rx = edge ? CORNERS[edge] ?? 0 : roundOf(r);
  const inset = edge ? Math.max(1, rx) : 1;
  const borderRgb = hexToRgbStr(r.glassBorderColor);
  const stroke = `rgba(${borderRgb},0.42)`;
  const topHi = darkWall ? "rgba(255,255,255,0.22)" : "rgba(255,255,255,0.85)";
  const hasSheen = r.glassType !== "fluted";
  const parts = [];
  if (hasSheen) {
    parts.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="url(#${p}-glass-fill)" ${hit}/>`);
    parts.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="url(#${p}-glass-sheen)" stroke="${stroke}" stroke-width="1" ${hit}/>`);
  } else {
    parts.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="url(#${p}-glass-fill)" stroke="${stroke}" stroke-width="1" ${hit}/>`);
  }
  parts.push(`<line x1="${x + inset}" y1="${y + 1}" x2="${x + w - inset}" y2="${y + 1}" stroke="${topHi}" stroke-width="1.1"/>`);
  parts.push(`<line x1="${x + 1}" y1="${y + inset}" x2="${x + 1}" y2="${y + h - inset}" stroke="${topHi}" stroke-width="0.7"/>`);

  if (edge) {
    parts.push(GROUNDS[edge](r, { x, y, w, h }, `fill="none"`));
  } else if (r.glassHardware === "rail") {
    parts.push(`<line x1="${x}" y1="${y}" x2="${x + w}" y2="${y}" stroke="${r.glassBorderColor}" stroke-width="2"/>`);
    parts.push(`<line x1="${x}" y1="${y + h}" x2="${x + w}" y2="${y + h}" stroke="${r.glassBorderColor}" stroke-width="2"/>`);
  } else if (r.glassHardware === "pins") {
    const pyTop = h <= 20 ? y + h / 2 : y + 7;
    const pyBot = h <= 20 ? null : y + h - 7;
    const pts = pyBot ? [[x + 7, pyTop], [x + w - 7, pyTop], [x + 7, pyBot], [x + w - 7, pyBot]] : [[x + 7, pyTop], [x + w - 7, pyTop]];
    for (const [cx, cy] of pts) {
      parts.push(`<circle cx="${cx}" cy="${cy}" r="2.2" fill="#edf4f4" stroke="${r.glassBorderColor}" stroke-width="0.9"/>`);
    }
  }
  return parts.join("\n        ");
}

function renderLightOverlay(r, p) {
  if (r.lightMode === "none") return "";
  if (r.lightMode === "skylight") {
    return `<polygon points="0,0 440,0 160,600 0,600" fill="url(#${p}-beam-1)" style="pointer-events:none"/>`;
  }
  if (r.lightMode === "dual-beam") {
    return (
      `<polygon points="0,0 380,0 120,600 0,600" fill="url(#${p}-beam-1)" style="pointer-events:none"/>\n` +
      `        <polygon points="440,0 600,0 340,600 180,600" fill="url(#${p}-beam-2)" style="pointer-events:none"/>`
    );
  }
  if (r.lightMode === "gallery-cone") {
    return `<polygon points="100,0 540,0 300,600 0,600" fill="url(#${p}-beam-1)" style="pointer-events:none"/>`;
  }
  return "";
}

function getGlassMaskColor(r) {
  if (faceOfZone(r)) return r[FACE_COLOURS[faceOfZone(r)]] ?? r.glassColor;
  if (r.glassType === "none") return r.wallColor;
  return blendHex(r.wallColor, r.glassColor, clamp(r.glassOpacity * glassFactor(isGround(r) ? TINT : r.glassType), 0.1, 0.9));
}
return { renderWall, isGround, edgeOf, TINT, isGlass, zoneFillOf, zoneWith, glassFactor, renderRoofs, renderGlassPane, renderLightOverlay, getGlassMaskColor };
})();

const dsgModule14 = (() => {
const { blendHex, isDarkHex } = dsgModule6;
const { bevelledPath, roundedPath } = dsgModule8;

const f = (n) => +n.toFixed(1);
const straight = (points) => bevelledPath(points, 0);
const curved = (radius) => (points) => roundedPath(points, radius);
const draw = (d, width, color, more = "") => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${f(width)}" stroke-linejoin="round"${more}/>`;
const legsOf = (points) => points.slice(1).map(([x, y], i) => {
  const [ax, ay] = points[i];
  const length = Math.hypot(x - ax, y - ay);
  const [ux, uy] = length ? [(x - ax) / length, (y - ay) / length] : [0, 0];
  return { length, at: (along, side = 0) => [ax + ux * along - uy * side, ay + uy * along + ux * side] };
});
const spot = ([x, y]) => `${f(x)} ${f(y)}`;

function wavyPath(points, tall) {
  const legs = legsOf(points);
  return legs.map(({ length, at }, i) => {
    const from = i ? Math.min(8, length / 2, legs[i - 1].length / 2) : 0;
    const to = length - (i < legs.length - 1 ? Math.min(8, length / 2, legs[i + 1].length / 2) : 0);
    const start = i ? `Q${spot(at(0))} ${spot(at(from))}` : `M${spot(at(0))}`;
    const half = (to - from) / Math.max(1, Math.round((to - from) / 7));
    if (to - from < 9) return `${start}L${spot(at(to))}`;
    return start + Array.from({ length: Math.round((to - from) / half) }, (_, k) => `Q${spot(at(from + half * (k + 0.5), k % 2 ? -tall * 2 : tall * 2))} ${spot(at(from + half * (k + 1)))}`).join("");
  }).join("");
}

function leavesOn(points, long) {
  let side = 1;
  return legsOf(points).map(({ length, at }) => {
    const leaves = [];
    for (let along = 9; along + long + 5 < length; along += 15) {
      side = -side;
      const [stem, tip] = [at(along), at(along + long * 0.85, side * long * 0.8)];
      leaves.push(`M${spot(stem)}Q${spot(at(along + long * 0.05, side * long * 0.72))} ${spot(tip)}Q${spot(at(along + long * 0.8, side * long * 0.1))} ${spot(stem)}Z`);
    }
    return leaves.join("");
  }).join("");
}

function jointsOn(points, size) {
  const legs = legsOf(points);
  return points.slice(1, -1).filter((_, i) => Math.min(legs[i].length, legs[i + 1].length) > size * 5).map(([x, y]) => `M${f(x)} ${f(y - size)}L${f(x + size)} ${f(y)}L${f(x)} ${f(y + size)}L${f(x - size)} ${f(y)}Z`).join("");
}

function canesOn(points, side, scale) {
  return legsOf(points).map(({ length, at }) => {
    const room = length - 20;
    const count = Math.floor(room / (15 * scale));
    return Array.from({ length: Math.max(0, count) }, (_, i) => 10 + (room * (i + 0.5)) / count).map((along) => `M${spot(at(along, side))}L${spot(at(along, -side))}`).join("");
  }).join("");
}

const STRANDS = {
  avenue: {
    weight: 2.4, reach: 0.7, path: curved(10),
    draw: ({ d, width, color, kind, r }) => (kind === "dashed" ? draw(d, width * 0.42, color, ' stroke-dasharray="9,6"') : draw(d, width, color) + draw(d, width * 0.38, r.wallColor)),
  },
  vine: {
    weight: 1, head: 4.6, reach: 4, path: curved(12),
    draw: ({ d, points, width, color, kind, scale }) => draw(d, width, color, kind === "dashed" ? ' stroke-dasharray="5,4"' : "") + `<path d="${leavesOn(points, Math.min(8, width * 3.7) * scale)}" fill="${color}"/>`,
  },
  inlay: {
    weight: 0.9, head: 4.2, long: 3.7, reach: 3.1, path: straight,
    draw: ({ d, points, width, color, kind, r }) => draw(d, width, color, kind === "dashed" ? ' stroke-dasharray="7,3,1.5,3"' : "") + `<path d="${jointsOn(points, width * 2.2)}" fill="${r.wallColor}" stroke="${color}" stroke-width="1.2"/>`,
  },
  neon: {
    weight: 1.25, head: 4.4, reach: 2.2, path: curved(10),
    draw: ({ d, width, color, kind }) => {
      const dash = kind === "dashed" ? ' stroke-dasharray="11,6"' : "";
      return draw(d, width * 3.2, color, ` stroke-opacity="0.2"${dash}`) + draw(d, width, color, dash) + draw(d, width * 0.3, blendHex(color, "#ffffff", 0.75), dash);
    },
  },
  lacquer: {
    weight: 2.4, reach: 0.7, path: straight,
    draw: ({ d, width, color, kind, r }) => (kind === "dashed" ? draw(d, width * 0.5, color, ' stroke-dasharray="7,5"') : draw(d, width, color).replace('"round"', '"miter"') + draw(d, width * 0.22, r.trimColor)),
  },
  pearls: {
    weight: 0.6, head: 4.6, reach: 3.9, path: curved(12),
    draw: ({ d, width, color, kind, r }) => {
      const beads = (size, ink) => draw(d, size, ink, ` stroke-linecap="round" stroke-dasharray="0 ${kind === "dashed" ? 18 : 9}" stroke-dashoffset="-5"`);
      const size = 5 * Math.min(1.4, width / 1.2);
      return draw(d, width, color) + beads(size * 1.36, color) + beads(size * 0.92, blendHex(isDarkHex(color) ? "#ffffff" : "#1c1d1f", color, 0.12));
    },
  },
  wave: {
    weight: 1.15, head: 4.8, reach: 2.2, path: (points, scale) => wavyPath(points, 2.2 * scale),
    draw: ({ d, width, color, kind }) => draw(d, width, color, kind === "dashed" ? ' stroke-dasharray="6,4"' : ""),
  },
  bamboo: {
    weight: 1.9, reach: 1.3, path: curved(9),
    draw: ({ d, points, width, color, kind, r, scale }) => (kind === "dashed" ? draw(d, width * 0.62, color, ' stroke-dasharray="10,5"')
      : draw(d, width, color) + draw(d, width * 0.26, blendHex(color, r.wallColor, 0.45)) + draw(canesOn(points, width * 0.92, scale), Math.max(2.4, width * 0.72), color) + draw(canesOn(points, width * 0.92, scale), 1, blendHex(color, r.wallColor, 0.75))),
  },
};
return { STRANDS };
})();

const dsgModule15 = (() => {
const { adjustForContrast } = dsgModule6;
const { bevelledPath, piecesOf, roundedPath } = dsgModule8;
const { STRANDS } = dsgModule14;

const f = (n) => +n.toFixed(1);
const isFineLine = (r) => !r.lineStyle || r.lineStyle === "none";

const LINES = {
  metro: { weight: 2.5, path: (points) => bevelledPath(points, 10), dash: "7,5" },
  rail: { weight: 2.8, path: (points) => roundedPath(points, 10), dash: "6,5" },
  iron: { weight: 1, path: (points) => roundedPath(points, 14), dash: "5,4", head: 4.6, long: 2.9 },
  ...STRANDS,
};

const headSize = (r, width) => LINES[r.lineStyle].head ?? width;
const lineWidth = (r) => r.strokeWeight * LINES[r.lineStyle].weight;

/**
 * @param {import("../types.d.ts").Recipe} r
 * @param {{ points: number[][], head?: string, tail?: string }} link
 * @returns {{ x: number, y: number, w: number, h: number }[]}
 */
function inkOf(r, { points, head, tail }) {
  const isFine = isFineLine(r);
  const half = isFine ? r.strokeWeight / 2 + 0.2 : lineWidth(r) * (LINES[r.lineStyle].reach ?? 0.7);
  const size = isFine ? r.strokeWeight + 0.3 : headSize(r, lineWidth(r));
  const [long, side] = isFine ? [size * 7, size * 3] : [size * (LINES[r.lineStyle].long ?? 2.1), size * 1.25];
  const tip = (before, end) => {
    const [[ax, ay], [x, y]] = [before, end];
    const [bx, by] = [x - Math.sign(x - ax) * long, y - Math.sign(y - ay) * long];
    const [acrossX, acrossY] = [x === ax ? side : 0, y === ay ? side : 0];
    return { x: Math.min(x, bx) - acrossX, y: Math.min(y, by) - acrossY, w: Math.abs(x - bx) + acrossX * 2, h: Math.abs(y - by) + acrossY * 2 };
  };
  const stop = r.strokeWeight * 3.1;
  return [
    ...piecesOf(points).map(({ x, y, w, h }) => ({ x: x - half, y: y - half, w: w + half * 2, h: h + half * 2 })),
    ...(head ? [tip(points[points.length - 2], points[points.length - 1])] : []),
    ...(tail ? [tip(points[1], points[0])] : r.lineStyle === "metro" ? [{ x: points[0][0] - stop, y: points[0][1] - stop, w: stop * 2, h: stop * 2 }] : []),
  ];
}

function endOf(points) {
  const [[ax, ay], [x, y]] = points.slice(-2);
  const length = Math.hypot(x - ax, y - ay) || 1;
  const [ux, uy] = [(x - ax) / length, (y - ay) / length];
  return { length, at: (back, side = 0) => `${f(x - ux * back - uy * side)},${f(y - uy * back + ux * side)}`, point: (back) => [x - ux * back, y - uy * back] };
}

const HEADS = {
  arrow: (end, size, color) => ({ cut: size * 2 - 1, svg: `<polygon points="${end.at(0)} ${end.at(size * 2, size * 1.25)} ${end.at(size * 2, -size * 1.25)}" fill="${color}"/>` }),
  open: (end, size, color) => ({ cut: size * 0.4, svg: `<polyline points="${end.at(size * 1.8, size * 1.2)} ${end.at(size * 0.3)} ${end.at(size * 1.8, -size * 1.2)}" fill="none" stroke="${color}" stroke-width="${f(size * 0.5)}"/>` }),
  x: (end, size, color) => ({ cut: size * 1.9, svg: `<path d="M${end.at(size * 2.4, size * 1.2)}L${end.at(0, -size * 1.2)}M${end.at(size * 2.4, -size * 1.2)}L${end.at(0, size * 1.2)}" fill="none" stroke="${color}" stroke-width="${f(size * 0.5)}"/>` }),
  o: (end, size, color, inside) => {
    const [cx, cy] = end.point(size);
    return { cut: size * 1.8, svg: `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(size * 0.85)}" fill="${inside}" stroke="${color}" stroke-width="${f(size * 0.4)}"/>` };
  },
};
function spearHead(end, size, color) {
  const [cx, cy] = end.point(size * 2.7);
  return { cut: size * 1.6, svg: `<polygon points="${end.at(0)} ${end.at(size * 2.1, size * 0.95)} ${end.at(size * 1.6)} ${end.at(size * 2.1, -size * 0.95)}" fill="${color}"/><circle cx="${f(cx)}" cy="${f(cy)}" r="${f(size * 0.42)}" fill="${color}"/>` };
}

function doubledHead(end, size, color) {
  const plain = HEADS.arrow(end, size, color);
  return { ...plain, svg: `${plain.svg}<polyline points="${end.at(size * 3.5, size * 1.05)} ${end.at(size * 2.4)} ${end.at(size * 3.5, -size * 1.05)}" fill="none" stroke="${color}" stroke-width="${f(size * 0.3)}"/>` };
}
const OWN_ARROWS = { iron: spearHead, inlay: doubledHead };

function capEnd(points, kind, r, size, color) {
  if (!kind) return { points, svg: "" };
  const end = endOf(points);
  const { cut, svg } = kind === "arrow" && OWN_ARROWS[r.lineStyle] ? OWN_ARROWS[r.lineStyle](end, size, color) : HEADS[kind](end, size, color, r.wallColor);
  return { points: [...points.slice(0, -1), end.point(Math.min(cut, end.length - 0.5))], svg };
}

/**
 * @param {import("../types.d.ts").Recipe} r
 * @param {{ points: number[][], color: string, kind?: string, head?: string, tail?: string, scale?: number }} link
 * @returns {string}
 */
function renderConnector(r, { points, color, kind = "solid", head = "", tail = "", scale = 1 }) {
  const { path, dash, head: fixedHead, draw } = LINES[r.lineStyle];
  const full = lineWidth(r) * (fixedHead ? 1 : scale);
  const size = headSize(r, full);
  const front = capEnd(points, head, r, size, color);
  const back = capEnd([...front.points].reverse(), tail, r, size, color);
  const middle = [...back.points].reverse();
  const d = path(middle, scale);
  if (draw) return draw({ d, points: middle, width: kind === "thick" ? full * 1.35 : full, color, kind, r, scale }) + front.svg + back.svg;
  const stroke = (width, ink, more = "") => `<path d="${d}" fill="none" stroke="${ink}" stroke-width="${f(width)}" stroke-linejoin="round"${more}/>`;
  const line = kind === "dashed" ? stroke(r.lineStyle === "iron" ? full : full * 0.5, color, ` stroke-dasharray="${dash}"`)
    : r.lineStyle === "rail" ? stroke(full, color) + stroke(full - 2.2, r.nodeSurface, ' stroke-dasharray="8,8" stroke-dashoffset="-3"')
    : stroke(kind === "thick" ? full * 1.35 : full, color);
  return line + front.svg + back.svg;
}

function renderStops(r, links, scale = 1) {
  if (r.lineStyle !== "metro") return "";
  const size = r.strokeWeight * scale;
  return links.filter((link) => !link.tail).map(({ points: [[x, y]] }) =>
    `<circle cx="${f(x)}" cy="${f(y)}" r="${f(size * 2.5)}" fill="${r.nodeSurface}" stroke="${r.inkColor}" stroke-width="${f(size * 1.2)}"/>`).join("");
}

function loopsIn(edges, leaving, arriving) {
  const returning = new Set();
  const open = new Map();
  const visit = (id) => {
    open.set(id, true);
    for (const edge of leaving.get(id) || []) {
      if (open.get(edge.to)) returning.add(edge);
      else if (!open.has(edge.to)) visit(edge.to);
    }
    open.set(id, false);
  };
  const ids = edges.map((edge) => edge.from);
  for (const id of [...ids.filter((id) => !arriving.has(id)), ...ids]) if (!open.has(id)) visit(id);
  return returning;
}

function routeColours(r, edges) {
  if (r.lineStyle !== "metro") return new Map();
  const wheel = [...new Set([r.linkColor, r.accentColor, r.trimColor, r.mutedColor].map((colour) => adjustForContrast(colour, r.wallColor, 3)))];
  const [leaving, arriving] = ["from", "to"].map((end) => {
    const ways = new Map();
    for (const edge of edges) ways.set(edge[end], [...(ways.get(edge[end]) || []), edge]);
    return ways;
  });
  const returning = loopsIn(edges, leaving, arriving);
  const colours = new Map();
  const colourInto = (id) => {
    const ways = (arriving.get(id) || []).filter((edge) => !returning.has(edge));
    return ways.length === 1 ? colourOf(ways[0]) : r.inkColor;
  };
  const colourOf = (edge) => {
    if (!colours.has(edge)) {
      const ways = leaving.get(edge.from);
      const before = colourInto(edge.from);
      const first = Math.max(0, wheel.indexOf(before));
      colours.set(edge, ways.length === 1 ? before : wheel[(first + ways.indexOf(edge)) % wheel.length]);
    }
    return colours.get(edge);
  };
  edges.forEach(colourOf);
  return colours;
}

const elbows = (points) => points.reduce((d, [x, y], i) => {
  if (!i) return `M ${x},${y}`;
  const [px, py] = points[i - 1];
  const next = points[i + 1];
  const along = y === py ? "H" : "V";
  if (!next) return `${d} ${along} ${along === "H" ? x : y}`;
  const [from, to] = [[x - Math.sign(x - px) * 8, y - Math.sign(y - py) * 8], [x + Math.sign(next[0] - x) * 8, y + Math.sign(next[1] - y) * 8]];
  return `${d} ${along} ${along === "H" ? from[0] : from[1]} Q ${x},${y} ${to[0]},${to[1]}`;
}, "");

const HEAD_OF = { "arrow-open": "open" };
function renderExampleLink(r, p, { points, color, width, dash = "", marker = "arrow" }, scale = 0.8) {
  if (!isFineLine(r)) return renderConnector(r, { points, color, kind: dash ? "dashed" : "solid", head: HEAD_OF[marker] || "arrow", scale });
  const look = `stroke="${color}" stroke-width="${width}"${dash ? ` stroke-dasharray="${dash}"` : ""} marker-end="url(#${p}-${marker})"`;
  const [[x1, y1], [x2, y2]] = points;
  return points.length === 2 ? `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${look}/>` : `<path d="${elbows(points)}" fill="none" ${look}/>`;
}
return { isFineLine, lineWidth, inkOf, renderConnector, renderStops, routeColours, renderExampleLink };
})();

const dsgModule16 = (() => {
const { FONT, escapeHtml } = dsgModule4;
const { isPaint, legible } = dsgModule6;
const { inkOf, isFineLine } = dsgModule15;
const { FONT_MONO } = dsgModule7;
const { getGlassMaskColor } = dsgModule13;

const ROOM = 3;
const lettersIn = (text) => [...text].reduce((sum, ch) => sum + (ch.charCodeAt(0) > 0x2e7f ? 11.6 : 7.4), 0);
const wordsOf = (text) => text.split(/(?<=\s)|(?<=[\u2e80-\uffff])|(?=[\u2e80-\uffff])/u);

function gapsIn(row, inks) {
  const crossing = inks.filter((ink) => ink.y < row.y + row.h && ink.y + ink.h > row.y && ink.x < row.x + row.w + ROOM && ink.x + ink.w > row.x - ROOM);
  const gaps = [];
  let from = row.x;
  for (const { x, w } of [...crossing.sort((a, b) => a.x - b.x), { x: row.x + row.w + ROOM, w: 0 }]) {
    if (x - ROOM > from) gaps.push({ x: from, w: x - ROOM - from });
    from = Math.max(from, x + w + ROOM);
  }
  return gaps;
}

function shareOut(title, gaps) {
  const words = wordsOf(title);
  const parts = [];
  for (const { x, w } of gaps) {
    let text = "";
    while (words.length && lettersIn((text + words[0]).trim()) <= w) text += words.shift();
    if (text.trim()) parts.push({ x, text: text.trim() });
  }
  return words.length ? [] : parts;
}

function platesFor(r, { x, y, w, title = "" }, inks) {
  if (!title) return [];
  const plate = (at, text) => ({ x: at - 7, y: y + 8, w: Math.min(w - 16, lettersIn(text) + 14), h: 18, text });
  if (!inks.length) return [plate(x + 15, title)];
  const gaps = gapsIn({ x: x + 15, y: y + 11, w: w - 24, h: 12 }, inks);
  const roomy = gaps.find((gap) => gap.w >= lettersIn(title));
  if (roomy) return [plate(roomy.x, title)];
  const parts = shareOut(title, gaps);
  return parts.length ? parts.map((part) => plate(part.x, part.text)) : [plate(x + 15, title)];
}

function namesOf(r, plan) {
  const inks = isFineLine(r) ? [] : (plan.edges || []).flatMap((edge) => inkOf(r, edge));
  return (plan.kind === "sequence" ? plan.groups : plan.clusters).map((group) => platesFor(r, group, inks));
}

const renderName = (r, plates) => plates.map(({ x, y, w, h, text }) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(r.nodeRadius, 2)}" fill="${getGlassMaskColor(r)}"/>
        <text x="${x + 7}" y="${y + 13}" fill="${isPaint(r.zoneFace) ? legible(r.mutedColor, getGlassMaskColor(r)) : r.mutedColor}" font-size="${FONT.label}" font-weight="600" font-family="${FONT_MONO}" letter-spacing="0.06em">${escapeHtml(text)}</text>`).join("");
return { namesOf, renderName };
})();

const dsgModule17 = (() => {
const { FONT, escapeHtml, textWidth } = dsgModule4;
const { blendHex, hexToRgbStr, isDarkHex, legible } = dsgModule6;
const { FONT_MONO } = dsgModule7;
const { handLine, roundedPath } = dsgModule8;
const { getGlassMaskColor, renderGlassPane, renderRoofs } = dsgModule13;
const { namesOf, renderName } = dsgModule16;

function sequenceBody(r, p, plan, { tone, drawLink, drawNode, stops, behind }) {
  const glass = getGlassMaskColor(r);
  const ink = hexToRgbStr(r.inkColor);
  const rx = Math.min(r.nodeRadius, 2);
  const byHand = r.nodeStyle === "sketchy";
  const inside = (x, y) => plan.blocks.some((b) => x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) || plan.groups.some((g) => x > g.x && x < g.x + g.w);
  const words = (lines, x, y, fill, anchor, more = "") => lines.map((line, i) =>
    `<text x="${x}" y="${+(y + i * 15).toFixed(1)}" fill="${fill}" font-size="${FONT.label}" font-family="${FONT_MONO}" text-anchor="${anchor}"${more}>${escapeHtml(line)}</text>`).join("");

  const titles = namesOf(r, plan);
  const groups = plan.groups.map((g, i) => `${renderGlassPane(r, p, g.x, g.y, g.w, g.h)}${renderName(r, titles[i])}`).join("");
  const lifelines = plan.lifelines.map((l) => `<path d="M${l.x} ${l.y1}V${l.y2}" stroke="rgba(${ink},0.34)" stroke-width="1" stroke-dasharray="3,3"/>`
    + (l.cut ? `<path d="M${l.x - 6} ${l.y2 - 6}l12 12m0-12l-12 12" stroke="${r.inkColor}" stroke-width="1.4"/>` : "")).join("");
  const blocks = plan.blocks.map((b) => renderGlassPane(r, p, b.x, b.y, b.w, b.h)).join("");
  const names = plan.blocks.filter((b) => b.kind !== "rect").map((b) => {
    const plate = (x, y, text) => (text ? `<rect x="${x - 4}" y="${y - 12}" width="${+(textWidth(text, FONT.label, 0.6) + 8).toFixed(1)}" height="16" fill="${glass}"/>${words([text], x, y, r.inkColor, "start", ' font-weight="500"')}` : "");
    return `<rect x="${b.x}" y="${b.y}" width="${+b.tab.toFixed(1)}" height="18" rx="${rx}" fill="${r.nodeSurface}" stroke="rgba(${ink},0.45)" stroke-width="1"/>
        <text x="${+(b.x + b.tab / 2).toFixed(1)}" y="${b.y + 12.5}" fill="${r.mutedColor}" font-size="9" font-weight="600" font-family="${FONT_MONO}" text-anchor="middle" letter-spacing="0.1em">${b.kind.toUpperCase()}</text>
        ${plate(+(b.x + b.tab + 10).toFixed(1), b.y + 13, b.label)}
        ${b.parts.map((q) => `<path d="M${b.x + 6} ${q.y}H${+(b.x + b.w - 6).toFixed(1)}" stroke="rgba(${ink},0.34)" stroke-width="1" stroke-dasharray="5,4"/>${plate(b.x + 14, q.y + 16, q.label)}`).join("")}`;
  }).join("\n        ");
  const barFill = blendHex(r.nodeSecondary, r.wallColor, 0.28);
  const bars = plan.bars.map((b) => `<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="${rx}" fill="${barFill}" stroke="${r.mutedColor}" stroke-width="0.9"/>`).join("");
  const labels = plan.messages.filter((m) => m.label).map(({ kind, lines, label: l }) => {
    const under = inside(l.x + l.w / 2, l.y + l.h / 2) ? glass : r.wallColor;
    return `<rect x="${l.x}" y="${l.y}" width="${l.w}" height="${l.h}" rx="${rx}" fill="${under}"/>${words(lines, +(l.start ? l.x + 4 : l.x + l.w / 2).toFixed(1), l.y + 11.5, legible(tone[kind][1], under), l.start ? "start" : "middle")}`;
  }).join("\n        ");
  const paper = isDarkHex(r.wallColor) ? blendHex(r.nodeSurface, r.accentColor, 0.18) : blendHex(r.nodeSurface, r.accentColor, 0.1);
  const notes = plan.notes.map((n) => {
    const face = `<path d="M${n.x} ${n.y}h${+(n.w - 10).toFixed(1)}l10 10v${n.h - 10}h${-n.w}z" fill="${paper}"`;
    const edge = byHand
      ? `${face}/><path d="${handLine([[n.x, n.y], [n.x + n.w - 10, n.y], [n.x + n.w, n.y + 10], [n.x + n.w, n.y + n.h], [n.x, n.y + n.h]], true, n.x + n.y)}" fill="none" stroke="${r.mutedColor}" stroke-width="1"/>`
      : `${face} stroke="${r.mutedColor}" stroke-width="0.9"/>`;
    return `${edge}<path d="M${+(n.x + n.w - 10).toFixed(1)} ${n.y}v10h10" fill="none" stroke="${r.mutedColor}" stroke-width="0.9"/>${words(n.lines, +(n.x + n.w / 2).toFixed(1), n.y + 18, legible(r.inkColor, paper), "middle")}`;
  }).join("");
  return `${groups}${renderRoofs(r, plan.groups)}${behind}
        ${blocks}
        ${lifelines}
        ${bars}
        ${names}
        ${labels}
        <g data-layer="connectors" style="cursor:pointer">
          ${plan.messages.map(drawLink).join("\n          ")}${stops(plan.messages)}
        </g>
        ${notes}
        ${plan.nodes.map(drawNode).join("")}
        ${plan.foot.map(({ id, ...n }) => drawNode(n)).join("")}`;
}

function flowBody(r, p, plan, { colourOf, drawLink, drawNode, stops, behind, zones = plan.clusters.map(() => ({ r, p })), marksItems = false }) {
  const zoneAt = (l) => plan.clusters.findLastIndex((c) => l.x + l.w / 2 > c.x && l.x + l.w / 2 < c.x + c.w && l.y + l.h / 2 > c.y && l.y + l.h / 2 < c.y + c.h);
  const under = (l) => (zoneAt(l) < 0 ? r.wallColor : getGlassMaskColor(zones[zoneAt(l)].r));

  const names = namesOf(r, plan);
  const paneOf = (c, i) => `${renderGlassPane(zones[i].r, zones[i].p, c.x, c.y, c.w, c.h)}${renderName(zones[i].r, names[i])}`;
  const panes = plan.clusters.map((c, i) => (!marksItems || c.id === undefined ? paneOf(c, i) : `<g data-zone="${escapeHtml(c.id)}">${paneOf(c, i)}</g>`)).join("");
  const mark = (i) => (marksItems ? ` data-edge="${i}"` : "");
  const reach = (e, i) => (marksItems ? `<path${mark(i)} d="${roundedPath(e.points, 8)}" fill="none" stroke="transparent" stroke-width="14"/>` : "");
  const labels = plan.edges.map((e, i) => [e.label, colourOf(e), i]).filter(([l]) => l).map(([l, color, i]) =>
    `<rect${mark(i)} x="${l.x}" y="${l.y}" width="${l.w}" height="${l.h}" rx="${Math.min(r.nodeRadius, 2)}" fill="${under(l)}"/>` +
    `<text${mark(i)} x="${l.x + l.w / 2}" y="${l.y + 13}" fill="${legible(color, under(l))}" font-size="${FONT.label}" font-family="${FONT_MONO}" text-anchor="middle">${escapeHtml(l.text)}</text>`
  ).join("\n        ");
  return `${panes}${renderRoofs(r, plan.clusters, (c) => zones[plan.clusters.indexOf(c)].r)}${behind}
        <g data-layer="connectors" style="cursor:pointer">
          ${plan.edges.map((e, i) => drawLink(e) + reach(e, i)).join("\n          ")}
        </g>
        ${labels}
        ${plan.nodes.map(drawNode).join("")}${stops(plan.edges)}`;
}
return { sequenceBody, flowBody };
})();

const dsgModule18 = (() => {
const { blendHex, contrastRatio, isDarkHex } = dsgModule6;
const { f, rect } = dsgModule9;

const inside = ({ x, y, w, h }, by) => ({ x: x + by, y: y + by, w: w - by * 2, h: h - by * 2 });
const rounded = (box, by, rx, more) => {
  const { x, y, w, h } = inside(box, by);
  return rect(x, y, w, h, "none", ` rx="${f(Math.max(0, rx - by))}" ${more}`);
};
const evenly = (length, size) => {
  const count = Math.max(1, Math.round(length / size));
  return Array.from({ length: count + 1 }, (_, i) => (length * i) / count);
};
const cells = (length, size) => evenly(length, size).slice(0, -1).map((at, i, all) => ({ at, size: length / all.length, i }));

function steppedPath({ x, y, w, h }, step) {
  const s = f(step);
  return `M${f(x + step)} ${f(y)}H${f(x + w - step)}v${s}h${s}V${f(y + h - step)}h${-s}v${s}H${f(x + step)}v${-s}h${-s}V${f(y + step)}h${s}Z`;
}

function tileStrip({ x, y, w, h }, { ground, line, bloom, leaf }, alongY = false) {
  const size = alongY ? w : h;
  const at = (one) => (alongY ? [x, y + one.at, w, one.size] : [x + one.at, y, one.size, h]);
  const all = cells(alongY ? h : w, size);
  const shape = (draw, turns = [0, 1]) => all.filter((one) => turns.includes(one.i % 2)).map((one) => draw(...at(one))).join("");
  const lozenge = (share) => (a, b, c, d) => `M${f(a + c / 2)} ${f(b + d * share)}L${f(a + c * (1 - share))} ${f(b + d / 2)}L${f(a + c / 2)} ${f(b + d * (1 - share))}L${f(a + c * share)} ${f(b + d / 2)}Z`;
  const corners = (a, b, c, d) => {
    const [p, q] = [c * 0.32, d * 0.32];
    return `M${f(a)} ${f(b)}h${f(p)}L${f(a)} ${f(b + q)}ZM${f(a + c)} ${f(b)}v${f(q)}L${f(a + c - p)} ${f(b)}ZM${f(a)} ${f(b + d)}v${f(-q)}L${f(a + p)} ${f(b + d)}ZM${f(a + c)} ${f(b + d)}h${f(-p)}L${f(a + c)} ${f(b + d - q)}Z`;
  };
  return rect(x, y, w, h, ground)
    + `<path d="${shape(corners)}" fill="${leaf}"/><path d="${shape(lozenge(0.12), [0])}" fill="${bloom}"/><path d="${shape(lozenge(0.12), [1])}" fill="${leaf}"/>`
    + `<path d="${shape(lozenge(0.36))}" fill="${ground}"/>`
    + rect(x, y, w, h, "none", ` stroke="${line}" stroke-width="0.7"`);
}

function checkers({ x, y, w, h }, ink) {
  const all = cells(w, h / 2);
  return `<path d="${all.map(({ at, size, i }) => `M${f(x + at)} ${f(y + (i % 2 ? h / 2 : 0))}h${f(size)}v${f(h / 2)}h${f(-size)}z`).join("")}" fill="${ink}"/>`;
}

function lattice({ x, y, w, h }, line, width = 0.8) {
  const crossed = cells(h, w).map(({ at, size }) => {
    const [top, middle, bottom] = [y + at, y + at + size / 2, y + at + size].map(f);
    return `M${f(x)} ${top}L${f(x + w)} ${bottom}M${f(x + w)} ${top}L${f(x)} ${bottom}M${f(x + w / 2)} ${top}L${f(x + w)} ${middle}L${f(x + w / 2)} ${bottom}L${f(x)} ${middle}Z`;
  }).join("");
  return `<path d="${crossed}" fill="none" stroke="${line}" stroke-width="${width}"/>` + rect(x, y, w, h, "none", ` stroke="${line}" stroke-width="${width}"`);
}

function eaves({ x, y, w }, thick, { tile, edge }) {
  const out = 5;
  const drops = cells(w - 6, 7);
  const low = f(y + thick * 0.55);
  const roof = `M${f(x - out - 1.5)} ${f(y - 3.4)}Q${f(x - out + 2)} ${f(y - 1.6)} ${f(x + 3)} ${f(y - 1.8)}H${f(x + w - 3)}Q${f(x + w + out - 2)} ${f(y - 1.6)} ${f(x + w + out + 1.5)} ${f(y - 3.4)}`
    + `Q${f(x + w + out)} ${low} ${f(x + w - 3)} ${low}${drops.map(({ size }) => `a${f(size / 2)} ${f(thick * 0.5)} 0 0 1 ${f(-size)} 0`).join("")}Q${f(x - out)} ${low} ${f(x - out - 1.5)} ${f(y - 3.4)}Z`;
  const ribs = drops.slice(1).map(({ at }) => `M${f(x + 3 + at)} ${f(y - 1.4)}V${low}`).join("");
  return `<path d="${roof}" fill="${tile}" stroke="${edge}" stroke-width="0.9" stroke-linejoin="round"/><path d="${ribs}" stroke="${edge}" stroke-opacity="0.55" stroke-width="0.7"/>`;
}

const studs = (xs, ys, fill) => `<path d="${xs.flatMap((x) => ys.map((y) => `M${f(x)} ${f(y)}h0`)).join("")}" stroke="${fill}" stroke-width="3.4" stroke-linecap="round"/>`;

function waves({ x, y, w, h }, long, tall) {
  const all = cells(w, long);
  return { from: `M${f(x)} ${f(y + tall)}`, crest: all.map(({ size }) => `q${f(size * 0.25)} ${f(-tall * 2)} ${f(size * 0.5)} 0t${f(size * 0.5)} 0`).join(""), bottom: y + h };
}

function surfBand(box, thick, rx, fill) {
  const inset = 1;
  const round = Math.max(0, Math.min(rx, box.h / 2) - inset);
  const { x, y, w, h } = inside(box, inset);
  const top = y + h - thick;
  const bite = thick < round ? round - Math.sqrt(round * round - (round - thick) ** 2) : 0;
  const { from, crest } = waves({ x: x + bite, y: top - 1.8, w: w - bite * 2, h: thick }, 15, 1.8);
  const corner = Math.min(round, thick);
  return `<path d="${from}${crest}${thick < round ? "" : `V${f(y + h - round)}`}A${f(round)} ${f(round)} 0 0 1 ${f(x + w - round)} ${f(y + h)}H${f(x + round)}A${f(round)} ${f(round)} 0 0 1 ${f(x + bite)} ${f(thick < round ? top : y + h - corner)}Z" fill="${fill}"/>`;
}

const CUP_LID = 5;
const cupLean = ({ h }) => Math.min(4, h * 0.05);

function cupPath(box) {
  const { x, y, w, h } = box;
  const [lean, round] = [cupLean(box), Math.min(12, h * 0.2)];
  const side = lean * (1 - round / h);
  return `M${f(x)} ${f(y + 0.7)}H${f(x + w)}L${f(x + w - side)} ${f(y + h - round)}Q${f(x + w - lean)} ${f(y + h)} ${f(x + w - lean - round)} ${f(y + h)}H${f(x + lean + round)}Q${f(x + lean)} ${f(y + h)} ${f(x + side)} ${f(y + h - round)}Z`;
}

function milkTea(box, { milk, pearl, shine, lid, line, straw, isTight, tag }) {
  const { x, y, w, h } = box;
  const [lean, round] = [cupLean(box), Math.min(12, h * 0.2)];
  const size = isTight ? 1.9 : tag ? 2.4 : 3.1;
  const shallow = isTight || tag;
  const thick = isTight ? 3 : CUP_LID;
  const drips = cells(w - 3, 26).map(({ size: long, i }) => {
    const deep = [6, 3.4, 7.2, 4.6][i % 4];
    return `c${f(-long * 0.22)} 0 ${f(-long * 0.28)} ${deep} ${f(-long * 0.5)} ${deep}s${f(-long * 0.28)} ${-deep} ${f(-long * 0.5)} ${-deep}`;
  }).join("");
  const from = x + lean + round * 0.75;
  const row = cells(w - (from - x) * 2, size * 2.7).map(({ at, size: step, i }) => [from + at + step / 2, y + h - size - 1.8 - [0, 0.7, 0.2, 1][i % 4], i]);
  const edge = Math.max(2, Math.floor(row.length * (isTight ? 0.12 : 0.2)));
  const base = shallow ? row.filter(([, , i]) => i < edge || i >= row.length - edge) : row;
  const heap = [...base, ...base.filter(([, , i]) => (shallow ? i < edge - 1 && !(i % 2) || i >= row.length - edge && i < row.length - 1 && (row.length - i) % 2 === 0 : i % 5 === 1 && i < row.length - 1)).map(([cx, cy, i]) => [cx + size * 1.35, cy - size * 1.75, i])];
  const dots = (dx, dy) => heap.map(([cx, cy]) => `M${f(cx + dx)} ${f(cy + dy)}h0`).join("");
  const mouth = x + w - 19;
  const poke = `M${f(mouth)} ${f(y + 1)}L${f(mouth + 3.4)} ${f(y - 8)}`;
  return (shallow ? "" : `<path d="M${f(x + w - 1.5)} ${f(y + thick - 1)}${drips}Z" fill="${milk}"/>`)
    + `<path d="${dots(0, 0)}" stroke="${pearl}" stroke-width="${f(size * 2)}" stroke-linecap="round"/><path d="${dots(-size * 0.35, -size * 0.35)}" stroke="${shine}" stroke-opacity="0.55" stroke-width="${f(size * 0.55)}" stroke-linecap="round"/>`
    + (isTight ? "" : `<path d="${poke}" stroke="${line}" stroke-width="5.6"/><path d="${poke}" stroke="${straw}" stroke-width="3.8"/>`)
    + rect(x - 3, y - 0.4, w + 6, thick, lid, ` rx="${f(thick * 0.4)}" stroke="${line}" stroke-width="0.8"`);
}

const liftOver = ({ h }, isTight, tag) => (isTight ? 3 : tag && h < 90 ? 8 : 5);
const halo = (color, width) => `stroke="${color}" stroke-opacity="0.2" stroke-width="${width}"`;

const FACES = {
  "subway-sign": {
    corner: 6,
    edge: (r) => blendHex(r.nodeSurface, r.inkColor, 0.42),
    trim: (box, { ink, isHero, isTight }) => (isHero
      ? { svg: checkers({ x: box.x + 1.2, y: box.y + box.h - (isTight ? 5.4 : 8.2), w: box.w - 2.4, h: isTight ? 4 : 6.8 }, ink), lift: isTight ? 3 : 4 }
      : { svg: rect(box.x + 0.8, box.y + (isTight ? 1.8 : 4), box.w - 1.6, 1.5, ink), lift: isTight ? 0 : -1 }),
    rim: (r, { ink, isHero }) => (isHero ? ink : r.accentColor),
  },
  peranakan: {
    corner: 4,
    trim: (box, { r, isHero, isTight, tag }) => {
      const thick = isTight ? 5 : 9;
      const ground = isHero ? blendHex(r.accentColor, r.nodeSurface, 0.86) : r.nodeSurface;
      const strip = { x: box.x + 0.8, y: box.y + box.h - thick - 0.8, w: box.w - 1.6, h: thick };
      return { svg: tileStrip(strip, { ground, line: r.inkColor, bloom: r.accentColor, leaf: r.trimColor }), lift: liftOver(box, isTight, tag) };
    },
    rim: (r) => r.trimColor,
  },
  stepped: {
    outline: (box) => steppedPath(box, 4),
    trim: (box, { r, ink, isHero, isTight }) => ({
      svg: `<path d="${steppedPath(inside(box, 3), 4)}" fill="none" stroke="${isHero ? ink : r.trimColor}" stroke-width="0.9"/>`
        + (isHero && !isTight ? `<path d="M${f(box.x + box.w / 2 - 9)} ${f(box.y + box.h)}l9 -6l9 6Z" fill="${ink}"/>` : ""),
      lift: 0,
    }),
    rim: (r, { ink, isHero }) => (isHero ? ink : r.trimColor),
    pill: (box, { r, rx }) => rounded(box, 3, rx, `stroke="${r.trimColor}" stroke-width="0.9"`),
  },
  "neon-sign": {
    edge: (r, isHero) => (isHero ? r.accentColor : r.linkColor),
    trim: (box, { stroke, rx, isHero }) => ({
      svg: rounded(box, 0, rx, halo(stroke, 6)) + rounded(box, 3.2, rx, `stroke="${stroke}" stroke-opacity="${isHero ? 0.95 : 0.4}" stroke-width="${isHero ? 1.3 : 0.7}"`),
      lift: 0,
    }),
    pill: (box, { stroke, rx }) => rounded(box, 0, rx, halo(stroke, 6)),
    rim: (_, { stroke }) => stroke,
  },
  "palace-gate": {
    corner: 0,
    trim: (box, { r, isHero, isTight, tag }) => {
      const thick = isTight ? 4 : tag ? 6 : 8;
      const roof = eaves(box, thick, { tile: r.trimColor, edge: r.inkColor });
      const rows = evenly(box.h - thick - 14, 9).map((at) => box.y + thick + 7 + at);
      const [left, right] = [[box.x + 7], [box.x + box.w - 7]];
      return { svg: roof + (isHero ? studs(tag ? right : [...left, ...right], rows, r.trimColor) : ""), lift: isTight ? -1 : -3 };
    },
    rim: (r) => r.trimColor,
  },
  lattice: {
    corner: 6,
    trim: (box, { r, ink, isHero }) => {
      const line = isHero ? ink : r.trimColor;
      const side = { y: box.y + 3, w: 6, h: box.h - 6 };
      return { svg: `<g${isHero ? ' stroke-opacity="0.8"' : ""}>${lattice({ ...side, x: box.x + 1 }, line)}${lattice({ ...side, x: box.x + box.w - 7 }, line)}</g>`, lift: 0 };
    },
    rim: (r, { ink, isHero }) => (isHero ? ink : r.trimColor),
  },
  surf: {
    trim: (box, { r, face, rx, isTight, tag }) => {
      const isPale = contrastRatio(face, r.nodeSurface) < 1.5;
      const [back, front] = isPale ? [0.24, 0.6] : [0.28, 0.72];
      const sea = isPale ? r.linkColor : r.nodeSurface;
      return {
        svg: surfBand(box, isTight ? 5.6 : 9.5, rx, blendHex(face, sea, back)) + surfBand(box, isTight ? 2.6 : 5, rx, blendHex(face, sea, front)),
        lift: liftOver(box, isTight, tag),
      };
    },
    rim: (r, { ink, isHero }) => (isHero ? ink : blendHex(r.nodeSurface, r.linkColor, isDarkHex(r.nodeSurface) ? 0.7 : 0.6)),
  },
  "boba-cup": {
    outline: cupPath,
    straw: { left: -5, right: 20 },
    trim: (box, { r, face, isTight, tag }) => {
      const isLight = isDarkHex(r.inkColor);
      const isPale = contrastRatio(face, r.nodeSurface) < 1.5;
      return {
        svg: milkTea(box, { milk: blendHex(face, isLight && isPale ? r.trimColor : "#fbeeda", isPale ? 0.36 : 0.6), pearl: "#1c1013", shine: "#f6dcc0", lid: isLight ? r.nodeSurface : r.inkColor, line: isLight ? r.inkColor : r.wallColor, straw: r.accentColor, isTight, tag }),
        lift: isTight ? 1 : tag ? 0 : 2,
      };
    },
    rim: (r) => r.trimColor,
    pill: (box, { r, rx }) => rounded(box, 3.4, rx, `stroke="${r.trimColor}" stroke-width="1.3"`),
  },
};
return { steppedPath, tileStrip, checkers, lattice, eaves, waves, FACES };
})();

const dsgModule19 = (() => {
const { adjustForContrast, blendHex, clamp, fillStyleOf, hexToRgb, isDarkHex, rgbToHex } = dsgModule6;
const { RECIPE } = dsgModule5;

const oneOf = (options) => (v) => (typeof v === "string" && options.includes(v) ? v : undefined);
const inRange = (lo, hi) => (v) => (typeof v === "number" && Number.isFinite(v) ? clamp(v, lo, hi) : undefined);
const upTo = (longest) => (v) => (typeof v === "string" ? v.slice(0, longest) : undefined);
const hexColor = (v) => {
  if (typeof v !== "string" || !/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(v)) return undefined;
  return rgbToHex(...hexToRgb(v));
};

/** @param {import("../types.d.ts").RecipeField} field */
function readerOf({ enum: options, type, minimum, maximum, maxLength, pattern }) {
  if (options) return oneOf(options);
  if (type === "number") return inRange(minimum, maximum);
  return pattern ? hexColor : upTo(maxLength);
}

const RECIPE_FIELDS = Object.fromEntries(Object.entries(RECIPE.properties).map(([key, field]) => [key, readerOf(field)]));
const OPTIONAL_FIELDS = Object.keys(RECIPE_FIELDS).filter((key) => !RECIPE.required.includes(key));

/**
 * @param {import("../types.d.ts").Recipe} recipe
 * @returns {import("../types.d.ts").Recipe}
 */
function withoutOptional(recipe) {
  const kept = Object.entries(recipe).filter(([key]) => !OPTIONAL_FIELDS.includes(key));
  return /** @type {import("../types.d.ts").Recipe} */ (Object.fromEntries(kept));
}

/**
 * @param {Record<string, unknown>} raw
 * @param {Partial<import("../types.d.ts").Recipe>} base
 * @returns {{ recipe: import("../types.d.ts").Recipe, invalid: string[] }}
 */
function sanitizeRecipe(raw, base) {
  const recipe = /** @type {import("../types.d.ts").Recipe} */ ({ ...base });
  const invalid = [];
  for (const [key, parse] of Object.entries(RECIPE_FIELDS)) {
    if (!Object.hasOwn(raw, key)) continue;
    const value = parse(raw[key]);
    if (value === undefined) invalid.push(key);
    else recipe[key] = value;
  }
  return { recipe, invalid };
}

/**
 * @param {import("../types.d.ts").Recipe} recipe
 * @param {string} hex
 * @returns {import("../types.d.ts").Recipe}
 */
function withMainColor(recipe, hex) {
  const seen = adjustForContrast(hex, recipe.wallColor, isDarkHex(recipe.wallColor) ? 3.5 : 2.4);
  return {
    ...recipe,
    accentColor: seen,
    linkColor: fillStyleOf(recipe) === "color-block" ? recipe.linkColor : seen,
    nodeHeroFill: blendHex(recipe.nodeSurface, seen, isDarkHex(recipe.nodeSurface) ? 0.2 : 0.11),
  };
}
return { RECIPE_FIELDS, OPTIONAL_FIELDS, withoutOptional, sanitizeRecipe, withMainColor };
})();

const dsgModule20 = (() => {
const { MATERIALS } = dsgModule5;
const { RECIPE_FIELDS } = dsgModule19;
const { FACE_COLOURS, contrastRatio, edgeStyleOf, hexToRgbStr, isPaint, legible, onSolid } = dsgModule6;
const { TINT, edgeOf, getGlassMaskColor, isGlass, isGround, zoneFillOf, zoneWith } = dsgModule13;

const MOST = 300;
const isStyle = (id) => Object.hasOwn(MATERIALS.nodeStyle, id);
const FILLS = Object.keys(MATERIALS.heroFace);
const OLD_FILLS = { flat: "light", solid: "accent" };
const fillIn = (look) => OLD_FILLS[look.fill] ?? look.fill;
const isFill = (id) => FILLS.includes(id) || Object.hasOwn(OLD_FILLS, id);
const isZoneEdge = (id) => id === "none" || isGround({ glassType: id });
const oneOf = (...rules) => (v) => (typeof v === "string" && rules.some((rule) => rule(v)) ? v : undefined);
const PARTS = {
  fill: oneOf(isFill),
  edge: oneOf(isZoneEdge, isStyle),
  fillColour: RECIPE_FIELDS.glassColor,
  edgeColour: RECIPE_FIELDS.glassBorderColor,
};

/**
 * @param {unknown} raw
 * @returns {import("../types.d.ts").Looks | undefined}
 */
function readLooks(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return undefined;
  const kept = Object.entries(raw).slice(0, MOST).flatMap(([id, look]) => {
    if (id.length > 1000 || !look || typeof look !== "object") return [];
    const parts = Object.entries(PARTS).map(([part, read]) => [part, read(look[part])]).filter(([, value]) => value !== undefined);
    return parts.length ? [[id, Object.fromEntries(parts)]] : [];
  });
  return Object.fromEntries(kept);
}

/**
 * @param {import("../types.d.ts").Recipe} r
 * @param {import("../types.d.ts").ItemLook} look
 * @returns {import("../types.d.ts").Recipe}
 */
function zoneRecipe(r, look) {
  const { edge, fillColour, edgeColour } = look;
  const fill = fillIn(look);
  const chosen = fill && isFill(fill) ? fill : zoneFillOf(r);
  const zone = zoneWith(fillColour && FACE_COLOURS[chosen] ? "light" : chosen, edge && isZoneEdge(edge) ? edge : edgeOf(r) || "none");
  const lookOf = (id) => MATERIALS.glassType[id]?.look ?? {};
  const { glassColor, glassOpacity } = fill ? lookOf(fill === TINT ? zone.glassType : fill) : {};
  const { glassBorderColor } = edge ? lookOf(edge === "none" ? zone.glassType : edge) : {};
  const recipe = {
    ...r,
    ...zone,
    ...(glassColor && glassOpacity && { glassOpacity }),
    glassColor: fillColour ?? (glassOpacity && glassColor) ?? r.glassColor,
    glassBorderColor: edgeColour ?? glassBorderColor ?? r.glassBorderColor,
  };
  return { ...recipe, mutedColor: legible(r.mutedColor, getGlassMaskColor(recipe)) };
}

/**
 * @param {import("../types.d.ts").Recipe} r
 * @param {import("../types.d.ts").ItemLook} look
 */
function boxRecipe(r, look) {
  const { edge, fillColour, edgeColour } = look;
  const fill = fillIn(look);
  const hasEdge = Boolean(edge && isStyle(edge));
  const isOwn = Boolean(fill) && (!isPaint(fill) || fill === "wood");
  const { glassColor, glassOpacity } = isGlass(fill) ? MATERIALS.glassType[fill].look : {};
  const recipe = {
    ...r,
    nodeStyle: hasEdge ? edge : r.nodeStyle,
    ...(hasEdge && !r.nodeFill && edgeStyleOf(r.nodeStyle) !== r.nodeStyle && { nodeFill: r.nodeStyle }),
    ...(fill === "light" && { nodeFill: "flat", heroFace: undefined, boxFace: undefined }),
    ...(edgeColour && { trimColor: edgeColour }),
  };
  const own = isOwn ? { fill, colour: fillColour ?? glassColor, haze: glassOpacity } : {};
  return { recipe, paint: { face: isOwn ? undefined : fillColour ?? r[FACE_COLOURS[fill]], line: edgeColour, ...own } };
}

const onFace = (r, face) => (contrastRatio(r.inkColor, face) >= 4.5
  ? { title: r.inkColor, sub: legible(r.mutedColor, face), tag: legible(r.mutedColor, face), line: `rgba(${hexToRgbStr(r.inkColor)},0.28)` }
  : onSolid(face));
return { FILLS, fillIn, readLooks, zoneRecipe, boxRecipe, onFace };
})();

const dsgModule21 = (() => {
const { FACE_COLOURS, blendHex, clamp, contrastRatio, fillStyleOf, hexToRgbStr, isDarkHex, legible, onSolid } = dsgModule6;
const { FACES } = dsgModule18;
const { onFace } = dsgModule20;
const { TINT, glassFactor, isGlass } = dsgModule13;

const KIND_OF_ROLE = { core: "hero", service: "primary", input: "input", ext: "ext", opt: "opt", sandbox: "sandbox", store: "store" };
const OUTLINE = { interchange: 2.8, "station-sign": 1.4, balcony: 1.2, "subway-sign": 1.2, peranakan: 1.4, stepped: 1.4, "neon-sign": 1.8, "palace-gate": 1.4, lattice: 1.4, surf: 1.4, "boba-cup": 1.4 };
const PLAQUE_RIM = 3.6;

const SOLID_FACES = {
  "solid-hero": { hero: "accentColor", input: "inkColor" },
  "color-block": { hero: "accentColor", input: "linkColor", sandbox: "trimColor" },
  interchange: { hero: "accentColor" },
  "station-sign": { hero: "accentColor", input: "inkColor", sandbox: "trimColor" },
  balcony: { hero: "accentColor" },
  "subway-sign": { hero: "accentColor" },
  peranakan: { hero: "accentColor" },
  stepped: { hero: "accentColor" },
  "palace-gate": { hero: "accentColor" },
  lattice: { hero: "accentColor" },
  surf: { hero: "accentColor" },
  "boba-cup": { hero: "trimColor" },
};

const FACE_OF = {
  primary: (r) => r.nodeSurface,
  hero: (r) => r.nodeHeroFill,
  sandbox: (r) => blendHex(r.nodeSurface, r.accentColor, isDarkHex(r.nodeSurface) ? 0.12 : 0.06),
  input: (r) => r.nodeSecondary,
  ext: (r) => blendHex(r.nodeSurface, r.nodeSecondary, 0.55),
  opt: (r) => r.nodeSecondary,
  store: (r) => blendHex(r.nodeSecondary, r.wallColor, 0.28),
};

const LINE_OF = {
  primary: (r) => ({ stroke: r.inkColor }),
  hero: (r, sw) => ({ stroke: r.accentColor, strokeWidth: Math.max(1.2, sw + 0.25) }),
  sandbox: (r, sw) => ({ stroke: `rgba(${hexToRgbStr(r.accentColor)},0.62)`, dash: ' stroke-dasharray="4,4"', strokeWidth: Math.max(1.1, sw) }),
  input: (r) => ({ stroke: r.mutedColor }),
  ext: (r) => ({ stroke: `rgba(${hexToRgbStr(r.inkColor)},0.42)` }),
  opt: (r) => ({ stroke: `rgba(${hexToRgbStr(r.inkColor)},0.36)`, dash: ' stroke-dasharray="4,3"' }),
  store: (r) => ({ stroke: r.mutedColor }),
};


const GLASS_HAZE = 0.5;
const OWN_FACE = { hero: "heroFace", primary: "boxFace" };

/**
 * @param {import("../types.d.ts").Recipe} r
 * @param {string} kind
 * @returns {string}
 */
function faceIdOf(r, kind) {
  const own = r[OWN_FACE[kind]];
  if (own) return own;
  const field = SOLID_FACES[fillStyleOf(r)]?.[kind];
  if (field) return Object.keys(FACE_COLOURS).find((id) => FACE_COLOURS[id] === field);
  return kind === "hero" && fillStyleOf(r) === "wood-core" ? "wood" : "light";
}

/**
 * @param {import("../types.d.ts").Recipe} r
 * @param {string} kind
 * @param {{ fill?: string, colour?: string, haze?: number }} [own]
 * @returns {{ fill: "solid" | "wood" | "light" | "tint" | "glass" | "none", colour: string }}
 */
function faceOf(r, kind, own = {}) {
  const id = own.fill ?? faceIdOf(r, kind);
  if (FACE_COLOURS[id]) return { fill: "solid", colour: r[FACE_COLOURS[id]] };
  const colour = own.colour ?? colourOf(r, kind);
  if (id === "none") return { fill: "none", colour: r.wallColor };
  if (id === TINT || isGlass(id)) return { fill: id === TINT ? "tint" : "glass", colour: blendHex(r.wallColor, colour, clamp(hazeOf(r, own) * glassFactor(id), 0.1, 0.9)) };
  return { fill: id === "wood" ? "wood" : "light", colour };
}

const solidFieldsOf = (r) => [...new Set(["hero", "input", "sandbox", "primary"].map((kind) => FACE_COLOURS[faceIdOf(r, kind)]).filter(Boolean))];

const WOODEN = ["hero", "primary"];
const woodsOf = (r) => WOODEN.filter((kind) => faceIdOf(r, kind) === "wood");
const grainOf = (p, kind) => `url(#${p}-wood-grain${kind === "hero" ? "" : `-${kind}`})`;

const hazeOf = (r, own = {}) => own.haze ?? r.nodeGlassOpacity ?? GLASS_HAZE;
const colourOf = (r, kind) => (FACE_OF[kind] ?? FACE_OF.primary)(r);
function paneOf(r, kind, own = {}) {
  const glassType = own.fill ?? faceIdOf(r, kind);
  if (!isGlass(glassType)) return null;
  const [glassColor, glassOpacity] = [own.colour ?? colourOf(r, kind), hazeOf(r, own)];
  return { glassType, glassColor, glassOpacity, name: `pane-${glassType}-${glassColor.slice(1)}-${Math.round(glassOpacity * 100)}` };
}
const panesOf = (r) => WOODEN.map((kind) => paneOf(r, kind)).filter(Boolean);
function grainOfOwn(r, kind, own = {}) {
  if (own.fill !== "wood") return null;
  const colour = own.colour ?? colourOf(r, kind);
  return { colour, name: `grain-${colour.slice(1)}` };
}
const glassOn = (p, kind, r, own) => {
  const pane = paneOf(r, kind, own);
  return pane && { fill: `url(#${p}-${pane.name}-glass-fill)`, sheen: pane.glassType === "fluted" ? "" : `url(#${p}-${pane.name}-glass-sheen)` };
};
const woodOn = (p, kind, r, own) => {
  const grain = grainOfOwn(r, kind, own);
  return grain ? `url(#${p}-${grain.name})` : grainOf(p, kind);
};
const ownOf = (paint) => (paint?.fill ? { fill: paint.fill, colour: paint.colour, haze: paint.haze } : {});

const solidFace = (r, kind) => (faceOf(r, kind).fill === "solid" ? faceOf(r, kind).colour : null);

const dimFor = (r, face) => (contrastRatio(r.inkColor, face) < 4.5 ? onSolid(face) : null);
const PURE = { "#ffffff": "rgba(255,255,255,0.75)", "#000000": "rgba(0,0,0,0.6)" };
const clearFor = (r, face) => {
  const on = dimFor(r, face);
  if (!on || contrastRatio(on.title, face) >= 4.5) return on;
  const ink = contrastRatio("#ffffff", face) >= contrastRatio("#000000", face) ? "#ffffff" : "#000000";
  return { title: ink, sub: ink, tag: ink, line: PURE[ink] };
};
const SEE_THROUGH = ["tint", "glass", "none"];
const nearFace = (face, colour) => contrastRatio(face, colour) < 1.5;
const trimOn = (face, colour) => (nearFace(face, colour) ? onSolid(face).title : colour);

/**
 * @param {import("../types.d.ts").Recipe} r
 * @param {string} kind
 * @param {{ p?: string, paint?: import("../types.d.ts").Paint }} [options]
 */
function boxLook(r, kind, { p = "", paint } = {}) {
  const sw = r.strokeWeight >= 1.6 ? 1.5 : 1.05;
  const isHero = kind === "hero";
  const fillStyle = fillStyleOf(r);
  const own = ownOf(paint);
  const { fill: filled, colour } = faceOf(r, kind, own);
  const solid = filled === "solid" ? colour : null;
  const isDashed = kind === "opt" || kind === "sandbox";
  const face = FACES[r.nodeStyle];

  const glass = filled === "glass" ? glassOn(p, kind, r, own) : null;
  let fill = filled === "wood" ? woodOn(p, kind, r, own) : glass ? glass.fill : colour;
  let { stroke, dash = "", strokeWidth = sw } = (LINE_OF[kind] ?? LINE_OF.primary)(r, sw);
  if (solid || fillStyle === "color-block") stroke = r.inkColor;
  if (fillStyle === "color-block") strokeWidth = Math.max(sw, r.strokeWeight);
  if (OUTLINE[r.nodeStyle]) strokeWidth = isDashed ? Math.min(2, OUTLINE[r.nodeStyle]) : OUTLINE[r.nodeStyle];
  if (r.nodeStyle === "interchange" && kind === "input") stroke = r.inkColor;
  if (r.nodeStyle === "balcony" && isHero) [stroke, strokeWidth] = [r.trimColor, PLAQUE_RIM];
  if (face?.edge && !isDashed) stroke = face.edge(r, isHero);
  const { face: painted, line } = paint || {};
  if (painted) fill = painted;
  if (line) stroke = line;
  const sheen = !painted && glass?.sheen || "";

  const onFill = painted ? onFace(r, painted) : solid ? onSolid(solid) : SEE_THROUGH.includes(filled) ? clearFor(r, colour) : dimFor(r, colour);
  const accented = kind === "hero" || kind === "sandbox";
  const [inkRgb, accRgb] = [r.inkColor, r.accentColor].map(hexToRgbStr);
  return {
    fill,
    sheen,
    face: painted || (OWN_FACE[kind] || own.fill ? colour : r.nodeSurface),
    stroke,
    strokeWidth,
    dash,
    onFill,
    title: onFill ? onFill.title : r.inkColor,
    sub: onFill ? onFill.sub : r.mutedColor,
    tag: onFill ? onFill.tag : accented ? legible(r.accentColor, /^#/.test(fill) ? fill : r.nodeHeroFill) : r.mutedColor,
    tagLine: onFill ? onFill.line : accented ? `rgba(${accRgb},0.50)` : `rgba(${inkRgb},0.28)`,
  };
}

/**
 * @param {import("../types.d.ts").Recipe} r
 * @param {boolean} isHero
 * @param {{ p?: string, paint?: import("../types.d.ts").Paint }} [options]
 */
function diamondLook(r, isHero, { p = "", paint } = {}) {
  const own = ownOf(paint);
  const kind = isHero ? "hero" : r.boxFace || own.fill ? "primary" : null;
  const { fill: filled, colour } = kind ? faceOf(r, kind, own) : faceOf({ ...r, heroFace: undefined }, fillStyleOf(r) === "solid-hero" ? "hero" : "sandbox");
  const solid = filled === "solid" ? colour : null;
  const { face: painted, line } = paint || {};
  const glass = kind && filled === "glass" && !painted ? glassOn(p, kind, r, own) : null;
  const fill = painted || solid || (!kind ? r.nodeSurface : filled === "wood" ? woodOn(p, kind, r, own) : glass ? glass.fill : colour);
  const isPlaque = r.nodeStyle === "balcony" && isHero;
  const face = FACES[r.nodeStyle];
  const stroke = line || (isPlaque ? r.trimColor : face?.edge ? face.edge(r, isHero) : isHero && !solid ? r.accentColor : r.inkColor);
  const onFill = painted ? onFace(r, painted) : solid ? onSolid(solid) : SEE_THROUGH.includes(filled) ? clearFor(r, colour) : dimFor(r, kind ? colour : r.nodeSurface);
  const title = onFill ? onFill.title : r.inkColor;
  return {
    fill,
    sheen: glass?.sheen || "",
    stroke,
    strokeWidth: isPlaque ? PLAQUE_RIM : OUTLINE[r.nodeStyle] || (isHero ? Math.max(1.2, r.strokeWeight + 0.15) : Math.max(1, r.strokeWeight)),
    title,
    sub: solid && !painted ? title : onFill ? onFill.sub : r.mutedColor,
  };
}
return { KIND_OF_ROLE, OUTLINE, PLAQUE_RIM, SOLID_FACES, GLASS_HAZE, OWN_FACE, faceIdOf, faceOf, solidFieldsOf, WOODEN, woodsOf, grainOf, paneOf, panesOf, grainOfOwn, solidFace, nearFace, trimOn, boxLook, diamondLook, FACE_COLOURS };
})();

const dsgModule22 = (() => {
const { FONT, LINE, textWidth, wrapText } = dsgModule4;

const CYL_RY = 6;
const HEX_INSET = 16;

function measure(node, horizontal, inLabels, outCount) {
  const maxW = node.shape === "diamond" ? 150 : 230;
  const titleLines = wrapText(node.lines[0], FONT.title, 0.58, maxW);
  const subLines = node.lines.slice(1).flatMap((l) => wrapText(l, FONT.sub, 0.6, maxW + 10));
  const tw = Math.max(
    ...titleLines.map((l) => textWidth(l, FONT.title, 0.58)),
    ...subLines.map((l) => textWidth(l, FONT.sub, 0.6)),
  );
  const th = titleLines.length * LINE.title + subLines.length * LINE.sub;
  let w;
  let h;
  if (node.shape === "bar") {
    [w, h] = horizontal ? [12, 64] : [96, 12];
  } else if (node.shape === "diamond" && !tw) {
    [w, h] = [72, 52];
  } else if (node.shape === "diamond") {
    w = Math.max(132, tw * 1.35 + 56);
    h = Math.max(72, th * 1.5 + 40);
  } else {
    w = Math.max(132, tw + 40);
    h = Math.max(52, th + 30);
    if (node.shape === "pill") w = Math.max(w, tw + h);
    if (node.shape === "store") h += CYL_RY * 2;
    if (node.shape === "hex") w = Math.max(w, tw + 24 + HEX_INSET * 2);
  }

  const slots = horizontal ? inLabels.map(() => 20) : inLabels.map((lw) => Math.max(22, lw + 12));
  const inNeed = slots.reduce((a, b) => a + b, 0) + 16;
  const outNeed = outCount * (horizontal ? 20 : 24) + 16;
  const need = Math.max(inNeed, outNeed) * (node.shape === "diamond" ? 1.35 : 1);
  if (horizontal) h = Math.max(h, need);
  else w = Math.max(w, need);
  return { w: Math.ceil(w / 4) * 4, h: Math.ceil(h / 4) * 4, titleLines, subLines };
}

function outline(it, off, horizontal) {
  if (it.dummy) return 0;
  const half = it.main / 2;
  off = Math.min(Math.abs(off), it.half);
  if (it.node.shape === "diamond") return half * (1 - off / it.half);
  if (it.node.shape === "store" && !horizontal) return half - CYL_RY * (1 - Math.sqrt(1 - (off / it.half) ** 2));
  if (it.node.shape === "hex") {
    if (horizontal) return half - HEX_INSET * (off / it.half);
    return off > it.half - HEX_INSET ? half * ((it.half - off) / HEX_INSET) : half;
  }
  if (it.node.shape === "pill") {
    const r = Math.min(half, it.half);
    const into = off - (it.half - r);
    return into > 0 ? half - r + Math.sqrt(Math.max(0, r * r - into * into)) : half;
  }
  return half;
}

function reach(it, off, horizontal) {
  if (it.dummy) return 0;
  const need = Math.abs(off);
  if (outline(it, it.half, horizontal) >= need) return it.half;
  let [lo, hi] = [0, it.half];
  for (let k = 0; k < 24; k++) {
    const mid = (lo + hi) / 2;
    if (outline(it, mid, horizontal) >= need) lo = mid;
    else hi = mid;
  }
  return lo;
}
return { CYL_RY, HEX_INSET, measure, outline, reach };
})();

const dsgModule23 = (() => {
const { CYL_RY, HEX_INSET } = dsgModule22;
const { LINE } = dsgModule4;
const { adjustForContrast, blendHex, isDarkHex } = dsgModule6;
const { inkOf } = dsgModule15;
const { FACES } = dsgModule18;
const { namesOf } = dsgModule16;
const { BIKE, BUS, FERRY, TAXI, TEA, STEAMER, TRAIN, TRAM, bowlerHat, bubbleTea, cherryStamp, doubleDeckTram, doubleDecker, ferry, flowerHat, punchedTicket, railCar, shareBike, soupDumplings, taxi } = dsgModule9;

const LEAN = 36;
const HALF_BRIM = 18;
const STRAIGHT = { x: 0, y: 0, lean: 0 };
const FLAT_TOPS = ["box", "round", "pill"];
const INNER = /^__(?:start|end)_[1-9]/;

const trimOf = (r, share) => blendHex(r.inkColor, r.wallColor, share);
const HANGING = {
  bowler: { side: "left", reach: { x: -19, y: -18, w: 32, h: 27 }, upright: { x: -19, y: -16.5, w: 38, h: 18.5 }, draw: (r, at) => bowlerHat(at, r.inkColor, trimOf(r, 0.55), r.wallColor) },
  "flower-hat": { side: "right", reach: { x: -13, y: -19, w: 30, h: 33 }, upright: { x: -20, y: -19, w: 41, h: 22.5 }, draw: (r, at) => flowerHat(at, r.inkColor, trimOf(r, 0.55), trimOf(r, 0.8), r.wallColor) },
  ticket: { side: "left", isFixed: true, reach: { x: -25, y: -25, w: 43, h: 34 }, draw: (r, at) => punchedTicket(at, { paper: isDarkHex(r.inkColor) ? "#f6efd9" : r.nodeSurface, ink: r.inkColor, band: r.accentColor, wall: r.wallColor }) },
  stamp: { side: "right", isFixed: true, reach: { x: -14, y: -25, w: 32, h: 32 }, draw: (r, at) => cherryStamp(at, { red: adjustForContrast("#c8402f", r.nodeSurface, 4.5), paper: r.nodeSurface, wall: r.wallColor }) },
};
const PARKED = {
  bus: { ...BUS, draw: (r, at) => doubleDecker(at, { body: r.accentColor, ink: r.inkColor, glass: isDarkHex(r.accentColor) ? "#cfe3ec" : "#3d4f5c", hub: r.wallColor }) },
  train: { ...TRAIN, draw: (r, at) => railCar(at, { body: r.nodeSurface, ink: r.inkColor, glass: blendHex(r.inkColor, r.nodeSurface, 0.3), band: r.accentColor }) },
  taxi: { ...TAXI, draw: (r, at) => taxi(at, { body: "#f7c32e", ink: isDarkHex(r.inkColor) ? r.inkColor : "#17191c", glass: "#dbe8ee", hub: "#f4f3ef" }) },
  tram: { ...TRAM, draw: (r, at) => doubleDeckTram(at, { body: "#1f7a55", ink: isDarkHex(r.inkColor) ? r.inkColor : "#0b1114", glass: "#fdf0c4", band: "#f4f3ef" }) },
  ferry: { ...FERRY, draw: (r, at) => ferry(at, { hull: "#1f6b4a", cabin: "#fbf3dc", ink: isDarkHex(r.inkColor) ? r.inkColor : "#17191c", glass: "#3d6f8c", sea: r.linkColor }) },
  "bubble-tea": { ...TEA, draw: (r, at) => bubbleTea(at, { tea: "#c98f5e", milk: "#f3dfc3", pearl: "#2b1a14", ink: isDarkHex(r.inkColor) ? r.inkColor : "#17191c", straw: r.accentColor, glass: "#f4f3ef" }) },
  "share-bike": { ...BIKE, draw: (r, at) => shareBike(at, { body: "#f6c52f", ink: isDarkHex(r.inkColor) ? r.inkColor : "#17191c", tyre: r.inkColor }) },
  "soup-dumplings": { ...STEAMER, draw: (r, at) => soupDumplings(at, { cane: "#d9a765", dark: "#7c5128", dough: "#fbf3e4", ink: isDarkHex(r.inkColor) ? r.inkColor : "#17191c", steam: r.inkColor }) },
};
const DECORATIONS = [...Object.keys(HANGING), ...Object.keys(PARKED)];

const pillsIn = (nodes) => nodes.filter((n) => n.shape === "pill" && !INNER.test(n.id));

function startOf({ kind, nodes, edges = [] }) {
  const pills = pillsIn(nodes);
  if (kind === "sequence") return pills[0];
  const [leads, follows] = ["from", "to"].map((side) => (n) => edges.some((e) => e[side] === n.id));
  return pills.find((n) => leads(n) && !follows(n)) || pills.find(leads) || pills.find((n) => !follows(n));
}

function stepsAlong(edges) {
  const steps = new Map();
  return function to(id) {
    if (!steps.has(id)) {
      steps.set(id, 0);
      steps.set(id, Math.max(0, ...edges.filter((e) => e.to === id).map((e) => to(e.from) + 1)));
    }
    return steps.get(id);
  };
}

function endOf({ kind, nodes, edges = [] }) {
  if (kind === "sequence") return undefined;
  const stepsTo = stepsAlong(edges);
  const ends = pillsIn(nodes).filter((n) => edges.some((e) => e.to === n.id) && !edges.some((e) => e.from === n.id));
  return ends.reduce((last, n) => (last && stepsTo(last.id) >= stepsTo(n.id) ? last : n), undefined);
}

const PAIRS = { hats: ["bowler", "flower-hat"], ticket: ["ticket", "stamp"], "share-bike": ["share-bike"] };
function openingSet(r, plan) {
  const [first, last] = PAIRS[r.endMarks] || [];
  const key = PARKED[r.focusMark] && plan.nodes.find((n) => n.role === "core" && FLAT_TOPS.includes(n.shape));
  return [[first && startOf(plan), first], [last && endOf(plan), last], [key, r.focusMark]].filter(([node]) => node);
}
function chosenSet({ nodes, decorations }) {
  const chosen = nodes.filter((n) => n.shape !== "bar" && Object.hasOwn(decorations, n.id)).map((n) => [n, decorations[n.id]]);
  return [HANGING, PARKED].flatMap((group) => chosen.filter(([, kind]) => Object.hasOwn(group, kind)));
}

const other = (side) => (side === "left" ? "right" : "left");
const flipped = ({ x, w, ...rest }) => ({ ...rest, x: -x - w, w });
const at = ({ x, y }, box) => ({ ...box, x: x + box.x, y: y + box.y });
const turned = (box, degrees) => {
  const [cos, sin] = [Math.cos((degrees * Math.PI) / 180), Math.sin((degrees * Math.PI) / 180)];
  const corners = [box.x, box.x + box.w].flatMap((x) => [box.y, box.y + box.h].map((y) => [x * cos - y * sin, x * sin + y * cos]));
  const [xs, ys] = [0, 1].map((i) => corners.map((corner) => corner[i]));
  return { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) };
};

function cornerOf(r, { shape, h }) {
  if (shape === "pill") return h / 2;
  if (shape === "hex" || shape === "store") return 0;
  return Math.min(h / 2, shape === "round" ? Math.max(r.nodeRadius, 8) : r.nodeRadius);
}
function riseOf({ w, h, titleLines, subLines }) {
  const words = titleLines.length * LINE.title + subLines.length * LINE.sub;
  return Math.max(h / 8, Math.min(h / 4, (h - words) / 2 - (HALF_BRIM * h) / Math.hypot(w, h)));
}
function slopeOf(node, side) {
  const degrees = (Math.atan2(node.h, node.w) * 180) / Math.PI;
  const [way, rise] = [side === "left" ? -1 : 1, riseOf(node)];
  return { x: node.x + node.w * (0.5 + (way * rise) / node.h), y: node.y + rise, lean: way * degrees };
}
function hookOf(r, node, side) {
  if (node.shape === "diamond") return slopeOf(node, side);
  const [round, turn] = [cornerOf(r, node), (LEAN * Math.PI) / 180];
  const out = round * Math.sin(turn);
  const inset = node.shape === "hex" ? HEX_INSET : 0;
  return {
    x: side === "left" ? node.x + inset + round - out : node.x + node.w - inset - round + out,
    y: node.y + round - round * Math.cos(turn) + (node.shape === "store" ? CYL_RY - 1 : 0),
    lean: side === "left" ? -LEAN : LEAN,
  };
}

function hungOn(r, node, kind, side) {
  const { side: home, reach, upright, isFixed, draw } = HANGING[kind];
  const hook = hookOf(r, node, side);
  if (isFixed) {
    const slope = node.shape === "diamond" ? { ...hook, x: hook.x + (side === "left" ? -4 : 4), y: hook.y - 5 } : hook;
    return { ...slope, side, box: at(slope, reach), svg: draw(r, slope) };
  }
  const isHome = side === home;
  const space = node.shape === "diamond" ? turned(isHome ? upright : flipped(upright), hook.lean) : isHome ? reach : flipped(reach);
  const svg = isHome ? draw(r, hook) : `<g transform="matrix(-1 0 0 1 ${+(hook.x * 2).toFixed(1)} 0)">${draw(r, { ...hook, lean: -hook.lean })}</g>`;
  return { ...hook, side, box: at(hook, space), svg };
}
const strawOn = (r, { shape }, side) => (["box", "round"].includes(shape) && FACES[r.nodeStyle]?.straw?.[side]) || 0;

function parkedOn(r, node, kind, side) {
  const { w, h, draw } = PARKED[kind];
  if (node.shape === "diamond") {
    const { x, y, lean } = slopeOf(node, side);
    const place = { x: x - w / 2, y: y - h - 1.4 };
    return { side, box: at({ x, y }, turned({ x: -w / 2, y: -h - 1.4, w, h }, lean)), svg: `<g transform="rotate(${+lean.toFixed(1)} ${+x.toFixed(1)} ${+y.toFixed(1)})">${draw(r, place)}</g>` };
  }
  const inset = node.shape === "pill" ? node.h / 2 - 6 : node.shape === "hex" ? HEX_INSET + 4 : 8 + strawOn(r, node, side);
  const place = { x: side === "left" ? node.x + inset : node.x + node.w - inset - w, y: node.y - h - 1.4 + (node.shape === "store" ? 2 : 0) };
  return { side, isBehind: true, isRoomy: place.x >= node.x && place.x + w <= node.x + node.w, box: { ...place, w, h }, svg: draw(r, place) };
}
function stuckBelow(r, node, kind, side) {
  const { upright, reach, draw, ...size } = HANGING[kind] || PARKED[kind];
  const shape = upright || reach || { x: 0, y: 0, w: size.w, h: size.h };
  const across = node.shape === "diamond" ? node.w * (0.5 - riseOf(node) / node.h) - 6 : (node.shape === "hex" ? HEX_INSET : 0) + cornerOf(r, node) * 0.3 - 4;
  const up = node.shape === "diamond" ? riseOf(node) - 8 : cornerOf(r, node) * 0.3 - 5;
  const middle = { x: side === "left" ? node.x + across : node.x + node.w - across, y: node.y + node.h - up };
  const place = { x: middle.x - shape.x - shape.w / 2, y: middle.y - shape.y - shape.h / 2, lean: 0 };
  return { side, box: at(place, shape), svg: draw(r, place) };
}

function spotsFor(r, node, kind, isChosen) {
  const isHanging = Object.hasOwn(HANGING, kind);
  const home = isHanging ? HANGING[kind].side : "right";
  const above = (side) => (isHanging ? hungOn : parkedOn)(r, node, kind, side);
  if (!isChosen && (isHanging || node.shape === "pill")) return [above(home)];
  return [above(home), above(other(home)), stuckBelow(r, node, kind, home), stuckBelow(r, node, kind, other(home))];
}

const meets = (a, b, room = 0) => a.x < b.x + b.w + room && a.x + a.w > b.x - room && a.y < b.y + b.h + room && a.y + a.h > b.y - room;
const isInside = (a, b) => a.x >= b.x && a.y >= b.y && a.x + a.w <= b.x + b.w && a.y + a.h <= b.y + b.h;

/**
 * @param {import("../types.d.ts").Recipe} r
 * @param {any} plan
 * @returns {{ kind: string, node: any, side: string, box: { x: number, y: number, w: number, h: number }, svg: string, isBehind?: boolean }[]}
 */
function decorationsOn(r, plan) {
  const isChosen = Boolean(plan.decorations);
  const wanted = isChosen ? chosenSet(plan) : openingSet(r, plan);
  if (!wanted.length) return [];
  const links = [...(plan.edges || []), ...(plan.messages || [])];
  const inks = links.flatMap((e) => inkOf(r, e));
  const groups = [...(plan.clusters || []), ...(plan.groups || [])];
  const solids = [...namesOf(r, plan).flat(), ...links.map((e) => e.label).filter(Boolean), ...(plan.blocks || []), ...(plan.notes || []), ...(plan.foot || [])];
  const placed = [];
  for (const [node, kind] of wanted) {
    if (placed.some((one) => one.node === node)) continue;
    const isParked = Object.hasOwn(PARKED, kind);
    const others = [...solids, ...plan.nodes.filter((n) => n !== node), ...placed.map((one) => one.box)];
    const isClear = ({ box, isRoomy = true }) => {
      const room = isParked ? { x: box.x - 3, y: box.y, w: box.w + 6, h: box.h + 1.4 } : box;
      return isRoomy && box.x > 4 && box.y > 4 && box.x + box.w < plan.width - 4 && box.y + box.h < plan.height - 4
        && !inks.some((ink) => meets(room, ink, isParked ? 0 : 0.5)) && !others.some((o) => meets(room, o))
        && !groups.some((g) => meets(box, { ...g, y: g.y - 10, h: g.h + 10 }) && !((isChosen || isParked) && isInside(box, g)));
    };
    const spot = spotsFor(r, node, kind, isChosen).find(isClear);
    if (spot) placed.push({ ...spot, kind, node });
  }
  return placed;
}

/**
 * @param {import("../types.d.ts").Recipe} r
 * @param {string} kind
 * @returns {string}
 */
function decorationIcon(r, kind) {
  const { upright, reach, draw, ...size } = HANGING[kind] || PARKED[kind];
  const { x, y, w, h } = upright || reach || { x: -1, y: -1, w: size.w + 2, h: size.h + 2 };
  return `<svg viewBox="${x} ${y} ${w} ${h}" aria-hidden="true">${draw(r, STRAIGHT)}</svg>`;
}

/**
 * @param {unknown} raw
 * @returns {Record<string, string> | undefined}
 */
function readDecorations(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return undefined;
  return Object.fromEntries(Object.entries(raw).filter(([id, kind]) => id.length <= 1000 && DECORATIONS.includes(kind)));
}
return { DECORATIONS, decorationsOn, decorationIcon, readDecorations };
})();

const dsgModule24 = (() => {
const { grainOf, grainOfOwn, paneOf, panesOf, woodsOf } = dsgModule21;
const { clamp, hexToRgb, hexToRgbStr, isDarkHex } = dsgModule6;

function buildDefs(r, idPrefix) {
  const darkWall = isDarkHex(r.wallColor);
  const ti = clamp(Number(r.wallIntensity) || 0.12, 0.02, 0.35);
  const lineCol = darkWall ? `rgba(255,255,255,${(ti * 0.55).toFixed(3)})` : `rgba(24,26,28,${(ti * 0.72).toFixed(3)})`;
  const holeCol = darkWall ? `rgba(0,0,0,${Math.min(0.68, ti * 3.8).toFixed(3)})` : `rgba(24,26,28,${(ti * 1.05).toFixed(3)})`;
  const rimCol = darkWall ? `rgba(255,255,255,${(ti * 0.9).toFixed(3)})` : `rgba(255,255,255,${Math.min(0.55, ti * 2.8).toFixed(3)})`;
  const lOp = clamp(Number(r.lightOpacity) || 0.25, 0.04, 0.55);
  const shOp = clamp(Number(r.shadowStrength) || 0.13, 0.04, 0.45);
  const [ar, ag, ab] = hexToRgb(r.accentColor);

  const p = idPrefix;
  const defs = [];

  defs.push(`
          <marker id="${p}-arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto-start-reverse">
            <polygon points="0 0, 8 3, 0 6" fill="${r.mutedColor}"/>
          </marker>
          <marker id="${p}-arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto-start-reverse">
            <polygon points="0 0, 8 3, 0 6" fill="${r.accentColor}"/>
          </marker>
          <marker id="${p}-arrow-link" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto-start-reverse">
            <polygon points="0 0, 8 3, 0 6" fill="${r.linkColor}"/>
          </marker>
          <marker id="${p}-arrow-open" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto-start-reverse">
            <polyline points="0 0, 8 3, 0 6" fill="none" stroke="${r.mutedColor}" stroke-width="1.2"/>
          </marker>`);

  if (r.wallTexture === "pcone") {
    const pts = [[24, 28], [96, 28], [168, 28], [24, 92], [96, 92], [168, 92]];
    const holes = pts.map(([cx, cy]) =>
      `<circle cx="${cx}" cy="${cy}" r="2.1" fill="${holeCol}"/><circle cx="${cx - 0.3}" cy="${cy - 0.3}" r="0.9" fill="${rimCol}"/>`
    ).join("");
    defs.push(`
          <pattern id="${p}-wall-tex" width="192" height="120" patternUnits="userSpaceOnUse">
            <rect width="192" height="120" fill="none" stroke="${lineCol}" stroke-width="0.8"/>
            ${holes}
          </pattern>`);
  } else if (r.wallTexture === "cedar") {
    const bandA = darkWall ? `rgba(255,255,255,${(ti * 0.28).toFixed(3)})` : `rgba(255,255,255,${(ti * 0.45).toFixed(3)})`;
    const bandB = darkWall ? `rgba(0,0,0,${(ti * 0.65).toFixed(3)})` : `rgba(29,28,26,${(ti * 0.25).toFixed(3)})`;
    const grain = darkWall ? `rgba(255,255,255,${(ti * 0.25).toFixed(3)})` : `rgba(29,28,26,${(ti * 0.38).toFixed(3)})`;
    defs.push(`
          <pattern id="${p}-wall-tex" width="240" height="144" patternUnits="userSpaceOnUse">
            <rect x="0" y="0" width="240" height="36" fill="${bandA}"/>
            <rect x="0" y="36" width="240" height="36" fill="${bandB}"/>
            <rect x="0" y="72" width="240" height="36" fill="${bandA}"/>
            <rect x="0" y="108" width="240" height="36" fill="${bandB}"/>
            <line x1="0" y1="36" x2="240" y2="36" stroke="${lineCol}" stroke-width="0.8"/>
            <line x1="0" y1="72" x2="240" y2="72" stroke="${lineCol}" stroke-width="0.8"/>
            <line x1="0" y1="108" x2="240" y2="108" stroke="${lineCol}" stroke-width="0.8"/>
            <line x1="0" y1="144" x2="240" y2="144" stroke="${lineCol}" stroke-width="0.8"/>
            <line x1="120" y1="0" x2="120" y2="36" stroke="${grain}" stroke-width="0.7"/>
            <line x1="200" y1="36" x2="200" y2="72" stroke="${grain}" stroke-width="0.7"/>
            <line x1="60" y1="72" x2="60" y2="108" stroke="${grain}" stroke-width="0.7"/>
            <line x1="0" y1="12" x2="102" y2="12" stroke="${grain}" stroke-width="0.6"/>
            <line x1="22" y1="50" x2="180" y2="50" stroke="${grain}" stroke-width="0.6"/>
            <line x1="72" y1="88" x2="228" y2="88" stroke="${grain}" stroke-width="0.6"/>
            <circle cx="40" cy="18" r="1.8" fill="${holeCol}"/>
            <circle cx="160" cy="90" r="1.8" fill="${holeCol}"/>
          </pattern>`);
  } else if (r.wallTexture === "grid") {
    defs.push(`
          <pattern id="${p}-wall-tex" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="${lineCol}" stroke-width="0.65"/>
          </pattern>`);
  } else if (r.wallTexture === "dots") {
    defs.push(`
          <pattern id="${p}-wall-tex" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="10" cy="10" r="1.0" fill="${holeCol}"/>
          </pattern>`);
  } else if (r.wallTexture === "washi") {
    defs.push(`
          <pattern id="${p}-wall-tex" width="120" height="24" patternUnits="userSpaceOnUse">
            <line x1="0" y1="6" x2="48" y2="6" stroke="${lineCol}" stroke-width="0.8"/>
            <line x1="64" y1="18" x2="112" y2="18" stroke="${lineCol}" stroke-width="0.7"/>
          </pattern>`);
  } else if (r.wallTexture === "crt") {
    defs.push(`
          <pattern id="${p}-wall-tex" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="${lineCol}" stroke-width="0.6"/>
            <rect x="0" y="0" width="48" height="2" fill="rgba(0,0,0,0.16)"/>
            <rect x="0" y="8" width="48" height="2" fill="rgba(0,0,0,0.16)"/>
            <rect x="0" y="16" width="48" height="2" fill="rgba(0,0,0,0.16)"/>
            <rect x="0" y="24" width="48" height="2" fill="rgba(0,0,0,0.16)"/>
            <rect x="0" y="32" width="48" height="2" fill="rgba(0,0,0,0.16)"/>
            <rect x="0" y="40" width="48" height="2" fill="rgba(0,0,0,0.16)"/>
          </pattern>`);
  }

  if (r.lightMode !== "none") {
    defs.push(`
          <linearGradient id="${p}-beam-1" x1="0%" y1="0%" x2="82%" y2="100%">
            <stop offset="0%" stop-color="${r.lightColor}" stop-opacity="${lOp.toFixed(3)}"/>
            <stop offset="56%" stop-color="${r.lightColor}" stop-opacity="${(lOp * 0.42).toFixed(3)}"/>
            <stop offset="100%" stop-color="${r.lightColor}" stop-opacity="0"/>
          </linearGradient>
          <linearGradient id="${p}-beam-2" x1="0%" y1="0%" x2="82%" y2="100%">
            <stop offset="0%" stop-color="${r.lightColor}" stop-opacity="${(lOp * 0.65).toFixed(3)}"/>
            <stop offset="65%" stop-color="${r.lightColor}" stop-opacity="${(lOp * 0.22).toFixed(3)}"/>
            <stop offset="100%" stop-color="${r.lightColor}" stop-opacity="0"/>
          </linearGradient>`);
  }

  if (r.shadowMode === "soft") {
    defs.push(`
          <filter id="${p}-node-fx" x="-8%" y="-8%" width="120%" height="130%">
            <feDropShadow dx="0" dy="3.5" stdDeviation="2.8" flood-color="#14161a" flood-opacity="${shOp.toFixed(3)}"/>
            <feDropShadow dx="0" dy="1" stdDeviation="0.5" flood-color="#14161a" flood-opacity="${(shOp * 0.6).toFixed(3)}"/>
          </filter>`);
  } else if (r.shadowMode === "hard") {
    defs.push(`
          <filter id="${p}-node-fx" x="-6%" y="-6%" width="120%" height="126%">
            <feDropShadow dx="4" dy="5" stdDeviation="0" flood-color="#14161a" flood-opacity="${Math.min(0.45, shOp * 1.15).toFixed(3)}"/>
          </filter>`);
  } else if (r.shadowMode === "riso") {
    defs.push(`
          <filter id="${p}-node-fx" x="-8%" y="-8%" width="122%" height="122%">
            <feOffset in="SourceGraphic" dx="4" dy="4" result="shifted"/>
            <feColorMatrix in="shifted" type="matrix"
              values="0 0 0 0 ${(ar / 255).toFixed(2)}  0 0 0 0 ${(ag / 255).toFixed(2)}  0 0 0 0 ${(ab / 255).toFixed(2)}  0 0 0 ${Math.min(0.42, shOp * 1.9).toFixed(2)} 0" result="plate"/>
            <feMerge><feMergeNode in="plate"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>`);
  }
  if (r.nodeStyle === "sketchy") defs.push(hatchDef(r, p));
  defs.push(glassDefs(r, p));
  for (const kind of woodsOf(r)) defs.push(woodDef(r, p, kind));
  defs.push(paneDefsOf(r, p));

  return `<defs>${defs.join("")}\n        </defs>`;
}

function hatchDef(r, p) {
  return `
          <pattern id="${p}-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-48)">
            <line x1="0" y1="3.5" x2="7" y2="3.5" stroke="${r.accentColor}" stroke-width="1.1" stroke-opacity="0.3"/>
          </pattern>`;
}

function glassDefs(r, p) {
  return (r.zoneFace === "wood" ? grainDef(r, `${p}-zone-grain`, r.glassColor) : "") + paneDefs(r, p);
}
const paneDefsOf = (r, p) => panesOf(r).filter((pane, i, all) => all.findIndex((one) => one.name === pane.name) === i).map((pane) => paneDefs(pane, `${p}-${pane.name}`)).join("");
function ownFaceDefs(boxes, r, p) {
  const done = new Set(panesOf(r).map((pane) => pane.name));
  const once = (name) => !done.has(name) && Boolean(done.add(name));
  return boxes.map(({ r: own, kind, paint }) => {
    const pane = paneOf(own, kind, paint);
    const grain = grainOfOwn(own, kind, paint);
    if (pane && once(pane.name)) return paneDefs(pane, `${p}-${pane.name}`);
    return grain && once(grain.name) ? grainDef(own, `${p}-${grain.name}`, grain.colour) : "";
  }).join("");
}
function paneDefs(r, p) {
  const gRgb = hexToRgbStr(r.glassColor);
  const gOp = clamp(Number(r.glassOpacity) || 0.5, 0.08, 0.92);
  if (r.glassType === "fluted") {
    return `
          <pattern id="${p}-glass-fill" width="7" height="40" patternUnits="userSpaceOnUse">
            <rect x="0" y="0" width="7" height="40" fill="rgba(${gRgb},${gOp.toFixed(3)})"/>
            <rect x="0" y="0" width="2.2" height="40" fill="rgba(255,255,255,${Math.min(0.65, gOp * 0.85).toFixed(3)})"/>
            <line x1="6.5" y1="0" x2="6.5" y2="40" stroke="rgba(34,42,46,0.14)" stroke-width="0.7"/>
          </pattern>`;
  } else if (r.glassType === "bronze" || r.glassType === "smoked") {
    return `
          <linearGradient id="${p}-glass-fill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="rgba(${gRgb},${(gOp * 0.72).toFixed(3)})"/>
            <stop offset="55%" stop-color="rgba(${gRgb},${(gOp * 0.50).toFixed(3)})"/>
            <stop offset="100%" stop-color="rgba(${gRgb},${(gOp * 0.78).toFixed(3)})"/>
          </linearGradient>
          <pattern id="${p}-glass-sheen" width="110" height="110" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
            <rect x="0" y="0" width="20" height="110" fill="rgba(255,248,236,0.11)"/>
            <rect x="28" y="0" width="5" height="110" fill="rgba(255,248,236,0.06)"/>
          </pattern>`;
  } else if (r.glassType === "frosted") {
    return `
          <linearGradient id="${p}-glass-fill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="rgba(${gRgb},${Math.min(0.88, gOp * 1.15).toFixed(3)})"/>
            <stop offset="100%" stop-color="rgba(${gRgb},${(gOp * 0.85).toFixed(3)})"/>
          </linearGradient>
          <pattern id="${p}-glass-sheen" width="12" height="12" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="0.55" fill="rgba(255,255,255,0.52)"/>
            <circle cx="9" cy="8" r="0.5" fill="rgba(40,44,48,0.05)"/>
          </pattern>`;
  } else if (r.glassType === "clear") {
    return `
          <linearGradient id="${p}-glass-fill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="rgba(${gRgb},${(gOp * 0.55).toFixed(3)})"/>
            <stop offset="50%" stop-color="rgba(${gRgb},${(gOp * 0.22).toFixed(3)})"/>
            <stop offset="100%" stop-color="rgba(${gRgb},${(gOp * 0.48).toFixed(3)})"/>
          </linearGradient>
          <pattern id="${p}-glass-sheen" width="150" height="150" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
            <rect x="0" y="0" width="14" height="150" fill="rgba(255,255,255,0.22)"/>
            <rect x="20" y="0" width="3" height="150" fill="rgba(255,255,255,0.14)"/>
          </pattern>`;
  }
  return "";
}

const woodDef = (r, p, kind = "hero") => grainDef(r, grainOf(p, kind).slice(5, -1), kind === "hero" ? r.nodeHeroFill : r.nodeSurface);
function grainDef(r, id, face) {
  const accRgb = hexToRgbStr(r.accentColor);
  return `
          <pattern id="${id}" width="24" height="60" patternUnits="userSpaceOnUse">
            <rect width="24" height="60" fill="${face}"/>
            <line x1="5" y1="0" x2="5" y2="60" stroke="rgba(${accRgb},0.08)" stroke-width="0.9"/>
            <line x1="14" y1="0" x2="14" y2="60" stroke="rgba(${accRgb},0.06)" stroke-width="0.7"/>
            <line x1="20" y1="0" x2="20" y2="60" stroke="rgba(${accRgb},0.09)" stroke-width="0.9"/>
          </pattern>`;
}
return { buildDefs, hatchDef, glassDefs, ownFaceDefs, woodDef };
})();

const dsgModule25 = (() => {
const { escapeHtml, wrapText } = dsgModule4;
const { blendHex } = dsgModule6;
const { FONT_MONO } = dsgModule7;
const { tactileStrip } = dsgModule9;

const FRAME_PAD = { none: 0, line: 14, heavy: 14, double: 18, corners: 16, coordinates: 26, bezel: 22, window: 14, tactile: 12 };

function renderFrame(r, W, H, y, title) {
  const kind = r.frame || "none";
  const top = y + (y ? 10 : 20);
  const box = (inset, width, more = "") => `<rect x="${inset}" y="${top + inset - 20}" width="${W - inset * 2}" height="${H - top - inset * 2 + 20}" fill="none" stroke="${r.inkColor}" stroke-width="${width}"${more}/>`;
  if (kind === "line") return box(20, 1, ' stroke-opacity="0.25"');
  if (kind === "heavy") return box(20, 2);
  if (kind === "double") return box(20, 2) + box(25, 0.8);
  if (kind === "corners") {
    const [x2, y2] = [W - 20, H - 20];
    return box(20, 2) + `<polygon points="${x2 - 38},${top} ${x2},${top} ${x2},${top + 38}" fill="${r.accentColor}"/><polygon points="20,${y2 - 32} 20,${y2} 52,${y2}" fill="${r.inkColor}"/>`;
  }
  if (kind === "bezel") {
    return `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" fill="none" stroke="${blendHex(r.wallColor, "#000000", 0.6)}" stroke-width="16"/>`
      + `<rect x="13" y="13" width="${W - 26}" height="${H - 26}" rx="12" fill="none" stroke="${r.trimColor}" stroke-width="1.2" stroke-opacity="0.8"/>`;
  }
  if (kind === "window") return `<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" fill="none" stroke="${blendHex(r.wallColor, r.inkColor, 0.22)}"/>`;
  if (kind === "tactile") return tactileStrip(W, H, 21, r.trimColor, r.inkColor);
  if (kind === "coordinates") {
    const foot = title ? 26 : 0;
    const [x2, y2] = [W - 20, H - 20 - foot];
    const cols = Math.max(4, Math.round((W - 40) / 240));
    const rows = Math.max(2, Math.round((y2 - top) / 160));
    const marks = [];
    const note = (tx, ty, text) => `<text x="${+tx.toFixed(1)}" y="${+ty.toFixed(1)}" fill="${r.mutedColor}" font-size="9" font-family="${FONT_MONO}" text-anchor="middle">${text}</text>`;
    for (let i = 0; i < cols; i++) {
      const at = 20 + ((x2 - 20) * (i + 0.5)) / cols;
      const edge = 20 + ((x2 - 20) * i) / cols;
      for (const ty of [top, y2 - 14]) marks.push(note(at, ty + 10.5, String.fromCharCode(65 + (i % 26))), i ? `<path d="M${+edge.toFixed(1)} ${ty}v14" stroke="${r.inkColor}" stroke-width="0.8"/>` : "");
    }
    for (let i = 0; i < rows; i++) {
      const at = top + ((y2 - top) * (i + 0.5)) / rows;
      const edge = top + ((y2 - top) * i) / rows;
      for (const tx of [20, x2 - 14]) marks.push(note(tx + 7, at + 3, i + 1), i ? `<path d="M${tx} ${+edge.toFixed(1)}h14" stroke="${r.inkColor}" stroke-width="0.8"/>` : "");
    }
    const block = foot ? `<rect x="20" y="${y2}" width="${W - 40}" height="${foot}" fill="${r.nodeSurface}" stroke="${r.inkColor}" stroke-width="1.2"/>`
      + `<path d="M${W - 210} ${y2}v${foot}M${W - 120} ${y2}v${foot}" stroke="${r.inkColor}" stroke-width="0.8"/>`
      + [[30, "TITLE", wrapText(title, 10, 0.62, W - 320)[0]], [W - 202, "SHEET", "1/1"], [W - 112, "SCALE", "NONE"]].map(([tx, k, v]) =>
        `<text x="${tx}" y="${y2 + 17}" fill="${r.mutedColor}" font-size="8" font-family="${FONT_MONO}" letter-spacing="0.08em">${k}<tspan dx="8" fill="${r.inkColor}" font-size="10" letter-spacing="0">${escapeHtml(v)}</tspan></text>`).join("") : "";
    return `<rect x="20" y="${top}" width="${W - 40}" height="${y2 - top}" fill="none" stroke="${r.inkColor}" stroke-width="1.4"/><rect x="34" y="${top + 14}" width="${W - 68}" height="${y2 - top - 28}" fill="none" stroke="${r.inkColor}" stroke-width="0.7"/>${marks.join("")}${block}`;
  }
  return "";
}
return { FRAME_PAD, renderFrame };
})();

const dsgModule26 = (() => {
const { blendHex, lampOf, onSolid } = dsgModule6;
const { steppedPath, tileStrip, waves } = dsgModule18;
const { f, rect } = dsgModule9;

function subway(r, { x, w }, words) {
  const h = words.rows * 30 + 34;
  const bullets = [r.accentColor, r.linkColor, r.trimColor].map((color, i) => `<circle cx="${f(x + w - 26 - i * 24)}" cy="${f(20 + (h + 8) / 2)}" r="9" fill="${color}"/>`).join("");
  return {
    height: 20 + h,
    svg: rect(x, 20, w, h, r.nodeSurface, ` stroke="${blendHex(r.nodeSurface, r.inkColor, 0.35)}" stroke-width="1"`) + rect(x + 0.5, 28, w - 1, 2.2, r.inkColor) + bullets + words.at(x + 20, 61, r.inkColor, "start"),
  };
}

function tiled(r, { x, w }, words) {
  const h = words.rows * 30 + 26;
  const look = { ground: r.nodeSurface, line: r.inkColor, bloom: r.accentColor, leaf: r.trimColor };
  const columns = [x + 1, x + w - 21].map((at) => tileStrip({ x: at, y: 22, w: 20, h }, look, true)).join("");
  return { height: 22 + h + 2, svg: rect(x + 1, 22, w - 2, h, r.nodeSurface, ` stroke="${r.inkColor}" stroke-width="1.4"`) + columns + words.at(x + w / 2, 59, r.inkColor) };
}

function marquee(r, { x, w }, words) {
  const h = words.rows * 30 + 28;
  const wide = Math.min(w - 3.6, words.wide + 72);
  const plate = { x: x + (w - wide) / 2, y: 22, w: wide, h };
  const middle = 22 + h / 2;
  const speed = [-7, 0, 7].flatMap((dy, i) => {
    const short = i === 1 ? 0 : 14;
    return [[plate.x - 8, x + short], [plate.x + plate.w + 8, x + w - short]].filter(([a, b]) => Math.abs(a - b) > 26 && (b - a) * (b > w / 2 ? 1 : -1) > 0).map(([a, b]) => `M${f(a)} ${f(middle + dy)}H${f(b)}`);
  }).join("");
  const fan = (cx, way) => [-50, -25, 0, 25, 50].map((turn) => (turn * Math.PI) / 180).map((turn) => `M${f(cx)} ${f(middle)}l${f(way * 13 * Math.cos(turn))} ${f(13 * Math.sin(turn))}`).join("");
  const gold = blendHex(r.accentColor, r.trimColor, 0.9);
  return {
    height: 22 + h + 2,
    svg: `<path d="${speed}" stroke="${r.accentColor}" stroke-width="1.6"/><path d="${steppedPath(plate, 7)}" fill="${r.accentColor}"/><path d="${steppedPath({ x: plate.x + 4, y: 26, w: plate.w - 8, h: h - 8 }, 6)}" fill="none" stroke="${gold}" stroke-width="1.3"/>`
      + `<path d="${fan(plate.x + 9, 1)}${fan(plate.x + plate.w - 9, -1)}" stroke="${gold}" stroke-width="1.2"/>` + words.at(plate.x + plate.w / 2, 60, onSolid(r.accentColor).title),
  };
}

function hanging(r, { x, w }, words) {
  const h = words.rows * 30 + 26;
  const plate = { x: x + 3, y: 30, w: Math.min(w - 6, words.wide + 52), h };
  const rods = [plate.x + 18, plate.x + plate.w - 18].map((at) => `M${f(at)} 0V${plate.y}`).join("");
  const tube = (by, width, color, opacity) => rect(plate.x + by, plate.y + by, plate.w - by * 2, h - by * 2, "none", ` rx="${8 - by}" stroke="${color}" stroke-opacity="${opacity}" stroke-width="${width}"`);
  return {
    height: plate.y + h + 4,
    svg: `<path d="${rods}" stroke="${r.mutedColor}" stroke-width="2.4"/>` + rect(plate.x, plate.y, plate.w, h, r.nodeSurface, ' rx="8"') + tube(0, 7, r.accentColor, 0.22) + tube(0, 2.2, r.accentColor, 1) + tube(5, 1.3, r.linkColor, 0.9)
      + words.at(plate.x + plate.w / 2, 67, r.inkColor),
  };
}

function plaque(r, { x, w }, words) {
  const h = words.rows * 30 + 32;
  const wide = Math.min(w - 12, words.wide + 72);
  const plate = { x: x + (w - wide) / 2, w: wide };
  const hook = (cx, cy, dx, dy) => `M${f(cx)} ${f(cy + dy * 9)}V${f(cy)}H${f(cx + dx * 9)}V${f(cy + dy * 5)}H${f(cx + dx * 4.5)}`;
  const [left, right, top, bottom] = [plate.x + 9, plate.x + plate.w - 9, 33, 24 + h - 9];
  return {
    height: 24 + h + 4,
    svg: rect(plate.x, 24, plate.w, h, r.linkColor, ` stroke="${r.inkColor}" stroke-width="7"`) + rect(plate.x, 24, plate.w, h, "none", ` stroke="${r.trimColor}" stroke-width="4.6"`)
      + `<path d="${hook(left, top, 1, 1)}${hook(right, top, -1, 1)}${hook(left, bottom, 1, -1)}${hook(right, bottom, -1, -1)}" fill="none" stroke="${r.trimColor}" stroke-width="1.3"/>` + words.at(plate.x + plate.w / 2, 63, onSolid(r.linkColor).title),
  };
}

const BOARDS = {
  subway: { room: 124, draw: subway },
  tiled: { room: 84, draw: tiled, isEven: true },
  marquee: { room: 76, draw: marquee, isEven: true },
  hanging: { room: 58, draw: hanging, isEven: true },
  plaque: { room: 84, draw: plaque, isEven: true },
};
const FITTED = ["nameplate", "enamel", "marquee", "hanging", "plaque"];

function starBand(r, x, y, w, h) {
  const count = Math.max(1, Math.round(w / (h * 1.7)));
  const size = w / count;
  const point = (cx, turn, radius) => `${f(cx + radius * Math.cos((turn * Math.PI) / 180))} ${f(y + h / 2 + radius * Math.sin((turn * Math.PI) / 180))}`;
  const star = (cx) => `M${Array.from({ length: 16 }, (_, i) => point(cx, i * 22.5, i % 2 ? h * 0.36 : h * 0.47)).join("L")}Z`;
  const centres = Array.from({ length: count }, (_, i) => x + size * (i + 0.5));
  const links = centres.slice(1).map((cx) => `M${f(cx - size / 2 - 3)} ${f(y + h / 2)}l3 -3l3 3l-3 3Z`).join("");
  return rect(x, y, w, h, r.accentColor) + `<path d="${centres.map(star).join("")}${links}" fill="${r.trimColor}"/><path d="${centres.map((cx) => `M${f(cx)} ${f(y + h / 2)}h0`).join("")}" stroke="${r.accentColor}" stroke-width="${f(h * 0.28)}" stroke-linecap="round"/>`;
}

function waveLine(r, x, y, w) {
  const { from, crest } = waves({ x, y, w, h: 0 }, 22, 2.6);
  return `<path d="${from}${crest}" fill="none" stroke="${r.linkColor}" stroke-width="2"/>`;
}

function sailShells(r, right, bottom) {
  const shell = (dx, wide, tall) => `M${f(right - dx)} ${bottom}C${f(right - dx + 1)} ${f(bottom - tall * 0.6)} ${f(right - dx + wide * 0.45)} ${f(bottom - tall)} ${f(right - dx + wide)} ${f(bottom - tall)}C${f(right - dx + wide * 0.8)} ${f(bottom - tall * 0.6)} ${f(right - dx + wide * 0.75)} ${f(bottom - tall * 0.3)} ${f(right - dx + wide * 0.8)} ${bottom}Z`;
  return `<path d="${shell(76, 26, 22)}${shell(56, 34, 33)}${shell(26, 24, 20)}" fill="${r.nodeSurface}" stroke="${r.inkColor}" stroke-width="1.5" stroke-linejoin="round"/>` + rect(right - 78, bottom, 78, 3, r.accentColor);
}

function lanternString(r, x, y, w) {
  const swags = Math.max(2, Math.round(w / 190));
  const [wide, each] = [w / swags, 4];
  const cord = `M${f(x)} ${y}${`q${f(wide / 2)} 11 ${f(wide)} 0`.repeat(swags)}`;
  const lamps = Array.from({ length: swags * each }, (_, i) => {
    const share = ((i % each) + 0.5) / each;
    return { cx: x + wide * (Math.floor(i / each) + share), top: y + 22 * share * (1 - share), color: i % 2 ? lampOf(r) : r.accentColor };
  });
  const lamp = ({ cx, top, color }) => {
    const line = blendHex(color, "#000000", 0.32);
    return `<circle cx="${f(cx)}" cy="${f(top + 9)}" r="12" fill="${color}" fill-opacity="0.16"/><path d="M${f(cx)} ${f(top)}v4M${f(cx)} ${f(top + 15)}v5.4" stroke="${color}" stroke-width="1.2"/>`
      + `<ellipse cx="${f(cx)}" cy="${f(top + 9.2)}" rx="7.4" ry="6" fill="${color}"/><path d="M${f(cx)} ${f(top + 3.4)}v11.6M${f(cx - 1)} ${f(top + 3.4)}q-5.4 5.8 0 11.6M${f(cx + 1)} ${f(top + 3.4)}q5.4 5.8 0 11.6" fill="none" stroke="${line}" stroke-width="0.7"/>`
      + rect(cx - 3, top + 2.4, 6, 1.8, line) + rect(cx - 3, top + 14.2, 6, 1.8, line);
  };
  return `<path d="${cord}" fill="none" stroke="${r.mutedColor}" stroke-width="1.2"/>${lamps.map(lamp).join("")}`;
}
return { BOARDS, FITTED, starBand, waveLine, sailShells, lanternString };
})();

const dsgModule27 = (() => {
const { escapeHtml, textWidth, wrapText } = dsgModule4;
const { BOARDS, lanternString, sailShells, starBand, waveLine } = dsgModule26;
const { blendHex, legible, onSolid } = dsgModule6;
const { FONT_MONO, FONT_SANS, FONT_SERIF } = dsgModule7;
const { enamelRim, nameplateRim, stationBand } = dsgModule9;

function renderHeader(r, W, title, x = { none: 36, bezel: 38, tactile: 36 }[r.frame || "none"] || 20) {
  const kind = r.headerBar || "rule";
  const w = W - x * 2;
  const font = r.titleFont === "serif" ? FONT_SERIF : r.titleFont === "mono" ? FONT_MONO : FONT_SANS;
  const bold = ["poster", "shapes", "primaries", "tags", "window", "nameplate", "platform", "enamel", ...Object.keys(BOARDS)].includes(kind);
  const weight = r.titleFont === "serif" ? 400 : bold ? 700 : 500;
  const em = r.titleFont === "mono" ? 0.62 : bold ? 0.6 : 0.58;
  const rect = (rx, ry, rw, rh, fill, more = "") => `<rect x="${+rx.toFixed(1)}" y="${ry}" width="${+rw.toFixed(1)}" height="${rh}" fill="${fill}"${more}/>`;
  const write = (lines, tx, first, fill, size = 24) => lines.map((line, i) =>
    `<text x="${tx}" y="${first + i * 30}" fill="${fill}" font-size="${size}" font-weight="${weight}" font-family="${font}">${escapeHtml(line)}</text>`).join("");
  const wrap = (room) => (title ? wrapText(title, 24, em, w - room) : []);
  const wrapEvenly = (room) => {
    const lines = wrap(room);
    const fits = (width) => wrapText(title, 24, em, width).length === lines.length;
    let width = w - room;
    if (lines.length > 1) while (width > 48 && fits(width - 12)) width -= 12;
    return lines.length > 1 ? wrapText(title, 24, em, width) : lines;
  };
  const widest = (lines) => Math.max(...lines.map((line) => textWidth(line, 24, em)));
  const sizeOf = (lines, room) => Math.max(9, Math.min(24, Math.floor((24 * (w - room)) / widest(lines))));

  if (kind === "poster") {
    const lines = wrap(76);
    const h = lines.length ? lines.length * 30 + 30 : 28;
    const mark = lines.length ? 22 : 10;
    return {
      height: 20 + h + 5,
      svg: rect(x, 20, w, h, r.inkColor) + rect(x, 20 + h, w, 5, r.accentColor) + rect(x + 18, 20 + (h - mark) / 2, mark, mark, r.accentColor) + write(lines, x + 56, 59, r.wallColor),
    };
  }
  if (kind === "window") {
    const bar = blendHex(r.wallColor, r.inkColor, 0.07);
    const line = blendHex(r.wallColor, r.inkColor, 0.16);
    const lines = wrap(34);
    const dots = [r.accentColor, blendHex(r.wallColor, r.inkColor, 0.3), blendHex(r.wallColor, r.inkColor, 0.3)]
      .map((c, i) => `<circle cx="${20 + i * 17}" cy="17" r="5" fill="${c}"/>`).join("");
    return {
      height: 34 + (lines.length ? lines.length * 30 + 22 : 0),
      svg: rect(0, 0, W, 34, bar) + rect(0, 33, W, 1, line) + dots
        + (lines.length ? `<text x="${x}" y="78" fill="${r.accentColor}" font-size="24" font-weight="700" font-family="${FONT_MONO}">$</text>${write(lines, x + 26, 78, r.inkColor)}` : ""),
    };
  }

  if (kind === "platform") {
    const lines = wrapEvenly(40);
    if (!lines.length) return { height: 0, svg: "" };
    const h = lines.length * 30 + 42;
    const middle = x + w / 2;
    const size = sizeOf(lines, 40);
    const isSpaced = lines.length === 1 && widest(lines) + title.length * 1.44 <= w - 40;
    const names = lines.map((line, i) => `<text x="${middle}" y="${52 + i * 30}" fill="${r.inkColor}" font-size="${size}" font-weight="${weight}" font-family="${font}" text-anchor="middle" letter-spacing="${isSpaced ? "0.06em" : 0}">${escapeHtml(line)}</text>`).join("");
    return {
      height: 20 + h,
      svg: rect(x + 0.8, 20, w - 1.6, h, r.nodeSurface, ` rx="2" stroke="${r.inkColor}" stroke-width="1.6"`) + stationBand({ x: x + 1.6, y: 20 + h - 21, w: w - 13 }, 14, r.accentColor, r.inkColor) + names,
    };
  }
  if (kind === "nameplate" || kind === "enamel") {
    const lines = wrapEvenly(64);
    if (!lines.length) return { height: 0, svg: "" };
    const plate = { x: x + 1.8, y: 22, w: Math.min(w - 3.6, widest(lines) + 60), h: lines.length * 30 + 26 };
    const [face, edge, ink] = kind === "enamel" ? [r.accentColor, r.trimColor, onSolid(r.accentColor).title] : [r.nodeSurface, r.inkColor, r.inkColor];
    return {
      height: 22 + plate.h + 2,
      svg: rect(plate.x, plate.y, plate.w, plate.h, face, ` stroke="${edge}" stroke-width="${kind === "enamel" ? 3.6 : 1.2}"${kind === "enamel" ? ' rx="2"' : ""}`)
        + (kind === "enamel" ? enamelRim(plate, ink) : nameplateRim(plate, r.inkColor))
        + write(lines, +(plate.x + plate.w / 2).toFixed(1), 59, ink, sizeOf(lines, 64)).replaceAll("<text ", '<text text-anchor="middle" '),
    };
  }

  if (BOARDS[kind]) {
    const { room, draw, isEven } = BOARDS[kind];
    const lines = isEven ? wrapEvenly(room) : wrap(room);
    if (!lines.length) return { height: 0, svg: "" };
    const size = sizeOf(lines, room);
    return draw(r, { x, w }, {
      rows: lines.length,
      wide: Math.min(widest(lines), w - room),
      at: (tx, first, fill, anchor = "middle") => write(lines, +tx.toFixed(1), first, fill, size).replaceAll("<text ", `<text text-anchor="${anchor}" `),
    });
  }

  const right = x + w;
  const mark = {
    seal: () => {
      const sign = [...(title || "圖")].find((ch) => /[\p{L}\p{N}]/u.test(ch)) || "圖";
      return [46, `<rect x="${right - 35}" y="25" width="34" height="34" rx="2" fill="none" stroke="${r.accentColor}" stroke-width="2"/>`
        + `<text x="${right - 18}" y="48" fill="${legible(r.accentColor, r.wallColor)}" font-size="17" font-weight="600" font-family="'Noto Serif TC', 'Noto Serif', serif" text-anchor="middle">${escapeHtml(sign.toUpperCase())}</text>`];
    },
    shapes: () => [86, `<circle cx="${right - 65}" cy="43" r="9" fill="${r.accentColor}" stroke="${r.inkColor}" stroke-width="1.5"/>`
      + rect(right - 48, 34, 18, 18, r.linkColor, ` stroke="${r.inkColor}" stroke-width="1.5"`)
      + `<polygon points="${right - 11},33 ${right},53 ${right - 22},53" fill="${r.trimColor}"/>`],
    dots: () => [60, [r.accentColor, r.linkColor, r.inkColor].map((c, i) => `<circle cx="${right - 37 + i * 16}" cy="43" r="4.6" fill="${c}"/>`).join("")],
    sails: () => [96, sailShells(r, right, 55)],
    tags: () => [92, [r.accentColor, r.trimColor, r.inkColor].map((c, i) => rect(right - 82 + i * 28, 37, 26, 12, c, ' rx="2"')).join("")],
  }[kind];
  if (mark) {
    const [room, svg] = mark();
    const lines = wrap(room);
    const bottom = 52 + Math.max(0, lines.length - 1) * 30 + 16;
    const under = kind === "sails" ? waveLine(r, x, bottom - 4, w) : kind === "shapes" ? rect(x, bottom, w, 2, r.inkColor) : kind === "dots" ? rect(x, bottom, w, 1, r.inkColor, ' fill-opacity="0.2"') : "";
    const over = kind === "tags" ? rect(x, 16, w, 5, r.inkColor) : "";
    return { height: bottom + (under ? 2 : 0), svg: over + svg + under + write(lines, x, 52, r.inkColor) };
  }

  const lines = wrap(0);
  const bars = {
    none: [0, () => ""],
    rule: [2, () => rect(x, 24, w, 2, r.inkColor)],
    fluted: [8, () => {
      const ribs = [];
      for (let i = 5; i < w; i += 6) ribs.push(`M${+(x + i).toFixed(1)} 24v8`);
      return rect(x, 24, w, 8, blendHex(r.wallColor, "#ffffff", 0.6)) + `<path d="${ribs.join("")}" stroke="${r.inkColor}" stroke-opacity="0.28" stroke-width="1"/>` + rect(x, 23, w, 2, r.inkColor) + rect(x, 32, w, 1, r.inkColor);
    }],
    bronze: [7, () => rect(x, 24, w * 0.3 - 1.5, 7, r.accentColor) + rect(x + w * 0.3 + 1.5, 24, w * 0.7 - 1.5, 7, r.glassColor, ` fill-opacity="0.55" stroke="${r.glassBorderColor}" stroke-opacity="0.45"`)],
    triad: [7, () => rect(x, 24, w * 0.22 - 2, 7, r.accentColor) + rect(x + w * 0.22 + 1, 24, w * 0.22 - 2, 7, r.glassColor, ` fill-opacity="0.8" stroke="${r.glassBorderColor}" stroke-opacity="0.4"`) + rect(x + w * 0.44 + 2, 24, w * 0.56 - 2, 7, r.mutedColor, ' fill-opacity="0.55"')],
    primaries: [12, () => {
      const parts = [[0, 3, r.accentColor], [3, 1.6, r.trimColor], [4.6, 2.2, r.linkColor], [6.8, 5, r.nodeSurface]];
      return parts.map(([at, size, fill]) => rect(x + (w * at) / 11.8, 22, (w * size) / 11.8, 12, fill, ` stroke="${r.inkColor}" stroke-width="2"`)).join("");
    }],
    "light-slit": [3, () => rect(x, 24, w * 0.6, 3, r.inkColor) + rect(x + w * 0.6, 24, 44, 3, r.lightColor) + rect(x + w * 0.6 + 44, 24, w * 0.4 - 44, 3, r.inkColor)],
    wood: [9, () => {
      const slats = [];
      for (let i = 0; i < w - 4; i += 11) slats.push(`M${+(x + i + 2.5).toFixed(1)} 24v8`);
      return rect(x, 24, w, 8, r.accentColor, ' fill-opacity="0.16"') + `<path d="${slats.join("")}" stroke="${r.accentColor}" stroke-width="5"/>` + rect(x, 32, w, 1.5, r.accentColor);
    }],
    lanterns: [21, () => lanternString(r, x, 16, w)],
    stars: [15, () => starBand(r, x, 24, w, 15)],
    clear: [6, () => rect(x, 24, w, 5, r.accentColor, ' fill-opacity="0.2"') + rect(x + w * 0.3, 24, w * 0.25, 5, "#ffffff", ' fill-opacity="0.75"') + rect(x, 29, w, 1.5, r.accentColor)],
  };
  const [thick, draw] = bars[kind] || bars.rule;
  if (!lines.length) return { height: thick ? 24 + thick : 0, svg: draw() };
  const first = thick ? 24 + thick + 32 : 52;
  return { height: first + (lines.length - 1) * 30 + 16, svg: draw() + write(lines, x, first, r.inkColor) };
}

function renderTitleStrip(r, title) {
  const { height, svg } = renderHeader(r, 960, title, 0);
  return `<svg viewBox="0 0 960 ${height}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeHtml(title)}">${svg}</svg>`;
}
return { renderHeader, renderTitleStrip };
})();

const dsgModule28 = (() => {
const { CYL_RY, HEX_INSET } = dsgModule22;
const { FONT, LINE, escapeHtml } = dsgModule4;
const { boxLook, diamondLook, nearFace, trimOn } = dsgModule21;
const { hexToRgbStr, isDarkHex } = dsgModule6;
const { FACES } = dsgModule18;
const { FONT_MONO, FONT_SANS } = dsgModule7;
const { handLine, handOutline } = dsgModule8;
const { balcony, enamelRim, stationBand } = dsgModule9;

function renderTextBlock({ x, y, w, h, titleLines, subLines }, titleFill, subFill, bodyFont) {
  const cx = x + w / 2;
  let top = y + (h - titleLines.length * LINE.title - subLines.length * LINE.sub) / 2;
  const out = [];
  for (const line of titleLines) {
    out.push(`<text x="${cx}" y="${+(top + LINE.title * 0.72).toFixed(1)}" fill="${titleFill}" font-size="${FONT.title}" font-weight="600" font-family="${bodyFont}" text-anchor="middle">${escapeHtml(line)}</text>`);
    top += LINE.title;
  }
  for (const line of subLines) {
    out.push(`<text x="${cx}" y="${+(top + LINE.sub * 0.76).toFixed(1)}" fill="${subFill}" font-size="${FONT.sub}" font-family="${FONT_MONO}" text-anchor="middle">${escapeHtml(line)}</text>`);
    top += LINE.sub;
  }
  return out.join("");
}


const nodeRef = (n) => (n && n.id !== undefined ? ` data-node="${escapeHtml(n.id)}"` : "");

function renderNodeBox(r, p, opts) {
  const { x, y, w, h, kind, tag, title, sub } = opts;
  const wantedRx = opts.rxOverride !== undefined ? opts.rxOverride : r.nodeRadius;
  const face = FACES[r.nodeStyle];
  const sharpest = r.nodeStyle === "balcony" ? 0 : face?.corner ?? Infinity;
  const rx = wantedRx < 16 ? Math.min(wantedRx, sharpest) : wantedRx;
  const fxAttr = r.shadowMode !== "none" ? ` filter="url(#${p}-node-fx)"` : "";
  const byHand = r.nodeStyle === "sketchy";
  const isHero = kind === "hero";
  const isDashed = kind === "opt" || kind === "sandbox";
  const look = boxLook(r, kind, { p, paint: opts.paint });
  const { fill, sheen, face: faceColour, stroke, strokeWidth: strokeW, dash, onFill: rev, title: titleFill, sub: subFill, tag: tagFill, tagLine: tagStroke } = look;

  let trim = "";
  let lift = 0;
  const isTight = tag && h <= 56;
  const isPill = rx >= 16;
  const [ry, hx] = [CYL_RY, HEX_INSET];
  let outline = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"`;
  let lid = "";
  if (opts.shape === "store") {
    outline = `<path d="M${x} ${y + ry}A${w / 2} ${ry} 0 0 1 ${x + w} ${y + ry}V${y + h - ry}A${w / 2} ${ry} 0 0 1 ${x} ${y + h - ry}Z"`;
    lid = `<path d="M${x} ${y + ry}A${w / 2} ${ry} 0 0 0 ${x + w} ${y + ry}" fill="none" stroke="${stroke}" stroke-width="${strokeW}"${dash}/>`;
  } else if (opts.shape === "hex") {
    outline = `<polygon points="${x + hx},${y} ${x + w - hx},${y} ${x + w},${y + h / 2} ${x + w - hx},${y + h} ${x + hx},${y + h} ${x},${y + h / 2}"`;
  } else if (face && !isDashed) {
    const look = { r, ink: titleFill, face: faceColour, stroke, rx: Math.min(rx, h / 2), isHero, isTight, tag };
    if (isPill) trim = face.pill?.(opts, look) ?? "";
    else ({ svg: trim, lift } = face.trim(opts, look));
    if (!isPill && face.outline) outline = `<path d="${face.outline(opts)}"`;
  } else if (!isPill && !isDashed) {
    if (r.nodeStyle === "gallery") {
      if (isHero) {
        const mat = trimOn(faceColour, r.accentColor);
        const matCol = `rgba(${hexToRgbStr(mat)},0.28)`;
        trim =
          `<line x1="${x + 4}" y1="${y + 4}" x2="${x + w - 4}" y2="${y + 4}" stroke="${matCol}" stroke-width="0.7"/>` +
          `<line x1="${x + 4}" y1="${y + h - 4}" x2="${x + w - 4}" y2="${y + h - 4}" stroke="${matCol}" stroke-width="0.7"/>` +
          `<line x1="${x + 4}" y1="${y + 4}" x2="${x + 4}" y2="${y + h - 4}" stroke="${matCol}" stroke-width="0.7"/>` +
          `<line x1="${x + w - 4}" y1="${y + 4}" x2="${x + w - 4}" y2="${y + h - 4}" stroke="${matCol}" stroke-width="0.7"/>` +
          `<line x1="${x + 1}" y1="${y + h - 1.2}" x2="${x + w - 1}" y2="${y + h - 1.2}" stroke="${mat}" stroke-width="2"/>`;
      } else {
        trim =
          `<line x1="${x + 1}" y1="${y + 1}" x2="${x + w - 1}" y2="${y + 1}" stroke="rgba(255,255,255,${isDarkHex(r.nodeSurface) ? "0.14" : "0.82"})" stroke-width="0.8"/>` +
          `<line x1="${x + 1}" y1="${y + h - 1.2}" x2="${x + w - 1}" y2="${y + h - 1.2}" stroke="${trimOn(faceColour, r.trimColor)}" stroke-width="1.8"/>`;
      }
    } else if (r.nodeStyle === "shelf") {
      const shelfCol = trimOn(faceColour, isHero ? r.accentColor : r.trimColor);
      trim = `<line x1="${x + 1}" y1="${y + h - 1.4}" x2="${x + w - 1}" y2="${y + h - 1.4}" stroke="${shelfCol}" stroke-width="2.4"/>`;
    } else if (r.nodeStyle === "stripe" || r.nodeStyle === "wood-core") {
      if (isHero || kind === "primary" || kind === "input") {
        const barCol = trimOn(faceColour, isHero ? r.accentColor : (kind === "input" ? r.linkColor : r.trimColor));
        trim = `<line x1="${x + 2.5}" y1="${y + 1}" x2="${x + 2.5}" y2="${y + h - 1}" stroke="${barCol}" stroke-width="4.5"/>`;
      }
    } else if (r.nodeStyle === "station-sign") {
      const inset = Math.max(0.7, rx * 0.6);
      const flip = isHero && rev || nearFace(faceColour, r.accentColor);
      const [strip, spot] = flip ? [rev ? rev.title : trimOn(faceColour, r.accentColor), r.inkColor] : [r.accentColor, rev ? rev.title : r.inkColor];
      const thick = isTight ? 4 : 7;
      trim = stationBand({ x: x + inset, y: y + h - thick - 3.5, w: w - inset - 4 }, thick, strip, spot);
      lift = tag && !isTight && h < 90 ? 8 : 5;
    } else if (r.nodeStyle === "balcony" && isHero) {
      trim = enamelRim(opts, titleFill, !tag);
      lift = isTight ? 4 : 0;
    } else if (r.nodeStyle === "balcony") {
      trim = balcony(opts, isTight ? 5 : 9, { stone: r.nodeSecondary, moulding: r.mutedColor, iron: r.inkColor });
      lift = tag && !isTight && h < 90 ? 7 : 4;
    }
  }
  if (r.nodeStyle === "balcony" && isPill && !isHero && !isDashed) {
    trim = `<rect x="${x + 3.5}" y="${y + 3.5}" width="${w - 7}" height="${h - 7}" rx="${Math.max(0, rx - 3.5)}" fill="none" stroke="${stroke}" stroke-width="0.7"/>`;
  }

  const bodyFont = r.titleFont === "mono" ? FONT_MONO : FONT_SANS;
  const cx = x + w / 2;
  let textMarkup = "";
  if (opts.titleLines) {
    textMarkup = renderTextBlock({ ...opts, y: y + (lid ? ry : 0) - lift }, titleFill, subFill, bodyFont);
  } else if (tag) {
    const tagW = Math.max(28, tag.length * 5.6 + 10);
    const tagY = h <= 56 ? y + 4 : y + 8;
    textMarkup += `<rect x="${x + 8}" y="${tagY}" width="${tagW}" height="12" rx="${Math.min(rx, 2)}" fill="transparent" stroke="${tagStroke}" stroke-width="0.8"/>`;
    textMarkup += `<text x="${x + 8 + tagW / 2}" y="${tagY + 9}" fill="${tagFill}" font-size="7" font-family="${FONT_MONO}" text-anchor="middle" letter-spacing="0.08em">${tag}</text>`;
  }

  if (opts.titleLines) {
  } else if (sub) {
    const titleY = (tag ? (h >= 90 ? y + 48 : h <= 56 ? y + 32 : y + 40) : (y + h / 2 - 2)) - lift;
    const subY = titleY + (h >= 90 ? 20 : h <= 56 ? 14 : 16);
    textMarkup += `<text x="${cx}" y="${titleY}" fill="${titleFill}" font-size="12" font-weight="600" font-family="${bodyFont}" text-anchor="middle">${title}</text>`;
    textMarkup += `<text x="${cx}" y="${subY}" fill="${subFill}" font-size="9" font-family="${FONT_MONO}" text-anchor="middle">${sub}</text>`;
  } else {
    textMarkup += `<text x="${cx}" y="${y + h / 2 + 4 - lift}" fill="${titleFill}" font-size="12" font-weight="600" font-family="${bodyFont}" text-anchor="middle">${title}</text>`;
  }

  return `
        <g data-layer="nodes"${nodeRef(opts)} style="cursor:pointer">
          ${outline} fill="${r.wallColor}"${fxAttr}/>
          ${byHand
          ? `${outline} fill="${fill}"/>${isHero ? `${outline} fill="url(#${p}-hatch)"/>` : ""}<path d="${handOutline(opts, rx, ry, hx)}" fill="none" stroke="${stroke}" stroke-width="${strokeW}" stroke-linecap="round"${dash}/>`
          : `${outline} fill="${fill}" stroke="${stroke}" stroke-width="${strokeW}"${dash}/>`}${sheen ? `${outline} fill="${sheen}"/>` : ""}
          ${lid}${trim}
          ${textMarkup}
        </g>`;
}

function renderDiamond(r, p, cx, cy, rxHalf, ryHalf, label, isHero, block) {
  const pts = `${cx},${cy - ryHalf} ${cx + rxHalf},${cy} ${cx},${cy + ryHalf} ${cx - rxHalf},${cy}`;
  const fxAttr = r.shadowMode !== "none" ? ` filter="url(#${p}-node-fx)"` : "";
  const { fill, sheen, stroke, strokeWidth: sw, title: txtFill, sub: subFill } = diamondLook(r, isHero, { p, paint: block?.paint });
  const face = FACES[r.nodeStyle];
  const rim = face ? face.rim(r, { ink: txtFill, stroke, isHero }) : r.nodeStyle === "balcony" ? (isHero ? txtFill : stroke) : "";
  const inner = rim ? `<polygon points="${cx},${cy - ryHalf + 5} ${cx + rxHalf - 10},${cy} ${cx},${cy + ryHalf - 5} ${cx - rxHalf + 10},${cy}" fill="none" stroke="${rim}" stroke-width="${face ? 1.1 : 0.8}"/>` : "";
  const bodyFont = r.titleFont === "mono" ? FONT_MONO : FONT_SANS;

  return `
        <g data-layer="nodes"${nodeRef(block)} style="cursor:pointer">
          <polygon points="${pts}" fill="${r.wallColor}"${fxAttr}/>
          ${r.nodeStyle === "sketchy"
          ? `<polygon points="${pts}" fill="${fill}"/>${isHero ? `<polygon points="${pts}" fill="url(#${p}-hatch)"/>` : ""}<path d="${handLine([[cx, cy - ryHalf], [cx + rxHalf, cy], [cx, cy + ryHalf], [cx - rxHalf, cy]], true, cx * 7 + cy * 13)}" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round"/>`
          : `<polygon points="${pts}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>${sheen ? `<polygon points="${pts}" fill="${sheen}"/>` : ""}${inner}`}
          ${block
          ? renderTextBlock(block, txtFill, subFill, bodyFont)
          : `<text x="${cx}" y="${cy + 4}" fill="${txtFill}" font-size="12" font-weight="600" font-family="${bodyFont}" text-anchor="middle">${label}</text>`}
        </g>`;
}
return { renderNodeBox, renderDiamond };
})();

const dsgModule29 = (() => {
const { escapeHtml } = dsgModule4;
const { flowBody, sequenceBody } = dsgModule17;
const { KIND_OF_ROLE, WOODEN, woodsOf } = dsgModule21;
const { isFineLine, renderConnector, renderStops, routeColours } = dsgModule15;
const { decorationsOn } = dsgModule23;
const { buildDefs, glassDefs, hatchDef, ownFaceDefs, woodDef } = dsgModule24;
const { FRAME_PAD, renderFrame } = dsgModule25;
const { renderHeader } = dsgModule27;
const { handPath, roundedPath } = dsgModule8;
const { boxRecipe, zoneRecipe } = dsgModule20;
const { renderLightOverlay, renderWall } = dsgModule13;
const { renderDiamond, renderNodeBox } = dsgModule28;
const { renderSkyline, roomIn, skylineHeight } = dsgModule12;

/**
 * @param {import("../types.d.ts").Recipe} r
 * @param {string} p
 * @param {import("../types.d.ts").Picture} picture
 * @returns {string}
 */
function renderUserDiagram(r, p, { plan, title, ratio = plan.ratio, marksItems = false }) {
  const alt = plan.alt || {};
  const sw = Number(r.strokeWeight) || 1.1;
  const rxSmall = Math.min(r.nodeRadius, 2);
  const pad = FRAME_PAD[r.frame] || 0;
  const titleBlock = r.frame === "coordinates" && title ? 26 : 0;
  const { side, below } = roomIn(r.frame);
  const footWith = (width) => titleBlock + skylineHeight(r, width - side * 2);
  const heightWith = (heading) => Math.ceil(heading.height + pad * 2 + footWith(W) + Math.max(plan.height, 240 - pad * 2));
  let W = Math.max(plan.width + pad * 2, plan.page || 640);
  let head = renderHeader(r, W, title || "");
  if (ratio && W < heightWith(head) * ratio) {
    do {
      W = Math.round(heightWith(head) * ratio);
      head = renderHeader(r, W, title || "");
    } while (W < Math.floor(heightWith(head) * ratio));
  }
  const top = head.height;
  const H = Math.max(heightWith(head), ratio ? Math.round(W / ratio) : 0);
  const foot = footWith(W);
  const dx = (W - plan.width) / 2;
  const dy = top + (H - foot - top - plan.height) / 2;
  const tone = { thick: ["accent", r.accentColor, sw + 0.3], dashed: ["", r.mutedColor, Math.max(0.95, sw - 0.1)], solid: ["link", r.linkColor, sw] };
  const endMarks = new Map();
  const markOf = (kind, end) => {
    const [name, color] = tone[kind];
    const id = `${p}-${end === "arrow" ? "arrow" : `end-${end}`}${name ? `-${name}` : ""}`;
    if (end !== "arrow") {
      const draw = {
        x: [6, `<path d="M2 2 8 8M8 2 2 8" fill="none" stroke="${color}" stroke-width="1.4"/>`],
        o: [8, `<circle cx="5" cy="5" r="3" fill="${r.wallColor}" stroke="${color}" stroke-width="1.2"/>`],
        open: [8.4, `<path d="M2 1.5 8.5 5 2 8.5" fill="none" stroke="${color}" stroke-width="1.3"/>`],
      }[end];
      endMarks.set(id, `<marker id="${id}" markerWidth="10" markerHeight="10" refX="${draw[0]}" refY="5" orient="auto-start-reverse">${draw[1]}</marker>`);
    }
    return `url(#${id})`;
  };
  const routes = routeColours(r, plan.edges || []);
  const colourOf = (e) => routes.get(e) || tone[e.kind][1];
  const scale = plan.kind === "sequence" ? 0.65 : 1;
  const drawLink = (e) => {
    if (!isFineLine(r)) return renderConnector(r, { ...e, color: colourOf(e), scale });
    const [, color, width] = tone[e.kind];
    return `<path d="${r.nodeStyle === "sketchy" ? handPath(e.points) : roundedPath(e.points, 8)}" fill="none" stroke="${color}" stroke-width="${+width.toFixed(2)}"` +
      `${e.kind === "dashed" ? ' stroke-dasharray="4,3"' : ""}${e.head ? ` marker-end="${markOf(e.kind, e.head)}"` : ""}${e.tail ? ` marker-start="${markOf(e.kind, e.tail)}"` : ""}/>`;
  };
  const looks = plan.looks || {};
  const lookOf = (id) => (id !== undefined && Object.hasOwn(looks, id) ? looks[id] : undefined);
  const kindOf = (n) => (n.shape === "diamond" ? (n.role === "core" ? "hero" : "primary") : KIND_OF_ROLE[n.role]);
  const drawNode = (n) => {
    const look = lookOf(n.id);
    const { recipe: rn, paint } = look ? boxRecipe(r, look) : { recipe: r, paint: undefined };
    if (n.shape === "diamond") return renderDiamond(rn, p, n.x + n.w / 2, n.y + n.h / 2, n.w / 2, n.h / 2, "", n.role === "core", { ...n, paint });
    if (n.shape === "bar") return `<rect data-layer="nodes" x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="${rxSmall}" fill="${r.inkColor}"/>`;
    const rxOverride = n.shape === "pill" ? n.h / 2 : n.shape === "round" ? Math.max(r.nodeRadius, 8) : undefined;
    return renderNodeBox(rn, p, { ...n, kind: KIND_OF_ROLE[n.role], rxOverride, paint });
  };
  const zones = (plan.kind === "sequence" ? [] : plan.clusters).map((c, i) => (lookOf(c.id) ? { r: zoneRecipe(r, lookOf(c.id)), p: `${p}-z${i}` } : { r, p }));
  const boxes = (plan.nodes || []).map((n) => lookOf(n.id)).filter(Boolean).map((look) => boxRecipe(r, look).recipe);
  const ownDefs = [
    ...zones.filter((zone) => zone.p !== p).map((zone) => glassDefs(zone.r, zone.p)),
    r.nodeStyle !== "sketchy" && boxes.some((one) => one.nodeStyle === "sketchy") ? hatchDef(r, p) : "",
    ...WOODEN.filter((kind) => !woodsOf(r).includes(kind) && boxes.some((one) => woodsOf(one).includes(kind))).map((kind) => woodDef(r, p, kind)),
    ownFaceDefs((plan.nodes || []).filter((n) => lookOf(n.id)).map((n) => ({ ...boxRecipe(r, lookOf(n.id)), kind: kindOf(n) })).map(({ recipe, paint, kind }) => ({ r: recipe, kind, paint })), r, p),
  ].join("");
  const stops = (links) => renderStops(r, links, scale);
  const decorations = decorationsOn(r, plan);
  const [behind, inFront] = [true, false].map((side) => decorations.filter((one) => Boolean(one.isBehind) === side).map((one) => one.svg).join(""));
  const body = plan.kind === "sequence" ? sequenceBody(r, p, plan, { tone, drawLink, drawNode, stops, behind }) : flowBody(r, p, plan, { colourOf, drawLink, drawNode, stops, behind, zones, marksItems });

  return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="${p}-title"${alt.desc ? ` aria-describedby="${p}-desc"` : ""}>
        <title id="${p}-title">${escapeHtml(title || alt.title || "Diagram")}</title>${alt.desc ? `
        <desc id="${p}-desc">${escapeHtml(alt.desc)}</desc>` : ""}
        ${buildDefs(r, p)}${endMarks.size ? `<defs>${[...endMarks.values()].join("")}</defs>` : ""}${ownDefs ? `<defs>${ownDefs}</defs>` : ""}
        ${renderWall(r, p)}${renderSkyline(r, p, { x: side, bottom: H - below - titleBlock, width: W - side * 2 })}
        ${renderFrame(r, W, H, top, title)}
        ${head.svg ? `<g data-layer="heading">${head.svg}</g>` : ""}
        <g transform="translate(${dx} ${dy})">
        ${body}${inFront}
        </g>
        ${r.lightMode !== "none" ? `<g transform="scale(${+(W / 960).toFixed(4)} ${+(H / 600).toFixed(4)})">${renderLightOverlay(r, p)}</g>` : ""}
      </svg>`;
}
return { renderUserDiagram };
})();

const dsgModule30 = (() => {
const { faceOf } = dsgModule21;
const { hexToRgbStr, legible } = dsgModule6;
const { renderExampleLink, renderStops } = dsgModule15;
const { buildDefs } = dsgModule24;
const { FONT_MONO, FONT_SANS } = dsgModule7;
const { getGlassMaskColor, renderGlassPane, renderLightOverlay, renderRoofs, renderWall } = dsgModule13;
const { renderNodeBox } = dsgModule28;

function renderArchitecture(r, p, title) {
  const sw = Number(r.strokeWeight) || 1.1;
  const swAcc = +(sw + 0.3).toFixed(2);
  const swDash = Math.max(0.95, +(sw - 0.1).toFixed(2));
  const maskWall = r.wallColor;
  const maskGlass = getGlassMaskColor(r);
  const inkRgb = hexToRgbStr(r.inkColor);
  const accRgb = hexToRgbStr(r.accentColor);
  const rxSmall = Math.min(r.nodeRadius, 2);
  const bodyFont = r.titleFont === "mono" ? FONT_MONO : FONT_SANS;

  const bgWall = `
        ${renderWall(r, p)}`;

  const zones = `
        ${renderGlassPane(r, p, 40, 92, 176, 332)}
        <rect x="80" y="96" width="96" height="12" rx="${rxSmall}" fill="${maskGlass}"/>
        <text x="128" y="105" fill="${r.mutedColor}" font-size="7" font-family="${FONT_MONO}" text-anchor="middle" letter-spacing="0.14em">CLIENT &amp; INGRESS</text>

        ${renderGlassPane(r, p, 320, 92, 224, 332)}
        <rect x="384" y="96" width="96" height="12" rx="${rxSmall}" fill="${maskGlass}"/>
        <text x="432" y="105" fill="${r.mutedColor}" font-size="7" font-family="${FONT_MONO}" text-anchor="middle" letter-spacing="0.14em">HARE-CORE POD</text>`;

  const links = [
    { points: [[128, 204], [128, 324]], color: r.linkColor, width: sw, marker: "arrow-link" },
    { points: [[204, 156], [332, 156]], color: r.mutedColor, width: swDash, dash: "4,3" },
    { points: [[204, 360], [244, 360], [244, 180], [332, 180]], color: r.linkColor, width: sw, marker: "arrow-link" },
    { points: [[432, 204], [432, 268]], color: r.accentColor, width: swAcc, marker: "arrow-accent" },
    { points: [[532, 280], [576, 280], [576, 88], [704, 88]], color: r.linkColor, width: sw, marker: "arrow-link" },
    { points: [[532, 300], [600, 300], [600, 196], [704, 196]], color: r.mutedColor, width: swDash, dash: "4,3" },
    { points: [[532, 320], [704, 320]], color: r.accentColor, width: swAcc, marker: "arrow-accent" },
    { points: [[532, 344], [588, 344], [588, 444], [704, 444]], color: r.mutedColor, width: sw },
    { points: [[812, 360], [812, 412]], color: r.mutedColor, width: swDash, dash: "4,3" },
  ];
  const connectors = `
        <g data-layer="connectors" style="cursor:pointer">
          ${links.map((link) => renderExampleLink(r, p, link)).join("\n          ")}
        </g>`;

  const lbl = (x, y, w, text, col, bg) =>
    `<rect x="${x}" y="${y}" width="${w}" height="12" rx="${rxSmall}" fill="${bg}"/><text x="${x + w / 2}" y="${y + 9}" fill="${legible(col, bg)}" font-size="8" font-family="${FONT_MONO}" text-anchor="middle" letter-spacing="0.06em">${text}</text>`;

  const labels = [
    lbl(136, 256, 56, "WSS :443", r.linkColor, maskGlass),
    lbl(236, 136, 64, "TCP :7437", r.mutedColor, maskWall),
    lbl(252, 260, 56, "WS :7438", r.linkColor, maskWall),
    lbl(440, 228, 60, "JSON-RPC", r.accentColor, maskGlass),
    lbl(604, 68, 76, "HTTPS / NIM", r.linkColor, maskWall),
    lbl(628, 176, 48, "STDIO", r.mutedColor, maskWall),
    lbl(616, 300, 64, "WS :7439", r.accentColor, maskWall),
    lbl(608, 424, 76, "JSONL / GIT", r.mutedColor, maskWall),
    lbl(820, 380, 76, "SUBPATH PVC", r.mutedColor, maskWall),
  ].join("\n        ");

  const nodes = [
    renderNodeBox(r, p, { x: 52, y: 132, w: 152, h: 72, kind: "input", tag: "CLI / TUI", title: "hare chat / tui", sub: "cli/ · tui/ · rpc" }),
    renderNodeBox(r, p, { x: 52, y: 324, w: 152, h: 72, kind: "ext", tag: "INGRESS", title: "Envoy Gateway", sub: "TLS :443 · IP list" }),
    renderNodeBox(r, p, { x: 332, y: 132, w: 200, h: 72, kind: "primary", tag: "GATEWAY", title: "RPC 與驗證閘道", sub: "core/ · protocol/ · WsGate" }),
    renderNodeBox(r, p, { x: 332, y: 268, w: 200, h: 96, kind: "hero", tag: "CORE", title: "Agent 與權限引擎", sub: "agent/ · policy · sandbox/mgr" }),
    renderNodeBox(r, p, { x: 704, y: 56, w: 216, h: 64, kind: "ext", tag: "EXT", title: "LLM 模型 API", sub: "NVIDIA NIM · EchoLLM" }),
    renderNodeBox(r, p, { x: 704, y: 164, w: 216, h: 64, kind: "opt", tag: "OPT", title: "MCP Server", sub: "McpHub · stdio tools" }),
    renderNodeBox(r, p, { x: 704, y: 280, w: 216, h: 80, kind: "sandbox", tag: "SANDBOX", title: "沙箱 Pod（無核心金鑰）", sub: "sandbox/runner · K8s Pod" }),
    renderNodeBox(r, p, { x: 704, y: 412, w: 216, h: 64, kind: "store", tag: "STORE", title: "Session 與工作區儲存", sub: "JSONL · tasks · git PVC" }),
  ].join("");

  const [heroSwatch, sandSwatch, storeSwatch, extSwatch] = ["hero", "sandbox", "store", "ext"].map((kind) => faceOf(r, kind).colour);

  const legend = `
        <line x1="40" y1="524" x2="920" y2="524" stroke="rgba(${inkRgb},0.14)" stroke-width="0.8"/>
        <text x="40" y="540" fill="${r.mutedColor}" font-size="8" font-family="${FONT_MONO}" letter-spacing="0.18em">LEGEND</text>
        <rect x="40" y="556" width="16" height="12" rx="${rxSmall}" fill="${heroSwatch}" stroke="${r.accentColor}" stroke-width="1"/>
        <text x="64" y="566" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">核心決策</text>
        <rect x="128" y="556" width="16" height="12" rx="${rxSmall}" fill="${sandSwatch}" stroke="rgba(${accRgb},0.6)" stroke-width="1" stroke-dasharray="3,2"/>
        <text x="152" y="566" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">隔離沙箱</text>
        <rect x="216" y="556" width="16" height="12" rx="${rxSmall}" fill="${r.nodeSurface}" stroke="${r.inkColor}" stroke-width="1"/>
        <text x="240" y="566" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">內部服務</text>
        <rect x="304" y="556" width="16" height="12" rx="${rxSmall}" fill="${storeSwatch}" stroke="${r.mutedColor}" stroke-width="1"/>
        <text x="328" y="566" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">儲存</text>
        <rect x="368" y="556" width="16" height="12" rx="${rxSmall}" fill="${extSwatch}" stroke="rgba(${inkRgb},0.42)" stroke-width="1"/>
        <text x="392" y="566" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">外部系統</text>
        ${renderExampleLink(r, p, { points: [[456, 562], [484, 562]], color: r.accentColor, width: swAcc, marker: "arrow-accent" })}
        <text x="492" y="566" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">核心路徑</text>
        ${renderExampleLink(r, p, { points: [[560, 562], [588, 562]], color: r.linkColor, width: sw, marker: "arrow-link" })}
        <text x="596" y="566" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">遠端 API</text>
        ${renderExampleLink(r, p, { points: [[668, 562], [696, 562]], color: r.mutedColor, width: sw })}
        <text x="704" y="566" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">內部寫入</text>
        ${renderExampleLink(r, p, { points: [[772, 562], [800, 562]], color: r.mutedColor, width: swDash, dash: "4,3" })}
        <text x="808" y="566" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">本機／選用</text>`;

  return `<svg viewBox="0 0 960 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="${p}-title ${p}-desc">
        <title id="${p}-title">${title}</title>
        <desc id="${p}-desc">系統架構圖展示 hare chat 與 tui 透過本機 TCP 或遠端 Envoy Gateway 連入 hare-core，由核心引擎持有金鑰與權限決策，並將不可信指令隔離至沙箱 Pod 執行。</desc>
        ${buildDefs(r, p)}
        ${bgWall}
        ${zones}${renderRoofs(r, [{ x: 40, y: 92, w: 176, h: 332 }, { x: 320, y: 92, w: 224, h: 332 }])}
        ${connectors}
        ${labels}
        ${nodes}${renderStops(r, links, 0.8)}
        ${legend}
        ${renderLightOverlay(r, p)}
      </svg>`;
}
return { renderArchitecture };
})();

const dsgModule31 = (() => {
const { faceOf, solidFace } = dsgModule21;
const { hexToRgbStr, legible } = dsgModule6;
const { renderExampleLink, renderStops } = dsgModule15;
const { buildDefs } = dsgModule24;
const { FONT_MONO, FONT_SANS } = dsgModule7;
const { edgeOf, renderGlassPane, renderLightOverlay, renderWall } = dsgModule13;
const { renderDiamond, renderNodeBox } = dsgModule28;

function renderFlowchart(r, p, title) {
  const sw = Number(r.strokeWeight) || 1.1;
  const swAcc = +(sw + 0.3).toFixed(2);
  const swDash = Math.max(0.95, +(sw - 0.1).toFixed(2));
  const inkRgb = hexToRgbStr(r.inkColor);
  const rxSmall = Math.min(r.nodeRadius, 2);
  const bodyFont = r.titleFont === "mono" ? FONT_MONO : FONT_SANS;

  const bgWall = `
        ${renderWall(r, p)}
        ${r.glassType !== "none" && !edgeOf(r) ? renderGlassPane(r, p, 40, 10, 880, 14) : ""}`;

  const links = [
    { points: [[480, 84], [480, 116]], color: r.mutedColor, width: sw },
    { points: [[480, 168], [480, 204]], color: r.mutedColor, width: sw },
    { points: [[384, 240], [288, 240]], color: r.accentColor, width: swAcc, marker: "arrow-accent" },
    { points: [[480, 276], [480, 316]], color: r.mutedColor, width: sw },
    { points: [[384, 352], [288, 352]], color: r.mutedColor, width: sw },
    { points: [[480, 388], [480, 432]], color: r.accentColor, width: swAcc, marker: "arrow-accent" },
    { points: [[576, 352], [672, 352]], color: r.mutedColor, width: sw },
    { points: [[764, 388], [764, 460], [580, 460]], color: r.accentColor, width: swAcc, marker: "arrow-accent" },
    { points: [[764, 316], [764, 264]], color: r.mutedColor, width: sw },
    { points: [[764, 216], [764, 140], [580, 140]], color: r.mutedColor, width: swDash, dash: "4,3" },
    { points: [[104, 352], [68, 352], [68, 152], [380, 152]], color: r.mutedColor, width: swDash, dash: "4,3" },
    { points: [[380, 460], [44, 460], [44, 132], [380, 132]], color: r.mutedColor, width: swDash, dash: "4,3" },
  ];
  const connectors = `
        <g data-layer="connectors" style="cursor:pointer">
          ${links.map((link) => renderExampleLink(r, p, link)).join("\n          ")}
        </g>`;

  const flbl = (x, y, w, text, col) =>
    `<rect x="${x}" y="${y}" width="${w}" height="16" rx="${rxSmall}" fill="${r.wallColor}"/><text x="${x + w / 2}" y="${y + 12}" fill="${legible(col, r.wallColor)}" font-size="12" font-weight="500" font-family="${bodyFont}" text-anchor="middle">${text}</text>`;

  const labels = [
    flbl(324, 216, 28, "否", r.accentColor),
    flbl(488, 288, 28, "是", r.mutedColor),
    flbl(316, 328, 40, "拒絕", r.mutedColor),
    flbl(488, 400, 40, "放行", r.accentColor),
    flbl(604, 328, 40, "詢問", r.mutedColor),
    flbl(772, 412, 40, "核准", r.accentColor),
    flbl(772, 280, 76, "拒絕／逾時", r.mutedColor),
    flbl(640, 116, 64, "寫回錯誤", r.mutedColor),
    flbl(164, 436, 64, "寫回結果", r.mutedColor),
  ].join("\n        ");

  const nodes = [
    renderNodeBox(r, p, { x: 388, y: 40, w: 184, h: 44, kind: "ext", rxOverride: 20, title: "收到使用者訊息" }),
    renderNodeBox(r, p, { x: 380, y: 116, w: 200, h: 52, kind: "primary", title: "壓縮檢查並呼叫 LLM", sub: "compact · llm.complete" }),
    renderDiamond(r, p, 480, 240, 96, 36, "需要呼叫工具？", false),
    renderNodeBox(r, p, { x: 104, y: 216, w: 184, h: 48, kind: "hero", rxOverride: 20, title: "輸出最終回覆", sub: "turn.finished" }),
    renderDiamond(r, p, 480, 352, 96, 36, "Policy 權限判定", true),
    renderNodeBox(r, p, { x: 104, y: 328, w: 184, h: 48, kind: "primary", title: "回傳規則拒絕錯誤", sub: "is_error · deny rule" }),
    renderDiamond(r, p, 764, 352, 92, 36, "使用者核准？", false),
    renderNodeBox(r, p, { x: 672, y: 216, w: 184, h: 48, kind: "primary", title: "回傳拒絕／逾時錯誤", sub: "is_error · deny / timeout" }),
    renderNodeBox(r, p, { x: 380, y: 432, w: 200, h: 56, kind: "primary", title: "執行工具並寫回結果", sub: "Local / Sandbox Pod" }),
  ].join("");

  const heroSwatch = faceOf(r, "hero").colour;
  const decisionSwatch = (r.nodeStyle === "station-sign" && solidFace(r, "sandbox")) || r.nodeSurface;
  const extSwatch = faceOf(r, "ext").colour;

  const legend = `
        <line x1="40" y1="524" x2="920" y2="524" stroke="rgba(${inkRgb},0.14)" stroke-width="0.8"/>
        <text x="40" y="540" fill="${r.mutedColor}" font-size="8" font-family="${FONT_MONO}" letter-spacing="0.18em">LEGEND · SHAPE CARRIES TYPE</text>
        <rect x="40" y="556" width="24" height="12" rx="6" fill="${extSwatch}" stroke="rgba(${inkRgb},0.42)" stroke-width="1"/>
        <text x="72" y="566" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">起點／終點</text>
        <rect x="160" y="556" width="24" height="12" rx="${rxSmall}" fill="${r.nodeSurface}" stroke="${r.inkColor}" stroke-width="1"/>
        <text x="192" y="566" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">執行步驟</text>
        <polygon points="272,562 284,556 296,562 284,568" fill="${decisionSwatch}" stroke="${r.inkColor}" stroke-width="1"/>
        <text x="304" y="566" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">條件判斷</text>
        <rect x="384" y="556" width="16" height="12" rx="${rxSmall}" fill="${heroSwatch}" stroke="${r.accentColor}" stroke-width="1"/>
        <text x="408" y="566" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">焦點節點</text>
        ${renderExampleLink(r, p, { points: [[488, 562], [516, 562]], color: r.accentColor, width: swAcc, marker: "arrow-accent" })}
        <text x="524" y="566" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">放行／完成路徑</text>
        ${renderExampleLink(r, p, { points: [[636, 562], [664, 562]], color: r.mutedColor, width: sw })}
        <text x="672" y="566" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">一般分支</text>
        ${renderExampleLink(r, p, { points: [[748, 562], [776, 562]], color: r.mutedColor, width: swDash, dash: "4,3" })}
        <text x="784" y="566" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">回到下一輪 LLM</text>`;

  return `<svg viewBox="0 0 960 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="${p}-title ${p}-desc">
        <title id="${p}-title">${title}</title>
        <desc id="${p}-desc">流程圖展示單一 Agent Turn 如何壓縮、呼叫 LLM、依 Policy 規則放行或詢問使用者核准，並循環回寫直到輸出最終回覆。</desc>
        ${buildDefs(r, p)}
        ${bgWall}
        ${connectors}
        ${labels}
        ${nodes}${renderStops(r, links, 0.8)}
        ${legend}
        ${renderLightOverlay(r, p)}
      </svg>`;
}
return { renderFlowchart };
})();

const dsgModule32 = (() => {
const { faceOf } = dsgModule21;
const { blendHex, hexToRgbStr, legible } = dsgModule6;
const { renderExampleLink, renderStops } = dsgModule15;
const { buildDefs } = dsgModule24;
const { FONT_MONO, FONT_SANS } = dsgModule7;
const { getGlassMaskColor, renderGlassPane, renderLightOverlay, renderWall } = dsgModule13;
const { renderNodeBox } = dsgModule28;

function renderSequence(r, p, title) {
  const sw = Number(r.strokeWeight) || 1.1;
  const swAcc = +(sw + 0.3).toFixed(2);
  const inkRgb = hexToRgbStr(r.inkColor);
  const accRgb = hexToRgbStr(r.accentColor);
  const rxSmall = Math.min(r.nodeRadius, 2);
  const maskWall = r.wallColor;
  const maskGlass = getGlassMaskColor(r);
  const bodyFont = r.titleFont === "mono" ? FONT_MONO : FONT_SANS;
  const actFill = blendHex(r.nodeSecondary, r.wallColor, 0.28);

  const bgWall = `
        ${renderWall(r, p)}`;

  const altTabBorder = r.glassType === "none" ? `rgba(${inkRgb},0.22)` : `rgba(${hexToRgbStr(r.glassBorderColor)},0.42)`;
  const altFrame = `
        ${renderGlassPane(r, p, 72, 232, 560, 204)}
        <rect x="72" y="232" width="40" height="16" rx="${rxSmall}" fill="${r.nodeSurface}" stroke="${altTabBorder}" stroke-width="1"/>
        <text x="92" y="243" fill="${r.mutedColor}" font-size="8" font-family="${FONT_MONO}" text-anchor="middle" letter-spacing="0.12em">ALT</text>
        <line x1="80" y1="372" x2="624" y2="372" stroke="rgba(${inkRgb},0.22)" stroke-width="1" stroke-dasharray="4,3"/>`;

  const lifelines = [128, 368, 608, 840]
    .map((x) => `<line x1="${x}" y1="92" x2="${x}" y2="528" stroke="rgba(${inkRgb},0.22)" stroke-width="1" stroke-dasharray="3,3"/>`)
    .join("\n        ");

  const activations = [
    [364, 120, 8, 396],
    [836, 152, 8, 32],
    [124, 216, 8, 208],
    [604, 324, 8, 32],
    [836, 464, 8, 28],
  ].map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${actFill}" stroke="${r.mutedColor}" stroke-width="0.8"/>`).join("\n        ");

  const guards = `
        <text x="148" y="256" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">[使用者核准]</text>
        <text x="148" y="392" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">[拒絕／逾時]</text>`;

  const msg = (x1, x2, y, col, marker, dash, lx, lw, text, maskBg) => {
    const wLine = marker.includes("accent") ? swAcc : sw;
    const link = { points: [[x1, y], [x2, y]], color: col, width: wLine, dash: dash ? "5,4" : "", marker };
    return (
      renderExampleLink(r, p, link, 0.65) + renderStops(r, [link], 0.65) +
      `<rect x="${lx}" y="${y - 20}" width="${lw}" height="12" rx="${rxSmall}" fill="${maskBg}"/>` +
      `<text x="${lx + lw / 2}" y="${y - 11}" fill="${legible(col, maskBg)}" font-size="8" font-family="${FONT_MONO}" text-anchor="middle" letter-spacing="0.06em">${text}</text>`
    );
  };

  const messages = `<g data-layer="connectors" style="cursor:pointer">
          ${msg(128, 364, 120, r.linkColor, "arrow-link", false, 212, 68, "TURN.START", maskWall)}
          ${msg(372, 836, 152, r.linkColor, "arrow-link", false, 684, 80, "LLM.COMPLETE", maskWall)}
          ${msg(836, 372, 184, r.mutedColor, "arrow", true, 680, 88, "TOOL_USE: BASH", maskWall)}
          ${msg(364, 132, 216, r.mutedColor, "arrow-open", true, 208, 80, "APPROVAL.REQ", maskWall)}
          ${msg(132, 364, 292, r.linkColor, "arrow-link", false, 208, 80, "TOOL.APPROVE", maskGlass)}
          ${msg(372, 604, 324, r.accentColor, "arrow-accent", false, 444, 88, "WS :7439 · RUN", maskGlass)}
          ${msg(604, 372, 356, r.mutedColor, "arrow", true, 448, 80, "STDOUT / EXIT", maskGlass)}
          ${msg(132, 364, 424, r.mutedColor, "arrow", false, 204, 88, "DENY / TIMEOUT", maskGlass)}
          ${msg(372, 836, 464, r.linkColor, "arrow-link", false, 688, 72, "TOOL_RESULT", maskWall)}
          ${msg(836, 372, 492, r.mutedColor, "arrow", true, 684, 80, "FINAL ANSWER", maskWall)}
          ${msg(364, 128, 516, r.mutedColor, "arrow-open", true, 204, 84, "TURN.FINISHED", maskWall)}
        </g>`;

  const actors = [
    renderNodeBox(r, p, { x: 52, y: 40, w: 152, h: 52, kind: "input", tag: "CLIENT", title: "hare CLI / TUI", sub: "cli/ · tui/ · rpc" }),
    renderNodeBox(r, p, { x: 292, y: 40, w: 152, h: 52, kind: "hero", tag: "CORE", title: "hare-core", sub: "agent · policy" }),
    renderNodeBox(r, p, { x: 532, y: 40, w: 152, h: 52, kind: "sandbox", tag: "POD", title: "沙箱 Pod", sub: "ws :7439 · no keys" }),
    renderNodeBox(r, p, { x: 764, y: 40, w: 152, h: 52, kind: "ext", tag: "LLM", title: "LLM 模型 API", sub: "NVIDIA NIM" }),
  ].join("");

  const sandSwatch = faceOf(r, "sandbox").colour;
  const legend = `
        <line x1="40" y1="540" x2="920" y2="540" stroke="rgba(${inkRgb},0.14)" stroke-width="0.8"/>
        <text x="40" y="556" fill="${r.mutedColor}" font-size="8" font-family="${FONT_MONO}" letter-spacing="0.18em">LEGEND</text>
        <rect x="40" y="568" width="28" height="16" rx="${rxSmall}" fill="${maskGlass}" stroke="${altTabBorder}" stroke-width="1"/>
        <text x="54" y="579" fill="${r.mutedColor}" font-size="7" font-family="${FONT_MONO}" text-anchor="middle">ALT</text>
        <text x="76" y="580" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">條件分支</text>
        ${renderExampleLink(r, p, { points: [[156, 576], [184, 576]], color: r.linkColor, width: sw, marker: "arrow-link" }, 0.65)}
        <text x="192" y="580" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">同步呼叫</text>
        ${renderExampleLink(r, p, { points: [[272, 576], [300, 576]], color: r.accentColor, width: swAcc, marker: "arrow-accent" }, 0.65)}
        <text x="308" y="580" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">沙箱隔離執行</text>
        ${renderExampleLink(r, p, { points: [[412, 576], [440, 576]], color: r.mutedColor, width: sw, dash: "5,4" }, 0.65)}
        <text x="448" y="580" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">同步回傳</text>
        ${renderExampleLink(r, p, { points: [[528, 576], [556, 576]], color: r.mutedColor, width: sw, dash: "5,4", marker: "arrow-open" }, 0.65)}
        <text x="564" y="580" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">非同步推送</text>
        <rect x="656" y="570" width="8" height="12" fill="${actFill}" stroke="${r.mutedColor}" stroke-width="0.8"/>
        <text x="672" y="580" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">控制區間</text>
        <rect x="752" y="570" width="16" height="12" rx="${rxSmall}" fill="${sandSwatch}" stroke="rgba(${accRgb},0.6)" stroke-width="1" stroke-dasharray="3,2"/>
        <text x="776" y="580" fill="${r.mutedColor}" font-size="12" font-weight="500" font-family="${bodyFont}">隔離沙箱</text>`;

  return `<svg viewBox="0 0 960 600" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="${p}-title ${p}-desc">
        <title id="${p}-title">${title}</title>
        <desc id="${p}-desc">時序圖展示 hare CLI/TUI 發起對話後，hare-core 呼叫 LLM、請求使用者核准，於 ALT 區分核准後沙箱執行或拒絕回報，最終結束回合。</desc>
        ${buildDefs(r, p)}
        ${bgWall}
        ${altFrame}
        ${lifelines}
        ${activations}
        ${guards}
        ${messages}
        ${actors}
        ${legend}
        ${renderLightOverlay(r, p)}
      </svg>`;
}
return { renderSequence };
})();

const dsgModule33 = (() => {
const { escapeHtml } = dsgModule4;
const { FITTED } = dsgModule26;
const { renderTitleStrip } = dsgModule27;
const { renderSkyline, skylineHeight } = dsgModule12;
const { renderArchitecture } = dsgModule30;
const { renderFlowchart } = dsgModule31;
const { renderSequence } = dsgModule32;

function translateDiagram(markup, map) {
  const swap = (text) => {
    const key = text.trim();
    return Object.hasOwn(map, key) ? text.replace(key, () => escapeHtml(map[key])) : text;
  };
  return markup
    .replace(/>([^<>]*[\u4e00-\u9fff][^<>]*)</g, (m, text) => `>${swap(text)}<`)
    .replace(/(\s[\w-]+=")([^"]*[\u4e00-\u9fff][^"]*)"/g, (m, head, text) => `${head}${swap(text)}"`);
}

/**
 * @param {string} page
 * @param {import("../../types.d.ts").Words} map
 * @param {import("../../types.d.ts").Recipe} [recipe]
 * @returns {string}
 */
function translatePage(page, map, recipe) {
  const translated = translateDiagram(page, map);
  const title = map[page.match(/<h1><svg [^>]*aria-label="([^"]*)"/)?.[1] ?? ""];
  if (!recipe || !title || !FITTED.includes(recipe.headerBar)) return translated;
  return translated.replace(/<h1>[\s\S]*?<\/h1>/, () => `<h1>${renderTitleStrip(recipe, title)}</h1>`);
}

function withSkyline(markup, r, prefix) {
  const foot = skylineHeight(r, 960);
  if (!foot) return markup;
  return markup.replace('viewBox="0 0 960 600"', `viewBox="0 0 960 ${600 + foot}"`)
    .replace(/<rect width="100%"[^>]*>/, (wall) => `${wall}${renderSkyline(r, prefix, { x: 0, bottom: 600 + foot, width: 960 })}`);
}

const EXAMPLES = { architecture: renderArchitecture, flowchart: renderFlowchart, sequence: renderSequence };

/**
 * @param {import("../../types.d.ts").ExampleKind} kind
 * @param {import("../../types.d.ts").Recipe} recipe
 * @param {string} prefix
 * @param {import("../../types.d.ts").Words} [english]
 * @returns {string}
 */
function renderExample(kind, recipe, prefix, english) {
  const markup = withSkyline(EXAMPLES[kind](recipe, prefix, DIAGRAM_META[kind].title), recipe, prefix);
  return english ? translateDiagram(markup, english) : markup;
}

function exampleMeta(kind, english) {
  const meta = DIAGRAM_META[kind];
  return english ? { ...meta, title: english[meta.title] || meta.title } : meta;
}

const DIAGRAM_META = {
  architecture: { eyebrow: "ARCHITECTURE", title: "hare_code 系統架構：決策與執行分離" },
  flowchart: { eyebrow: "FLOWCHART", title: "Agent Turn 執行與工具權限判定流程" },
  sequence: { eyebrow: "SEQUENCE", title: "工具核准與沙箱執行時序" },
};
return { translateDiagram, translatePage, renderExample, exampleMeta };
})();

const dsgModule34 = (() => {
const { SITE } = dsgModule3;
const { escapeHtml } = dsgModule4;
const { isDarkHex } = dsgModule6;
const { renderUserDiagram } = dsgModule29;
const { exampleMeta, renderExample } = dsgModule33;
const { FONT_MONO, FONT_SANS, GOOGLE_FONTS_LINK } = dsgModule7;
const { renderTitleStrip } = dsgModule27;

/**
 * @param {string} name
 * @param {import("../types.d.ts").Recipe} recipe
 */
function idPrefix(name, recipe) {
  let h = 0;
  for (const ch of name + JSON.stringify(recipe)) h = (Math.imul(h, 31) + ch.codePointAt(0)) >>> 0;
  return `dsg-${h.toString(36)}`;
}

function standaloneSVG(markup) {
  const svg = markup.trim();
  const [, w, h] = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/).map(Number);
  const text = svg
    .replace(/^<svg\b[^>]*>/, (tag) => tag.replace(/ (?:width|height)="[^"]*"/g, "").replace(/^<svg/, `<svg width="${w}" height="${h}"`) + `\n        <!-- Made with ${SITE} -->`)
    .replace(/<[a-z]+\b[^>]*\sdata-layer="[^>]*>/gi, (tag) => tag.replace(/ (?:data-layer|data-node|style)="[^"]*"/g, ""));
  return { text: `${text}\n`, w, h };
}

/**
 * @param {import("../types.d.ts").ExampleKind | "mine"} kind
 * @param {import("../types.d.ts").Recipe} recipe
 * @param {{ title?: string, mine?: import("../types.d.ts").Picture, lang: import("../types.d.ts").Lang, english?: import("../types.d.ts").Words }} options
 * @returns {string}
 */
function buildStandaloneHTML(kind, recipe, { title, mine, lang, english }) {
  const isMine = kind === "mine";
  const meta = isMine ? { eyebrow: "", title: mine.title } : exampleMeta(kind, english);
  const prefix = `custom-${kind}`;
  const svg = (isMine ? renderUserDiagram(recipe, prefix, mine) : renderExample(kind, recipe, prefix, english))
    .replace(/ data-(?:node|layer)="[^"]*"| style="cursor:pointer"/g, "");
  const tag = (recipe.eyebrowTag || "CUSTOM STUDIO RECIPE").toUpperCase();
  const borderCol = isDarkHex(recipe.wallColor) ? "rgba(255,255,255,0.12)" : "rgba(24,26,28,0.16)";

  return `<!DOCTYPE html>
<html lang="${lang === "en" ? "en" : "zh-Hant"}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title || meta.title || "Diagram")}</title>
  <link href="${GOOGLE_FONTS_LINK}" rel="stylesheet">
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
      --color-paper: ${recipe.wallColor};
      --color-ink: ${recipe.inkColor};
      --color-muted: ${recipe.mutedColor};
      --color-accent: ${recipe.accentColor};
      --font-sans: ${FONT_SANS};
      --font-mono: ${FONT_MONO};
    }
    body {
      font-family: var(--font-sans);
      background: var(--color-paper);
      color: var(--color-ink);
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 3rem 2rem;
    }
    .frame { max-width: 1200px; width: 100%; min-width: 0; }
    .diagram-container { width: 100%; overflow-x: auto; }
    .eyebrow {
      font-family: var(--font-mono);
      font-size: 0.66rem;
      font-weight: 500;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: var(--color-muted);
      margin-bottom: 0.45rem;
    }
    svg { width: 100%; min-width: ${isMine ? Math.min(960, mine.plan.width) : 960}px; display: block; }${isMine ? "" : `
    h1 + svg { border: 1px solid ${borderCol}; }`}
    @media print {
      .diagram-container { overflow-x: visible; }
      svg { min-width: 0; }
    }
  </style>
</head>
<body>
  <div class="frame">
    ${isMine ? "" : `<p class="eyebrow">${meta.eyebrow} · ${escapeHtml(tag)}</p>`}
    <div class="diagram-container">
      ${isMine ? "" : `<h1>${renderTitleStrip(recipe, meta.title)}</h1>`}
      ${svg}
    </div>
  </div>
</body>
</html>
`;
}
return { idPrefix, standaloneSVG, buildStandaloneHTML };
})();

const dsgModule35 = (() => {
const PAPERS = {
  "16:9": {
    "ratio": 1.7777777777777777,
    "least": 880
  },
  "a4": {
    "ratio": 0.7070707070707071,
    "least": 600
  },
  "a4-wide": {
    "ratio": 1.4142857142857144,
    "least": 840
  },
  "1:1": {
    "ratio": 1,
    "least": 600
  },
  "9:16": {
    "ratio": 0.5625,
    "least": 420
  }
};
return { PAPERS };
})();

const dsgModule36 = (() => {
const GAP = { node: 30, dummy: 16, cluster: 34 };
const PAD = 18;
const TITLE_PAD = 34;
const TRACK = 13;
const ARROW = 20;
const MARGIN = 36;
const GUTTER = 30;
const LOOP = { out: 20, room: 30, label: 24, line: 18 };
return { GAP, PAD, TITLE_PAD, TRACK, ARROW, MARGIN, GUTTER, LOOP };
})();

const dsgModule37 = (() => {
const { FONT, textWidth } = dsgModule4;
const { GAP, PAD, TITLE_PAD } = dsgModule36;

const blockGap = (p, q) => (p.cluster || q.cluster ? GAP.cluster : p.members[0].dummy || q.members[0].dummy ? GAP.dummy : GAP.node);

const titleWidth = ({ title }) => textWidth(title, FONT.label, 0.68) + 24;

function moveBlock(b, by) {
  if (!by) return;
  b.pos += by;
  if (b.children) for (const c of b.children) moveBlock(c, by);
  else for (const m of b.members) m.pos += by;
}

function makeBlock(cluster, children, members) {
  const b = {
    seq: members[0].seq, cluster, children, members, pos: 0, want: 0,
    lo: Math.min(...members.map((m) => m.layer)), hi: Math.max(...members.map((m) => m.layer)),
  };
  const own = new Set(members);
  b.links = members.flatMap((m) => m.links.filter((l) => !own.has(l.to)).map((l) => ({ m, ...l })));
  return b;
}

function makeBlocks(graph, items, flow, horizontal) {
  const buildLevel = (c) => [
    ...graph.clusters.filter((k) => k.parent === c).map((k) => {
      const children = buildLevel(k.index);
      return makeBlock(k, children, children.flatMap((b) => b.members));
    }),
    ...items.filter((it) => it.cluster === c && !it.dummy).map((it) => makeBlock(null, null, [it])),
    ...flow.map((e) => e.chain.filter((it) => it.dummy && it.cluster === c)).filter((run) => run.length).map((run) => makeBlock(null, null, run)),
  ];
  const blocks = buildLevel(null);
  const everyBlock = (list) => list.flatMap((b) => (b.children ? [...everyBlock(b.children), b] : [b]));
  const allBlocks = everyBlock(blocks);
  const crossPadStart = horizontal ? TITLE_PAD : PAD;

  const refreshBlock = (b) => {
    if (!b.cluster) {
      const [first] = b.members;
      Object.assign(b, { pos: first.pos, before: first.before, after: first.after });
      for (const m of b.members) m.pos = first.pos;
      return;
    }
    b.children.forEach(refreshBlock);
    const lo = Math.min(...b.children.map((m) => m.pos - m.before));
    const hi = Math.max(...b.children.map((m) => m.pos + m.after));
    const titleW = horizontal ? 0 : titleWidth(b.cluster);
    const slack = Math.max(0, titleW - (hi - lo) - PAD * 2);
    b.pos = (lo + hi) / 2;
    b.before = (hi - lo) / 2 + crossPadStart + slack / 2;
    b.after = (hi - lo) / 2 + PAD + slack / 2;
  };
  return { blocks, allBlocks, refreshBlock };
}
return { blockGap, titleWidth, moveBlock, makeBlocks };
})();

const dsgModule38 = (() => {
function breakCycles(n, edges) {
  const out = Array.from({ length: n }, () => []);
  edges.forEach((e, i) => { if (e.a !== e.b) out[e.a].push(i); });
  const mark = new Array(n).fill(0);
  for (let root = 0; root < n; root++) {
    if (mark[root]) continue;
    const stack = [[root, 0]];
    mark[root] = 1;
    while (stack.length) {
      const top = stack[stack.length - 1];
      const [v, k] = top;
      if (k >= out[v].length) { mark[v] = 2; stack.pop(); continue; }
      top[1]++;
      const e = edges[out[v][k]];
      if (mark[e.b] === 1) e.reversed = true;
      else if (mark[e.b] === 0) { mark[e.b] = 1; stack.push([e.b, 0]); }
    }
  }
  for (const e of edges) if (e.reversed) [e.a, e.b] = [e.b, e.a];
}

function assignLayers(n, edges) {
  const layer = new Array(n).fill(0);
  const real = edges.filter((e) => e.a !== e.b);
  const indeg = new Array(n).fill(0);
  real.forEach((e) => indeg[e.b]++);
  const order = [];
  const queue = [];
  for (let i = 0; i < n; i++) if (!indeg[i]) queue.push(i);
  while (queue.length) {
    const v = queue.shift();
    order.push(v);
    for (const e of real) {
      if (e.a !== v) continue;
      layer[e.b] = Math.max(layer[e.b], layer[v] + 1);
      if (--indeg[e.b] === 0) queue.push(e.b);
    }
  }
  for (const v of order.slice().reverse()) {
    if (real.some((e) => e.b === v)) continue;
    const succ = real.filter((e) => e.a === v).map((e) => layer[e.b]);
    if (succ.length) layer[v] = Math.min(...succ) - 1;
  }
  const lo = Math.min(...layer);
  return layer.map((l) => l - lo);
}
return { breakCycles, assignLayers };
})();

const dsgModule39 = (() => {
const { FONT, textWidth } = dsgModule4;
const { assignLayers, breakCycles } = dsgModule38;

function layerEdges(graph, framesOf) {
  const index = new Map(graph.nodes.map((n, i) => [n.id, i]));
  const n = graph.nodes.length;
  const inside = new Map(graph.clusters.map((c) => [c.index, []]));
  graph.nodes.forEach((node, i) => framesOf(node.cluster).forEach((c) => inside.get(c).push(i)));

  const edges = graph.edges.map((e, i) => ({
    id: i, src: e, a: index.get(e.from), b: index.get(e.to), reversed: false,
    labelW: e.label && e.kind !== "hidden" ? textWidth(e.label, FONT.label, 0.6) + 12 : 0,
  }));
  const grouped = edges.filter((e) => e.src.fromGroup !== undefined || e.src.toGroup !== undefined);
  const ends = (e) => {
    const from = e.src.fromGroup === undefined ? [e.a] : inside.get(e.src.fromGroup);
    const to = e.src.toGroup === undefined ? [e.b] : inside.get(e.src.toGroup);
    return [from.filter((i) => e.src.toGroup !== undefined || !to.includes(i)), to.filter((i) => e.src.fromGroup !== undefined || !from.includes(i))];
  };
  const plainEdges = edges.filter((e) => !grouped.includes(e));
  const order = plainEdges.slice();
  for (const e of grouped) {
    const [from, to] = ends(e);
    const last = from.filter((i) => !plainEdges.some((o) => o.a === i && o.b !== i && from.includes(o.b)));
    const first = to.filter((i) => !plainEdges.some((o) => o.b === i && o.a !== i && to.includes(o.a)));
    for (const a of last.length ? last : from) for (const b of first.length ? first : to) if (a !== b) order.push({ a, b, reversed: false });
  }
  const loops = plainEdges.filter((e) => e.a === e.b);
  breakCycles(n, order);
  const layerOf = assignLayers(n, order);
  for (const e of grouped) {
    const [from, to] = ends(e);
    let best = null;
    for (const a of from) for (const b of to) {
      const span = layerOf[b] - layerOf[a];
      if (span && (!best || (span > 0) > (best.span > 0) || ((span > 0) === (best.span > 0) && Math.abs(span) < Math.abs(best.span)))) best = { a, b, span };
    }
    if (!best) { e.a = e.b = -1; continue; }
    e.reversed = best.span < 0;
    [e.a, e.b] = e.reversed ? [best.b, best.a] : [best.a, best.b];
  }
  const flow = edges.filter((e) => e.a !== e.b);
  const layerCount = Math.max(...layerOf) + 1;
  return { flow, loops, layerOf, layerCount };
}
return { layerEdges };
})();

const dsgModule40 = (() => {
const { measure } = dsgModule22;
const { LOOP } = dsgModule36;

function besideLoops(loops, horizontal) {
  const widths = loops.map((e) => e.labelW).filter(Boolean);
  if (!widths.length) return { room: loops.length ? LOOP.room : 0, long: 0 };
  const [wide, tall] = [Math.max(...widths), widths.length * LOOP.line];
  return { room: LOOP.label + (horizontal ? tall : wide) + 6, long: horizontal ? wide : tall };
}

function makeItems(graph, { flow, loops, layerOf }, framesOf, horizontal) {
  const items = graph.nodes.map((node, i) => {
    const incoming = flow.filter((e) => e.b === i);
    const size = measure(node, horizontal, incoming.map((e) => e.labelW), flow.filter((e) => e.a === i).length);
    const cross = horizontal ? size.h : size.w;
    const loop = besideLoops(loops.filter((e) => e.a === i), horizontal);
    const main = horizontal ? size.w : size.h;
    return {
      seq: i, node, size, dummy: false, cluster: node.cluster, layer: layerOf[i], lo: layerOf[i], hi: layerOf[i],
      before: cross / 2, after: cross / 2 + loop.room, half: cross / 2,
      main, long: Math.max(main, loop.long), links: [], pos: 0, want: 0,
    };
  });
  const segments = [];
  for (const e of flow) {
    const around = framesOf(items[e.a].cluster).find((c) => framesOf(items[e.b].cluster).includes(c) && c !== e.src.fromGroup && c !== e.src.toGroup);
    let prev = items[e.a];
    e.chain = [prev];
    for (let l = layerOf[e.a] + 1; l < layerOf[e.b]; l++) {
      const d = {
        seq: items.length, dummy: true, cluster: around === undefined ? null : around, layer: l, lo: l, hi: l,
        before: 4, after: 4, half: 4, main: 0, long: 0, links: [], pos: 0, want: 0,
      };
      items.push(d);
      segments.push({ e, from: prev, to: d });
      e.chain.push(d);
      prev = d;
    }
    segments.push({ e, from: prev, to: items[e.b], last: true });
    e.chain.push(items[e.b]);
  }
  for (const s of segments) {
    const base = s.from.dummy && s.to.dummy ? 4 : s.from.dummy || s.to.dummy ? 2 : 1;
    const home = s.from.cluster !== null && s.from.cluster === s.to.cluster;
    s.from.links.push({ to: s.to, base, home, weight: base, down: true });
    s.to.links.push({ to: s.from, base, home, weight: base, down: false });
  }
  return { items, segments };
}
return { makeItems };
})();

const dsgModule41 = (() => {
const { outline, reach } = dsgModule22;
const { GAP, GUTTER, TRACK } = dsgModule36;

const furthest = (list, sign) => (list.length ? list.reduce((p, q) => ((q.pos - p.pos) * sign > 0 ? q : p)) : null);

function spaceRow(wants) {
  const order = wants.slice().sort((p, q) => p.at - q.at || p.it.seq - q.it.seq);
  const fwd = [];
  const bwd = [];
  order.forEach(({ it, at }, i) => {
    const o = order[i - 1];
    fwd[i] = i ? Math.max(at, fwd[i - 1] + o.it.after + GAP.node + it.before) : at;
  });
  for (let i = order.length - 1; i >= 0; i--) {
    const { it, at } = order[i];
    const o = order[i + 1];
    bwd[i] = o ? Math.min(at, bwd[i + 1] - o.it.before - GAP.node - it.after) : at;
  }
  return new Map(order.map(({ it }, i) => [it, (fwd[i] + bwd[i]) / 2]));
}

function planCut(l, { items, segments }, across, { framesOf, horizontal }, keep) {
  const row = items.filter((it) => it.layer === l);
  const next = items.filter((it) => it.layer === l + 1);
  const shown = segments.filter((s) => s.e.src.kind !== "hidden");
  const into = (it) => segments.filter((s) => s.to === it);
  let kept = next.filter((it) => !it.dummy && !framesOf(it.cluster).length && !segments.some((s) => s.from === it)
    && into(it).length === 1 && shown.includes(into(it)[0]));
  if (!keep || kept.length === next.length) kept = [];

  const last = furthest(row, 1);
  const free = (it) => !it.dummy && it.after - it.half < 0.5;

  let crossing;
  let ports;
  let keptPos;
  const portOf = (s) => (ports.has(s) ? ports.get(s) : s.fromPort);
  for (;;) {
    crossing = across[l].filter((s) => !kept.includes(s.to));
    ports = new Map();
    if (crossing.some((s) => s.from === last) && free(last)) {
      const down = shown.filter((s) => s.from === last && !crossing.includes(s)).sort((p, q) => p.to.pos - q.to.pos || p.e.id - q.e.id);
      const room = horizontal ? 20 : 24;
      down.forEach((s, i) => ports.set(s, last.pos + (i - (down.length - 1) / 2) * room));
    }
    const wants = kept.map((it) => ({ it, at: portOf(into(it)[0]) }));
    keptPos = spaceRow(wants);
    const moved = (w) => Math.abs(keptPos.get(w.it) - w.at);
    const off = wants.filter((w) => moved(w) > 0.5);
    if (!off.length) break;
    const worst = off.reduce((p, q) => (moved(q) > moved(p) ? q : p)).it;
    kept = kept.filter((it) => it !== worst);
  }
  const keptSegs = shown.filter((s) => kept.includes(s.to));
  const labelled = (list) => list.filter((s) => s.last && s.e.labelW);

  const shapes = new Map();
  const shape = (bandFrom, bandTo) => {
    const key = `${bandFrom}/${bandTo}`;
    if (shapes.has(key)) return shapes.get(key);
    const before = new Map();
    const after = new Map();
    for (const s of crossing) {
      const at = s.e.chain.indexOf(s.from);
      s.e.chain.forEach((it, k) => { if (it.dummy) (k <= at ? before : after).set(it, s); });
    }
    const memos = { right: new Map(), left: new Map() };
    const once = (side, it, work) => {
      if (!memos[side].has(it)) memos[side].set(it, work());
      return memos[side].get(it);
    };
    const outermost = (it, sign, gone) => furthest(items.filter((o) => o.layer === it.layer && !gone(o)), sign) === it;
    const clearRight = (it) => once("right", it, () => free(it) && outermost(it, 1, (o) => before.has(o) && !!source(before.get(o))));
    const clearLeft = (it) => once("left", it, () => !it.dummy && outermost(it, -1, (o) => kept.includes(o) || (after.has(o) && !!sink(after.get(o)))));
    const source = (s) => {
      const it = s.e.chain[0];
      return it.layer >= bandFrom && clearRight(it) ? it : null;
    };
    const sink = (s) => {
      const it = s.e.chain.at(-1);
      return it.layer <= bandTo && clearLeft(it) ? it : null;
    };
    const bottom = crossing.filter((s) => !source(s)).sort((p, q) => p.fromPort - q.fromPort || p.e.id - q.e.id);
    const top = crossing.filter((s) => !sink(s)).sort((p, q) => q.toPort - p.toPort || p.e.id - q.e.id);
    const unused = new Set(crossing.flatMap((s) => {
      const chain = s.e.chain;
      const at = chain.indexOf(s.from);
      return chain.filter((it, k) => it.dummy && ((source(s) && k <= at) || (sink(s) && k > at)));
    }));
    const made = {
      source, sink, unused,
      bottomRow: new Map(bottom.map((s, i) => [s, bottom.length - 1 - i])),
      topRow: new Map(top.map((s, i) => [s, i])),
      rows: bottom.length,
      tops: top.length,
    };
    shapes.set(key, made);
    return made;
  };
  return {
    kept, keptSegs, keptPos,
    keptThick: Math.max(0, ...kept.map((it) => it.long)),
    keptZone: labelled(keptSegs).length ? (horizontal ? Math.max(...labelled(keptSegs).map((s) => s.e.labelW)) + 6 : 20) : 0,
    crossing, portOf, shape,
    gutter: Math.max(GUTTER, ...labelled(crossing).map((s) => (horizontal ? 9 : s.e.labelW / 2) + 6)),
  };
}

const planCuts = (made, across, options) => Array.from({ length: Math.max(0, options.layerCount - 1) }, (_, l) => {
  const skip = planCut(l, made, across, options, false);
  const keep = planCut(l, made, across, options, true);
  return { skip, keep: keep.kept.length ? keep : skip };
});

function permutations(list) {
  if (list.length < 2) return [list];
  return list.flatMap((x, i) => permutations([...list.slice(0, i), ...list.slice(i + 1)]).map((rest) => [x, ...rest]));
}

function clashes(a, b) {
  let cost = 0;
  for (let i = 1; i < a.length; i++) for (let j = 1; j < b.length; j++) {
    const [p, q, r, s] = [a[i - 1], a[i], b[j - 1], b[j]];
    const flatA = Math.abs(p[0] - q[0]) < 0.5;
    const flatB = Math.abs(r[0] - s[0]) < 0.5;
    const span = (u, v, k) => [Math.min(u[k], v[k]), Math.max(u[k], v[k])];
    if (flatA === flatB) {
      const [k, along] = flatA ? [0, 1] : [1, 0];
      const [lo1, hi1] = span(p, q, along);
      const [lo2, hi2] = span(r, s, along);
      if (Math.abs(p[k] - r[k]) < 3 && Math.min(hi1, hi2) - Math.max(lo1, lo2) > 1) cost += 100;
      continue;
    }
    const [h1, h2, v1, v2] = flatA ? [p, q, r, s] : [r, s, p, q];
    const [clo, chi] = span(h1, h2, 1);
    const [mlo, mhi] = span(v1, v2, 0);
    if (v1[1] > clo + 0.5 && v1[1] < chi - 0.5 && h1[0] > mlo + 0.5 && h1[0] < mhi - 0.5) cost += 1;
  }
  return cost;
}

function tidyPath(points) {
  const out = [];
  for (const q of points) {
    const p = out.at(-1);
    if (p && Math.abs(p[0] - q[0]) < 0.5 && Math.abs(p[1] - q[1]) < 0.5) continue;
    const o = out.at(-2);
    if (o && ((Math.abs(o[0] - p[0]) < 0.5 && Math.abs(p[0] - q[0]) < 0.5) || (Math.abs(o[1] - p[1]) < 0.5 && Math.abs(p[1] - q[1]) < 0.5))) out.pop();
    out.push(q);
  }
  return out;
}

function sideOffsets(list, it, key) {
  const step = list.length > 1 ? Math.min(12, Math.max(4, (it.main - 8) / (list.length - 1))) : 0;
  const sorted = list.slice().sort((p, q) => key(p) - key(q) || p.e.id - q.e.id);
  return new Map(sorted.map((s, i) => [s, (i - (sorted.length - 1) / 2) * step]));
}

function routeCut(plan, { bandFrom, bandTo, edge, centerMain, across, trackBase, horizontal }) {
  const { crossing } = plan;
  const { source, sink, bottomRow, topRow } = plan.shape(bandFrom, bandTo);
  const topMain = (s) => 2 + topRow.get(s) * TRACK;
  const bottomMain = (s) => trackBase + bottomRow.get(s) * TRACK;
  const grouped = (pick) => [...new Set(crossing.map(pick).filter(Boolean))].map((it) => [it, crossing.filter((s) => pick(s) === it)]);
  const exitOff = new Map(grouped(source).flatMap(([it, list]) => [...sideOffsets(list, it, (s) => (sink(s) ? centerMain(sink(s)) : topMain(s)))]));
  const exitMain = (s) => (source(s) ? centerMain(source(s)) + exitOff.get(s) : bottomMain(s));
  const entryOff = new Map(grouped(sink).flatMap(([it, list]) => [...sideOffsets(list, it, exitMain)]));

  const build = (s, lane) => {
    const x = edge + plan.gutter + lane * TRACK;
    const pts = [];
    const from = source(s);
    if (from) {
      const m = exitMain(s);
      pts.push([m, across(from) + reach(from, exitOff.get(s), horizontal)], [m, x]);
    } else {
      const c = across(s.from, s.fromPort);
      if (!s.from.dummy) pts.push([centerMain(s.from) + outline(s.from, s.fromPort - s.from.pos, horizontal), c]);
      pts.push([bottomMain(s), c], [bottomMain(s), x]);
    }
    const to = sink(s);
    if (to) {
      const m = centerMain(to) + entryOff.get(s);
      pts.push([m, x], [m, across(to) - reach(to, entryOff.get(s), horizontal)]);
    } else {
      const c = across(s.to, s.toPort);
      pts.push([topMain(s), x], [topMain(s), c]);
      if (!s.to.dummy) pts.push([centerMain(s.to) - outline(s.to, s.toPort - s.to.pos, horizontal), c]);
    }
    return pts;
  };

  const base = crossing.slice().reverse();
  let best = null;
  for (const order of base.length <= 5 ? permutations(base) : [base]) {
    const paths = order.map((s, lane) => build(s, lane));
    let cost = 0;
    paths.forEach((a, i) => paths.slice(i + 1).forEach((b) => { cost += clashes(a, b); }));
    if (!best || cost < best.cost) best = { cost, routes: new Map(order.map((s, i) => [s, paths[i]])) };
  }
  return { routes: best ? best.routes : new Map(), source, sink };
}

function placeOnPath(label, points, taken, walls) {
  const overlap = (a, o) => a.x < o.x + o.w && a.x + a.w > o.x && a.y < o.y + o.h && a.y + a.h > o.y;
  const near = (a, o) => overlap({ x: a.x - 4, y: a.y - 4, w: a.w + 8, h: a.h + 8 }, o);
  let best = null;
  points.slice(1).forEach(([x1, y1], i) => {
    const [x0, y0] = points[i];
    const flat = Math.abs(y0 - y1) < 0.5;
    const long = Math.abs(x1 - x0) + Math.abs(y1 - y0);
    const room = long - (flat ? label.w : label.h) - 8;
    for (const f of [0.5, 0.4, 0.6, 0.3, 0.7, 0.2, 0.8]) {
      const at = { ...label, x: x0 + (x1 - x0) * f - label.w / 2, y: y0 + (y1 - y0) * f - label.h / 2 };
      const bad = taken.filter((o) => overlap(at, o)).length * 1000 + walls.filter((o) => near(at, o)).length * 300
        + Math.max(0, -room) * 4 + Math.abs(f - 0.5) * 10 + (flat === label.flat ? 0 : 20);
      if (!best || bad < best.bad) best = { bad, at };
    }
  });
  const { flat, ...placed } = best ? best.at : label;
  return placed;
}
return { planCuts, tidyPath, routeCut, placeOnPath };
})();

const dsgModule42 = (() => {
const { placeOnPath, routeCut, tidyPath } = dsgModule41;
const { outline } = dsgModule22;
const { ARROW, LOOP, MARGIN, TRACK } = dsgModule36;

const tidy = (v) => Math.round(v * 100) / 100;

function backOnLine(label, points, taken) {
  const [cx, cy] = [label.x + label.w / 2, label.y + label.h / 2];
  const pairs = points.slice(1).map((q, i) => [points[i], q]);
  const on = ([[x0, y0], [x1, y1]]) => cx > Math.min(x0, x1) - 1 && cx < Math.max(x0, x1) + 1 && cy > Math.min(y0, y1) - 1 && cy < Math.max(y0, y1) + 1;
  if (pairs.some(on)) return label;
  const hits = (at) => taken.filter((o) => at.x < o.x + o.w && at.x + at.w > o.x && at.y < o.y + o.h && at.y + at.h > o.y).length;
  let best = null;
  for (const [[x0, y0], [x1, y1]] of pairs) {
    const long = Math.abs(x1 - x0) + Math.abs(y1 - y0);
    const room = long - (y0 === y1 ? label.w : label.h);
    for (const f of [0.5, 0.4, 0.6, 0.3, 0.7]) {
      const at = { ...label, x: x0 + (x1 - x0) * f - label.w / 2, y: y0 + (y1 - y0) * f - label.h / 2 };
      const bad = hits(at) * 1000 + Math.max(0, 16 - room) * 4 - Math.min(long, 200) / 10;
      if (!best || bad < best.bad) best = { bad, at };
    }
  }
  return best ? best.at : label;
}

function cutAtFrame(points, f) {
  const within = ([x, y]) => x > f.x - 0.5 && x < f.x + f.w + 0.5 && y > f.y - 0.5 && y < f.y + f.h + 0.5;
  let i = points.length - 1;
  while (i >= 0 && within(points[i])) i--;
  if (i < 0 || i === points.length - 1) return points;
  const [[x0, y0], [x1, y1]] = [points[i], points[i + 1]];
  const edge = Math.abs(y0 - y1) < Math.abs(x0 - x1) ? [x0 < x1 ? f.x : f.x + f.w, y0] : [x0, y0 < y1 ? f.y : f.y + f.h];
  return [...points.slice(0, i + 1), edge];
}

function emit({ items, segments }, { flow, loops }, { thick, clusterBlocks, startPad, labelZone, fold, outerSize }, { horizontal, mirrored }, cuts = []) {
  const { layerStart, trackBase, keptStart, bands, chosen: plans, mainSize, crossSize } = fold(cuts);
  const bandOf = (l) => bands.find((b) => l <= b.to);
  const beside = (l, c) => c + bandOf(l).shift;
  const keptAt = new Map(cuts.flatMap((l) => plans[l].kept.map((it) => [it, l])));
  const posOf = (it) => (keptAt.has(it) ? plans[keptAt.get(it)].keptPos.get(it) : it.pos);
  const across = (it, c = posOf(it)) => beside(keptAt.has(it) ? keptAt.get(it) : it.layer, c);
  const centerMain = (it) => {
    const l = keptAt.get(it);
    return l === undefined ? layerStart[it.layer] + thick[it.layer] / 2 : keptStart[l] + plans[l].keptThick / 2;
  };

  const point = (m, c) => {
    const mm = (mirrored ? mainSize - m : m) + MARGIN;
    const cc = c + MARGIN;
    return horizontal ? [tidy(mm), tidy(cc)] : [tidy(cc), tidy(mm)];
  };
  const rect = (m0, m1, c0, c1) => {
    const [x0, y0] = point(m0, c0);
    const [x1, y1] = point(m1, c1);
    return { x: Math.min(x0, x1), y: Math.min(y0, y1), w: tidy(Math.abs(x1 - x0)), h: tidy(Math.abs(y1 - y0)) };
  };

  const outNodes = items.filter((it) => !it.dummy).map((it) => {
    const m = centerMain(it);
    const c = across(it);
    return {
      ...rect(m - it.main / 2, m + it.main / 2, c - it.half, c + it.half),
      id: it.node.id, shape: it.node.shape, role: it.node.role,
      titleLines: it.size.titleLines, subLines: it.size.subLines,
    };
  });
  const outClusters = clusterBlocks.map((b) => ({
    ...rect(
      layerStart[b.lo] - b.padLo,
      layerStart[b.hi] + thick[b.hi] + b.padHi,
      beside(b.lo, b.pos - b.before), beside(b.lo, b.pos + b.after),
    ),
    title: b.cluster.title,
    id: b.cluster.id,
  }));
  const frameRect = new Map(clusterBlocks.map((b, i) => [b.cluster.index, outClusters[i]]));

  const routes = new Map();
  const absorbed = new Map();
  for (const l of cuts) {
    const band = bandOf(l);
    const geometry = { bandFrom: band.from, bandTo: bands[bands.indexOf(band) + 1].to, edge: band.edge, centerMain, across, trackBase: trackBase[l], horizontal };
    const { routes: made, source, sink } = routeCut(plans[l], geometry);
    for (const [s, pts] of made) {
      routes.set(s, pts);
      for (const o of segments.filter((o) => o.e === s.e)) {
        if ((source(s) && o.from.layer < l) || (sink(s) && o.from.layer > l)) absorbed.set(o, s);
      }
    }
  }
  const lines = [...routes].map(([s, pts]) => ({ s, at: tidyPath(pts.map(([m, c]) => point(m, c))) }));

  const moved = new Map();
  const left = (pick) => segments.filter((o) => pick(o) && o.e.src.kind !== "hidden" && !routes.has(o) && !absorbed.has(o));
  const fits = (it, v) => !it.dummy && it.node.shape !== "diamond" && Math.abs(v - posOf(it)) <= it.half - 14;
  for (const s of new Set(absorbed.values())) {
    const [first, last] = [s.e.chain[0], s.e.chain.at(-1)];
    const [out] = left((o) => o.from === first);
    if (absorbed.has(segments.find((o) => o.e === s.e && o.from === first)) && left((o) => o.from === first).length === 1 && !cuts.includes(first.layer)) {
      const solo = left((o) => o.to === out.to).length === 1;
      if (solo && fits(out.to, first.pos)) moved.set(out, [first.pos, first.pos]);
      else if (fits(first, out.toPort)) moved.set(out, [out.toPort, out.toPort]);
    }
    const into = left((o) => o.to === last);
    if (absorbed.has(segments.find((o) => o.e === s.e && o.to === last)) && into.length === 1 && !cuts.includes(into[0].from.layer) && fits(last, into[0].fromPort)) {
      moved.set(into[0], [into[0].fromPort, into[0].fromPort]);
    }
  }

  const outEdges = [];
  for (const e of flow) {
    if (e.src.kind === "hidden") continue;
    const segs = segments.filter((s) => s.e === e);
    const pts = [];
    for (const s of segs) {
      if (absorbed.has(s)) continue;
      if (routes.has(s)) { pts.push(...routes.get(s)); continue; }
      const l = s.from.layer;
      const plan = cuts.includes(l) ? plans[l] : null;
      const [fromPort, toPort] = moved.get(s) || (plan ? [plan.portOf(s), plan.keptPos.get(s.to)] : [s.fromPort, s.toPort]);
      const [from, to] = [across(s.from, fromPort), across(s.to, toPort)];
      if (!s.from.dummy) pts.push([centerMain(s.from) + outline(s.from, fromPort - s.from.pos, horizontal), from]);
      const track = moved.has(s) || plan ? undefined : s.track;
      if (track !== undefined) {
        const t = trackBase[l] + track * TRACK;
        pts.push([t, from], [t, to]);
      }
      if (!s.to.dummy) pts.push([centerMain(s.to) - outline(s.to, toPort - posOf(s.to), horizontal), to]);
    }
    const lastSeg = segs[segs.length - 1];
    const routed = absorbed.get(lastSeg) || lastSeg;
    const aside = routes.has(routed);
    let label = null;
    if (e.labelW && aside) {
      const walls = [...outClusters, ...lines.filter((o) => o.s.e !== e).flatMap(({ at }) => at.slice(1).map(([x, y], i) => {
        const [x0, y0] = at[i];
        return { x: Math.min(x0, x), y: Math.min(y0, y), w: Math.abs(x - x0), h: Math.abs(y - y0) };
      }))];
      const taken = [...outNodes, ...outEdges.map((o) => o.label).filter(Boolean)];
      const along = lines.find((o) => o.s === routed).at;
      label = placeOnPath({ text: e.src.label, x: 0, y: 0, w: e.labelW, h: 18, flat: horizontal }, along, taken, walls);
    } else if (e.labelW) {
      const l = keptAt.get(lastSeg.to);
      const zoneEnd = l === undefined ? layerStart[lastSeg.to.layer] - ARROW - startPad(lastSeg.to.layer) : keptStart[l] - ARROW;
      const zone = l === undefined ? labelZone[lastSeg.to.layer] : plans[l].keptZone;
      const toPort = moved.has(lastSeg) ? moved.get(lastSeg)[1] : l === undefined ? lastSeg.toPort : posOf(lastSeg.to);
      const [cx, cy] = point(zoneEnd - zone / 2, across(lastSeg.to, toPort));
      label = { text: e.src.label, x: cx - e.labelW / 2, y: cy - 9, w: e.labelW, h: 18 };
    }
    let points = pts.map(([m, c]) => point(m, c));
    if (segs.some((s) => routes.has(s))) points = tidyPath(points);
    if (e.reversed) points.reverse();
    const uncut = points;
    if (e.src.toGroup !== undefined) points = cutAtFrame(points, frameRect.get(e.src.toGroup));
    if (e.src.fromGroup !== undefined) points = cutAtFrame(points.reverse(), frameRect.get(e.src.fromGroup)).reverse();
    if (label && points !== uncut) label = backOnLine(label, points, [...outNodes, ...outEdges.map((o) => o.label).filter(Boolean)]);
    outEdges.push({ points, kind: e.src.kind, head: e.src.head, tail: e.src.tail, label, from: e.src.from, to: e.src.to });
  }
  for (const e of loops) {
    if (e.src.kind === "hidden") continue;
    const labelled = loops.filter((o) => o.a === e.a && o.labelW);
    const it = items[e.a];
    const m = centerMain(it);
    const reach = Math.min(16, it.main / 4);
    const edge = across(it, posOf(it) + it.half);
    const from = edge + LOOP.label;
    const line = labelled.indexOf(e) * LOOP.line;
    const top = m - (labelled.length * LOOP.line) / 2 + line;
    const place = horizontal ? rect(m - e.labelW / 2, m + e.labelW / 2, from + line, from + line + LOOP.line) : rect(top, top + LOOP.line, from, from + e.labelW);
    outEdges.push({
      points: [[m - reach, edge], [m - reach, edge + LOOP.out], [m + reach, edge + LOOP.out], [m + reach, edge]].map(([a, b]) => point(a, b)),
      kind: e.src.kind, head: e.src.head, tail: e.src.tail, label: e.labelW ? { text: e.src.label, ...place } : null, from: e.src.from, to: e.src.to,
    });
  }

  return { ...outerSize({ mainSize, crossSize }), horizontal, nodes: outNodes, clusters: outClusters, edges: outEdges };
}
return { emit };
})();

const dsgModule43 = (() => {
const { blockGap, moveBlock } = dsgModule37;
const { GAP } = dsgModule36;

const HOME = [1, 5];

function placeItems(items) {
  const order = items.slice().sort((p, q) => p.want - q.want || p.pos - q.pos || p.seq - q.seq);
  const clash = (p, q) => p.lo <= q.hi && q.lo <= p.hi;
  const fwd = new Map();
  const bwd = new Map();
  for (let i = 0; i < order.length; i++) {
    const it = order[i];
    let x = it.want;
    for (let j = 0; j < i; j++) {
      const o = order[j];
      if (clash(it, o)) x = Math.max(x, fwd.get(o) + o.after + blockGap(it, o) + it.before);
    }
    fwd.set(it, x);
  }
  for (let i = order.length - 1; i >= 0; i--) {
    const it = order[i];
    let x = it.want;
    for (let j = order.length - 1; j > i; j--) {
      const o = order[j];
      if (clash(it, o)) x = Math.min(x, bwd.get(o) - o.before - blockGap(it, o) - it.after);
    }
    bwd.set(it, x);
  }
  for (const it of order) it.pos = (fwd.get(it) + bwd.get(it)) / 2;
}

const average = (links, at, fallback) => {
  const total = links.reduce((sum, l) => sum + l.weight, 0);
  return total ? links.reduce((sum, l) => sum + at(l) * l.weight, 0) / total : fallback;
};

function slide(piece, pulls, rivals, lo, hi) {
  if (!pulls.length) return 0;
  pulls.sort((p, q) => p.at - q.at);
  const half = pulls.reduce((sum, l) => sum + l.weight, 0) / 2;
  let sum = 0;
  let k = 0;
  while (sum + pulls[k].weight < half) sum += pulls[k++].weight;
  const want = sum + pulls[k].weight === half ? (pulls[k].at + pulls[k + 1].at) / 2 : pulls[k].at;
  for (const o of rivals) {
    if (o === piece || o.lo > piece.hi || piece.lo > o.hi) continue;
    if (o.pos < piece.pos) lo = Math.max(lo, o.pos + o.after + blockGap(o, piece) + piece.before);
    else hi = Math.min(hi, o.pos - o.before - blockGap(piece, o) - piece.after);
  }
  return lo > hi ? 0 : Math.max(lo, Math.min(hi, want)) - piece.pos;
}

function placeAcross(graph, { items, segments }, { blocks, allBlocks, refreshBlock }, layerCount) {
  const settle = (pickLinks) => {
    const picked = (links) => { const some = links.filter(pickLinks); return some.length ? some : links; };
    for (const b of allBlocks) if (!b.cluster) b.want = average(picked(b.links), (l) => l.to.pos, b.members[0].pos);
    const settleLevel = (list) => {
      for (const b of list) {
        if (b.children) settleLevel(b.children);
        refreshBlock(b);
        if (b.children) b.want = b.pos;
      }
      const before = list.map((b) => b.pos);
      placeItems(list);
      list.forEach((b, i) => {
        const { pos } = b;
        b.pos = before[i];
        moveBlock(b, pos - before[i]);
      });
    };
    settleLevel(blocks);
  };

  const cost = () => {
    let c = Math.max(...blocks.map((b) => b.pos + b.after)) - Math.min(...blocks.map((b) => b.pos - b.before));
    for (let i = 0; i < segments.length; i++) {
      const s = segments[i];
      c += Math.abs(s.from.pos - s.to.pos) * (s.from.dummy || s.to.dummy ? 0.6 : 0.4);
      for (let j = i + 1; j < segments.length; j++) {
        const t = segments[j];
        if (s.from.layer !== t.from.layer) continue;
        if ((s.from.pos - t.from.pos) * (s.to.pos - t.to.pos) < 0) c += 160;
      }
    }
    return c;
  };

  const straightenLevel = (list, reverse, lo, hi) => {
    for (const b of list.slice().sort((p, q) => (reverse ? q.pos - p.pos : p.pos - q.pos) || p.seq - q.seq)) {
      moveBlock(b, slide(b, b.links.map((l) => ({ at: b.pos + l.to.pos - l.m.pos, weight: l.weight })), list, lo + b.before, hi - b.after));
      if (!b.children) continue;
      const start = Math.min(...b.children.map((m) => m.pos - m.before));
      const stop = Math.max(...b.children.map((m) => m.pos + m.after));
      const { pos, before, after } = b;
      straightenLevel(b.children, reverse, start, stop);
      refreshBlock(b);
      moveBlock(b, Math.max(pos - before - (b.pos - b.before), Math.min(0, pos + after - (b.pos + b.after))));
    }
  };
  const straighten = () => {
    for (let round = 0; round < 16; round++) straightenLevel(blocks, round % 2 === 1, -Infinity, Infinity);
  };

  let best = null;
  const sweeps = [(l) => !l.down, (l) => l.down, () => true, () => true];
  for (const home of graph.clusters.length ? HOME : [1]) {
    for (const b of [...items, ...allBlocks]) for (const l of b.links) l.weight = l.base * (l.home ? home : 1);
    for (const sign of [1, -1]) {
      const perLayer = new Array(layerCount).fill(0);
      for (const it of items) { it.pos = perLayer[it.layer] * sign; perLayer[it.layer] += 160; }
      for (let round = 0; round < 28; round++) {
        settle(sweeps[round % sweeps.length]);
        const rough = items.map((it) => it.pos);
        blocks.forEach(refreshBlock);
        straighten();
        const c = cost();
        if (!best || c < best.c - 0.01) best = { c, pos: items.map((it) => it.pos) };
        items.forEach((it, i) => { it.pos = rough[i]; });
      }
    }
  }
  items.forEach((it, i) => { it.pos = best.pos[i]; });
  blocks.forEach(refreshBlock);
}

function spreadParts(blocks) {
  const partOf = new Map();
  for (const b of blocks) {
    const mates = new Set([b, ...blocks.filter((o) => o.links.some((l) => b.members.includes(l.to)))]);
    const joined = [...mates].flatMap((o) => (partOf.has(o) ? partOf.get(o) : [o]));
    const part = [...new Set(joined)];
    part.forEach((o) => partOf.set(o, part));
  }
  const parts = [...new Set(partOf.values())];
  if (parts.length < 2) return;
  let at = 0;
  const seq = (part) => Math.min(...part.map((b) => b.seq));
  for (const part of parts.sort((p, q) => seq(p) - seq(q))) {
    const lo = Math.min(...part.map((b) => b.pos - b.before));
    const hi = Math.max(...part.map((b) => b.pos + b.after));
    part.forEach((b) => moveBlock(b, at - lo));
    at += hi - lo + GAP.cluster;
  }
}
return { placeAcross, spreadParts };
})();

const dsgModule44 = (() => {
function placePorts(items, segments, horizontal) {
  for (const it of items) {
    if (it.dummy) continue;
    /** @type {[string, string, string, any[]][]} */
    const sides = [
      ["in", "to", "from", segments.filter((s) => s.to === it)],
      ["out", "from", "to", segments.filter((s) => s.from === it)],
    ];
    for (const [side, mine, other, seg] of sides) {
      seg.sort((p, q) => p[other].pos - q[other].pos || p.e.id - q.e.id);
      const room = seg.map((s) => (side === "in" && !horizontal && s.last && s.e.labelW ? s.e.labelW + 12 : horizontal ? 20 : 24));
      const total = room.reduce((a, b) => a + b, 0);
      let at = it.pos - total / 2;
      seg.forEach((s, i) => {
        s[`${mine}Port`] = at + room[i] / 2;
        s[`${mine}Solo`] = seg.length === 1;
        at += room[i];
      });
    }
  }
  for (const s of segments) {
    if (s.from.dummy) { s.fromPort = s.from.pos; s.fromSolo = false; }
    if (s.to.dummy) { s.toPort = s.to.pos; s.toSolo = false; }
  }
  for (const s of segments) {
    const d = s.toPort - s.fromPort;
    if (!d || Math.abs(d) > 26) continue;
    const fits = (it, v) => !it.dummy && it.node.shape !== "diamond" && Math.abs(v - it.pos) <= it.half - 14;
    if (s.toSolo && fits(s.to, s.fromPort) && !(s.last && s.e.labelW && !horizontal)) s.toPort = s.fromPort;
    else if (s.fromSolo && fits(s.from, s.toPort)) s.fromPort = s.toPort;
  }

  segments.forEach((s, i) => {
    if (Math.abs(s.toPort - s.fromPort) > 0.5) return;
    s.toPort = s.fromPort;
    if (s.to.dummy) segments[i + 1].fromPort = s.toPort;
  });
}

function placeTracks(segments, layerCount) {
  const gaps = Array.from({ length: Math.max(0, layerCount - 1) }, () => []);
  for (const s of segments) if (Math.abs(s.toPort - s.fromPort) > 0.5) gaps[s.from.layer].push(s);
  const within = (v, s) => v > Math.min(s.fromPort, s.toPort) - 1 && v < Math.max(s.fromPort, s.toPort) + 1;
  const near = (u, v) => Math.abs(u - v) < 7;
  const penalty = (p, q) =>
    (within(p.toPort, q) ? 1 : 0) + (within(q.fromPort, p) ? 1 : 0) + (near(p.toPort, q.fromPort) ? 50 : 0);
  return gaps.map((list) => {
    const order = [];
    for (const s of list) {
      let bestAt = 0;
      let bestCost = Infinity;
      for (let at = 0; at <= order.length; at++) {
        let c = 0;
        order.forEach((o, i) => { c += i < at ? penalty(o, s) : penalty(s, o); });
        if (c < bestCost) { bestCost = c; bestAt = at; }
      }
      order.splice(bestAt, 0, s);
    }
    let used = 0;
    order.forEach((s, i) => {
      s.track = 0;
      const lo = Math.min(s.fromPort, s.toPort) - 9;
      const hi = Math.max(s.fromPort, s.toPort) + 9;
      for (let j = 0; j < i; j++) {
        const o = order[j];
        if (Math.min(o.fromPort, o.toPort) < hi && Math.max(o.fromPort, o.toPort) > lo) s.track = Math.max(s.track, o.track + 1);
      }
      used = Math.max(used, s.track + 1);
    });
    return used;
  });
}
return { placePorts, placeTracks };
})();

const dsgModule45 = (() => {
const { titleWidth } = dsgModule37;
const { planCuts } = dsgModule41;
const { ARROW, MARGIN, PAD, TITLE_PAD, TRACK } = dsgModule36;

function measureSheet({ items, segments }, { allBlocks }, { layerCount, trackCount, framesOf, horizontal, mirrored }) {
  const titleAtStart = !horizontal && !mirrored;
  const titleAtEnd = !horizontal && mirrored;
  const thick = Array.from({ length: layerCount }, (_, l) => Math.max(0, ...items.filter((it) => it.layer === l).map((it) => it.long)));
  const clusterBlocks = allBlocks.filter((b) => b.cluster).sort((p, q) => framesOf(p.cluster.index).length - framesOf(q.cluster.index).length);
  const widened = new Map();
  const nested = (b, side, own) => own + (widened.get(b) || 0) / 2 + Math.max(0, ...b.children.filter((c) => c.cluster && c[side] === b[side]).map((c) => nested(c, side, own)));
  const padBlocks = () => {
    for (const b of clusterBlocks) {
      b.padLo = nested(b, "lo", titleAtStart ? TITLE_PAD : PAD);
      b.padHi = nested(b, "hi", titleAtEnd ? TITLE_PAD : PAD);
    }
  };
  const startPad = (l) => Math.max(0, ...clusterBlocks.filter((b) => b.lo === l).map((b) => b.padLo));
  const endPad = (l) => Math.max(0, ...clusterBlocks.filter((b) => b.hi === l).map((b) => b.padHi));
  const labelZone = Array.from({ length: layerCount }, (_, l) => {
    const labels = segments.filter((s) => s.last && s.to.layer === l && s.e.labelW);
    return labels.length ? (horizontal ? Math.max(...labels.map((s) => s.e.labelW)) + 6 : 20) : 0;
  });
  const between = (l) => endPad(l) + 14 + Math.max(0, trackCount[l] - 1) * TRACK + 12 + labelZone[l + 1] + startPad(l + 1) + ARROW;
  const lengthOf = (b) => {
    let length = b.padLo + b.padHi + thick[b.hi];
    for (let l = b.lo; l < b.hi; l++) length += thick[l] + between(l);
    return length;
  };
  padBlocks();
  if (horizontal) for (const b of clusterBlocks.slice().reverse()) {
    widened.set(b, Math.max(0, titleWidth(b.cluster) - lengthOf(b)));
    padBlocks();
  }
  const pads = thick.map((_, l) => ({ start: startPad(l), end: endPad(l) }));
  const across = thick.map((_, l) => segments.filter((s) => s.from.layer === l && s.e.src.kind !== "hidden").sort((p, q) => p.fromPort - q.fromPort || p.e.id - q.e.id));
  const plans = planCuts({ items, segments }, across, { layerCount, framesOf, horizontal });
  const reach = (band, chosen, unused) => {
    const leftBehind = band.from > 0 && chosen[band.from - 1] ? chosen[band.from - 1].kept : [];
    const keptHere = chosen[band.to];
    const here = [
      ...items.filter((it) => it.layer >= band.from && it.layer <= band.to && !leftBehind.includes(it) && !unused.has(it)),
      ...(keptHere ? keptHere.kept.map((it) => ({ ...it, pos: keptHere.keptPos.get(it) })) : []),
      ...clusterBlocks.filter((b) => b.lo <= band.to && band.from <= b.hi),
    ];
    return [Math.min(...here.map((it) => it.pos - it.before)), Math.max(...here.map((it) => it.pos + it.after))];
  };

  const lay = (cuts, limit) => {
    const layerStart = [];
    const trackBase = [];
    const keptStart = [];
    const chosen = [];
    const bands = [{ from: 0 }];
    let main = pads[0].start;
    const order = cuts.slice().sort((p, q) => p - q);
    const shapeAt = (l, plan) => {
      const i = order.indexOf(l);
      return plan.shape(i ? order[i - 1] + 1 : 0, i < order.length - 1 ? order[i + 1] : layerCount - 1);
    };
    for (let l = 0; l < layerCount; l++) {
      const band = bands.at(-1);
      layerStart[l] = main;
      main += thick[l];
      if (l === layerCount - 1) { Object.assign(band, { to: l, end: main + pads[l].end }); break; }
      main += pads[l].end + 14;
      trackBase[l] = main;
      if (cuts.includes(l)) {
        const variant = (plan) => {
          const { rows, tops } = shapeAt(l, plan);
          const below = main + Math.max(0, rows - 1) * TRACK;
          const keptAt = below + 12 + plan.keptZone + ARROW;
          return { plan, tops, keptAt, end: plan.kept.length ? keptAt + plan.keptThick : below + 2 };
        };
        const { skip, keep } = plans[l];
        const kept = keep === skip ? null : variant(keep);
        const { plan, tops, keptAt, end } = kept && kept.end <= limit + 0.5 ? kept : variant(skip);
        chosen[l] = plan;
        if (plan.kept.length) keptStart[l] = keptAt;
        Object.assign(band, { to: l, end });
        bands.push({ from: l + 1 });
        main = (tops ? 2 + (tops - 1) * TRACK + 12 + ARROW : 0) + pads[l + 1].start;
      } else main += Math.max(0, trackCount[l] - 1) * TRACK + 12 + labelZone[l + 1] + pads[l + 1].start + ARROW;
    }
    const unused = new Set(order.flatMap((l) => [...shapeAt(l, chosen[l]).unused]));
    let at = 0;
    for (const band of bands) {
      const [lo, hi] = reach(band, chosen, unused);
      band.shift = at - lo;
      band.edge = at + hi - lo;
      const next = chosen[band.to];
      at = band.edge + (next ? next.gutter * 2 + Math.max(0, next.crossing.length - 1) * TRACK : 0);
    }
    return {
      layerStart, trackBase, keptStart, bands, chosen,
      mainSize: Math.max(...bands.map((b) => b.end)), crossSize: at,
      lines: order.reduce((sum, l) => sum + chosen[l].crossing.length, 0),
    };
  };
  const fold = (cuts) => lay(cuts, lay(cuts, -Infinity).mainSize);
  const outerSize = ({ mainSize, crossSize }) => ({
    width: Math.ceil((horizontal ? mainSize : crossSize) + MARGIN * 2),
    height: Math.ceil((horizontal ? crossSize : mainSize) + MARGIN * 2),
  });

  const cuttable = mirrored ? [] : thick.slice(1).map((_, l) => l).filter((l) => plans[l].skip.crossing.length <= 4 && !clusterBlocks.some((b) => b.lo <= l && l < b.hi));
  return { thick, clusterBlocks, startPad, labelZone, fold, outerSize, cuttable };
}
return { measureSheet };
})();

const dsgModule46 = (() => {
const { makeBlocks } = dsgModule37;
const { layerEdges } = dsgModule39;
const { makeItems } = dsgModule40;
const { emit } = dsgModule42;
const { placeAcross, spreadParts } = dsgModule43;
const { placePorts, placeTracks } = dsgModule44;
const { measureSheet } = dsgModule45;

function arrange(graph) {
  const horizontal = graph.direction === "LR" || graph.direction === "RL";
  const mirrored = graph.direction === "RL" || graph.direction === "BT";
  const parentOf = new Map(graph.clusters.map((c) => [c.index, c.parent]));
  const framesOf = (c) => (c === null || c === undefined ? [] : [c, ...framesOf(parentOf.get(c))]);

  const edges = layerEdges(graph, framesOf);
  const { flow, layerCount } = edges;
  const made = makeItems(graph, edges, framesOf, horizontal);
  const { items, segments } = made;

  const tree = makeBlocks(graph, items, flow, horizontal);
  placeAcross(graph, made, tree, layerCount);
  spreadParts(tree.blocks);

  placePorts(items, segments, horizontal);
  const trackCount = placeTracks(segments, layerCount);
  const sheet = measureSheet(made, tree, { layerCount, trackCount, framesOf, horizontal, mirrored });
  return {
    emit: (cuts) => emit(made, edges, sheet, { horizontal, mirrored }, cuts),
    size: (cuts) => sheet.outerSize(sheet.fold(cuts)),
    lines: (cuts) => sheet.fold(cuts).lines,
    cuttable: sheet.cuttable,
  };
}
return { arrange };
})();

const dsgModule47 = (() => {
const { FONT, LINE, textWidth, wrapText } = dsgModule4;
const { CYL_RY } = dsgModule22;

const MARGIN = 36;
const TEXT = { size: FONT.label, em: 0.6, line: 15 };
const LOOP = { w: 34, h: 20 };
const BAR = 5;

const widest = (lines) => Math.max(0, ...lines.map((l) => textWidth(l, TEXT.size, TEXT.em)));
const wrapAll = (lines, max) => lines.flatMap((l) => wrapText(l, TEXT.size, TEXT.em, max));

function layoutSequence(graph) {
  const column = new Map(graph.nodes.map((n, i) => [n.id, i]));
  const boxes = graph.nodes.map((n) => {
    const titleLines = wrapText(n.lines[0], FONT.title, 0.58, 150);
    const subLines = n.lines.slice(1).flatMap((l) => wrapText(l, FONT.sub, 0.6, 160));
    const tw = Math.max(...titleLines.map((l) => textWidth(l, FONT.title, 0.58)), ...subLines.map((l) => textWidth(l, FONT.sub, 0.6)));
    const th = titleLines.length * LINE.title + subLines.length * LINE.sub;
    return { ...n, titleLines, subLines, w: Math.ceil(Math.max(112, tw + (n.shape === "pill" ? 52 : 36)) / 4) * 4, h: Math.max(48, th + 26) + (n.shape === "store" ? CYL_RY * 2 : 0) };
  });
  const boxH = Math.max(...boxes.map((b) => b.h));

  const events = graph.events.map((e) => {
    if (e.type === "message") {
      const text = e.lines.length ? wrapAll(e.lines, 210) : [];
      const lines = e.number === undefined ? text : [`${e.number}. ${text[0] || ""}`.trim(), ...text.slice(1)];
      return { ...e, lines, w: widest(lines), a: column.get(e.from), b: column.get(e.to) };
    }
    if (e.type === "note") {
      const lines = wrapAll(e.lines, 190);
      return { ...e, lines, w: Math.max(72, widest(lines) + 22), h: lines.length * TEXT.line + 14, a: column.get(e.from), b: column.get(e.to) };
    }
    return e;
  });

  const gaps = [];
  let [before, after] = [0, 0];
  boxes.forEach((b, i) => { if (i) gaps.push([i - 1, i, (boxes[i - 1].w + b.w) / 2 + 28]); });
  const beside = (i, need) => { if (i + 1 < boxes.length) gaps.push([i, i + 1, need]); else after = Math.max(after, need); };
  for (const e of events) {
    if (e.type === "message") {
      const [lo, hi] = [Math.min(e.a, e.b), Math.max(e.a, e.b)];
      if (lo === hi) beside(lo, LOOP.w + e.w + 26);
      else gaps.push([lo, hi, e.w + 44]);
    } else if (e.type === "note") {
      const [lo, hi] = [Math.min(e.a, e.b), Math.max(e.a, e.b)];
      if (e.side === "right") beside(lo, e.w + 28);
      else if (e.side === "left") { if (lo) gaps.push([lo - 1, lo, e.w + 28]); else before = Math.max(before, e.w + 28); }
      else if (lo === hi) {
        beside(lo, e.w / 2 + 18);
        if (lo) gaps.push([lo - 1, lo, e.w / 2 + 18]); else before = Math.max(before, e.w / 2 + 10);
      } else gaps.push([lo, hi, e.w - 44]);
    }
  }
  const x = boxes.map(() => 0);
  for (let i = 1; i < x.length; i++) x[i] = Math.max(...gaps.filter(([, hi]) => hi === i).map(([lo, , need]) => x[lo] + need));

  let y = boxH;
  let last = y;
  const messages = [];
  const notes = [];
  const blocks = [];
  const bars = [];
  const ends = new Map();
  const stack = [];
  const active = boxes.map(() => []);
  const reach = (lo, hi) => { for (const b of stack) { b.lo = Math.min(b.lo, lo); b.hi = Math.max(b.hi, hi); } };
  y += 12;
  for (const e of events) {
    if (e.type === "message") {
      const own = e.a === e.b;
      y += (own ? 6 : e.lines.length * TEXT.line) + 14;
      const left = Math.min(x[e.a], x[e.b]);
      const labelH = e.lines.length * TEXT.line;
      messages.push({ ...e, y, own, label: e.lines.length ? (own
        ? { x: x[e.a] + LOOP.w + 10, y: y + LOOP.h / 2 - labelH / 2, w: e.w + 8, h: labelH, start: true }
        : { x: (x[e.a] + x[e.b]) / 2 - e.w / 2 - 4, y: y - labelH - 5, w: e.w + 8, h: labelH }) : null });
      reach(left - 24, own ? x[e.a] + LOOP.w + e.w + 26 : Math.max(x[e.a], x[e.b]) + 24);
      last = y;
      if (own) { y += Math.max(LOOP.h, labelH / 2 + 10); last = y; }
      y += 8;
    } else if (e.type === "note") {
      const [lo, hi] = [Math.min(e.a, e.b), Math.max(e.a, e.b)];
      const w = e.side === "over" && lo !== hi ? Math.max(e.w, x[hi] - x[lo] + 44) : e.w;
      const nx = e.side === "right" ? x[lo] + 14 : e.side === "left" ? x[lo] - 14 - w : (x[lo] + x[hi]) / 2 - w / 2;
      y += 10;
      notes.push({ x: nx, y, w, h: e.h, lines: e.lines });
      reach(nx - 12, nx + w + 12);
      y += e.h + 4;
      last = y;
    } else if (e.type === "open") {
      y += 12;
      stack.push({ kind: e.kind, label: e.label, y, parts: [], lo: Infinity, hi: -Infinity, depth: stack.length });
      y += e.kind === "rect" ? 4 : 24;
    } else if (e.type === "part") {
      y += 12;
      stack[stack.length - 1].parts.push({ y, label: e.label });
      y += 20;
    } else if (e.type === "close") {
      const b = stack.pop();
      y += 12;
      if (b.lo > b.hi) [b.lo, b.hi] = [x[0] - 24, x[x.length - 1] + 24];
      const tab = b.kind === "rect" ? 0 : textWidth(b.kind, 9, 0.75) + 18;
      b.hi = Math.max(b.hi, b.lo + tab + widest([b.label]) + 28, ...b.parts.map((q) => b.lo + widest([q.label]) + 32));
      blocks.push({ kind: b.kind, label: b.label, parts: b.parts, depth: b.depth, tab, x: b.lo, y: b.y, w: b.hi - b.lo, h: y - b.y });
      reach(b.lo - 10, b.hi + 10);
      y += 6;
    } else if (e.type === "on") {
      active[column.get(e.id)].push(last);
    } else if (e.type === "off") {
      const i = column.get(e.id);
      const from = active[i].pop();
      if (from !== undefined) bars.push({ i, from, to: Math.max(last, from + 12), level: active[i].length });
    } else if (e.type === "destroy") {
      ends.set(column.get(e.id), y + 6);
    }
  }
  y += 16;
  active.forEach((list, i) => list.forEach((from, level) => bars.push({ i, from, to: y - 6, level })));

  const repeat = y - boxH > 520;
  const foot = repeat ? y : null;
  const height = repeat ? y + boxH : y;
  const groups = graph.groups.map((g) => {
    const at = g.members.map((id) => column.get(id));
    const [lo, hi] = [Math.min(...at), Math.max(...at)];
    return { title: g.title, x: x[lo] - boxes[lo].w / 2 - 10, w: x[hi] - x[lo] + (boxes[lo].w + boxes[hi].w) / 2 + 20 };
  });
  const headroom = groups.length ? 34 : 0;

  const left = Math.min(-before, x[0] - boxes[0].w / 2, ...blocks.map((b) => b.x), ...groups.map((g) => g.x));
  const right = Math.max(x[x.length - 1] + after, x[x.length - 1] + boxes[boxes.length - 1].w / 2, ...blocks.map((b) => b.x + b.w), ...groups.map((g) => g.x + g.w));
  const dx = MARGIN - left;
  const dy = MARGIN + headroom;
  const round = (v) => Math.round(v * 10) / 10;
  const move = (o) => ({ ...o, x: round(o.x + dx), y: round(o.y + dy) });
  const place = (row) => boxes.map((b, i) => ({ ...b, x: round(x[i] - b.w / 2 + dx), y: round(row + (boxH - b.h) / 2 + dy) }));
  const lineOf = (i) => round(x[i] + dx);
  return {
    kind: "sequence",
    width: Math.ceil(right - left + MARGIN * 2),
    height: Math.ceil(height + headroom + (groups.length ? 10 : 0) + MARGIN * 2),
    horizontal: false,
    nodes: place(0),
    foot: repeat ? place(foot).filter((b, i) => !ends.has(i)) : [],
    lifelines: boxes.map((b, i) => ({ x: lineOf(i), y1: round(boxH + dy - (boxH - b.h) / 2), y2: round((ends.get(i) || (repeat ? foot + (boxH - b.h) / 2 : height)) + dy), cut: ends.has(i) })),
    bars: bars.map((b) => ({ x: round(lineOf(b.i) - BAR + b.level * 4), y: round(b.from + dy), w: BAR * 2, h: round(b.to - b.from) })),
    groups: groups.map((g) => ({ title: g.title, x: round(g.x + dx), y: MARGIN - 4, w: round(g.w), h: round(height + headroom + 14) })),
    blocks: blocks.sort((a, b) => a.depth - b.depth).map((b) => ({ ...move(b), w: round(b.w), h: round(b.h), parts: b.parts.map((q) => ({ ...q, y: round(q.y + dy) })) })),
    notes: notes.map((n) => ({ ...move(n), w: round(n.w) })),
    messages: messages.map((m) => {
      const [xa, xb] = [lineOf(m.a), lineOf(m.b)];
      const at = round(m.y + dy);
      const barAt = (i) => bars.filter((b) => b.i === i && m.y >= b.from - 0.5 && m.y <= b.to + 0.5);
      const side = (i, way) => { const on = barAt(i); return on.length ? way * BAR + (way > 0 ? Math.max(...on.map((b) => b.level)) * 4 : 0) : 0; };
      const way = Math.sign(xb - xa);
      const points = m.own
        ? [[xa + side(m.a, 1), at], [xa + LOOP.w, at], [xa + LOOP.w, at + LOOP.h], [xa + side(m.a, 1), at + LOOP.h]]
        : [[xa + side(m.a, way), at], [xb + side(m.b, -way), at]];
      return { points, kind: m.kind, head: m.head, tail: m.tail, lines: m.lines, label: m.label && { ...move(m.label), w: round(m.label.w) } };
    }),
    clusters: [],
    edges: [],
  };
}
return { layoutSequence };
})();

const dsgModule48 = (() => {
const { arrange } = dsgModule46;
const { layoutSequence } = dsgModule47;

const layout = (graph) => (graph.kind === "sequence" ? layoutSequence(graph) : arrange(graph).emit());

function fit(graph, { ratio, least = 0, top = 0, directions = [graph.direction] }) {
  if (graph.kind === "sequence") return layout(graph);
  let best = null;
  for (const direction of directions) {
    const made = arrange({ ...graph, direction });
    const most = made.cuttable.length > 24 ? 2 : made.cuttable.length > 14 ? 3 : 4;
    const consider = (cuts, from) => {
      const { width, height } = made.size(cuts);
      const [wide, tall] = [ratio / width, 1 / (height + top)];
      const seen = Math.min(wide, tall, least ? ratio / least : Infinity);
      const even = least && seen === ratio / least ? 1 : 1 + 0.03 * Math.min(2, Math.max(wide, tall) / seen);
      const score = seen * even * 0.94 ** cuts.length * 0.97 ** made.lines(cuts);
      if (!best || score > best.score * 1.0001) best = { score, made, cuts, direction };
      if (cuts.length < most) for (let i = from; i < made.cuttable.length; i++) consider([...cuts, made.cuttable[i]], i + 1);
    };
    consider([], 0);
  }
  return { ...best.made.emit(best.cuts), direction: best.direction, folds: best.cuts.length };
}
return { layout, fit };
})();

const dsgModule49 = (() => {
class ParseError extends Error {
  constructor(line, code, detail) {
    super(code);
    this.line = line;
    this.code = code;
    this.detail = detail || "";
  }
}
return { ParseError };
})();

const dsgModule50 = (() => {
const { CJK } = dsgModule4;

const STEP_ARROW = /\s*(<?[-－—–]+[>＞]+|<?[-－]\.+[-－][>＞]|<?[=＝]+[>＞]|[→⟶➔➜➝⇒▶►➤]|\s[>＞](?=\s))\s*/;
const OPEN_END = new RegExp(`(?:${STEP_ARROW.source})$`);
const OPEN_START = new RegExp(`^(?:${STEP_ARROW.source})`);

const NUM = "[一二三四五六七八九十]{1,3}";
const NUMBERED = new RegExp(`^(?:\\d\\ufe0f?\\u20e3|\\d+(?:\\.\\d+)+\\s|\\d+\\s*[.)、．](?!\\d)|[（(](?:\\d+|${NUM})[)）]|${NUM}\\s*[、.．]|[①-⑳]|第.{1,3}步\\s*[:：、]?|步驟\\s*(?:\\d+|${NUM})\\s*[:：.、]?|step\\s*\\d+\\s*[:：.]?)\\s*`, "i");
const BULLET = /^(?:[*•·・‧▪◦●○■□☐☑✅]|[-－–—](?![-－–—=＝>＞.]))\s*/;
const GREETING = /^(?:hi|hello|hey|dear|嗨|哈囉|您好|你好|大家好|各位)(?=$|[\s,，!！:：、~～])/i;
const SIGNOFF = /^(?:謝謝|感謝|多謝|謝啦|祝好|敬上|thanks|thank you|best(?: regards)?|regards|cheers)(?=$|[\s,，!！。.~～]|大家|各位|[您你])/i;
const SMALL_TALK = /^(?:好的|當然|沒問題|以下[是為]|希望(?:這|能|對)|(?:如果|如|若)(?:你|您)?(?:有|需要|想要?)(?:任何|其他|需要|更|的話|[，,]|我)|(?:需要|要不要)我|if you(?:'d| would)? (?:like|want|need)\b|feel free\b|sure\b|of course\b|certainly\b|here(?:'s| is| are)\b|let me know\b|(?:i )?hope\b)/i;
const OTHERWISE = /^(?:否則|不然|若否|反之|(?:沒有|不是|不行|有|是)(?=的話|就)|otherwise\b|else\b)\s*(?:的話)?\s*[，,:：]?\s*(?:就|則)?\s*/i;
const IF_AT = /(?:^|[，。；、,]\s*)(?=(?:如果|若是|若|假如|要是)\S|if\s)/i;
const IF = /^(?:如果|若是|若|假如|要是|if\s)\s*(.+?)\s*(?:[，,]\s*(?:那?就|則|便|then\s)?|就|則|\sthen\s)\s*(.+)$/i;
const CONNECTIVE = /^(?:首先|然後|接著|接下來|最後|(?:then|finally)\b|(?:first|next)\b(?=\s*[,:：，]|\s+\S+\s+\S))[，,:：]?\s*(?=\S{2})/i;
const LEAVES = /不能|不可|不得|不予|不受理|無法|拒絕|婉拒|駁回|結束|終止|中止|停止|取消|放棄|作廢|退回|重新|重做|重試|重填|回到|返回|\b(?:end|stop|cancel|abort|exit|retry|re-?run|redo|repeat|return|go back|start over|refuse|reject|deny|decline)\b/i;
const NOTE = /^(?:※|＊|\*(?=\S)(?!\*)|註\s*\d*\s*[:：]|[【［「[]?(?:備註|附註|注意事項|補充說明)|(?:notes?|remarks?)\s*:)/i;
const NOTE_HEAD = /^[【［「[]?(?:注意事項|備註|附註|補充說明|notes?|remarks?)[】］」\]]?\s*[:：]?$/i;
const PROCESS = /(?:流程圖?|步驟|程序|作業|SOP|process|workflow|steps|procedure)$/i;
const ANSWER = /^(?:是的?|否|有的?|沒有?|無|對|錯|不對|不是|要|不要|可以?|不可以?|行|不行|能|不能|會|不會|(?:不|未|沒)?(?:同意|核准|通過|合格|完整|符合|足夠|成功|滿意|合理|及格|正確)|失敗|退件|超過|(?:沒|未|不)超過|懂了?|(?:還)?不懂|yes|no|y|n|true|false|ok|pass(?:ed)?|fail(?:ed)?|approved?|rejected?|valid|invalid|success|failure|found|not found)$/i;
const ASKS = /[?？]$|是否|有沒有|有無|是不是|能不能|可不可以|能否|可否|要不要|會不會|夠不夠|\bwhether\b/i;
const BRANCH = /^(.{1,14}?)\s*(?:[-－—–]+[>＞]|[=＝]+[>＞]|[→⟶➔➜➝⇒▶►➤]|[:：](?!\d))\s*(\S.*)$/;
const JUMP = /^(?:請|則|就)?(?:(?:進入|進行|進到|執行|回到|返回|重回|退回到?|退至|退到|回|跳到?|跳至|前往|接續?|到|至|go (?:back )?to|back to|return to|jump to|continue (?:to|with)|proceed to)\s*)?(?:第\s*(\d+|[一二三四五六七八九十]{1,3})\s*[步項點]驟?|步驟\s*(\d+|[一二三四五六七八九十]{1,3})|step\s*(\d+)|(?<=[到至回])\s*[（(]?(\d+|[一二三四五六七八九十]{1,3})[）)]?)$/i;
const BACK_TO = /^(?:請|則|就|再|並)?(?:重新)?(?:回到|返回|退回到?|跳回|再?回去?|(?:go |jump |loop )?back to|return to)\s*[「『"“]?(.+?)[」』"”]?$/i;
const GO_ON = /^(?:請|則|就)?(?:(?:進入|進行|進到|執行|前往|到)?下一步驟?|繼續(?:下一步|流程|往下)?|往下|continue|next step|go on|proceed)$/i;
const bareCondition = (text) => text.replace(/沒有|不是|是否|的話|[沒未不無有是已了\s?？]|\b(?:not|no|is|are|do|does|doesn't|don't|isn't|aren't)\b/gi, "").toLowerCase();
const NEGATIONS = /[沒未不無]|\bnot\b|n't\b|\bno\b/gi;
const areOpposites = (a, b) => {
  const [x, y] = [bareCondition(a), bareCondition(b)];
  const negated = (t) => (t.replace(/是否|有沒有|是不是/g, "").match(NEGATIONS) || []).length % 2;
  return Math.min(x.length, y.length) > 1 && (x.includes(y) || y.includes(x)) && negated(a) !== negated(b);
};
const WISH = /^(?:請|麻煩)?(?:幫我|幫忙|可以|能不能|我想要?|我要)?.{0,6}(?:畫|做|產生|設計|製作)(?:一?[個張份])?.{0,20}(?:流程圖|圖表|圖)[。.!！?？]?$|^(?:please |can you |i want to |help me )*(?:draw|make|create|generate|design) .{0,40}(?:chart|diagram|flow|process)[.!?]?$/i;
const untab = (text) => text.replace(new RegExp(`^([ \\t]*)(\\d+(?:\\.\\d+)*[.)、．]|\\d+(?:\\.\\d+)+|${NUM}[、.．]|[（(](?:\\d+|${NUM})[)）]|[*•·・‧▪◦●○■□○-])\\t+`, "gm"), "$1$2 ");
const HAN = "一二三四五六七八九";
const hanNumber = (text) => {
  const [, tens, ten, ones] = text.match(/^([一二三四五六七八九])?(十)?([一二三四五六七八九])?$/) || [];
  return ten ? (tens ? HAN.indexOf(tens) + 1 : 1) * 10 + (ones ? HAN.indexOf(ones) + 1 : 0) : tens ? HAN.indexOf(tens) + 1 : 0;
};
const numberOf = (mark) => {
  const circled = mark.match(/[①-⑳]/);
  if (circled) return circled[0].codePointAt(0) - 0x245f;
  return Number((mark.match(/\d+/) || [0])[0]) || hanNumber((mark.match(/[一二三四五六七八九十]+/) || [""])[0]);
};

const branchOf = (text) => {
  const [, label, to] = text.match(BRANCH) || [];
  if (label && !STEP_ARROW.test(label)) return { label: label.trim(), text: to.trim().replace(/[。；;]$/, "") };
  const [, answer, then] = text.match(/^(\S{1,4})[ \u3000]+(\S.*)$/) || [];
  return answer && CJK.test(answer) && ANSWER.test(answer) ? { label: answer, text: then.trim().replace(/[。；;]$/, "") } : null;
};

const NAME = /^(.{1,16}?)\s*[:：](?!\d)\s*(.{2,40})$/;
const LONG_NAME = /^(.{1,32}?)\s*[:：](?!\d|\/\/)\s*(.{1,39}[^?？])$/;

const sameName = (text) => {
  const plain = text.normalize("NFKC").replace(/[ \t]+/g, " ").replace(/ (?=[\u3000-\u9fff])|(?<=[\u3000-\u9fff]) /g, "");
  return plain.length > 3 ? plain.toLowerCase() : plain;
};
return { STEP_ARROW, OPEN_END, OPEN_START, NUM, NUMBERED, BULLET, GREETING, SIGNOFF, SMALL_TALK, OTHERWISE, IF_AT, IF, CONNECTIVE, LEAVES, NOTE, NOTE_HEAD, PROCESS, ANSWER, ASKS, JUMP, BACK_TO, GO_ON, areOpposites, WISH, untab, hanNumber, numberOf, branchOf, NAME, LONG_NAME, sameName };
})();

const dsgModule51 = (() => {
const { ParseError } = dsgModule49;
const { BULLET, LEAVES, NUMBERED, STEP_ARROW, branchOf } = dsgModule50;

const DOWN = /^[\s|│┃┆┊╎]*(?:[↓⬇▼▽⇩⇓🡓]\ufe0f?|(?!))[\s|│┃┆┊╎]*(?:[（(:：]?\s*([^\s|│┃（(:：].{0,30}?)\s*[)）]?)?$/u;
const BAR = /^\s*[|│┃┆┊╎]\s*$/;
const BOX_EDGE = /^[\s|│┃┌┐└┘├┤┬┴┼─━═╔╗╚╝╠╣╦╩║╭╮╰╯+=*-]*$/;
const BOX_CORNER = /[┌┐└┘╔╗╚╝╭╮╰╯]|\+[-=]{3,}\+/;

function readColumn(source) {
  const raw = source.replace(/\r\n?/g, "\n").split("\n");
  const fences = raw.flatMap((l, i) => (/^\s*```/.test(l) ? [i] : []));
  let [from, to] = [0, raw.length];
  for (let k = 0; k < fences.length; k += 2) {
    const end = fences[k + 1] === undefined ? raw.length : fences[k + 1];
    if (raw.slice(fences[k] + 1, end).some((l) => DOWN.test(l) || BOX_CORNER.test(l))) { [from, to] = [fences[k] + 1, end]; break; }
  }
  const drawn = raw.slice(from, to).filter((l) => BOX_CORNER.test(l) && BOX_EDGE.test(l)).length > 1;
  if (drawn && raw.slice(from, to).some((l) => l.split(/[│┃║|]/).filter((c) => /[\p{L}\p{N}]/u.test(c)).length > 1 || l.split(/[┌╔╭]/).length > 2)) {
    throw new ParseError(from + 1, "boxart");
  }

  const parts = [];
  let gap = true;
  let kept = 0;
  raw.forEach((text, i) => {
    if (i < from || i >= to) return;
    const last = parts[parts.length - 1];
    const label = text.match(DOWN);
    const down = label || (/^\s*[vV]\s*$/.test(text) && i > 0 && BAR.test(raw[i - 1]));
    if (down) {
      if (last && last.arrow) last.label = last.label || (label && label[1]) || "";
      else parts.push({ arrow: true, label: (label && label[1]) || "" });
      gap = true;
    } else if (!text.trim() || BAR.test(text) || (drawn && BOX_EDGE.test(text))) gap = true;
    else {
      const bare = (drawn ? text.replace(/^[\s│┃║|]+|[\s│┃║|]+$/g, "") : text).trim();
      if (gap || !last || last.arrow) parts.push({ block: [bare], line: i + 1 });
      else last.block.push(bare);
      gap = false;
    }
  });
  if (!parts.some((p) => p.arrow)) {
    if (drawn) throw new ParseError(from + 1, "boxart");
    return null;
  }

  const items = [];
  const plainName = (t) => t.replace(/\*\*|`/g, "").replace(BULLET, "").replace(NUMBERED, "").replace(/^\[([^[\]]+)\]$/, "$1").trim();
  const names = (part) => (STEP_ARROW.test(part.block[0]) ? part.block[0].split(STEP_ARROW).filter((x, i) => i % 2 === 0) : [part.block[0]]).map(plainName).filter(Boolean);
  const TREE = /^[├└|+`\\│]?[─━-]+\s*/;
  const waysOf = (part) => part.block.slice(1).filter((l) => TREE.test(l)).map((l) => branchOf(l.replace(TREE, ""))).filter(Boolean);
  const endsOf = (part) => {
    const ways = waysOf(part);
    if (ways.length < 2) return [names(part).at(-1)];
    const on = ways.filter((w) => !LEAVES.test(w.text));
    return (on.length ? on : ways).map((w) => w.text);
  };
  const used = new Set();
  const use = (part) => {
    if (used.has(part)) return;
    used.add(part);
    kept += part.block.length;
    const all = names(part);
    const ways = waysOf(part);
    if (ways.length > 1) {
      for (const w of ways) items.push({ text: all[0], line: part.line, next: [w.text], label: w.label });
      return;
    }
    const sub = all.length === 1 ? part.block.slice(1).map(plainName).join(" · ") : "";
    all.forEach((text, i) => items.push({ text, sub, line: part.line, next: all[i + 1] ? [all[i + 1]] : [] }));
  };
  parts.forEach((p, i) => {
    const [a, b] = [parts[i - 1], parts[i + 1]];
    if (!p.arrow || !a || !b || !names(a).length || !names(b).length) return;
    use(a);
    use(b);
    for (const end of endsOf(a)) items.push({ text: end, line: a.line, next: [names(b)[0]], label: p.label });
  });
  if (!items.length) return null;
  const written = raw.filter((l) => l.trim() && !/^\s*```/.test(l) && !DOWN.test(l) && !BAR.test(l) && !/^\s*[vV]\s*$/.test(l) && !(drawn && BOX_EDGE.test(l))).length;
  return { title: "", items, skipped: written - kept };
}
return { readColumn };
})();

const dsgModule52 = (() => {
function fromCode(code, n) {
  const ch = n < 0x110000 ? String.fromCodePoint(n) : "";
  return ch && !/[\p{Cc}\p{Cs}\p{Cn}]/u.test(ch) ? ch : code;
}

function decodeEntities(s) {
  return s
    .replace(/#quot;|&quot;/g, '"').replace(/#lt;|&lt;/g, "<").replace(/#gt;|&gt;/g, ">")
    .replace(/&?#(\d+);/g, fromCode).replace(/&amp;|#amp;/g, "&");
}

function cleanLabel(raw) {
  let s = raw.trim();
  if (s.length >= 2 && s.startsWith('"') && s.endsWith('"')) s = s.slice(1, -1);
  if (/^`[\s\S]*`$/.test(s)) s = s.slice(1, -1).replace(/(^|\s)_(\S.*?)_(?=\s|$)/gm, "$1$2");
  return s
    .split(/<br\s*\/?>|\\n|\n/i)
    .map((line) => decodeEntities(line.replace(/<\/?[a-z][^>]*>/gi, "").replace(/\*\*(.+?)\*\*/g, "$1").replace(/(^|\s)fa[bklrs]?:fa-[\w-]+\s?/g, "$1")).trim())
    .filter(Boolean);
}
return { cleanLabel };
})();

const dsgModule53 = (() => {
const { WIDE } = dsgModule4;
const { ParseError } = dsgModule49;
const { cleanLabel } = dsgModule52;

const ROLES = ["core", "service", "input", "ext", "opt", "sandbox", "store"];

const CLASS_ROLES = {
  hero: "core", external: "ext", optional: "opt", sandboxed: "sandbox", user: "input", client: "input",
  db: "store", database: "store", datastore: "store", storage: "store", cache: "store",
};

const SHAPES = [
  ["(((", [")))"], "pill", "input"],
  ["([", ["])"], "pill", "input"],
  ["[(", [")]"], "store", "store"],
  ["[[", ["]]"], "box", "service"],
  ["((", ["))"], "pill", "input"],
  ["{{", ["}}"], "hex", "service"],
  ["[/", ["/]", "\\]"], "box", "input"],
  ["[\\", ["\\]", "/]"], "box", "input"],
  ["[", ["]"], "box", "service"],
  ["(", [")"], "round", "service"],
  ["{", ["}"], "diamond", "service"],
  [">", ["]"], "box", "ext"],
];

const ID = /^[\p{L}\p{N}_]+(?:[-.](?![-.=>])[\p{L}\p{N}_]+)*/u;
const PLAIN_LINK = /^\s*([<xo]?)(--+>|--+[xo](?=[\s|])|---+|==+>|==+[xo](?=[\s|])|===+|-\.+->|-\.+-[xo](?=[\s|])|-\.+-|~~~+)/;
const TEXT_LINK = [
  [/^\s*([<xo]?)--\s*("[^"]*"|[^\s-](?:.*?[^\s-])?)\s*(--+>|--+[xo](?=\s)|---*)/, "solid"],
  [/^\s*([<xo]?)==\s*("[^"]*"|[^\s=](?:.*?[^\s=])?)\s*(==+>|==+[xo](?=\s)|===*)/, "thick"],
  [/^\s*([<xo]?)-\.\s*("[^"]*"|[^\s.](?:.*?[^\s.])?)\s*(\.+->|\.+-[xo](?=\s)|\.+-)/, "dashed"],
];
const headOf = (link) => (/>$/.test(link) ? "arrow" : (link.match(/[xo]$/) || [""])[0]);
const tailOf = (mark) => (mark === "<" ? "arrow" : mark);
const IGNORED = /^(?:accTitle|accDescr|(?:classDef|style|linkStyle|click|direction)(?!\s*(?:[[({>@&<]|--|==|-\.|~~~|:::)|[-.][\p{L}\p{N}]))\b/u;

function readFlow(statements) {
  const nodes = new Map();
  const clusters = [];
  const edges = [];
  const pendingRoles = [];
  const stack = [];
  let ignored = 0;

  const touchNode = (id) => {
    if (!nodes.has(id)) {
      nodes.set(id, { id, lines: [id], shape: "box", role: "service", explicitRole: false, cluster: null });
    }
    const node = nodes.get(id);
    if (stack.length && node.cluster === null) node.cluster = stack[stack.length - 1].index;
    for (const c of stack) c.names = c.names || id;
    return node;
  };

  const setRole = (node, name) => {
    const role = CLASS_ROLES[name.toLowerCase()] || name;
    if (!ROLES.includes(role)) return false;
    node.role = role;
    node.explicitRole = true;
    return true;
  };

  const parseNode = (st, text) => {
    const nameless = text.match(/^(?=\[([^[\]()/\\]+)\])/);
    const m = nameless ? [nameless[1].trim()] : text.match(ID);
    if (!m) throw new ParseError(st.line, "syntax", text.slice(0, 40) || st.text.slice(0, 40));
    const id = m[0];
    let rest = text.slice(nameless ? 0 : id.length);
    const asCluster = clusters.find((c) => c.id === id && !stack.includes(c));
    const node = asCluster ? null : touchNode(id);

    const modern = rest.match(/^@\{([^}]*)\}/);
    if (modern) {
      const label = modern[1].match(/label:\s*("[^"]*"|[^,]+)/);
      const shape = (modern[1].match(/shape:\s*([\w-]+)/) || [])[1] || "";
      if (node && label) node.lines = cleanLabel(label[1]);
      if (node && /^(?:cyl|db|database|cylinder|lin-cyl)/.test(shape)) Object.assign(node, { shape: "store", role: "store" });
      else if (node && /^(?:fork|join|choice)$/.test(shape)) Object.assign(node, { shape: shape === "choice" ? "diamond" : "bar", lines: [""] });
      else if (node && /^(?:diam|diamond|decision|question)/.test(shape)) node.shape = "diamond";
      else if (node && /^(?:hex|hexagon|prepare|das|h-cyl|horizontal-cylinder)/.test(shape)) node.shape = "hex";
      else if (node && /^(?:stadium|pill|terminal|circ|circle)/.test(shape)) Object.assign(node, { shape: "pill", role: "input" });
      rest = rest.slice(modern[0].length);
    } else {
      const def = SHAPES.find(([open]) => rest.startsWith(open));
      if (def) {
        const [open, closers, shape, role] = def;
        const body = rest.slice(open.length);
        const quoted = body.match(/^\s*"[^"]*"\s*/);
        let end = -1;
        let closer = "";
        for (const c of closers) {
          const at = quoted ? (body.startsWith(c, quoted[0].length) ? quoted[0].length : -1) : body.indexOf(c);
          if (at >= 0 && (end < 0 || at < end)) { end = at; closer = c; }
        }
        const swallowed = !quoted && /(?:--+|==+|-\.+-)>\s*[\p{L}\p{N}_-]+\s*[[({]/u.test(body.slice(0, end));
        if (end < 0 || swallowed) throw new ParseError(st.line, "unclosed", (id + rest).slice(0, 40));
        if (node) {
          const spoken = open === "(" && !quoted && WIDE.test(id);
          const lines = cleanLabel(spoken ? `${id}(${body.slice(0, end)})` : body.slice(0, end));
          node.lines = lines.length ? lines : [id];
          if (spoken) { rest = body.slice(end + closer.length); return { ref: { node: id }, rest }; }
          node.shape = shape;
          if (!node.explicitRole) node.role = role;
        }
        rest = body.slice(end + closer.length);
      }
    }
    const cls = rest.match(/^:::([\w-]+)/);
    if (cls) {
      if (node) setRole(node, cls[1]);
      rest = rest.slice(cls[0].length);
    }
    return { ref: asCluster ? { cluster: asCluster.index } : { node: id }, rest };
  };

  const parseGroup = (st, text) => {
    const refs = [];
    let rest = text;
    for (;;) {
      const r = parseNode(st, rest.trimStart());
      refs.push(r.ref);
      rest = r.rest;
      const amp = rest.match(/^\s*&\s*/);
      if (!amp) return { refs, rest };
      rest = rest.slice(amp[0].length);
    }
  };

  const parseLink = (st, text) => {
    const plain = text.match(PLAIN_LINK);
    if (plain) {
      const body = plain[2];
      let rest = text.slice(plain[0].length);
      let label = "";
      const pipe = rest.match(/^\s*\|((?:"[^"]*"|[^|])*)\|/);
      if (pipe) {
        label = cleanLabel(pipe[1]).join(" ");
        rest = rest.slice(pipe[0].length);
      }
      const kind = body.startsWith("~") ? "hidden" : body.startsWith("=") ? "thick" : body.includes(".") ? "dashed" : "solid";
      return { link: { kind, label, head: headOf(body), tail: tailOf(plain[1]) }, rest };
    }
    for (const [re, kind] of TEXT_LINK) {
      const m = text.match(re);
      if (m) {
        return {
          link: { kind, label: cleanLabel(m[2]).join(" "), head: headOf(m[3]), tail: tailOf(m[1]) },
          rest: text.slice(m[0].length),
        };
      }
    }
    throw new ParseError(st.line, "syntax", text.trim().slice(0, 40));
  };

  for (const st of statements) {
    const sub = st.text.match(/^subgraph\b\s*(.*)$/);
    if (sub) {
      const m = sub[1].match(/^([\p{L}\p{N}_.-]+)\s*\[(.*)\]\s*$/u);
      const index = clusters.length;
      const label = (m ? cleanLabel(m[2]) : cleanLabel(sub[1])).join(" ");
      const id = m ? m[1] : sub[1].trim().replace(/^"|"$/g, "") || `subgraph-${index + 1}`;
      clusters.push({ index, id, title: label, parent: stack.length ? stack[stack.length - 1].index : null, line: st.line });
      stack.push(clusters[index]);
      continue;
    }
    if (/^end$/.test(st.text)) {
      if (!stack.length) throw new ParseError(st.line, "end");
      stack.pop();
      continue;
    }
    if (/^[\w-]+@\{[^}]*\b(?:animate|animation|curve)\s*:[^}]*\}$/.test(st.text)) { ignored++; continue; }
    const cls = st.text.match(/^class\s+([\w,\s.-]+?)\s+([\w-]+)$/);
    if (cls) {
      const name = cls[2].toLowerCase();
      if (CLASS_ROLES[name] || ROLES.includes(name)) pendingRoles.push([cls[1].split(",").map((x) => x.trim()), name]);
      else ignored++;
      continue;
    }
    if (IGNORED.test(st.text)) { ignored++; continue; }

    let { refs, rest } = parseGroup(st, st.text);
    while (rest.trim()) {
      const { link, rest: afterLink } = parseLink(st, rest);
      if (!afterLink.trim()) throw new ParseError(st.line, "dangling", st.text.slice(-40));
      const next = parseGroup(st, afterLink);
      for (const from of refs) for (const to of next.refs) edges.push({ from, to, ...link, line: st.line });
      refs = next.refs;
      rest = next.rest;
    }
  }
  if (stack.length) throw new ParseError(statements[statements.length - 1].line, "noend", stack[stack.length - 1].title);

  for (const [ids, name] of pendingRoles) for (const id of ids) if (nodes.has(id)) setRole(nodes.get(id), name);

  const chain = (c) => (c === null ? [] : [c, ...chain(clusters[c].parent)]);
  const holds = (c, n) => chain(n.cluster).includes(c.index);
  for (const c of clusters) {
    const early = nodes.get(c.id);
    if (early && !holds(c, early)) nodes.delete(c.id);
  }
  const isFilled = (c) => [...nodes.values()].some((n) => holds(c, n));
  const boxInstead = (c) => {
    if (nodes.has(c.id)) return;
    const home = chain(c.parent).find((i) => !clusters[i].empty) ?? null;
    nodes.set(c.id, { id: c.id, lines: [c.title || c.id], shape: "box", role: "service", explicitRole: false, cluster: home });
  };
  for (const c of clusters.slice().reverse()) {
    if (isFilled(c)) continue;
    c.empty = true;
    if (!c.names) boxInstead(c);
  }
  const endOf = (ref, passed = []) => {
    if (nodes.has(ref.node)) return { node: nodes.get(ref.node) };
    const named = clusters.filter((c) => (ref.node === undefined ? c.index === ref.cluster : c.id === ref.node));
    const group = named.find((c) => !c.empty);
    if (group) return { group };
    const empty = named.find((c) => !passed.includes(c));
    return empty ? endOf({ node: empty.names || empty.id }, [...passed, empty]) : null;
  };
  for (const c of clusters) if (c.empty && !endOf({ cluster: c.index })) boxInstead(c);
  const nodeList = [...nodes.values()];

  const flatEdges = edges.map((e) => {
    const [from, to] = [endOf(e.from), endOf(e.to)];
    const member = ({ group, node }) => (group ? nodeList.find((n) => holds(group, n)) : node).id;
    const around = ({ group }, other) => group && (other.group ? chain(other.group.index).includes(group.index) : holds(group, other.node));
    const outer = around(from, to) ? from.group : around(to, from) ? to.group : null;
    if (outer) throw new ParseError(e.line, "inside", outer.title);
    return { ...e, from: member(from), to: member(to), ...(from.group && { fromGroup: from.group.index }), ...(to.group && { toGroup: to.group.index }) };
  });

  return {
    nodes: nodeList,
    clusters: clusters.filter((c) => !c.empty),
    edges: flatEdges,
    ignored,
  };
}
return { ROLES, readFlow };
})();

const dsgModule54 = (() => {
const { ParseError } = dsgModule49;
const { cleanLabel } = dsgModule52;

const IGNORED = /^(?:classDef|class|style|click|links?|properties|details|hide\s+empty|scale)\b/i;
const MAX_ACTORS = 16;
const MAX_EVENTS = 160;
const BLOCKS = /^(loop|alt|opt|par|critical|break|rect)\b\s*(.*)$/i;
const PARTS = /^(else|and|option)\b\s*(.*)$/i;
const COLOUR = /^(?:rgba?\([^)]*\)|hsla?\([^)]*\)|#[\da-f]{3,8}|transparent|aqua|black|blue|brown|coral|crimson|cyan|gold|gr[ae]y|green|indigo|ivory|khaki|lavender|lime|magenta|maroon|navy|olive|orange|orchid|pink|plum|purple|red|salmon|silver|tan|teal|tomato|violet|wheat|white|yellow|(?:light|dark|medium|pale|deep|hot|sky|steel|royal|dodger|forest|sea|spring|slate|alice|ghost|honey|mint|misty|old|peach|powder|rosy|sandy|snow|thistle)\w+)(?=\s|$)\s*/i;
const NAME_FIRST = /^\w+(?:<<--?>>|--?>|--?[x)]|[-.][\p{L}\p{N}]|\s+(?:<<--?>>|--?>>?|--?[x)])\s*[^\s:：][^:：]*[:：])/u;
const ARROWS = [/^(.+?)\s*(<<-->>|<<->>|-->>|->>|-->|->)\s*([+-]?)\s*(.+)$/, /^(.+?)\s*(--x|-x|--\)|-\))\s*([+-]?)\s*(.+)$/];
const TYPES = { actor: ["pill", "input"], database: ["store", "store"], collections: ["store", "store"], queue: ["store", "store"] };

function parseSequence(statements) {
  const actors = new Map();
  const events = [];
  const groups = [];
  const open = [];
  let title = "";
  let number = 0;
  let step = 0;
  let ignored = 0;
  let messages = 0;

  const touch = (raw, lines, type) => {
    const id = raw.trim().replace(/^"(.*)"$/, "$1");
    if (!actors.has(id)) {
      const [shape, role] = TYPES[type] || ["box", "service"];
      actors.set(id, { id, lines: [id], shape, role, explicitRole: false, cluster: null });
      const box = open.find((b) => b.box);
      if (box) box.box.members.push(id);
    }
    if (lines && lines.length) actors.get(id).lines = lines;
    return id;
  };

  for (const { line, text } of statements) {
    const fail = () => { throw new ParseError(line, "syntax", text.slice(0, 40)); };
    const words = NAME_FIRST.test(text) ? "" : text;
    const declared = words.match(/^(?:create\s+)?(participant|actor)\s+(.+?)(?:\s+as\s+(.+))?$/i);
    if (declared) {
      const modern = declared[2].match(/^(.+?)@\{(.*)\}$/);
      const type = modern && (modern[2].match(/["']?type["']?\s*:\s*["']?(\w+)/) || [])[1];
      const alias = modern && (modern[2].match(/["']?alias["']?\s*:\s*["']([^"']+)/) || [])[1];
      const name = declared[3] || alias;
      touch(modern ? modern[1] : declared[2], name ? cleanLabel(name) : null, type || declared[1].toLowerCase());
      continue;
    }
    const block = words.match(BLOCKS);
    if (block) {
      const kind = block[1].toLowerCase();
      open.push({ line, kind });
      events.push({ type: "open", kind, label: kind === "rect" ? "" : cleanLabel(block[2]).join(" ") });
      continue;
    }
    const boxed = words.match(/^box\b\s*(.*)$/i);
    if (boxed) {
      const group = { title: cleanLabel(boxed[1].replace(COLOUR, "")).join(" "), members: [] };
      groups.push(group);
      open.push({ line, kind: "box", box: group });
      continue;
    }
    const part = words.match(PARTS);
    if (part) {
      const inside = open[open.length - 1];
      if (!inside || !/^(?:alt|par|critical)$/.test(inside.kind)) fail();
      events.push({ type: "part", label: cleanLabel(part[2]).join(" ") });
      continue;
    }
    if (/^end$/i.test(text)) {
      const last = open.pop();
      if (!last) throw new ParseError(line, "end");
      if (!last.box) events.push({ type: "close" });
      continue;
    }
    const auto = words.match(/^autonumber\b\s*(off|\d+)?\s*(\d+)?/i);
    if (auto) {
      step = auto[1] === "off" ? 0 : Number(auto[2] || 1);
      if (step) number = Number(auto[1] || 1) - step;
      continue;
    }
    const lit = words.match(/^(activate|deactivate|destroy)\s+(.+)$/i);
    if (lit) {
      events.push({ type: { activate: "on", deactivate: "off", destroy: "destroy" }[lit[1].toLowerCase()], id: touch(lit[2]) });
      continue;
    }
    const note = text.match(/^note\s+(right\s+of|left\s+of|over)\s+([^:：]+)[:：]\s*(.*)$/i);
    if (note) {
      const ids = note[2].split(",").map((x) => touch(x));
      events.push({ type: "note", side: note[1].split(/\s/)[0].toLowerCase(), from: ids[0], to: ids[ids.length - 1], lines: cleanLabel(note[3]) });
      continue;
    }
    const named = words.match(/^title\b\s*[:：]?\s*(.+)$/i);
    if (named) { title = cleanLabel(named[1]).join(" "); continue; }

    const colon = text.search(/[:：]/);
    const head = colon < 0 ? text : text.slice(0, colon);
    if (IGNORED.test(words) && !ARROWS[0].test(head)) { ignored++; continue; }
    const m = head.match(ARROWS[0]) || head.match(ARROWS[1]);
    if (!m) fail();
    const [, from, arrow, mark, to] = m;
    if (step) number += step;
    const [a, b] = [touch(from), touch(to)];
    messages++;
    events.push({
      type: "message", from: a, to: b,
      lines: colon < 0 ? [] : cleanLabel(text.slice(colon + 1)),
      kind: arrow.includes("--") ? "dashed" : "solid",
      head: arrow.endsWith(">>") ? "arrow" : arrow.endsWith("x") ? "x" : arrow.endsWith(")") ? "open" : "",
      tail: arrow.startsWith("<<") ? "arrow" : "",
      ...(step && { number }),
    });
    if (mark === "+") events.push({ type: "on", id: b });
    if (mark === "-") events.push({ type: "off", id: a });
  }
  if (open.length) throw new ParseError(open[open.length - 1].line, "noblockend", open[open.length - 1].kind);
  if (!actors.size) throw new ParseError(1, "empty");
  if (actors.size > MAX_ACTORS) throw new ParseError(1, "toobig", `${actors.size} / ${MAX_ACTORS}`);
  if (messages > MAX_EVENTS) throw new ParseError(1, "toobig", `${messages} / ${MAX_EVENTS}`);
  return {
    kind: "sequence", title, auto: false, direction: "TD", clusters: [], ignored,
    nodes: [...actors.values()], events, groups: groups.filter((g) => g.members.length),
    edges: events.filter((e) => e.type === "message"),
  };
}
return { parseSequence };
})();

const dsgModule55 = (() => {
const OTHER_DIAGRAM = /^(sequenceDiagram|classDiagram|stateDiagram(?:-v2)?|erDiagram|gantt|pie|journey|gitGraph|mindmap|timeline|quadrantChart|requirementDiagram|C4\w+|sankey-beta|xychart-beta|block-beta|architecture-beta|packet-beta|kanban)\b/;

const STYLING = /^\s*(?:classDef|style|linkStyle)\s/;
const codeBefore = (isDiagram) => (isDiagram ? /#\w+$|&(?:gt|lt|amp|quot)$/ : /[#&](?:gt|lt|amp|quot)$/);

function splitStatements(source) {
  const out = [];
  const code = codeBefore(isWholeDiagram(source));
  const lines = source.replace(/\r\n?/g, "\n").split("\n");
  lines.forEach((text, i) => {
    if (/^\s*(?:%%|```)/.test(text)) return;
    const indent = text.search(/\S/);
    let depth = 0;
    let quoted = false;
    let cur = "";
    for (const ch of text) {
      if (ch === '"') quoted = !quoted;
      if (!quoted && "[({".includes(ch)) depth++;
      if (!quoted && "])}".includes(ch)) depth = Math.max(0, depth - 1);
      if (ch === ";" && !quoted && depth === 0 && (STYLING.test(cur) || !code.test(cur))) {
        if (cur.trim()) out.push({ line: i + 1, text: cur.trim(), indent });
        cur = "";
      } else {
        cur += ch;
      }
    }
    cur = cur.replace(/\s%%.*$/, "");
    if (cur.trim()) out.push({ line: i + 1, text: cur.trim(), indent });
  });
  return out;
}

const HEADER = /^\s*(?:flowchart(?:-elk)?|graph|sequenceDiagram|stateDiagram(?:-v2)?)\b/;
const isHeader = (line) => HEADER.test(line) && !/[，。：,:]/.test(line.split(/;|%%/)[0]);

const OF_A_DIAGRAM = /--|==|-\.|-[>x)]|[[\]{}|]|:::|^\s*(?:note|accTitle|accDescr)\b/i;
function isRemark(line, header, before) {
  if (!/[。！？.!?：:]\s*$/.test(line) || OF_A_DIAGRAM.test(line)) return false;
  if (/^\s*sequence/.test(header)) return !/^\s*(?:title|participant|actor)\b/.test(line);
  const [, state] = (/^\s*state/.test(header) && line.match(/^\s*([\p{L}\p{N}_.-]+)\s*[:：]\s*\S/u)) || [];
  return !state || !before.some((l) => l.split(/[^\p{L}\p{N}_.-]+/u).includes(state));
}

function extractDiagram(source) {
  const lines = source.replace(/\r\n?/g, "\n").split("\n");
  const fences = lines.flatMap((l, i) => (/^\s*```/.test(l) ? [i] : []));
  const isDrawing = (k) => /```\s*mermaid/i.test(lines[fences[k]]) || lines.slice(fences[k] + 1, fences[k + 1]).some((l) => HEADER.test(l));
  for (let k = 0; k < fences.length; k += 2) {
    const body = lines.slice(fences[k] + 1, fences[k + 1]);
    if (isDrawing(k)) return { text: body.join("\n"), skipped: fences[k] + 1, others: fences.filter((f, i) => i > k && i % 2 === 0 && isDrawing(i)).length };
  }
  const head = lines.findIndex(isHeader);
  while (head >= 0 && lines.length > head + 2 && (!lines[lines.length - 1].trim() || isRemark(lines[lines.length - 1], lines[head], lines.slice(head + 1, -1)))) lines.pop();
  if (head > 0 && lines.find((l) => l.trim()).trim() !== "---" && lines.slice(0, head).some((l) => l.trim() && !/^\s*%%/.test(l))) {
    return { text: lines.slice(head).join("\n"), skipped: head };
  }
  return { text: lines.join("\n"), skipped: 0 };
}

const WIDE_MARKS = { "［": "[", "］": "]", "｛": "{", "｝": "}", "｜": "|", "（": "(", "）": ")" };

function normalizeMarks(text) {
  let out = "";
  let depth = 0;
  let quoted = false;
  let piped = false;
  for (let i = 0; i < text.length; i++) {
    const ch = WIDE_MARKS[text[i]] && !quoted ? WIDE_MARKS[text[i]] : text[i];
    if (ch === '"') quoted = !quoted;
    else if (!quoted && ch === "|") piped = !piped;
    else if (!quoted && "[({".includes(ch)) depth++;
    else if (!quoted && "])}".includes(ch)) depth = Math.max(0, depth - 1);
    if (!quoted && !piped && depth === 0) {
      const arrow = text.slice(i).match(/^(?:[-－—–]+[>＞]|[→⟶➔➜➝▶►➤])/);
      if (arrow && !/[-.=<]$/.test(out)) { out += arrow[0].length > 2 && /^-+>$/.test(arrow[0]) ? arrow[0] : "-->"; i += arrow[0].length - 1; continue; }
    }
    out += ch;
  }
  return out;
}

const oneDash = (text) => text.replace(/(^|[\s\])}])-\s*([^-.=<>\s|[\](){}"][^-<>|[\](){}"]*?)\s*->/g, "$1-- $2 -->");
const statementsNameOther = (source) => source.split("\n").some((l) => OTHER_DIAGRAM.test(l.trim()));
/** @param {string} text */
function declaredKind(text) {
  const header = text.split("\n").find(isHeader);
  if (!header) return undefined;
  return /^\s*sequence/.test(header) ? "sequence" : /^\s*state/.test(header) ? "state" : "flow";
}
const isWholeDiagram = (text) => /```\s*mermaid/i.test(text) || text.split("\n").some(isHeader);
return { OTHER_DIAGRAM, splitStatements, extractDiagram, normalizeMarks, oneDash, statementsNameOther, declaredKind, isWholeDiagram };
})();

const dsgModule56 = (() => {
const { CJK } = dsgModule4;
const { ParseError } = dsgModule49;
const { cleanLabel } = dsgModule52;

const IGNORED = /^(?:classDef|class|style|click|links?|properties|details|hide\s+empty|scale)\b/i;
const NAME_FIRST = /^\w+(?:\s*-->|\s*(?::::[\w-]+\s*)?(?:[:：]|$)|[-.][\p{L}\p{N}])/u;

function stateToFlow(statements) {
  const cjk = statements.some((s) => CJK.test(s.text));
  const words = cjk ? { start: "開始", end: "結束" } : { start: "Start", end: "End" };
  const names = new Map();
  const special = new Map();
  const describe = (id, text) => names.set(id, [...(names.get(id) || []), ...cleanLabel(text)]);
  const quote = (text) => text.replace(/"/g, "”").replace(/\|/g, "｜");
  const out = [];
  const scopes = [0];
  let scopeCount = 0;
  let notes = 0;
  let direction = null;
  let ignored = 0;

  const STATE = String.raw`(?:\[\*\]|[\p{L}\p{N}_](?:[\p{L}\p{N}_. -]*[\p{L}\p{N}_])?)`;
  const TRANSITION = new RegExp(`^(${STATE})(?::::[\\w-]+)?\\s*-->\\s*(${STATE})(?::::[\\w-]+)?\\s*(?:[:：]\\s*(.*))?$`, "u");
  const ONLY = new RegExp(`^(${STATE})(?::::[\\w-]+)?\\s*(?:[:：]\\s*(.+))?$`, "u");
  const ids = new Map();
  const written = new Map();
  const key = (raw) => {
    const name = raw.replace(/\s+/g, " ");
    if (!ids.has(name)) {
      const plain = name.replace(/[\s.-]+/g, "_");
      let id = plain;
      for (let k = 2; written.has(id); k++) id = `${plain}_${k}`;
      ids.set(name, id);
      written.set(id, name);
    }
    return ids.get(name);
  };

  const rows = [];
  for (let i = 0; i < statements.length; i++) {
    const st = statements[i];
    const { text } = st;
    const named = text.match(/^state\s+"([^"]*)"\s+as\s+([\p{L}\p{N}_-]+)\s*(\{?)$/u);
    const kind = text.match(/^state\s+([\p{L}\p{N}_-]+)\s*(?:<<|\[\[)\s*(choice|fork|join)\s*(?:>>|\]\])$/u);
    const plain = text.match(/^state\s+([\p{L}\p{N}_-]+)\s*(\{?)$/u);
    const note = text.match(/^note\s+(?:left|right)\s+of\s+([\p{L}\p{N}_-]+)\s*(?:[:：]\s*(.*))?$/iu);
    if (named) {
      names.set(key(named[2]), cleanLabel(named[1]));
      rows.push({ st, id: key(named[2]), open: Boolean(named[3]) });
    } else if (kind) {
      special.set(key(kind[1]), kind[2]);
      rows.push({ st, id: key(kind[1]) });
    } else if (plain) {
      rows.push({ st, id: key(plain[1]), open: Boolean(plain[2]) });
    } else if (note) {
      const lines = note[2] ? [note[2]] : [];
      if (!note[2]) {
        while (++i < statements.length && !/^end\s*note$/i.test(statements[i].text)) lines.push(statements[i].text);
        if (i >= statements.length) throw new ParseError(st.line, "noblockend", "note");
      }
      rows.push({ st, note: lines.join("<br>"), id: key(note[1]) });
    } else if (text === "}") {
      rows.push({ st, close: true });
    } else if (/^direction\b/.test(text) && !NAME_FIRST.test(text)) {
      const way = text.match(/^direction\s+(TB|TD|BT|LR|RL)$/);
      if (way && !rows.some((r) => r.open)) direction = way[1] === "TB" ? "TD" : way[1];
    } else if (/^-{2,}$/.test(text) || (IGNORED.test(text) && !NAME_FIRST.test(text) && !TRANSITION.test(text))) {
      ignored++;
    } else {
      const move = text.match(TRANSITION);
      const only = !move && text.match(ONLY);
      if (move) rows.push({ st, from: move[1], to: move[2], label: move[3] || "" });
      else if (only && only[1] !== "[*]") {
        if (only[2]) describe(key(only[1]), only[2]);
        rows.push({ st, id: key(only[1]) });
      } else throw new ParseError(st.line, "syntax", text.slice(0, 40));
    }
  }

  const composite = new Set(rows.filter((r) => r.open).map((r) => r.id));
  const box = (id) => {
    if (composite.has(id)) return id;
    const sort = special.get(id);
    if (sort) return `${id}@{shape: ${sort}}`;
    return `${id}("${quote((names.get(id) || [written.get(id)]).join("<br>"))}")`;
  };
  const end = (raw, which) => (raw === "[*]" ? `__${which}_${scopes[scopes.length - 1]}(["${words[which]}"])` : box(key(raw)));
  for (const r of rows) {
    const say = (text) => out.push({ line: r.st.line, text });
    if (r.open) {
      say(`subgraph ${r.id} ["${quote((names.get(r.id) || [written.get(r.id)]).join(" "))}"]`);
      scopes.push(++scopeCount);
    } else if (r.close) {
      if (scopes.length < 2) throw new ParseError(r.st.line, "syntax", "}");
      scopes.pop();
      say("end");
    } else if (r.note !== undefined) {
      say(`${box(r.id)} -.- __note_${++notes}["${quote(r.note)}"]:::opt`);
    } else if (r.from) {
      say(`${end(r.from, "start")} -->${r.label ? `|"${quote(r.label)}"|` : ""} ${end(r.to, "end")}`);
    } else say(box(r.id));
  }
  if (scopes.length > 1) throw new ParseError(statements[statements.length - 1].line, "noblockend", "state {");
  return { statements: out, direction: direction || "TD", ignored };
}
return { stateToFlow };
})();

const dsgModule57 = (() => {
const { CJK } = dsgModule4;
const { cleanLabel } = dsgModule52;
const { ANSWER, ASKS, BACK_TO, CONNECTIVE, GO_ON, IF, IF_AT, JUMP, LEAVES, OPEN_END, OPEN_START, OTHERWISE, STEP_ARROW, areOpposites, hanNumber, sameName } = dsgModule50;

function looksRenamed(nodes, edges) {
  const near = (a, b) => {
    const [x, y] = [sameName(a), sameName(b)].map((t) => [...t.replace(/[?.!。]$/, "")]);
    const [short, long] = x.length < y.length ? [x, y] : [y, x];
    if (short.length < 2) return false;
    if (long.length - short.length <= Math.max(1, short.length / 2) && long.join("").includes(short.join(""))) return true;
    if (short.length < 4) return false;
    let row = Array.from({ length: short.length + 1 }, (_, i) => i);
    long.forEach((ch, i) => { const next = [i + 1]; short.forEach((c, j) => next.push(Math.min(row[j + 1] + 1, next[j] + 1, row[j] + (c === ch ? 0 : 1)))); row = next; });
    return row[short.length] <= Math.floor(short.length / 4);
  };
  const joined = (a, b) => edges.some((e) => (e.from === a.id && e.to === b.id) || (e.from === b.id && e.to === a.id));
  return nodes.slice(1).filter((n) => !edges.some((e) => e.to === n.id)).flatMap((n) => {
    const like = nodes.find((o) => o !== n && !joined(o, n) && !edges.some((e) => e.from === o.id) && near(o.lines[0], n.lines[0]));
    return like ? [{ lost: n.id, like: like.id }] : [];
  });
}

function parseSteps({ title, items, skipped }, direction) {
  const nodes = new Map();
  const names = new Map();
  const edges = [];
  const numbers = new Map();
  const touch = (label, sub) => {
    const lines = cleanLabel(label);
    const spelled = lines.join("\n");
    if (!spelled) return null;
    if (!names.has(sameName(spelled))) names.set(sameName(spelled), spelled);
    const key = names.get(sameName(spelled));
    if (!nodes.has(key)) {
      const asks = /[?？]$/.test(key);
      nodes.set(key, { id: key, lines, shape: asks ? "diamond" : "box", role: "service", explicitRole: false, cluster: null });
    }
    const node = nodes.get(key);
    if (sub && node.lines.length === lines.length) node.lines = [...node.lines, sub];
    return key;
  };
  const link = (from, to, label, kind, line) => {
    if (from && to) edges.push({ from, to, kind, label: label || "", head: "arrow", tail: "", line });
  };
  const joined = [];
  for (const s of items) {
    const last = joined[joined.length - 1];
    if (last && !s.next && (OPEN_END.test(last.text) || OPEN_START.test(s.text)) && s.text.replace(OPEN_START, "").trim()) {
      last.text = `${last.text.replace(OPEN_END, "")} -> ${s.text.replace(OPEN_START, "")}`;
    } else joined.push({ ...s });
  }

  let longest = 0;
  let open = [];
  let before = null;
  let asked = null;
  let condition = "";
  const jumps = [];
  const order = [];
  const arrowed = joined.filter((s) => s.listed && STEP_ARROW.test(s.text)).length;
  const mostlyPlain = arrowed * 2 < joined.filter((s) => s.listed).length;
  const say = (yes) => (CJK.test(asked) ? (yes ? "是" : "否") : yes ? "yes" : "no");
  const goingOn = () => {
    const on = open.filter((o) => o.label || !LEAVES.test(o.from));
    return on.length ? on : open.slice(0, 1);
  };
  const step = (text, line, sub) => {
    const to = touch(text, sub);
    if (!to) return null;
    const came = open.some((o) => o.from === to) ? [] : open.length > 1 ? goingOn() : open;
    for (const o of came) link(o.from, to, o.label, "solid", line);
    before = came.length ? came[0].from : null;
    open = [{ from: to, label: "" }];
    if (nodes.get(to).shape === "diamond") asked = to;
    return to;
  };
  const otherwise = (text, line) => {
    const to = touch(text.replace(OTHERWISE, "") || text);
    link(asked, to, say(false), "solid", line);
    const yes = edges.find((e) => e.from === asked && e.to !== to);
    open = open.filter((o) => o.from !== asked);
    if (yes) {
      yes.label = yes.label || say(true);
      open.push({ from: to, label: "" });
    } else open = [{ from: asked, label: say(true) }];
    asked = null;
    condition = "";
  };
  const SPLIT = items.length === 1 && items[0].alone && !/[，。；]/.test(items[0].text) ? /[，。；;、]|,(?!\d)/ : /[，。；;]|,(?!\d)/;
  const plain = (text, line) => {
    for (const part of text.replace(/(否則|不然|若否|反之|otherwise|else)\s*[，,]/gi, "$1 ").replace(/^((?:首先|然後|接著|接下來|最後|first|then|next|finally))\s*[，,:：]\s*/i, "").split(SPLIT)) {
      const bare = part.trim().replace(CONNECTIVE, "");
      if (OTHERWISE.test(bare) && asked) otherwise(bare, line);
      else if (OTHERWISE.test(bare) && before) {
        const main = open;
        open = [{ from: before, label: "" }];
        step(bare, line);
        open = [...open, ...main];
      }
      else step(bare, line);
    }
  };
  const conditional = (text, line) => {
    const [, when, then] = text.match(IF) || [];
    if (!when) { plain(text, line); return; }
    if (asked && condition && areOpposites(condition, when)) { otherwise(then, line); return; }
    step(`${when.replace(/(?:的話)?[?？]?$/, "")}${CJK.test(when) ? "？" : "?"}`, line);
    const question = asked;
    condition = when;
    open = [{ from: question, label: say(true) }];
    const parts = then.split(/(?=[，,；;。]\s*(?:否則|不然|若否|反之|otherwise|else))/i);
    plain(parts[0], line);
    if (parts[1]) plain(parts.slice(1).join(""), line);
    else if (asked === question) open = [...open, { from: question, label: say(false) }];
  };
  const conditions = (text, line) => {
    for (const one of text.split(/[；;，,]\s*(?=(?:如果|若是|若(?!否)|假如|要是|if\s))/i)) conditional(one, line);
  };
  const branch = (question, ways, line) => {
    nodes.get(question).shape = "diamond";
    open = [];
    for (const way of ways) {
      const at = (way.text.match(JUMP) || []).slice(1).find(Boolean);
      if (GO_ON.test(way.text)) { open.push({ from: question, label: way.label }); continue; }
      if (at) { jumps.push({ from: question, label: way.label, no: at, line, text: way.text }); continue; }
      const [name, ...then] = way.text.split(STEP_ARROW).filter((x, i) => i % 2 === 0);
      let end = touch(name);
      link(question, end, way.label, "solid", line);
      for (const more of then) { const to = touch(more); link(end, to, "", "solid", line); end = to || end; }
      if (end) open.push({ from: end, label: "" });
    }
    if (jumps.some((j) => j.from === question)) open = open.filter((o) => o.label || !LEAVES.test(o.from));
    asked = null;
    condition = "";
  };

  const owned = joined.some(({ text }) => STEP_ARROW.test(text) && /(?:：|:\s)\s*\S/.test(text.split(STEP_ARROW)[0]));
  const NAMED = owned ? /^(.+?(?:：|:\s).+?)\s*(?:：\s*|:\s+)(.+)$/ : /^(.+?)\s*(?:：\s*|:\s+)(.+)$/;
  for (const { text, line, sub, whole, listed, next, label, branches, no } of joined) {
    if (next) {
      const from = touch(text, sub);
      for (const to of next) link(from, touch(to), label, "solid", line);
      longest = Math.max(longest, nodes.size);
      continue;
    }
    if (branches) {
      const question = step(text, line, sub);
      order.push(question);
      if (no) numbers.set(no, question);
      if (question) branch(question, branches, line);
      longest = Math.max(longest, nodes.size);
      continue;
    }
    const parts = text.split(STEP_ARROW);
    if (parts.length > 1) {
      const named = parts[parts.length - 1].match(NAMED);
      if (named) parts[parts.length - 1] = named[1];
      const inList = listed && mostlyPlain;
      const known = nodes.size;
      let from = touch(parts[0]);
      if (inList && nodes.size > known) {
        for (const o of open.length > 1 ? goingOn() : open) link(o.from, from, o.label, "solid", line);
      }
      if (no) numbers.set(no, from);
      order.push(from);
      let answer = "";
      let rule = "";
      for (let i = 2; i < parts.length; i += 2) {
        if (i === parts.length - 1 && !named && IF.test(parts[i])) { rule = parts[i]; break; }
        if (i < parts.length - 1 && from && ASKS.test(from) && ANSWER.test(parts[i].trim())) { answer = parts[i].trim(); continue; }
        const to = touch(parts[i]);
        const mark = parts[i - 1];
        const kind = mark.includes(".") ? "dashed" : /[=＝]{2}/.test(mark) ? "thick" : "solid";
        link(from, to, named && i === parts.length - 1 ? named[2] : answer, kind, line);
        answer = "";
        if (to) from = to;
      }
      open = inList && from ? [{ from, label: "" }] : [];
      before = asked = null;
      condition = "";
      if (rule) { open = [{ from, label: answer }]; conditions(rule, line); }
      longest = Math.max(longest, (parts.length + 1) / 2);
      continue;
    }
    const at = text.search(IF_AT);
    const was = nodes.size;
    if (whole) step(text, line, sub);
    else if (at >= 0 && IF.test(text.slice(at).replace(/^[，。；、,]\s*/, ""))) {
      if (at > 0) plain(text.slice(0, at), line);
      const [rule, ...after] = text.slice(at).replace(/^[，。；、,]\s*/, "").split("。");
      conditions(rule, line);
      if (after.join("").trim()) plain(after.join("。"), line);
    } else if (OTHERWISE.test(text) && asked) plain(text, line);
    else if (sub || (listed && !OTHERWISE.test(text))) step(text.replace(/[。；;]$/, ""), line, sub);
    else plain(text, line);
    const here = [...nodes.keys()][was] || (open[0] && open[0].from);
    order.push(here);
    if (no) numbers.set(no, here);
    longest = Math.max(longest, nodes.size);
  }
  const placeOf = (no) => numbers.get(no) || (numbers.size ? null : order[no - 1]);
  for (const { from, label, no, line, text } of jumps) link(from, placeOf(Number(no) || hanNumber(no)) || touch(text), label, "solid", line);
  for (const n of [...nodes.values()]) {
    if (n.lines.length > 1 || edges.some((e) => e.from === n.id) || !edges.some((e) => e.to === n.id)) continue;
    const target = (text) => { const [, name] = text.match(BACK_TO) || []; return name && names.get(sameName(name)); };
    const [, first, then] = n.lines[0].match(/^(.{2,}?)(?:[，,；;]|\s+and\s+(?:then\s+)?)\s*(.+)$/i) || [];
    const onward = first && !names.has(sameName(first)) && target(then);
    if (onward && onward !== n.id) { n.lines[0] = first; link(n.id, onward, "", "solid"); continue; }
    const back = target(n.lines[0]);
    if (!back || back === n.id) continue;
    for (const e of edges) if (e.to === n.id) e.to = back;
    nodes.delete(n.id);
  }
  for (const n of nodes.values()) if (edges.filter((e) => e.from === n.id && e.label).length > 1) n.shape = "diamond";
  for (const n of nodes.values()) {
    if (n.shape === "box" && !edges.some((e) => e.to === n.id) && edges.some((e) => e.from === n.id)) Object.assign(n, { shape: "pill", role: "input" });
  }
  const boxes = [...nodes.values()];
  return { title, auto: !direction, direction: direction || (longest > 6 ? "TD" : "LR"), nodes: boxes, clusters: [], edges, ignored: 0, skipped, steps: true, renamed: looksRenamed(boxes, edges) };
}
return { parseSteps };
})();

const dsgModule58 = (() => {
const { FULL_WIDTH } = dsgModule4;
const { ANSWER, ASKS, BULLET, GREETING, IF, LONG_NAME, NAME, NOTE, NOTE_HEAD, NUM, NUMBERED, OTHERWISE, PROCESS, SIGNOFF, SMALL_TALK, STEP_ARROW, branchOf, numberOf } = dsgModule50;

const ONE_CJK = "[\\u3400-\\u9fff）)」』】]";
const TIGHT = new RegExp(`(?<=${ONE_CJK})\\s*[>＞]\\s*(?=[\\u3400-\\u9fff（(「『【])`, "g");

function unpack(st) {
  const text = st.text.replace(TIGHT, " -> ");
  const out = [];
  let rest = text;
  if (/^[（(]?1\s*[.)、．）]/.test(text)) {
    for (let n = 2; ; n++) {
      const at = rest.slice(2).search(new RegExp(`(?:[（(]|(?<!\\d))${n}\\s*[.)、．）](?!\\d)`));
      if (at < 0) break;
      out.push(rest.slice(0, at + 2));
      rest = rest.slice(at + 2);
    }
  } else if ((text.match(/[①-⑳]/g) || []).length > 1) {
    const parts = text.split(/(?=[①-⑳])/).filter((x) => x.trim());
    rest = parts.pop();
    out.push(...parts);
  }
  return [...out, rest].map((t) => ({ ...st, text: out.length ? t.trim().replace(/[；;，,、]\s*$/, "") : t })).filter((x) => x.text);
}

function pickSteps(statements) {
  let title = "";
  let skipped = 0;
  const rows = statements.flatMap(unpack).map((s) => {
    const heading = /^#{1,6}\s/.test(s.text);
    const text = s.text.replace(/^#{1,6}\s+/, "").replace(/\*\*|`/g, "").replace(/^[├└│|]?[├└]?[─━]+\s*/, "• ");
    const bullet = !heading && BULLET.test(text);
    const inner = (bullet ? text.replace(BULLET, "") : text).replace(/^\[[ xX]?\]\s*/, "");
    const kind = NUMBERED.test(inner) && inner.replace(NUMBERED, "") ? "number" : heading ? "heading" : bullet ? "bullet" : "plain";
    const mark = kind === "number" ? inner.match(NUMBERED)[0] : "";
    const bare = (kind === "number" ? inner.replace(NUMBERED, "") : inner).trim();
    const style = !mark ? "" : /^\d+(?:\.\d+)+\s/.test(mark) ? "deep" : /^\d/.test(mark) ? "digit" : /^[（(]/.test(mark) ? "bracket" : new RegExp(`^${NUM}`).test(mark) ? "han" : "word";
    return { ...s, kind, style, no: numberOf(mark), text: bare, free: STEP_ARROW.test(bare) || IF.test(bare) || OTHERWISE.test(bare) };
  });
  const notes = rows.filter((r, i) => i > 1 && (NOTE.test(r.text) || (i > rows.length - 3 && (SMALL_TALK.test(r.text) || SIGNOFF.test(r.text)))));
  for (const n of notes.filter((r) => NOTE_HEAD.test(r.text))) {
    for (let k = rows.indexOf(n) + 1; k < rows.length && rows[k].kind !== "heading" && !(rows[k].style === "han" && n.style === "han"); k++) {
      if (rows[k].kind === "plain" && rows[k].free) break;
      if (!notes.includes(rows[k])) notes.push(rows[k]);
    }
  }
  const from = rows.indexOf(notes.find((n) => SMALL_TALK.test(n.text) || SIGNOFF.test(n.text)));
  for (const r of from > 0 ? [...new Set([...notes, ...rows.slice(from)])] : notes) { rows.splice(rows.indexOf(r), 1); skipped++; }

  const digits = rows.filter((r) => r.style === "digit");
  const run = digits.length > 1 && digits.every((r, i) => r.no === i + 1);
  const outline = run && rows.some((r) => r.style === "han");
  if (outline) for (const r of rows) if (r.style === "han") r.kind = "heading";

  const count = (kind) => rows.filter((r) => r.kind === kind).length;
  const parents = rows.filter((r, i) => /plain|heading/.test(r.kind) && rows[i + 1] && rows[i + 1].kind === "bullet");
  const answers = (r) => { const b = branchOf(r.text); return Boolean(b) && ANSWER.test(b.label); };
  const underQuestion = (r, i) => i > 0 && answers(r) && (ASKS.test(rows[i - 1].text) || underQuestion(rows[i - 1], i - 1));
  const under = new Set(rows.filter(underQuestion));
  const marked = count("number") > 1 ? "number" : parents.length > 1 ? "parent" : rows.filter((r) => r.kind === "bullet" && !under.has(r)).length > 1 ? "bullet" : "";
  const depth = Math.min(...rows.filter((r) => r.kind === marked && r.style !== "deep").map((r) => r.indent));
  const isStep = (r) => !under.has(r) && r.style !== "deep"
    && (marked === "parent" ? parents.includes(r) : (r.kind === marked && r.indent <= depth + 1 && (r.style !== "bracket" || !run)) || (r.free && r.kind !== "bullet" && (!marked || r.indent <= depth + 1) && r.kind !== "heading"));

  const first = rows[0];
  const others = rows.slice(1);
  const names = first && others.length && !isStep(first) && first.text.length <= 40 && !under.has(others[0]) && (
    ((first.kind === "heading" || /[:：]$/.test(first.text)) && (others.length > 1 || others[0].free))
    || (first.kind === "plain" && first.text.length <= 24 && !/[，。！!?？]/.test(first.text) && !SMALL_TALK.test(first.text) && !GREETING.test(first.text) && (
      (marked === "number" && isStep(others[0])) || outline
      || (others.length > 1 && PROCESS.test(first.text) && !others.some((r) => r.text.includes(first.text) || PROCESS.test(r.text)))
      || (others.every((r) => STEP_ARROW.test(r.text)) && !others.some((r) => r.text.split(STEP_ARROW).some((x) => x && x.trim() === first.text))))));
  if (names) {
    rows.shift();
    if (first.kind === "heading" || !(SMALL_TALK.test(first.text) || /[，。！!]/.test(first.text))) title = first.text.replace(/\s*(?:如下(?:所示)?|as follows)?\s*[:：]?$/i, "").replace(/^[【［「]|[】］」]$/g, "").trim();
    else skipped++;
  }

  const steps = rows.filter((r) => isStep(r) && !r.free);
  const long = steps.map((r) => (r.text.match(LONG_NAME) || [])[1]);
  const longNames = long.filter(Boolean).length * 2 > steps.length && !steps.some((r) => FULL_WIDTH.test(r.text))
    && new Set(long.map((name, k) => name || steps[k].text)).size === steps.length;

  const items = [];
  if (marked) {
    for (const r of rows) {
      const last = items[items.length - 1];
      if (isStep(r)) {
        const [, name, detail] = (!r.free && (r.text.match(NAME) || (longNames && r.text.match(LONG_NAME)))) || [];
        items.push({ ...r, listed: r.kind === marked, ...(name ? { text: name, sub: detail } : { text: r.text.replace(/[:：]$/, "") }), under: [] });
      } else if (last && r.kind !== "heading" && (r.kind === "bullet" || r.kind === "number" || r.indent > depth || under.has(r))) last.under.push(r);
      else skipped++;
    }
    for (const item of items) {
      const ways = item.under.map((r) => branchOf(r.text));
      if (ways.length > 1 && ways.every(Boolean) && (item.under.every((r) => STEP_ARROW.test(r.text)) || ASKS.test(item.text) || ways.every((w) => ANSWER.test(w.label)))) {
        item.branches = ways;
        continue;
      }
      for (const r of item.under) {
        if ((item.sub || "").length + r.text.length <= 40) item.sub = [item.sub, r.text.replace(/[。；;]$/, "")].filter(Boolean).join("、");
        else skipped++;
      }
    }
  } else {
    let end = rows.length;
    for (let i = Math.max(1, rows.length - 3); i < rows.length; i++) if (SIGNOFF.test(rows[i].text)) { end = i; break; }
    rows.forEach((r, i) => {
      const chat = statements.length > 2 && ((i < 2 && GREETING.test(r.text)) || ((i === 0 || i === end - 1) && SMALL_TALK.test(r.text)));
      const last = items[items.length - 1];
      if (i >= end || chat || r.kind === "heading") skipped++;
      else if (under.has(r) && last && (under.has(rows[i + 1]) || last.branches)) (last.branches = last.branches || []).push(branchOf(r.text));
      else items.push(r);
    });
    const levels = [...new Set(items.map((r) => r.indent))];
    if (levels.length > 2 && items[0].indent === Math.min(...levels) && !items.some((r) => r.free || r.branches || ASKS.test(r.text))) {
      items.forEach((r, i) => { r.next = items.slice(i + 1, items.findIndex((x, k) => k > i && x.indent <= r.indent) + 1 || undefined).filter((x, k, all) => x.indent > r.indent && x.indent === all[0].indent).map((x) => x.text); });
    }
    if (levels.length === 2 && !items.some((r) => r.free || r.branches || ASKS.test(r.text) || r.next)) {
      const top = Math.min(...levels);
      const heads = items.filter((r) => r.indent === top);
      const below = (r) => { const at = items.indexOf(r) + 1; const end = items.findIndex((x, k) => k >= at && x.indent === top); return items.slice(at, end < 0 ? undefined : end); };
      const full = heads.filter((r) => below(r).length > 1);
      if (full.length > 1 && full.length >= heads.length - 1 && !PROCESS.test(title) && items[0].indent === top) {
        const root = title || (below(items[0]).length ? "" : heads.shift().text);
        for (const r of heads) r.next = below(r).map((x) => x.text);
        for (const r of items) if (!r.next) r.next = [];
        if (title) items.unshift({ ...items[0], text: title });
        if (root) items[0].next = heads.map((r) => r.text);
        return { title: "", items, skipped };
      }
    }
    if (items.length === 1 && !items[0].free) {
      const words = items[0].text.split(/\s+/);
      if (words.length > 2 && words.every((w) => /^[\u3400-\u9fff]{1,6}$/.test(w))) return { title, items: words.map((text) => ({ ...items[0], text })), skipped };
      items[0].alone = true;
    }
  }
  return { title, items: items.length ? items : rows, skipped };
}
return { pickSteps };
})();

const dsgModule59 = (() => {
const { ParseError } = dsgModule49;
const { untab } = dsgModule50;

const TABLE_HEAD = /^(?:步驟|流程|階段|項目|事項|活動|內容|工作|作業|(?:工作|作業|活動|流程|步驟)(?:內容|項目|流程|步驟|名稱|說明)|(?:負責|權責|承辦|經辦|執行|主辦|協辦).*|人員|部門|單位|.{0,2}(?:時間|時限|期限|日期)|天數|工時|說明|備註|注意事項|(?:使用|相關|應附)?(?:表單|文件|附件)|名稱|編號|序號|項次|從|到|起點|終點|來源|目的地?|目標|角色|系統|下一步驟?|後續|條件|判斷|結果|標籤|steps?|tasks?|names?|owner|who|role|team|department|from|to|source|target|next(?: steps?)?|label|condition|when|no\.?|#|id|time|dates?|notes?|description)$/i;
const COLUMN = {
  name: /^(?:步驟|流程|項目|事項|活動|工作|作業|(?:工作|作業|活動|流程|步驟)(?:內容|項目|流程|步驟|名稱)|名稱|從|起點|來源|steps?|tasks?|activit(?:y|ies)|names?|from|source)$/i,
  next: /^(?:下一步驟?|後續|到|終點|目的地?|目標|next(?: steps?)?|to|target)$/i,
  label: /^(?:條件|判斷|結果|標籤|condition|when|label)$/i,
  number: /^(?:編號|序號|項次|no\.?|#|id)$/i,
};
const VERDICT = /^(?:有|沒有|無|是|否|可|不可|可以|不可以|支援|不支援|高|中|低|yes|no|high|low|medium|[✓✔✗✘×○●△▲oxvyn])$/i;

function readTable(text) {
  const source = untab(text);
  const lines = source.replace(/\r\n?/g, "\n").split("\n");
  const piped = lines.filter((l) => /^\s*\|.*\|\s*$/.test(l)).length > 1;
  const rows = [];
  let others = 0;
  lines.forEach((text, i) => {
    if (piped ? !/^\s*\|.*\|\s*$/.test(text) : !/\S.*\t/.test(text)) { if (text.trim()) others++; return; }
    if (piped && /^[\s|:-]+$/.test(text)) return;
    const cells = (piped ? text.trim().slice(1, -1).split("|") : text.split("\t")).map((c) => c.trim());
    rows.push({ line: i + 1, cells });
  });
  if (rows.length < 2 || others > rows.length) return null;
  const known = rows[0].cells.filter((c) => TABLE_HEAD.test(c)).length;
  const verdicts = rows.slice(1).flatMap((r) => r.cells.slice(1)).filter(Boolean);
  if (!known && rows[0].cells.length > 2 && verdicts.filter((c) => VERDICT.test(c)).length * 2 > verdicts.length) throw new ParseError(rows[0].line, "compare");
  const head = piped || known * 2 >= rows[0].cells.length ? rows.shift().cells : [];
  const column = (kind) => head.findIndex((c) => COLUMN[kind].test(c));
  const next = column("next");
  const name = column("name");
  let items;
  if (next >= 0 && name >= 0) {
    const label = column("label") >= 0 ? column("label") : /^(?:從|起點|來源|from|source)$/i.test(head[name]) ? 2 : -1;
    const number = column("number");
    const byNumber = new Map(rows.map(({ cells }) => [cells[number], cells[name]]));
    const names = new Set(byNumber.values());
    rows.forEach(({ cells }) => names.add(cells[name]));
    const known = (c) => byNumber.has(c) || names.has(c);
    items = rows.map(({ line, cells }) => {
      const cell = /^(?:[-–—－/]|無|none|n\/a)?$/i.test(cells[next] || "") ? "" : cells[next];
      const several = cell.split(/\s*[、，,;；/]\s*/);
      return {
        line, text: cells[name] || "", label: cells[label] || "",
        sub: cells.filter((c, i) => c && ![name, next, label, number].includes(i)).join(" · "),
        next: (several.every(known) ? several : [cell]).filter(Boolean).map((c) => byNumber.get(c) || c),
      };
    });
  } else {
    const numbered = rows.every((r) => /^\d*$/.test(r.cells[0])) && rows.some((r) => r.cells[1]);
    const from = numbered ? 1 : 0;
    const width = Math.max(...rows.map((r) => r.cells.length));
    const differs = (k) => rows.every((r) => r.cells[k]) && new Set(rows.map((r) => r.cells[k])).size === rows.length;
    const columns = Array.from({ length: width - from }, (_, k) => k + from);
    const main = name >= from ? name : differs(from) ? from : columns.find(differs) ?? from;
    items = rows.map(({ line, cells }) => {
      const rest = cells.filter((c, k) => c && k >= from && k !== main);
      const text = cells[main] || rest.shift() || "";
      return { line, text, sub: rest.join(" · "), whole: true };
    });
  }
  items = items.filter((r) => r.text);
  return items.length ? { title: "", items, skipped: others } : null;
}
return { readTable };
})();

const dsgModule60 = (() => {
const { readColumn } = dsgModule51;
const { ParseError } = dsgModule49;
const { readFlow } = dsgModule53;
const { parseSequence } = dsgModule54;
const { OTHER_DIAGRAM, extractDiagram, isWholeDiagram, normalizeMarks, oneDash, splitStatements, statementsNameOther } = dsgModule55;
const { stateToFlow } = dsgModule56;
const { parseSteps } = dsgModule57;
const { pickSteps } = dsgModule58;
const { readTable } = dsgModule59;
const { STEP_ARROW, WISH, untab } = dsgModule50;

const MAX_NODES = 80;
const MAX_EDGES = 160;
const kinds = { sequenceDiagram: { parse: parseSequence }, stateDiagram: { toFlow: stateToFlow } };
const MERMAID_ONLY = /^(?:subgraph|class|classDef|style|linkStyle)\s|:::/;
const MERMAID_LIKE = /[[{|]|--[^->\s]|--\s+\S.*--|~~~|^end$/;

/**
 * @param {string} source
 */
function parse(source) {
  try {
    const text = String(source);
    return { ok: true, graph: { ...finish(parseGraph(text)), others: extractDiagram(text).others || 0 } };
  } catch (err) {
    if (err instanceof ParseError) return { ok: false, error: { line: err.line, code: err.code, detail: err.detail } };
    throw err;
  }
}

function parseGraph(raw) {
  let title = "";
  const extracted = extractDiagram(raw);
  let source = extracted.text;
  let lineOffset = extracted.skipped;
  const front = source.match(/^\s*(?:```\w*\s*\n)?---\s*\n([\s\S]*?)\n---\s*\n/);
  if (front) {
    const t = front[1].match(/^\s*title:\s*(.+)$/m);
    if (t) title = t[1].trim().replace(/^(["'])(.*)\1$/, "$2");
    lineOffset += front[0].split("\n").length - 1;
    source = source.slice(front[0].length);
  }

  const alt = {};
  if (isWholeDiagram(source)) {
    const blank = (key) => (m, inline, block) => {
      alt[key] = (inline || block || "").trim().replace(/\s*\n\s*/g, " ");
      return "\n".repeat(m.split("\n").length - 1);
    };
    source = source
      .replace(/^[ \t]*accTitle[ \t]*:(.*)()$/m, blank("title"))
      .replace(/^[ \t]*accDescr[ \t]*(?::(.*)|\{([^}]*)\})$/m, blank("desc"));
  }

  if (/^\s*(?:<\?xml[^>]*>\s*)?(?:<!--[\s\S]*?-->\s*)?<svg\b/i.test(source)) throw new ParseError(1, "picture");
  const table = readTable(source);
  if (table) return { ...parseSteps(table), title };
  if (!isWholeDiagram(source) && !statementsNameOther(source)) {
    const column = readColumn(source);
    if (column) return { ...parseSteps(column), title };
  }

  source = source.replace(/([[({]\s*"`)([^`"]*\n[^`"]*)(`"\s*[\])}].*)/g, (m, open, body, close) => {
    const lines = body.trim().split(/\s*\n\s*/);
    return `${open}${lines.join("<br>")}${close}${"\n".repeat(body.split("\n").length - 1)}`;
  });

  if (!isWholeDiagram(source)) source = untab(source);
  const typed = splitStatements(source).map((s) => ({ ...s, line: s.line + lineOffset }));
  if (!typed.length) throw new ParseError(1, "empty");
  const statements = typed.map((s) => ({ ...s, text: normalizeMarks(oneDash(s.text.replace(/(^|[\s\])}])[\w-]+@(?=[<ox]?(?:--|==|-\.))/g, "$1"))) }));

  const first = statements[0];
  const other = first.text.match(OTHER_DIAGRAM);
  const kind = other && kinds[other[1].replace("-v2", "")];
  if (other && !kind) throw new ParseError(first.line, "unsupported", other[1]);
  if (kind && typed.length < 2) throw new ParseError(first.line, "empty");
  if (kind && kind.parse) {
    const read = kind.parse(typed.slice(1));
    return { ...read, title: title || read.title, alt };
  }
  if (kind) {
    const { statements: flow, ignored, ...rest } = kind.toFlow(typed.slice(1));
    const read = readFlow(flow);
    return { ...read, ...rest, kind: "state", title, alt, auto: true, ignored: ignored + read.ignored };
  }
  const head = first.text.match(/^(?:flowchart(?:-elk)?|graph)\b\s*(TB|TD|BT|LR|RL)?\s*(.*)$/);
  const direction = !head ? null : head[1] === "TB" || !head[1] ? "TD" : head[1];
  if (head) {
    if (head[2]) typed[0] = { ...first, text: (first.text = head[2]) };
    else { statements.shift(); typed.shift(); }
  }
  const linked = statements.some((s) => /--|==|-\.|~~~|^\w[\w-]*\s*[[({]/.test(s.text));
  const mermaid = statements.some((s) => MERMAID_ONLY.test(s.text) || ((head || linked) && MERMAID_LIKE.test(s.text)))
    || ((head || typed.some((s) => /--|==|-\./.test(s.text))) && linked && statements.some((s) => /\s&\s/.test(s.text)));
  if (!mermaid && !head && typed.length === 1 && WISH.test(typed[0].text) && !STEP_ARROW.test(typed[0].text)) throw new ParseError(1, "wish");
  if (!mermaid && (!head || statements.some((s) => !/[-=.]{2,}/.test(s.text) || /[-=.]>\s*[^\s>-]+\s+[^\s<=.-]/.test(s.text)))) {
    if (!typed.length) throw new ParseError(first.line, "empty");
    const stray = head && statements.some((s) => STEP_ARROW.test(s.text)) && typed.find((s, i) => !STEP_ARROW.test(statements[i].text) && /\s/.test(s.text));
    if (stray) throw new ParseError(stray.line, "syntax", stray.text.slice(0, 40));
    const steps = parseSteps(pickSteps(typed), direction);
    return { ...steps, title: title || steps.title };
  }
  try {
    return { title, alt, auto: !direction, direction: direction || "LR", ...readFlow(statements) };
  } catch (err) {
    throw head ? err : blamedOn(err, statements, typed);
  }
}

function blamedOn(err, statements, typed) {
  if (!(err instanceof ParseError) || err.code !== "syntax" || statements.some((s) => MERMAID_ONLY.test(s.text))) return err;
  const at = statements.findIndex((s) => MERMAID_LIKE.test(s.text));
  if (at < 0 || statements[at].line <= err.line) return err;
  const { text, line } = typed[at];
  return new ParseError(line, "syntax", (text.match(/[^\s>-]*[[{|]\S*/)?.[0] ?? text).slice(0, 40));
}

function finish(graph) {
  const { nodes, edges } = graph;
  if (!nodes.length) throw new ParseError(1, "empty");
  if (nodes.length > MAX_NODES) throw new ParseError(1, "toobig", `${nodes.length} / ${MAX_NODES}`);
  if (edges.length > MAX_EDGES) throw new ParseError(1, "toobig", `${edges.length} / ${MAX_EDGES}`);

  if (!graph.kind && !nodes.some((n) => n.explicitRole && n.role === "core") && !nodes.some((n) => n.shape === "diamond")) {
    const degree = new Map(nodes.map((n) => [n, edges.filter((e) => (e.from === n.id && e.fromGroup === undefined) || (e.to === n.id && e.toGroup === undefined)).length]));
    const [top, second] = nodes.filter((n) => !n.explicitRole && /^(?:box|round)$/.test(n.shape)).sort((p, q) => degree.get(q) - degree.get(p));
    if (top && degree.get(top) >= 3 && (!second || degree.get(top) > degree.get(second))) top.role = "core";
  }

  return graph;
}
return { parse };
})();

const dsgModule61 = (() => {
const { fit, layout } = dsgModule48;
const { PAPERS } = dsgModule35;
const { parse } = dsgModule60;

const MOST_FOCUS = 300;
/**
 * @param {unknown} focus
 * @returns {string | string[] | undefined}
 */
function readFocus(focus) {
  if (typeof focus === "string") return focus.slice(0, 200);
  if (!Array.isArray(focus)) return undefined;
  const ids = [...new Set(focus.filter((id) => typeof id === "string").map((id) => id.slice(0, 200)))].slice(0, MOST_FOCUS);
  return focusOf(ids);
}
/** @param {string | string[] | undefined} focus */
const focusList = (focus) => (focus === undefined ? [] : [focus].flat().filter(Boolean));
/** @param {string[]} ids */
const focusOf = (ids) => (ids.length === 1 ? ids[0] : ids.length ? ids : "");

function applyFocus(graph, focus) {
  const ids = focusList(focus);
  if (focus === undefined || (ids.length && !graph.nodes.some((n) => ids.includes(n.id)))) return;
  for (const n of graph.nodes) {
    if (ids.includes(n.id)) n.role = "core";
    else if (n.role === "core") n.role = "service";
  }
}

/**
 * @param {string} source
 * @param {import("./types.d.ts").PlanOptions} [options]
 * @returns {import("./types.d.ts").Planned}
 */
function planOf(source, { focus, dir, prefer, page = 640, paper, decorations, looks } = {}) {
  const res = parse(source);
  if (!res.ok) return res;
  const { graph } = res;
  applyFocus(graph, focus);
  const chosen = { ...(decorations && { decorations }), ...(looks && { looks }) };
  const named = (made) => (looks ? made : { ...made, clusters: made.clusters.map(({ id, ...c }) => c) });
  if (paper && Object.hasOwn(PAPERS, paper)) {
    const { ratio, least } = PAPERS[paper];
    if (graph.auto && dir) graph.direction = dir;
    const plan = fit(graph, { ratio, least, top: 56, directions: graph.auto && !dir ? ["LR", "TD"] : [graph.direction] });
    graph.direction = plan.direction || graph.direction;
    return { ok: true, graph, plan: { ...named(plan), page: least, ratio, alt: graph.alt, ...chosen } };
  }
  if (graph.auto) graph.direction = dir || prefer || graph.direction;
  let plan = layout(graph);
  if (graph.auto && !dir && graph.direction === "LR" && plan.width > 1500) {
    graph.direction = "TD";
    plan = layout(graph);
  }
  return { ok: true, graph, plan: { ...named(plan), page, alt: graph.alt, ...chosen } };
}

function planExample(text) {
  const { graph } = parse(text);
  graph.direction = "TD";
  graph.nodes[graph.nodes.length - 1].role = "core";
  const made = layout(graph);
  return { plan: { ...made, clusters: made.clusters.map(({ id, ...c }) => c), page: 440, alt: graph.alt }, title: graph.title, ratio: 1120 / 860 };
}

/**
 * @param {any} example
 * @param {any} named
 * @param {Record<string, string> | undefined} decorations
 */
function decorateExample(example, named, decorations) {
  if (!decorations) return example;
  const ids = named.plan.nodes.map(({ id }) => id);
  const at = (id) => example.plan.nodes[ids.indexOf(id)].id;
  return { ...example, plan: { ...example.plan, decorations: Object.fromEntries(Object.entries(decorations).map(([id, kind]) => [at(id), kind])) } };
}
return { MOST_FOCUS, readFocus, focusList, focusOf, planOf, planExample, decorateExample };
})();

const dsgModule62 = (() => {
const { readDecorations } = dsgModule23;
const { readLooks } = dsgModule20;
const { PAPERS } = dsgModule35;
const { readFocus } = dsgModule61;
const { REPO, SITE } = dsgModule3;
const { OPTIONAL_FIELDS, sanitizeRecipe } = dsgModule19;

/** @type {import("./types.d.ts").Shared["diagram"][]} */
const DIAGRAMS = ["architecture", "flowchart", "sequence", "mine"];
const MAX_SOURCE = 20000;
const GITHUB_HANDLE = /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i;

const LINK_KEYS = [
  "wallTexture", "wallColor", "wallIntensity", "lightMode", "lightColor", "lightOpacity", "shadowMode", "shadowStrength",
  "glassType", "glassColor", "glassOpacity", "glassBorderColor", "glassHardware", "nodeStyle", "nodeSurface", "nodeSecondary",
  "nodeHeroFill", "nodeRadius", "trimColor", "inkColor", "mutedColor", "accentColor", "linkColor", "strokeWeight",
  "titleFont", "eyebrowTag", "headerBar", "frame", "lineStyle", "focusMark", "endMarks", "glassEdge", "nodeFill",
  "heroFace", "boxFace", "nodeGlassOpacity", "zoneFace", "zoneRadius",
];
function valuesOf(recipe) {
  const isSent = (key) => !OPTIONAL_FIELDS.includes(key) || typeof recipe[key] === "number" || (recipe[key] || "none") !== "none";
  return LINK_KEYS.filter((_, i) => LINK_KEYS.slice(i).some(isSent)).map((key) => (isSent(key) ? recipe[key] : null));
}

function toBase64Url(text) {
  let bin = "";
  for (const b of new TextEncoder().encode(text)) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(code) {
  const bin = atob(code.replace(/-/g, "+").replace(/_/g, "/"));
  return new TextDecoder("utf-8", { fatal: true }).decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
}

/**
 * @param {import("./types.d.ts").Shared} shared
 * @returns {string}
 */
function encodeRecipe({ name, diagram, recipe, mine }) {
  /** @type {any[]} */
  const data = [1, name || "", DIAGRAMS.indexOf(diagram), valuesOf(recipe)];
  if (diagram === "mine" && mine && mine.source.trim()) {
    const { paper, decorations } = mine;
    const looks = mine.looks && Object.keys(mine.looks).length ? mine.looks : undefined;
    data.push(mine.source, mine.title, mine.focus === undefined ? null : mine.focus, mine.dir || "", ...(paper || decorations || looks ? [paper || ""] : []), ...(decorations || looks ? [decorations || null] : []), ...(looks ? [looks] : []));
  }
  return toBase64Url(JSON.stringify(data));
}

const IS_SHARED = /^#(?:r|draw)\//;
const drawUrl = (base, styleId, source) => `${base}#draw/${styleId}/${encodeURIComponent(source)}`;
const decodeRuns = (text) => text.replace(/(?:%[\da-f]{2})+/gi, (run) =>
  new TextDecoder().decode(Uint8Array.from(run.match(/[\da-f]{2}/gi), (byte) => parseInt(byte, 16))).replace(/\ufffd/g, ""));

const LABEL_OR_BREAK = /"[^"]*"|\[[^[\]]*\]|\([^()]*\)|\{(?!\s*\\n)[^{}]*\}|(?<=[-=.][>xo])\|[^|]*\||\\n/g;
const readBreaks = (text) => text.replace(LABEL_OR_BREAK, (part) => (part === "\\n" || /[-=.]>|--/.test(part) ? part.replace(/\\n/g, "\n") : part));

function readDrawText(text) {
  let s;
  try { s = decodeURIComponent(text); } catch { s = decodeRuns(/%[\da-f]{2}/i.test(text) ? text.replace(/%[\da-f]?$/i, "") : text); }
  if (!/\s/.test(s) && /%(?:20|0a|3e|e[3-9]%)/i.test(s)) s = decodeRuns(s);
  if (!/ /.test(s) && /\+[-=.]*>|>\+|(?:^|\n)(?:flowchart|graph|title:)\+/.test(s)) s = s.replace(/\+/g, " ");
  if (!/\n/.test(s)) s = readBreaks(s);
  if (/[-=.]>/.test(s)) return s.slice(0, MAX_SOURCE);
  return s.replace(/&(gt|lt|amp|quot);/g, (m, name) => ({ gt: ">", lt: "<", amp: "&", quot: '"' })[name]).slice(0, MAX_SOURCE);
}

function decodeDraw(hash) {
  const [, first, text] = hash.match(/^#draw\/([^/]*)(?:\/([\s\S]*))?$/) || [, ""];
  const head = readDrawText(first).trim();
  if (/\n|[-=]>|→/.test(head)) return { styleId: "", source: readDrawText(hash.slice(6)) };
  const [styleId, page = ""] = head.split("@");
  const paper = page.toLowerCase().replace(/x/, ":");
  return { styleId, source: readDrawText(text || ""), ...(Object.hasOwn(PAPERS, paper) && { paper }) };
}

/**
 * @param {string} code
 * @param {import("./types.d.ts").Recipe} base
 * @returns {import("./types.d.ts").Shared | null}
 */
function decodeRecipe(code, base) {
  try {
    const [version, name, diagram, values, source, title, focus, dir, paper, chosen, looked] = JSON.parse(fromBase64Url(code));
    if (version !== 1 || !Array.isArray(values)) return null;
    const raw = {};
    LINK_KEYS.forEach((k, i) => { if (values[i] !== undefined && values[i] !== null) raw[k] = values[i]; });
    const { recipe, invalid } = sanitizeRecipe(raw, base);
    if (invalid.length) return null;
    const hasMine = typeof source === "string";
    const decorations = readDecorations(chosen);
    const looks = readLooks(looked);
    return {
      name: String(name || "").slice(0, 60),
      diagram: DIAGRAMS[diagram] || "architecture",
      recipe,
      mine: hasMine ? { source: source.slice(0, MAX_SOURCE), title: String(title || "").slice(0, 120), ...(readFocus(focus) !== undefined && { focus: readFocus(focus) }), ...(/^(?:LR|TD)$/.test(dir) && { dir }), ...(Object.hasOwn(PAPERS, paper) && { paper }), ...(decorations && { decorations }), ...(looks && Object.keys(looks).length && { looks }) } : null,
    };
  } catch { return null; }
}

const ownStyleUrl = (name, recipe, sample = "") => `${SITE}#r/${encodeRecipe({ name, diagram: "mine", recipe, mine: { source: sample, title: "" } })}`;

function submissionUrl({ name, inspiration, author, recipe, sample = "" }) {
  const entry = { name, inspiration, ...(author && { author }), recipe };
  const q = new URLSearchParams({
    template: "submit-style.yml",
    title: `[Style] ${name}`,
    style: name,
    inspiration,
    ...(author && { author }),
    preview: ownStyleUrl(name, recipe, sample),
    recipe: JSON.stringify(entry, null, 1),
  });
  return `${REPO}/issues/new?${q}`;
}
return { MAX_SOURCE, GITHUB_HANDLE, LINK_KEYS, encodeRecipe, IS_SHARED, drawUrl, decodeDraw, decodeRecipe, ownStyleUrl, submissionUrl };
})();

const dsgModule63 = (() => {
const { existsSync, mkdirSync, readFileSync, writeFileSync } = node_fs;
const { basename, dirname } = node_path;
const { renderUserDiagram } = dsgModule29;
const { idPrefix, standaloneSVG } = dsgModule34;
const { MAX_SOURCE, encodeRecipe } = dsgModule62;
const { isWholeDiagram } = dsgModule55;
const { planOf } = dsgModule61;
const { SITE } = dsgModule3;
const { explain, say } = dsgModule2;

function draw(source, name, style, { mermaid, page }) {
  const res = planOf(source, { paper: page });
  if (!res.ok) return { error: { line: res.error.line, code: res.error.code, message: explain(res.error) } };
  if (mermaid && !isWholeDiagram(source)) {
    return { error: { line: 1, code: "noheader", message: say("沒有 flowchart 開頭。純文字步驟請存成 .txt", "does not start with flowchart. Save plain steps as .txt") } };
  }
  const { graph, plan } = res;
  const title = graph.title || "";
  const { text, w, h } = standaloneSVG(renderUserDiagram(style.recipe, idPrefix(name, style.recipe), { plan, title }));
  return { svg: text, title, boxes: graph.nodes.length, links: graph.edges.length, width: w, height: h, ignoredLines: graph.ignored || 0, skippedLines: graph.skipped || 0 };
}

function editLink(source, style, page) {
  if (source.length > MAX_SOURCE) return null;
  return `${SITE}#r/${encodeRecipe({ name: style.name, diagram: "mine", recipe: style.recipe, mine: { source, title: "", paper: page } })}`;
}

function drawFile({ file, target, source, line, lenient, mermaid, style }, { page, link, check }) {
  const { svg, error, ...facts } = draw(source, basename(target, ".svg"), style, { mermaid, page });
  if (error) {
    if (error.line) error.line += line;
    return { source: file, status: lenient && error.code === "unsupported" ? "skipped" : "error", error };
  }
  const result = { source: file, output: target, status: "", ...facts, ...(link && { edit: editLink(source, style, page) }) };
  const old = existsSync(target) ? readFileSync(target, "utf8").replace(/\r\n/g, "\n") : null;
  if (old !== null && !old.includes('id="dsg-')) {
    const message = say(`${target} 已存在，而且不是這個工具產生的。請先移走，或用 --out 換個資料夾`, `${target} exists and was not made by this tool. Move it away first, or use --out`);
    return { ...result, status: "error", error: { line: 0, code: "exists", message } };
  }
  if (old === svg) return { ...result, status: "unchanged" };
  if (check) return { ...result, status: "stale" };
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, svg);
  return { ...result, status: "written" };
}
return { draw, editLink, drawFile };
})();

const dsgModule64 = (() => {
const { readFileSync, writeFileSync } = node_fs;
const { basename, dirname, relative } = node_path;
const { SITE } = dsgModule3;
const { editLink } = dsgModule63;

function embedHTML(light, dark) {
  const address = (path) => encodeURI(relative(dirname(light.source), path).replace(/\\/g, "/")).replace(/[#?]/g, encodeURIComponent);
  const title = light.title || basename(light.output, ".svg");
  if (!dark) return `![${title}](${address(light.output)})`;
  const alt = title.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
  return `<picture>\n  <source media="(prefers-color-scheme: dark)" srcset="${address(dark.output)}">\n  <img alt="${alt}" src="${address(light.output)}">\n</picture>`;
}

const LONGEST_LINK = 8000;
function readerLink({ source, style }, page) {
  const link = style.id ? `${SITE}#draw/${style.id}${page ? `@${page}` : ""}/${encodeURIComponent(source.trim())}` : editLink(source, style, page);
  return link && link.length < LONGEST_LINK ? link.replace(/\(/g, "%28").replace(/\)/g, "%29") : "";
}

function blockFor({ job, light, dark }, page) {
  const link = readerLink(job, page);
  const picture = embedHTML(light, dark);
  const linked = dark ? `<a href="${link}">\n${picture}\n</a>` : `[${picture}](${link})`;
  return [
    `<!-- diagram ${job.name} -->`,
    link ? linked : picture,
    "", "<details>", `<summary>${/[\u4e00-\u9fff]/.test(job.source) ? "圖的文字" : "Diagram source"}</summary>`, "",
    job.fence.replace(/\r\n/g, "\n").replace(new RegExp(`^${job.indent}`, "gm"), ""),
    "", "</details>", "<!-- /diagram -->",
  ].join("\n").replace(/^(?=.)/gm, job.indent);
}

function withPictures(text, parts, page) {
  let out = "";
  let from = 0;
  for (const part of parts) {
    const block = blockFor(part, page);
    out += (part.job.from < from ? "\n\n" : text.slice(from, part.job.from)) + (text.includes("\r\n") ? block.replace(/\n/g, "\r\n") : block);
    from = part.job.to;
  }
  return out + text.slice(from);
}

function updateDocument(file, parts, { page, check }) {
  const text = readFileSync(file, "utf8");
  const mark = text.startsWith("\ufeff") ? "\ufeff" : "";
  const next = mark + withPictures(text.slice(mark.length), parts, page);
  const status = next === text ? "unchanged" : check ? "stale" : "written";
  if (status === "written") writeFileSync(file, next);
  return { source: file, output: file, status, pictures: parts.length };
}
return { embedHTML, updateDocument };
})();

const dsgModule65 = (() => {
/**
 * @template T
 * @param {T[]} all
 * @param {(item: T) => string} kindOf
 * @param {string[]} kinds
 * @param {string[]} [mix]
 * @returns {T[]}
 */
function inTurn(all, kindOf, kinds, mix = []) {
  const turns = [...mix, ...kinds.filter((kind) => !mix.includes(kind))];
  const left = new Map(turns.map((kind) => [kind, all.filter((item) => kindOf(item) === kind)]));
  const mixed = all.filter((item) => !left.has(kindOf(item)));
  while (mixed.length < all.length) for (const kind of turns) mixed.push(...left.get(kind).splice(0, 1));
  return mixed;
}

/**
 * @template {{ id: string }} T
 * @param {T[]} all
 * @param {number} count
 * @param {string[]} [wanted]
 * @returns {T[]}
 */
function choose(all, count, wanted = []) {
  const found = new Set(wanted.flatMap((id) => all.filter((item) => item.id === id)));
  return [...new Set([...found, ...all])].slice(0, Math.max(count, found.size));
}
return { inTurn, choose };
})();

const dsgModule66 = (() => {
const { readFileSync } = node_fs;
const { choose, inTurn } = dsgModule65;
const { isDarkHex } = dsgModule6;
const { decodeRecipe } = dsgModule62;
const { sanitizeRecipe, withMainColor } = dsgModule19;
const { config, readJson, submitted } = dsgModule1;
const { LANG, say, wrong } = dsgModule2;

const { categories, styles } = readJson("gallery.json");
const drawable = styles.map((id) => ({ id, ...readJson(`styles/${id}/style.json`) })).filter((style) => style.recipe);
const inMix = inTurn(drawable, (style) => style.category, categories.map(({ id }) => id), config.gallery?.mix);
const DEFAULT_STYLE = choose(inMix, 1, [config.defaultStyle])[0].id;

const builtIn = drawable.map(({ id, mode, name, recipe }) => ({ id, mode, name: name[LANG], label: name[LANG], recipe }));
const community = submitted().map(({ id, name, author, recipe }) => ({
  id, mode: isDarkHex(recipe.wallColor) ? "dark" : "light", name, label: author ? `${name} (@${author})` : name, recipe: sanitizeRecipe(recipe, { frame: "none" }).recipe,
}));
const all = [...builtIn, ...community];

const listStyles = () => all.map(({ id, mode, label }) => ({ id, mode, name: label }));

function fromFile(path, base) {
  let raw;
  try { raw = JSON.parse(readFileSync(path, "utf8")); } catch (err) { wrong(`讀不了 ${path}：${err.message}`, `Cannot read ${path}: ${err.message}`); }
  const given = (raw && raw.recipe) || raw;
  if (!given || !given.wallColor || !given.inkColor) wrong(`${path} 不是風格配方`, `${path} is not a style recipe`);
  const { recipe, invalid } = sanitizeRecipe(given, base);
  if (invalid.length) wrong(`${path} 有無效的欄位：${invalid.join("、")}`, `${path} has invalid fields: ${invalid.join(", ")}`);
  return { name: String(raw.name || ""), recipe };
}

function readStyle(value) {
  const base = readJson("base-recipe.json");
  const link = value.match(/#r\/([\w-]+)/);
  if (link) {
    const shared = decodeRecipe(link[1], base);
    if (!shared) wrong("這個分享連結讀不出來，可能沒有複製完整", "This share link cannot be read; it may be incomplete");
    return { name: shared.name, recipe: shared.recipe };
  }
  if (/\.json$/i.test(value)) return fromFile(value, base);
  const known = all.find((style) => style.id === value);
  if (known) return { id: known.id, name: known.name, recipe: known.recipe };
  const near = all.map((style) => style.id).filter((id) => value && (id.includes(value) || value.includes(id)));
  return wrong(
    `沒有「${value}」這套風格。${near.length ? `是不是 ${near.join("、")}？` : ""}用 --list 看全部`,
    `There is no style "${value}". ${near.length ? `Did you mean ${near.join(", ")}? ` : ""}Use --list to see them all`,
  );
}

function recolour({ name, recipe }, color) {
  const hex = `#${color.replace("#", "").toLowerCase()}`;
  const recoloured = withMainColor(recipe, hex);
  const used = recoloured.accentColor.toLowerCase();
  if (used !== hex) console.error(say(`注意：${hex} 在 ${name || "這套風格"} 的底色上看不清楚，改用 ${used}`, `Note: ${hex} is hard to see on the background of ${name || "this style"}, so ${used} is used`));
  return { name, recipe: recoloured };
}
return { DEFAULT_STYLE, listStyles, readStyle, recolour };
})();

const dsgModule67 = (() => {
const { PAPERS } = dsgModule35;
const { COMMAND } = dsgModule3;
const { say } = dsgModule2;
const { DEFAULT_STYLE } = dsgModule66;

const HELP = say(`用法：${COMMAND} <檔案或資料夾…> [選項]

  把 Mermaid 流程圖、時序圖、狀態圖（.mmd、.mermaid）或純文字步驟（.txt）畫成 SVG，放在原始檔旁邊。
  指定 .md 檔時，裡面每一段 \`\`\`mermaid 各畫成一張：README.md 會產生 README-1.svg、README-2.svg。
  資料夾會連同子資料夾一起找 .mmd 和 .mermaid。用 - 代表從標準輸入讀取，SVG 會寫到標準輸出。

  -s, --style <風格>   風格代號（預設 ${DEFAULT_STYLE}）、網站複製出來的配方檔 .json，或網站的分享連結
  -d, --dark <風格>    另外用這套深色風格畫一份 <檔名>-dark.svg，並列出隨讀者明暗模式切換的 HTML
  -c, --color <色碼>   換成你的主色，例如 00857c
  -p, --page <版面>    排成一頁的形狀，太長會自動折成幾欄：${Object.keys(PAPERS).join("、")}
  -o, --out <資料夾>   SVG 改放到這個資料夾
      --link           一併列出可在網站上手動調整的連結（圖的內容就在連結裡）
      --write          只用在 .md：把每段 \`\`\`mermaid 換成畫好的圖，原始碼收在圖的下面，點圖可以打開來改。
                       之後改了原始碼，再執行一次就會更新，圖的檔名不會變
      --check          不寫檔，只檢查 SVG 是不是最新的（加上 --write 時也檢查 .md）
      --json           用 JSON 回報結果
      --list           列出所有風格
  -h, --help           顯示這份說明

  結束代碼：0 成功，1 有圖畫不出來或不是最新，2 指令寫錯`, `Usage: ${COMMAND} <files or folders...> [options]

  Draws Mermaid flowcharts, sequence and state diagrams (.mmd, .mermaid) and plain steps (.txt) as SVG
  files next to their sources. In a .md file named directly, every \`\`\`mermaid block becomes a picture:
  README.md gives README-1.svg, README-2.svg and so on. Folders are searched for .mmd and .mermaid
  files, subfolders included. Use - to read from standard input and write the SVG to standard output.

  -s, --style <style>  a style id (default ${DEFAULT_STYLE}), a recipe .json copied from the site, or a share link
  -d, --dark <style>   also draw <name>-dark.svg in this style, and print the HTML that shows
                       each reader the one for their light or dark mode
  -c, --color <hex>    your main colour, such as 00857c
  -p, --page <shape>   fill a page of this shape, folding long diagrams into columns:
                       ${Object.keys(PAPERS).join(", ")}
  -o, --out <folder>   put the SVG files in this folder instead
      --link           also print links for changing each diagram by hand (the link contains the diagram)
      --write          for .md files: put each picture where its \`\`\`mermaid block is and fold the source away
                       under it. The picture links to a copy the reader can change. Run it again after
                       changing a source; file names stay the same
      --check          write nothing, only check that the SVG files are up to date (with --write, the .md too)
      --json           report as JSON
      --list           list all styles
  -h, --help           show this text

  Exit code: 0 done, 1 a diagram failed or is out of date, 2 wrong usage`);
return { HELP };
})();

const dsgModule68 = (() => {
const { parseArgs } = node_util;
const { PAPERS } = dsgModule35;
const { UsageError, wrong } = dsgModule2;
const { DEFAULT_STYLE } = dsgModule66;

/** @type {import("node:util").ParseArgsConfig["options"]} */
const OPTIONS = {
  style: { type: "string", short: "s", default: DEFAULT_STYLE },
  dark: { type: "string", short: "d" },
  color: { type: "string", short: "c" },
  page: { type: "string", short: "p" },
  out: { type: "string", short: "o" },
  link: { type: "boolean" },
  write: { type: "boolean" },
  check: { type: "boolean" },
  json: { type: "boolean" },
  list: { type: "boolean" },
  help: { type: "boolean", short: "h" },
};

function readOptions(args) {
  try {
    const { values: options, positionals: inputs } = parseArgs({ args, allowPositionals: true, options: OPTIONS });
    return { options, inputs };
  } catch (err) { throw new UsageError(err.message); }
}

function checkPage(page) {
  const shapes = Object.keys(PAPERS);
  if (page !== undefined && !shapes.includes(page)) wrong(`沒有「${page}」這種版面，可以用 ${shapes.join("、")}`, `There is no page shape "${page}". Use ${shapes.join(", ")}`);
}

function checkColor(color) {
  if (!/^#?[\da-f]{6}$/i.test(color)) wrong(`色碼要像 00857c 這樣的六位數，收到的是「${color}」`, `A colour is six digits such as 00857c, not "${color}"`);
}
return { readOptions, checkPage, checkColor };
})();

const dsgModule69 = (() => {
const { say } = dsgModule2;

const TOO_LARGE = say("圖太大，連結放不下", "too large for a link");
const STATES = { written: "", unchanged: say("（沒有變動）", " (unchanged)"), stale: say("（不是最新）", " (out of date)") };

function report(r) {
  const at = r.error && r.error.line ? `${r.source}:${r.error.line}` : r.source;
  if (r.status === "error") return console.error(`✗ ${at}: ${r.error.message}`);
  if (r.status === "skipped") return console.log(`– ${at}: ${say("略過，", "skipped, ")}${r.error.message}`);
  const head = `${r.status === "stale" ? "✗" : "✓"} ${r.output}${STATES[r.status]}  `;
  if (r.pictures !== undefined) return console.log(head + say(`${r.pictures} 張圖`, `${r.pictures} pictures`));
  console.log(`${head}${say(`${r.boxes} 個節點、${r.links} 條線`, `${r.boxes} nodes, ${r.links} links`)}, ${r.width}×${r.height}`);
  if (r.ignoredLines) console.log(say(`    略過 ${r.ignoredLines} 行樣式設定，外觀由風格決定`, `    styling lines ignored: ${r.ignoredLines} (the style decides the look)`));
  if (r.skippedLines) console.log(say(`    略過 ${r.skippedLines} 行不像步驟的文字`, `    lines left out because they are not steps: ${r.skippedLines}`));
  if (r.edit) console.log(`    ${r.edit}`);
  if (r.edit === null) console.log(`    ${TOO_LARGE}`);
  if (r.embed) console.log(r.embed.replace(/^/gm, "    "));
}
return { TOO_LARGE, report };
})();

const dsgModule70 = (() => {
const { existsSync, readFileSync, readdirSync, statSync } = node_fs;
const { basename, extname, join, relative } = node_path;
const { planOf } = dsgModule61;
const { wrong } = dsgModule2;

const MERMAID = /\.(?:mmd|mermaid)$/i;
const MARKDOWN = /\.(?:md|markdown)$/i;
const isMarkdown = (path) => MARKDOWN.test(path);

function fencesIn(text) {
  const found = [];
  let open = null;
  let at = 0;
  for (const line of text.split(/(?<=\n)/)) {
    const [, indent, marks, info] = line.match(/^([ \t]*)(`{3,}|~{3,})[ \t]*(.*?)\s*$/) ?? [];
    const closes = open && marks && !info && marks.startsWith(open.marks);
    if (closes) found.push({ ...open, end: at, to: at + line.replace(/\r?\n$/, "").length });
    if (closes) open = null;
    else if (!open && marks && !(marks.startsWith("`") && info.includes("`"))) open = { indent, marks, info, from: at, start: at + line.length };
    at += line.length;
  }
  return found;
}

function mermaidBlocks(text) {
  const written = [...text.matchAll(/^[ \t]*<!-- diagram ([^\s>]+) -->\r?\n[\s\S]*?^[ \t]*<!-- \/diagram -->/gm)].map((m) => ({ name: m[1], from: m.index, to: m.index + m[0].length }));
  return fencesIn(text).filter(({ info }) => /^mermaid\b/.test(info)).map(({ indent, from, start, end, to }) => ({
    source: text.slice(start, end).replace(new RegExp(`^${indent}`, "gm"), ""),
    line: text.slice(0, from).split("\n").length,
    fence: text.slice(from, to),
    indent,
    ...(written.find((w) => from > w.from && from < w.to) || { name: "", from, to }),
  }));
}

function nameBlocks(blocks, usesTitles) {
  const taken = new Set();
  for (const b of blocks) {
    if (taken.has(b.name)) b.name = "";
    if (b.name) taken.add(b.name);
  }
  blocks.forEach((b, i) => {
    if (b.name) return;
    const res = usesTitles && planOf(b.source);
    const title = ((res && res.ok && res.graph.title) || "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-+|-+$/g, "").slice(0, 40);
    let name = title || String(i + 1);
    for (let k = 2; taken.has(name); k++) name = title ? `${title}-${k}` : String(i + k);
    taken.add(name);
    b.name = name;
  });
}

function findSources(folder) {
  return readdirSync(folder, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1)).flatMap((entry) => {
    const path = join(folder, entry.name);
    if (entry.isDirectory()) return /^\.|^node_modules$/.test(entry.name) ? [] : findSources(path);
    return MERMAID.test(entry.name) ? [path] : [];
  });
}

function sourcesIn(file, target, { folder, write }) {
  const text = readFileSync(file, "utf8").replace(/^\ufeff/, "");
  if (!isMarkdown(file)) return [{ file, target, source: text, line: 0, lenient: folder, mermaid: MERMAID.test(file) }];
  const blocks = mermaidBlocks(text);
  if (!blocks.length) wrong(`${file} 裡沒有 \`\`\`mermaid 區塊`, `There are no \`\`\`mermaid blocks in ${file}`);
  nameBlocks(blocks, write);
  return blocks.map((b) => ({ file, target: `${target}-${b.name}`, ...b, lenient: true, mermaid: true, embed: true }));
}

function collect(inputs, { out, write }) {
  const found = [];
  const seen = new Set();
  for (const input of inputs) {
    if (!existsSync(input)) wrong(`找不到 ${input}`, `${input} does not exist`);
    const folder = statSync(input).isDirectory();
    const files = folder ? findSources(input) : [input];
    if (!files.length) wrong(`${input} 裡沒有 .mmd 或 .mermaid 檔`, `There are no .mmd or .mermaid files in ${input}`);
    for (const file of files) {
      if (/\.svg$/i.test(file)) wrong(`${file} 已經是圖了，請指定原始檔`, `${file} is a picture already; name its source`);
      const path = out === undefined ? file : join(out, folder ? relative(input, file) : basename(file));
      const target = path.slice(0, path.length - extname(path).length);
      const key = JSON.stringify([file, target]);
      if (!seen.has(key)) found.push(...sourcesIn(file, target, { folder, write }));
      seen.add(key);
    }
  }
  return found;
}

function refuseSharedTargets(jobs) {
  for (const job of jobs) {
    const twin = jobs.find((other) => other !== job && other.target === job.target);
    if (twin) wrong(`${job.file} 和 ${twin.file} 會寫到同一個檔案 ${job.target}`, `${job.file} and ${twin.file} would both be written to ${job.target}`);
  }
}
return { isMarkdown, collect, refuseSharedTargets };
})();

const dsgModule71 = (() => {
const { readFileSync } = node_fs;
const { embedHTML, updateDocument } = dsgModule64;
const { HELP } = dsgModule67;
const { UsageError, say, wrong } = dsgModule2;
const { checkColor, checkPage, readOptions } = dsgModule68;
const { draw, drawFile, editLink } = dsgModule63;
const { TOO_LARGE, report } = dsgModule69;
const { collect, isMarkdown, refuseSharedTargets } = dsgModule70;
const { listStyles, readStyle, recolour } = dsgModule66;

const asJson = (value) => console.log(JSON.stringify(value, null, 2));

function readStyles({ style, dark, color }) {
  const styles = [style, dark].filter((asked) => asked !== undefined).map(readStyle);
  if (color === undefined) return styles;
  checkColor(color);
  return styles.map((own) => recolour(own, color));
}

function drawInput(style, { page, link, json }) {
  const source = readFileSync(0, "utf8");
  const { svg, error, ...facts } = draw(source, "stdin", style, { mermaid: false, page });
  if (error) {
    if (json) asJson({ ok: false, error });
    else report({ source: "-", status: "error", error });
    return false;
  }
  const edit = link && editLink(source, style, page);
  if (json) asJson({ ok: true, ...facts, ...(link && { edit }), svg });
  else {
    process.stdout.write(svg);
    if (link) console.error(edit || TOO_LARGE);
  }
  return true;
}

function drawEach(job, [style, darkStyle], options) {
  const light = drawFile({ ...job, style, target: `${job.target}.svg` }, options);
  const dark = darkStyle ? drawFile({ ...job, style: darkStyle, target: `${job.target}-dark.svg` }, options) : null;
  return { job: { ...job, style }, light, dark };
}

const isDrawn = ({ light, dark }) => [light, dark].every((r) => !r || (r.output && r.status !== "error"));

function showEmbed({ job, light, dark }, { check, write }) {
  if (check || !isDrawn({ light, dark }) || !(job.embed || dark) || (write && job.embed)) return;
  (dark || light).embed = embedHTML(light, dark);
}

function drawFiles(inputs, styles, options) {
  if (options.write && !inputs.some(isMarkdown)) wrong("--write 只能用在 .md 檔", "--write needs a .md file");
  const jobs = collect(inputs, options);
  refuseSharedTargets(jobs.flatMap((job) => (styles.length > 1 ? ["", "-dark"] : [""]).map((end) => ({ file: job.file, target: `${job.target}${end}.svg` }))));
  const drawn = jobs.map((job) => drawEach(job, styles, options));
  for (const one of drawn) showEmbed(one, options);
  const results = drawn.flatMap(({ light, dark }) => (dark && dark.output ? [light, dark] : [light]));
  if (options.write) {
    const inDocuments = drawn.filter(({ job }) => job.embed);
    for (const file of new Set(inDocuments.map(({ job }) => job.file))) {
      results.push(updateDocument(file, inDocuments.filter((one) => one.job.file === file && isDrawn(one)), options));
    }
  }
  const stale = results.some((r) => r.status === "stale");
  const ok = !stale && !results.some((r) => r.status === "error");
  if (options.json) asJson({ ok, results });
  else {
    results.forEach(report);
    if (stale) console.log(say("拿掉 --check 再執行一次就會更新", "Run the same command without --check to update them"));
  }
  return ok;
}

/**
 * @param {string[]} args
 * @returns {boolean}
 */
function run(args) {
  const { options, inputs } = readOptions(args);
  if (options.help) {
    console.log(HELP);
    return true;
  }
  if (options.list) {
    if (options.json) asJson(listStyles());
    else for (const { id, mode, name } of listStyles()) console.log(`${id.padEnd(18)}${mode.padEnd(7)}${name}`);
    return true;
  }
  if (!inputs.length) throw new UsageError(HELP);
  checkPage(options.page);
  const styles = readStyles(options);
  if (!inputs.includes("-")) return drawFiles(inputs, styles, options);
  if (inputs.length > 1 || options.out !== undefined || options.check || options.write || styles.length > 1) {
    wrong("- 只能單獨使用，不能搭配其他檔案、--out、--dark、--write 或 --check", "- cannot be combined with other files, --out, --dark, --write or --check");
  }
  return drawInput(styles[0], options);
}
return { run };
})();

const dsgModule72 = (() => {
const { UsageError } = dsgModule2;
const { run } = dsgModule71;

try {
  if (!run(process.argv.slice(2))) process.exitCode = 1;
} catch (err) {
  if (!(err instanceof UsageError)) throw err;
  console.error(err.message);
  process.exitCode = 2;
}
})();
