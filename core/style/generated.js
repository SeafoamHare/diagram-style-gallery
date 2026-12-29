export const RECIPE = {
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

export const MATERIALS = {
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
