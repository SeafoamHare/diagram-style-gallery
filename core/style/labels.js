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
  },
  lightMode: { none: "無額外光束", skylight: "單道斜射晨光柱（光之教堂風）", "dual-beam": "雙束 35° 斜射天光", "gallery-cone": "藝廊斜射頂光" },
  shadowMode: { none: "扁平無陰影", soft: "柔和離牆微浮雕陰影（如掛畫懸浮）", hard: "4×5px 硬邊日照建築陰影", riso: "4px Risograph 錯版色塊位移" },
  glassType: { none: "極簡細線隔間（無玻璃）", fluted: "垂直條紋長虹壓花玻璃", bronze: "暖煙燻茶色玻璃", frosted: "柔霧噴砂玉砂玻璃", clear: "高透低鐵超白清玻璃", smoked: "暗色煙燻玻璃", zone: "路網分區（無框淡色塊，區與區之間留 2.5px 縫）", market: "市場大棚（無框淡色塊，上緣一排扇形窗的玻璃小拱，連線畫在拱的前面）", platform: "月台（細框，底邊一道 4px 警戒線）", fence: "鐵柵圍欄（細鐵框，上緣一排矛尖）" },
  glassHardware: { none: "無五金", rail: "上下細鋁框軌道", pins: "四角點支式不鏽鋼五金角釘" },
  nodeStyle: { flat: "簡約扁平細框", gallery: "美術館掛畫（主焦點附 4px 雙線畫框內襯與微浮雕）", shelf: "極簡家具（底部 2.4px 實木／石材層板收邊）", stripe: "包浩斯左側 4.5px 原色模組條", "wood-core": "淡檜木直紋核心塊＋左側實木條", "solid-hero": "實心飽和色塊主焦點反白字", "color-block": "依角色上色的實心色塊與粗外框", sketchy: "手繪白板位移抖動筆觸", interchange: "轉乘站框（2.8px 粗墨框白底，主焦點實心反白）", "station-sign": "站名牌（底部 7px 路線色帶，右端尖角、中央一格標記，判斷菱形用警示色實心）", balcony: "陽台立面（上緣石簷、底部鐵欄杆，主焦點是包邊琺瑯牌）" },
  titleFont: { sans: "現代無襯線（Geist / Noto Sans TC）", serif: "編輯部襯線（Instrument Serif / Noto Serif TC）", mono: "工程等寬（Geist Mono）" },
  headerBar: {
    none: "無飾條", rule: "細墨線（標題上方 2px）", fluted: "長虹玻璃條", bronze: "木色與茶玻璃雙段條", triad: "木、玻璃、灰泥三段條", "light-slit": "細墨線中間一道光縫", wood: "木格柵條", clear: "清玻璃線",
    primaries: "紅黃藍白四段條（2px 墨框）", poster: "海報帶（標題反白在墨色帶上，左側紅方塊、底部 5px 紅線）", seal: "落款印（標題右側方框朱印，刻標題第一個字）", shapes: "圓方三角（標題右側三原形，下方 2px 線）",
    nameplate: "街道名牌（白牌雙線墨框，四角鉚釘）", platform: "月台站名牌（整寬白牌，標題置中，底部箭頭色帶）", enamel: "琺瑯路牌（主色牌面、收邊色外框、內側細白線與鉚釘）",
    dots: "三顆按鈕點（標題右側，下方細線）", tags: "路線標（標題上方粗線，右側三個小色標）", window: "視窗列（頂端 34px 標題列與三顆圓點）",
  },
  frame: {
    none: "無外框", line: "細框", heavy: "粗墨框（2px）", double: "雙線框（2px 加內側 0.8px）", corners: "切角框（2px 墨框，右上紅色三角、左下墨色三角）",
    coordinates: "工程圖框（A–D、1–3 座標與底部標題欄）", bezel: "螢幕框（深色邊與圓角亮線）", window: "視窗邊", tactile: "導盲磚（底邊一排凸點磚）",
  },
  lineStyle: { none: "細線與三角箭頭", metro: "路網粗線（45° 轉角，每條分支一個路線色，起點是空心圓站）", rail: "鐵道線（黑白相間的軌道符號，圓角轉彎）", iron: "鍛鐵線（細線配矛尖箭頭）" },
  focusMark: { none: "無標記", bus: "雙層巴士（一台主色小巴士停在第一個重點方塊上緣，方正車身配兩排窗，不含標誌、文字或特定車款，並避開連線與文字）", train: "小電車（一節白色電車配主色色帶，停在第一個重點方塊上緣，兩扇車門，不含標誌、文字或特定車款，並避開連線與文字）" },
  endMarks: { none: "無標記", hats: "一對帽子（圓頂禮帽掛在起點左上角，同墨色的花飾禮帽掛在最後一個結束的右上角，各一頂，並避開連線與文字）", ticket: "車票與紀念章（剪過票的硬紙車票掛在起點左上角，朱紅色櫻花圓章蓋在最後一個結束的右上角，各一個，不含文字或標誌，並避開連線與文字）" },
  decoration: { none: "不加", bowler: "圓頂禮帽", "flower-hat": "花飾禮帽", bus: "雙層巴士", train: "小電車", ticket: "車票", stamp: "櫻花章" },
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
  },
  lightMode: { none: "No light beam", skylight: "One slanted shaft of morning light", "dual-beam": "Two 35° beams of daylight", "gallery-cone": "Slanted gallery top light" },
  shadowMode: { none: "Flat, no shadow", soft: "Soft wall-lift shadow, like a hung picture", hard: "Hard 4×5px sunlight shadow", riso: "4px risograph misregistration" },
  glassType: { none: "Hairline zones, no glass", fluted: "Vertically fluted glass", bronze: "Warm smoked tea glass", frosted: "Soft acid-etched glass", clear: "Low-iron clear glass", smoked: "Dark smoked glass", zone: "Map zones (flat tint without an outline, 2.5px gap between zones)", market: "Market hall (flat tint without an outline, a row of small glass arches with fan windows along the top, connectors drawn in front of them)", platform: "Platform (thin outline, a 4px warning line along the bottom edge)", fence: "Iron fence (thin iron outline, a row of spear points along the top)" },
  glassHardware: { none: "none", rail: "thin aluminium rails top and bottom", pins: "round stainless fixings at the four corners" },
  nodeStyle: { flat: "Flat with a thin outline", gallery: "Gallery frame (4px inset double-line mat on the focal node, soft relief shadow)", shelf: "Minimal furniture (2.4px solid wood or stone bottom edge)", stripe: "Bauhaus module bar, 4.5px on the left edge", "wood-core": "Straight-grain hinoki core with a solid-wood left bar", "solid-hero": "Solid saturated focal block with reversed text", "color-block": "Solid colour blocks by role with heavy outlines", sketchy: "Hand-drawn whiteboard wobble", interchange: "Interchange (white with a heavy 2.8px ink outline, focal node solid with reversed text)", "station-sign": "Station sign (7px line-colour band along the bottom, pointed at the right with a square marker in the middle; decisions solid in the warning colour)", balcony: "Balcony front (stone cornice on top, iron railing along the bottom; the focal node is a rimmed enamel plaque)" },
  titleFont: { sans: "Modern sans (Geist / Noto Sans TC)", serif: "Editorial serif (Instrument Serif / Noto Serif TC)", mono: "Engineering mono (Geist Mono)" },
  headerBar: {
    none: "No bar", rule: "Thin rule (2px above the title)", fluted: "Fluted glass bar", bronze: "Wood and tea glass bar", triad: "Wood, glass and plaster bar", "light-slit": "Rule with a slit of light", wood: "Wood louvre bar", clear: "Clear glass line",
    primaries: "Red, yellow, blue and white blocks (2px ink outline)", poster: "Poster band (title reversed on an ink band, red square at the left, 5px red line below)", seal: "Seal (red outlined stamp right of the title, holding its first letter)", shapes: "Circle, square, triangle (right of the title, 2px line below)",
    nameplate: "Street nameplate (white plate, double ink border, four rivets)", platform: "Platform sign (full-width white board, centred title, arrow band below)", enamel: "Enamel plaque (plate in the main colour, rim in the trim colour, fine white inner line and rivets)",
    dots: "Three button dots (right of the title, hairline below)", tags: "Route tags (thick rule above the title, three small colour tags at the right)", window: "Window bar (34px title bar with three dots)",
  },
  frame: {
    none: "No frame", line: "Thin frame", heavy: "Heavy frame (2px ink)", double: "Double frame (2px plus 0.8px inside)", corners: "Cut corners (2px ink frame, red triangle top right, ink triangle bottom left)",
    coordinates: "Drawing sheet (A–D and 1–3 marks, title block at the bottom)", bezel: "Screen bezel (dark edge, rounded glowing line)", window: "Window edge", tactile: "Tactile paving (a row of studded tiles along the bottom)",
  },
  lineStyle: { none: "Fine lines with triangle arrowheads", metro: "Route lines (heavy, 45° corners, one line colour per branch, an open ring where each starts)", rail: "Railway lines (black-and-white track symbol, rounded corners)", iron: "Wrought iron (fine lines with spear-point arrowheads)" },
  focusMark: { none: "No marker", bus: "Double-decker bus (one small bus in the accent colour on the top edge of the first key box: a plain boxy body with two rows of windows, no logo, lettering or particular model, clear of connectors and text)", train: "Railway car (one small white car with a band in the accent colour on the top edge of the first key box: two doors, no logo, lettering or particular model, clear of connectors and text)" },
  endMarks: { none: "No markers", hats: "Pair of hats (a bowler on the top left of the starting box and a flower-trimmed hat in the same ink on the top right of the last end box, one of each, clear of connectors and text)", ticket: "Ticket and stamp (a punched card ticket on the top left of the starting box and a round vermilion cherry blossom stamp on the top right of the last end box, one of each, no lettering or logo, clear of connectors and text)" },
  decoration: { none: "None", bowler: "Bowler hat", "flower-hat": "Flowered hat", bus: "Double-decker bus", train: "Railway car", ticket: "Punched ticket", stamp: "Cherry blossom stamp" },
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
    "skyline-shanghai": "SHANGHAI SKYLINE", "skyline-hong-kong": "HONG KONG SKYLINE", "skyline-beijing": "BEIJING SKYLINE", "skyline-dubai": "DUBAI SKYLINE", "skyline-sydney": "SYDNEY SKYLINE",
  },
  glassType: { none: "", zone: "MAP ZONES", market: "MARKET HALL", platform: "PLATFORM", fence: "IRON FENCE", fluted: "FLUTED GLASS", bronze: "TEA GLASS", frosted: "FROSTED GLASS", clear: "CLEAR GLASS", smoked: "SMOKED GLASS" },
  nodeStyle: { flat: "HAIRLINE FRAME", gallery: "GALLERY FRAME", shelf: "WOOD SHELF", stripe: "MODULE BAR", "wood-core": "HINOKI CORE", "solid-hero": "SOLID FOCUS", "color-block": "COLOUR BLOCKS", sketchy: "SKETCH", interchange: "INTERCHANGE", "station-sign": "STATION SIGN", balcony: "BALCONY FRONT" },
};

export function materialEyebrow(r) {
  return ["wallTexture", "glassType", "nodeStyle"].map((k) => EYEBROW[k][r[k]]).filter(Boolean).join(" · ");
}

export const optionsOf = (group) => Object.keys(LABELS[group]);
