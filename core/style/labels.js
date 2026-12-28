export const LABELS = {
  wallTexture: { none: "素面純紙", pcone: "P-cone 模板清水模（192×120 分割縫＋六孔拉桿孔）", cedar: "水平杉板紋板模清水模", grid: "40px 工程製圖格線", dots: "20px 點陣工作紙", washi: "纖維紋理和紙", crt: "CRT 示波器刻度格線與掃描線",
    "skyline-london": "倫敦天際線（底邊整排剪影，高 120px：碎片大廈、倫敦塔橋、大笨鐘、倫敦眼、聖保羅大教堂）",
    "skyline-new-york": "紐約天際線（底邊整排剪影，高 120px：自由女神、布魯克林大橋、帝國大廈、克萊斯勒大樓、計程車）",
    "skyline-tokyo": "東京天際線（底邊整排剪影，高 120px：富士山、晴空塔、東京鐵塔、五重塔、鳥居、新幹線）",
    "skyline-paris": "巴黎天際線（底邊整排剪影，高 120px：凱旋門、聖心堂、艾菲爾鐵塔、羅浮宮金字塔、聖母院、紅磨坊）",
    "skyline-singapore": "新加坡天際線（底邊整排剪影，高 120px：摩天觀景輪、擎天樹、金沙酒店、藝術科學館、魚尾獅、彩色店屋）",
    "skyline-shanghai": "上海天際線（底邊整排剪影，高 120px：外灘、和平飯店、東方明珠、金茂大廈、環球金融中心、上海中心）",
    "skyline-hong-kong": "香港天際線（底邊整排剪影，高 120px：太平山、天星小輪、中銀大廈、匯豐總行、霓虹招牌、叮叮車、紅帆船）",
    "skyline-beijing": "北京天際線（底邊整排剪影，高 120px：長城、中國尊、白塔、天壇、太和殿、鳥巢）",
    "skyline-dubai": "杜拜天際線（底邊整排剪影，高 120px：沙丘、帆船飯店、哈里發塔、杜拜之框、未來博物館、駱駝）",
    "skyline-sydney": "雪梨天際線（底邊整排剪影，高 120px：燈塔、港灣大橋、雪梨歌劇院、雪梨塔、渡輪與帆船）",
    "skyline-taipei": "台北天際線（底邊整排剪影，高 120px，後面是一道山稜：北門、西門紅樓、屋頂摩天輪、台北 101、圓山大飯店、貓空纜車與機車）",
  },
  lightMode: { none: "無額外光束", skylight: "單道斜射晨光柱（光之教堂風）", "dual-beam": "雙束 35° 斜射天光", "gallery-cone": "藝廊斜射頂光" },
  shadowMode: { none: "扁平無陰影", soft: "柔和離牆微浮雕陰影（如掛畫懸浮）", hard: "4×5px 硬邊日照建築陰影", riso: "4px Risograph 錯版色塊位移" },
  glassType: { none: "極簡細線隔間（無玻璃）", fluted: "垂直條紋長虹壓花玻璃", bronze: "暖煙燻茶色玻璃", frosted: "柔霧噴砂玉砂玻璃", clear: "高透低鐵超白清玻璃", smoked: "暗色煙燻玻璃", zone: "路網分區（無框淡色塊，區與區之間留 2.5px 縫）", market: "市場大棚（無框淡色塊，上緣一排扇形窗的玻璃小拱，連線畫在拱的前面）", platform: "月台（細框，底邊一道 4px 警戒線）", fence: "鐵柵圍欄（細鐵框，上緣一排矛尖）", mosaic: "地鐵馬賽克（細框，上緣兩排彩色小方磚）", garden: "花園（無框淡色塊，底邊兩層圓弧樹籬）", "stone-gate": "石庫門（細雙線石框，門楣正中一個帶放射線的半圓拱花）", scaffold: "竹棚（四邊是出頭的竹竿，有竹節，四角用繩綁成十字）", "palace-wall": "宮牆（細框，上緣一道紅牆壓著一排瓦）", rug: "織毯（左右兩邊流蘇，底邊一排兩色三角織紋）", bridge: "拱橋（上緣橫跨一座鋼桁拱橋，兩端各一座橋塔）", arcade: "騎樓（上緣一排紅磚小拱，左右各一道磚柱）" },
  glassHardware: { none: "無五金", rail: "上下細鋁框軌道", pins: "四角點支式不鏽鋼五金角釘" },
  nodeStyle: { flat: "簡約扁平細框", gallery: "美術館掛畫（主焦點附 4px 雙線畫框內襯與微浮雕）", shelf: "極簡家具（底部 2.4px 實木／石材層板收邊）", stripe: "包浩斯左側 4.5px 原色模組條", "wood-core": "淡檜木直紋核心塊＋左側實木條", "solid-hero": "實心飽和色塊主焦點反白字", "color-block": "依角色上色的實心色塊與粗外框", sketchy: "手繪白板位移抖動筆觸", interchange: "轉乘站框（2.8px 粗墨框白底，主焦點實心反白）", "station-sign": "站名牌（底部 7px 路線色帶，右端尖角、中央一格標記，判斷菱形用警示色實心）", balcony: "陽台立面（上緣石簷、底部鐵欄杆，主焦點是包邊琺瑯牌）", "subway-sign": "地下鐵指示牌（深色牌面，上緣一道 1.5px 白線，主焦點是黃色實心牌、底部兩排棋盤格）", peranakan: "娘惹花磚（底部一排 9px 菱形花磚，主焦點實心）", stepped: "階梯切角框（四角各切一階，內側再一圈金色細線，主焦點實心、底部一個小尖拱）", "neon-sign": "霓虹招牌（深色牌面，1.8px 發亮燈管外框加淡淡光暈，內側再一圈細管，主焦點換成重點色雙管）", "palace-gate": "琉璃瓦屋簷（上緣一排瓦當，兩端微微翹起，主焦點是釘著金色門釘的實心門）", lattice: "幾何窗花（左右各一道 6px 菱格窗花，主焦點實心）", surf: "海浪（圓角方塊，底部兩層波浪，主焦點實心）", "boba-cup": "珍珠奶茶杯（方塊是一杯奶茶：上緣一道比杯身寬的杯蓋，右上插一根主色吸管，蓋下有奶白色波紋，杯底一排深色珍珠，杯身往下微微收窄；主焦點是收邊色的實心奶茶色）" },
  titleFont: { sans: "現代無襯線（Geist / Noto Sans TC）", serif: "編輯部襯線（Instrument Serif / Noto Serif TC）", mono: "工程等寬（Geist Mono）" },
  headerBar: {
    none: "無飾條", rule: "細墨線（標題上方 2px）", fluted: "長虹玻璃條", bronze: "木色與茶玻璃雙段條", triad: "木、玻璃、灰泥三段條", "light-slit": "細墨線中間一道光縫", wood: "木格柵條", clear: "清玻璃線",
    primaries: "紅黃藍白四段條（2px 墨框）", poster: "海報帶（標題反白在墨色帶上，左側紅方塊、底部 5px 紅線）", seal: "落款印（標題右側方框朱印，刻標題第一個字）", shapes: "圓方三角（標題右側三原形，下方 2px 線）",
    nameplate: "街道名牌（白牌雙線墨框，四角鉚釘）", platform: "月台站名牌（整寬白牌，標題置中，底部箭頭色帶）", enamel: "琺瑯路牌（主色牌面、收邊色外框、內側細白線與鉚釘）", subway: "地鐵站牌（整寬深色牌，上緣一道白線，右側三個色圓）", tiled: "花磚匾（整寬白牌，左右各一排直式花磚，標題置中）", marquee: "戲院門牌（主色階梯切角牌面，兩側放射線與三條流線，標題置中）", hanging: "懸掛霓虹招牌（兩根吊桿吊著，重點色燈管外框加光暈，內側一圈細管）", plaque: "匾額（深色牌面配金框，四角回紋，標題置中）", stars: "八角星飾帶（標題上方一排八角星）", sails: "船帆貝殼（標題右側三片白色帆殼，下方一道波浪線）", lanterns: "燈籠串（標題上方一條垂繩，掛著兩色圓燈籠）",
    dots: "三顆按鈕點（標題右側，下方細線）", tags: "路線標（標題上方粗線，右側三個小色標）", window: "視窗列（頂端 34px 標題列與三顆圓點）",
  },
  frame: {
    none: "無外框", line: "細框", heavy: "粗墨框（2px）", double: "雙線框（2px 加內側 0.8px）", corners: "切角框（2px 墨框，右上紅色三角、左下墨色三角）",
    coordinates: "工程圖框（A–D、1–3 座標與底部標題欄）", bezel: "螢幕框（深色邊與圓角亮線）", window: "視窗邊", tactile: "導盲磚（底邊一排凸點磚）",
  },
  lineStyle: { none: "細線與三角箭頭", metro: "路網粗線（45° 轉角，每條分支一個路線色，起點是空心圓站）", rail: "鐵道線（黑白相間的軌道符號，圓角轉彎）", iron: "鍛鐵線（細線配矛尖箭頭）", avenue: "大道標線（兩條平行實線，圓角轉彎）", vine: "藤蔓（細線兩側交錯長葉子）", inlay: "金線鑲嵌（直角細線，轉角一顆空心菱形，箭頭後面多一道尖角）", neon: "霓虹燈管（亮線外一圈光暈，中間一道近白色的芯）", lacquer: "描金漆線（粗線直角轉彎，中間一道細金線）", pearls: "珍珠串（細線上等距串著圓珠）", wave: "波浪線（像航跡一樣上下起伏）", bamboo: "竹節線（粗線上每隔一段一道竹節，中間一道淡色亮線，圓角轉彎）" },
  focusMark: { none: "無標記", bus: "雙層巴士（一台主色小巴士停在第一個重點方塊上緣，方正車身配兩排窗，不含標誌、文字或特定車款，並避開連線與文字）", train: "小電車（一節白色電車配主色色帶，停在第一個重點方塊上緣，兩扇車門，不含標誌、文字或特定車款，並避開連線與文字）", taxi: "計程車（一台黃色小計程車停在第一個重點方塊上緣，車身一排棋盤格，不含標誌、文字或特定車款，並避開連線與文字）", tram: "雙層電車（一台綠色窄身雙層小電車停在第一個重點方塊上緣，兩排窗，不含標誌、文字或特定車款，並避開連線與文字）", ferry: "渡輪（一艘綠身米白艙的小渡輪停在第一個重點方塊上緣，船下一道波浪，不含標誌、文字或特定船型，並避開連線與文字）", "bubble-tea": "珍珠奶茶（一杯小珍珠奶茶放在第一個重點方塊上緣，杯底一層珍珠、插一根吸管，不含標誌或文字，並避開連線與文字）", "soup-dumplings": "小籠包（一籠冒著熱氣的小籠包放在第一個重點方塊上緣，竹蒸籠裡三顆、頂上捏出摺子，不含標誌或文字，並避開連線與文字）" },
  endMarks: { none: "無標記", hats: "一對帽子（圓頂禮帽掛在起點左上角，同墨色的花飾禮帽掛在最後一個結束的右上角，各一頂，並避開連線與文字）", ticket: "車票與紀念章（剪過票的硬紙車票掛在起點左上角，朱紅色櫻花圓章蓋在最後一個結束的右上角，各一個，不含文字或標誌，並避開連線與文字）", "share-bike": "公共自行車（一台前面有籃子的黃色自行車停在起點上緣，只放一台，不含標誌或文字，並避開連線與文字）" },
  decoration: { none: "不加", bowler: "圓頂禮帽", "flower-hat": "花飾禮帽", bus: "雙層巴士", train: "小電車", ticket: "車票", taxi: "計程車", tram: "雙層電車", ferry: "渡輪", "bubble-tea": "珍珠奶茶", "share-bike": "公共自行車", "soup-dumplings": "小籠包", stamp: "櫻花章" },
};

const LABELS_EN = {
  wallTexture: { none: "Plain paper", pcone: "Tie-hole concrete (192×120 formwork joints, six tie holes per panel)", cedar: "Horizontal board-formed concrete", grid: "40px engineering grid", dots: "20px dot grid", washi: "Washi paper with fibre texture", crt: "CRT graticule with scan lines",
    "skyline-london": "London skyline (silhouettes 120px tall across the bottom edge: the Shard, Tower Bridge, Big Ben, the London Eye, St Paul's)",
    "skyline-new-york": "New York skyline (silhouettes 120px tall across the bottom edge: the Statue of Liberty, Brooklyn Bridge, the Empire State and Chrysler buildings, a taxi)",
    "skyline-tokyo": "Tokyo skyline (silhouettes 120px tall across the bottom edge: Mount Fuji, Skytree, Tokyo Tower, a pagoda, a torii, a bullet train)",
    "skyline-paris": "Paris skyline (silhouettes 120px tall across the bottom edge: the Arc de Triomphe, Sacré-Cœur, the Eiffel Tower, the Louvre pyramid, Notre-Dame, a red windmill)",
    "skyline-singapore": "Singapore skyline (silhouettes 120px tall across the bottom edge: the Flyer, supertrees, Marina Bay Sands, the ArtScience Museum, the Merlion, shophouses)",
    "skyline-shanghai": "Shanghai skyline (silhouettes 120px tall across the bottom edge: the Bund, the Peace Hotel, the Oriental Pearl, Jin Mao, the World Financial Center, Shanghai Tower)",
    "skyline-hong-kong": "Hong Kong skyline (silhouettes 120px tall across the bottom edge: the Peak, the Star Ferry, the Bank of China and HSBC buildings, neon signs, a tram, a red-sailed junk)",
    "skyline-beijing": "Beijing skyline (silhouettes 120px tall across the bottom edge: the Great Wall, CITIC Tower, the White Dagoba, the Temple of Heaven, the Forbidden City, the Bird's Nest)",
    "skyline-dubai": "Dubai skyline (silhouettes 120px tall across the bottom edge: dunes, Burj Al Arab, Burj Khalifa, the Dubai Frame, the Museum of the Future, a camel)",
    "skyline-sydney": "Sydney skyline (silhouettes 120px tall across the bottom edge: a lighthouse, the Harbour Bridge, the Opera House, Sydney Tower, a ferry and a sailing boat)",
    "skyline-taipei": "Taipei skyline (silhouettes 120px tall across the bottom edge, with a mountain ridge behind: the North Gate, the Red House, a rooftop Ferris wheel, Taipei 101, the Grand Hotel, the Maokong Gondola and a scooter)",
  },
  lightMode: { none: "No light beam", skylight: "One slanted shaft of morning light", "dual-beam": "Two 35° beams of daylight", "gallery-cone": "Slanted gallery top light" },
  shadowMode: { none: "Flat, no shadow", soft: "Soft wall-lift shadow, like a hung picture", hard: "Hard 4×5px sunlight shadow", riso: "4px risograph misregistration" },
  glassType: { none: "Hairline zones, no glass", fluted: "Vertically fluted glass", bronze: "Warm smoked tea glass", frosted: "Soft acid-etched glass", clear: "Low-iron clear glass", smoked: "Dark smoked glass", zone: "Map zones (flat tint without an outline, 2.5px gap between zones)", market: "Market hall (flat tint without an outline, a row of small glass arches with fan windows along the top, connectors drawn in front of them)", platform: "Platform (thin outline, a 4px warning line along the bottom edge)", fence: "Iron fence (thin iron outline, a row of spear points along the top)", mosaic: "Mosaic (thin outline, two rows of small coloured tiles along the top)", garden: "Garden (flat tint without an outline, two layers of rounded hedge along the bottom)", "stone-gate": "Stone gate (fine double stone outline, a half-round pediment with rays in the middle of the lintel)", scaffold: "Bamboo scaffold (jointed bamboo poles that run past each corner, lashed together with crossed ties)", "palace-wall": "Palace wall (thin outline, a red wall under a row of roof tiles along the top)", rug: "Woven rug (fringe on the left and right, a row of two-colour triangles along the bottom)", bridge: "Arch bridge (a steel truss arch spans the top, with a pylon at each end)", arcade: "Brick arcade (a row of small red brick arches along the top, a brick pier on the left and right)" },
  glassHardware: { none: "none", rail: "thin aluminium rails top and bottom", pins: "round stainless fixings at the four corners" },
  nodeStyle: { flat: "Flat with a thin outline", gallery: "Gallery frame (4px inset double-line mat on the focal node, soft relief shadow)", shelf: "Minimal furniture (2.4px solid wood or stone bottom edge)", stripe: "Bauhaus module bar, 4.5px on the left edge", "wood-core": "Straight-grain hinoki core with a solid-wood left bar", "solid-hero": "Solid saturated focal block with reversed text", "color-block": "Solid colour blocks by role with heavy outlines", sketchy: "Hand-drawn whiteboard wobble", interchange: "Interchange (white with a heavy 2.8px ink outline, focal node solid with reversed text)", "station-sign": "Station sign (7px line-colour band along the bottom, pointed at the right with a square marker in the middle; decisions solid in the warning colour)", balcony: "Balcony front (stone cornice on top, iron railing along the bottom; the focal node is a rimmed enamel plaque)", "subway-sign": "Subway sign (dark panel with a 1.5px white line near the top; the focal node is a solid yellow panel with two rows of checkers along the bottom)", peranakan: "Peranakan tiles (a 9px row of diamond-patterned tiles along the bottom, focal node solid)", stepped: "Stepped corners (one step cut from each corner, a fine gold line inside; the focal node is solid with a small peak at the bottom)", "neon-sign": "Neon sign (dark panel, a 1.8px glowing tube as the outline with a faint halo and a finer tube inside; the focal node has two tubes in the accent colour)", "palace-gate": "Glazed eaves (a row of roof tiles along the top with slightly raised ends; the focal node is a solid door with gold studs)", lattice: "Lattice screen (a 6px strip of diamond latticework on the left and right, focal node solid)", surf: "Surf (rounded box with two layers of waves along the bottom, focal node solid)", "boba-cup": "Bubble tea cup (the box is a cup of milk tea: a lid slightly wider than the cup along the top, a straw in the accent colour at the upper right, a milky ripple under the lid, a row of dark pearls at the bottom, and sides that narrow a little towards the base; focal node solid in the trim colour)" },
  titleFont: { sans: "Modern sans (Geist / Noto Sans TC)", serif: "Editorial serif (Instrument Serif / Noto Serif TC)", mono: "Engineering mono (Geist Mono)" },
  headerBar: {
    none: "No bar", rule: "Thin rule (2px above the title)", fluted: "Fluted glass bar", bronze: "Wood and tea glass bar", triad: "Wood, glass and plaster bar", "light-slit": "Rule with a slit of light", wood: "Wood louvre bar", clear: "Clear glass line",
    primaries: "Red, yellow, blue and white blocks (2px ink outline)", poster: "Poster band (title reversed on an ink band, red square at the left, 5px red line below)", seal: "Seal (red outlined stamp right of the title, holding its first letter)", shapes: "Circle, square, triangle (right of the title, 2px line below)",
    nameplate: "Street nameplate (white plate, double ink border, four rivets)", platform: "Platform sign (full-width white board, centred title, arrow band below)", enamel: "Enamel plaque (plate in the main colour, rim in the trim colour, fine white inner line and rivets)", subway: "Subway board (full-width dark board, a white line near the top, three coloured discs at the right)", tiled: "Tiled board (full-width white board with a column of patterned tiles at each end, centred title)", marquee: "Cinema marquee (stepped plate in the main colour, rays inside each end, three speed lines on both sides, centred title)", hanging: "Hanging neon sign (hung from two rods, a glowing tube in the accent colour and a finer tube inside)", plaque: "Hall plaque (dark board in a gold frame, fret corners, centred title)", stars: "Star band (a row of eight-pointed stars above the title)", sails: "Sail shells (three white shells right of the title, a wavy line below)", lanterns: "Lantern string (round lanterns in two colours on a slack cord above the title)",
    dots: "Three button dots (right of the title, hairline below)", tags: "Route tags (thick rule above the title, three small colour tags at the right)", window: "Window bar (34px title bar with three dots)",
  },
  frame: {
    none: "No frame", line: "Thin frame", heavy: "Heavy frame (2px ink)", double: "Double frame (2px plus 0.8px inside)", corners: "Cut corners (2px ink frame, red triangle top right, ink triangle bottom left)",
    coordinates: "Drawing sheet (A–D and 1–3 marks, title block at the bottom)", bezel: "Screen bezel (dark edge, rounded glowing line)", window: "Window edge", tactile: "Tactile paving (a row of studded tiles along the bottom)",
  },
  lineStyle: { none: "Fine lines with triangle arrowheads", metro: "Route lines (heavy, 45° corners, one line colour per branch, an open ring where each starts)", rail: "Railway lines (black-and-white track symbol, rounded corners)", iron: "Wrought iron (fine lines with spear-point arrowheads)", avenue: "Avenue marking (two parallel solid lines, rounded corners)", vine: "Vine (a fine line with leaves on alternating sides)", inlay: "Gold inlay (fine right-angled lines, an open diamond at each corner, a second chevron behind the arrowhead)", neon: "Neon tube (a bright line with a halo and a near-white core)", lacquer: "Gilded lacquer (heavy right-angled lines with a fine gold line in the middle)", pearls: "String of pearls (round beads evenly spaced on a fine line)", wave: "Wavy line (rises and falls like the wake of a boat)", bamboo: "Bamboo cane (a heavy line with evenly spaced joints and a pale streak in the middle, rounded corners)" },
  focusMark: { none: "No marker", bus: "Double-decker bus (one small bus in the accent colour on the top edge of the first key box: a plain boxy body with two rows of windows, no logo, lettering or particular model, clear of connectors and text)", train: "Railway car (one small white car with a band in the accent colour on the top edge of the first key box: two doors, no logo, lettering or particular model, clear of connectors and text)", taxi: "Taxi (one small yellow cab on the top edge of the first key box: a row of checkers along its side, no logo, lettering or particular model, clear of connectors and text)", tram: "Double-deck tram (one small, narrow green tram on the top edge of the first key box: two rows of windows, no logo, lettering or particular model, clear of connectors and text)", ferry: "Ferry (one small ferry with a green hull and a cream cabin on the top edge of the first key box: a wave below it, no logo, lettering or particular model, clear of connectors and text)", "bubble-tea": "Bubble tea (one small cup on the top edge of the first key box: pearls at the bottom and a straw, no logo or lettering, clear of connectors and text)", "soup-dumplings": "Soup dumplings (one small bamboo steamer on the top edge of the first key box: three pleated dumplings with a little steam, no logo or lettering, clear of connectors and text)" },
  endMarks: { none: "No markers", hats: "Pair of hats (a bowler on the top left of the starting box and a flower-trimmed hat in the same ink on the top right of the last end box, one of each, clear of connectors and text)", ticket: "Ticket and stamp (a punched card ticket on the top left of the starting box and a round vermilion cherry blossom stamp on the top right of the last end box, one of each, no lettering or logo, clear of connectors and text)", "share-bike": "Shared bicycle (one yellow bicycle with a front basket on the top edge of the starting box, no logo or lettering, clear of connectors and text)" },
  decoration: { none: "None", bowler: "Bowler hat", "flower-hat": "Flowered hat", bus: "Double-decker bus", train: "Railway car", ticket: "Punched ticket", taxi: "Taxi", tram: "Double-deck tram", ferry: "Ferry", "bubble-tea": "Bubble tea", "share-bike": "Shared bicycle", "soup-dumplings": "Soup dumplings", stamp: "Cherry blossom stamp" },
};

/**
 * @param {string} group
 * @param {string} id
 * @param {import("../types.d.ts").Lang} lang
 * @returns {string}
 */
export function label(group, id, lang) {
  return (lang === "en" ? LABELS_EN : LABELS)[group][id];
}

export function shortLabel(group, id, lang) {
  return label(group, id, lang).split(/（| \(/)[0];
}

const EYEBROW = {
  wallTexture: { none: "PLAIN PAPER", pcone: "CONCRETE", cedar: "CEDAR CONCRETE", grid: "ENGINEERING GRID", dots: "DOT GRID", washi: "WASHI", crt: "CRT",
    "skyline-london": "LONDON SKYLINE", "skyline-new-york": "NEW YORK SKYLINE", "skyline-tokyo": "TOKYO SKYLINE", "skyline-paris": "PARIS SKYLINE", "skyline-singapore": "SINGAPORE SKYLINE",
    "skyline-shanghai": "SHANGHAI SKYLINE", "skyline-hong-kong": "HONG KONG SKYLINE", "skyline-beijing": "BEIJING SKYLINE", "skyline-dubai": "DUBAI SKYLINE", "skyline-sydney": "SYDNEY SKYLINE", "skyline-taipei": "TAIPEI SKYLINE",
  },
  glassType: { none: "", zone: "MAP ZONES", market: "MARKET HALL", platform: "PLATFORM", fence: "IRON FENCE", mosaic: "MOSAIC", garden: "GARDEN", "stone-gate": "STONE GATE", scaffold: "BAMBOO SCAFFOLD", "palace-wall": "PALACE WALL", rug: "WOVEN RUG", bridge: "ARCH BRIDGE", arcade: "BRICK ARCADE", fluted: "FLUTED GLASS", bronze: "TEA GLASS", frosted: "FROSTED GLASS", clear: "CLEAR GLASS", smoked: "SMOKED GLASS" },
  nodeStyle: { flat: "HAIRLINE FRAME", gallery: "GALLERY FRAME", shelf: "WOOD SHELF", stripe: "MODULE BAR", "wood-core": "HINOKI CORE", "solid-hero": "SOLID FOCUS", "color-block": "COLOUR BLOCKS", sketchy: "SKETCH", interchange: "INTERCHANGE", "station-sign": "STATION SIGN", balcony: "BALCONY FRONT", "subway-sign": "SUBWAY SIGN", peranakan: "PERANAKAN TILES", stepped: "STEPPED CORNERS", "neon-sign": "NEON SIGN", "palace-gate": "GLAZED EAVES", lattice: "LATTICE SCREEN", surf: "SURF", "boba-cup": "BUBBLE TEA CUP" },
};

export function materialEyebrow(r) {
  return ["wallTexture", "glassType", "nodeStyle"].map((k) => EYEBROW[k][r[k]]).filter(Boolean).join(" · ");
}

export const optionsOf = (group) => Object.keys(LABELS[group]);
