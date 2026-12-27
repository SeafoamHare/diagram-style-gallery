---
name: styled-diagrams
description: Draws flowcharts, architecture, sequence and state diagrams as good-looking SVG in one of 53 visual styles, from Mermaid or plain steps. Use when the user wants a diagram or flowchart, wants a Mermaid diagram to look better, or wants diagrams that match a brand colour, a README or a slide deck.
---

# Styled diagrams

Pick a style, write the diagram as Mermaid, and let the gallery lay it out. Do not place boxes by hand.

Pick by where the picture goes: `blueprint` or `swiss` for engineering docs, `default` for articles, `matcha` for slides and handbooks, `sketchy` for drafts, `mono-print` for paper, `terminal` or `blueprint-dark` for dark pages. If the user names a mood or a colour, see "Pick by mood".

## Write the diagram

Write Mermaid: `flowchart`, `sequenceDiagram` or `stateDiagram-v2`. Class, ER, Gantt and other kinds are not supported. Rewrite them as a flowchart: one box per table or class, such as `[(ORDER<br/>id, status)]`, and "1 to many" on the line.

- Put a title in front matter: `---`, `title: Order system`, `---` before the first line. It is drawn into the picture.
- Mark the one box that matters most with `:::core`. `:::user`, `:::external`, `:::db`, `:::optional` and `:::sandbox` give boxes the look of their role.
- A second line in a box (`[Order service<br/>order-svc]`) becomes its subtitle.
- Leave out `style`, `classDef` and colours: the style decides the look.
- Up to 80 boxes and 160 links. About 12 boxes read best. For a longer process, make two pictures, or group the steps with `subgraph` and give the picture a page shape (below).
- Keep a box under about 8 words, or 12 Chinese characters.

## Draw it with a command (Node 20 or later, nothing to install)

    npx --yes --allow-git=root github:SeafoamHare/diagram-style-gallery diagram.mmd --style <style id> --json --link

- Writes diagram.svg next to the source. The report names the line if something cannot be read, and says how many lines were left out.
- "edit" is a link where your user can change the diagram and download a PNG. It contains the diagram's text.
- `--dark <style id>` also writes diagram-dark.svg and prints a `<picture>` element for a README.
- `--color 00857c` uses the user's main colour.
- `--page 16:9` fills a page of that shape and folds long diagrams into columns: 16:9, a4, a4-wide, 1:1, 9:16.
- For a README, `README.md --write` puts the pictures in place and folds the Mermaid away under them.
- `README.md` instead of a .mmd file draws every Mermaid block in it. A folder draws every .mmd in it. `-` reads standard input.

## Or give your user a link

    https://seafoamhare.github.io/diagram-style-gallery/#draw/<style id>/<text>

<text> is the Mermaid text, or plain steps such as "A -> B", percent-encoded as encodeURIComponent does (line breaks are %0A, spaces %20). The page opens with the finished picture and PNG and SVG downloads. Example:

    https://seafoamhare.github.io/diagram-style-gallery/#draw/blueprint/flowchart%20TD%0A%20%20start%28%5BOrder%20arrives%5D%29%20--%3E%20stock%7BIn%20stock%3F%7D%0A%20%20stock%20--%3E%7Cyes%7C%20ship%5BPack%20and%20ship%5D%3A%3A%3Acore%0A%20%20stock%20--%3E%7Cno%7C%20wait%5BTell%20the%20customer%5D

Inside a Markdown link, encode parentheses too: %28 and %29. Leave a space after the link. Chinese and other letters may stay as they are; %, # and line breaks may not.

Add a page shape after the style for slides and paper: `#draw/blueprint@16:9/<text>`, `#draw/blueprint@a4/<text>`.

Text after # stays in the browser and is not sent to the server.

## Draw it yourself

Only when the diagram needs a layout of its own, read the style's spec at https://seafoamhare.github.io/diagram-style-gallery/profiles/<style id>.en.md. It has colours, sizes, type, line weights, paste-ready SVG <defs> and reference excerpts.

## Pick by mood

- 可愛 活潑 年輕 有趣 cute playful fun kawaii: `macaron`, `memphis`, `sketchy`, `risograph`, `matcha`, `bauhaus`
- 商務 專業 正式 公司 企業 business professional corporate formal: `blueprint`, `graphite`, `braun`, `swiss`, `default`, `mono-print`, `concrete-frosted`, `klein-blue`
- 簡單 乾淨 簡潔 minimal simple clean plain: `blueprint`, `default`, `mono-print`, `braun`, `swiss`, `graphite`, `concrete`, `concrete-frosted`, `klein-blue`
- 日式 日本 和風 日系 無印 japanese japan zen muji: `ukiyoe`, `concrete-wood`, `matcha`, `concrete-frosted`, `concrete-cedar`, `tokyo`
- 霓虹 科技 科幻 駭客 賽博龐克 neon tech cyberpunk sci-fi hacker futuristic: `synthwave`, `crt`, `terminal`, `indigo-amber`, `blueprint-dark`, `concrete-shadow`, `hong-kong`, `tokyo`
- 粉彩 柔和 溫柔 溫暖 pastel soft gentle cozy: `macaron`, `matcha`, `risograph`, `ukiyoe`, `default`, `concrete-wood`, `concrete-bronze`
- 復古 懷舊 經典 vintage retro classic nostalgic: `seventies`, `memphis`, `deco-gold`, `crt`, `apollo`, `risograph`, `constructivism`, `ukiyoe`, `bauhaus`, `mondrian`, `shanghai`
- 手寫 塗鴉 草稿 白板 doodle handdrawn hand-drawn sketch whiteboard draft: `sketchy`, `full-dotted`, `homework-grid`
- 彩色 鮮豔 繽紛 大膽 colorful colourful vivid bright bold: `memphis`, `seventies`, `riso-pink-green`, `macaron`, `klein-blue`, `swiss-red-poster`, `synthwave`, `mondrian`, `bauhaus`, `constructivism`, `risograph`, `singapore`
- 灰階 單色 grayscale greyscale monochrome black and white: `mono-print`, `mono-print-dark`, `concrete`
- 高級 質感 奢華 建築 elegant luxury premium architecture: `deco-gold`, `porcelain`, `concrete-atelier`, `concrete-shadow`, `concrete-fluted`, `concrete-bronze`, `concrete-clear`, `indigo-amber`, `graphite-dark`
- 粉紅 粉色 pink: `memphis`, `riso-pink-green`, `macaron`, `synthwave`, `shanghai`
- 紅色 紅 red: `swiss-red-poster`, `constructivism`, `mondrian`, `memphis`, `beijing`, `london`
- 藍色 藍 blue: `klein-blue`, `porcelain`, `blueprint`, `blueprint-dark`, `indigo-amber`, `paris`, `sydney`, `tokyo`
- 綠色 綠 green: `matcha`, `homework-grid`, `riso-pink-green`, `crt`, `singapore`, `hong-kong`
- 黃色 橘色 橙色 yellow orange: `seventies`, `mondrian`, `indigo-amber`, `new-york`, `tokyo`, `dubai`
- 紫色 紫 purple violet: `synthwave`, `macaron`
- 金色 黑金 gold golden: `deco-gold`, `indigo-amber`
- 中國風 中式 東方 古風 chinese east asian china: `porcelain`, `ukiyoe`, `beijing`, `shanghai`
- 台灣 台式 小學 taiwan taiwanese: `homework-grid`, `concrete-fluted`
- 七〇年代 70年代 70s 1970s seventies: `seventies`
- 八〇年代 80年代 80s 1980s eighties: `memphis`, `synthwave`, `crt`
- 裝飾藝術 婚禮 典禮 art deco wedding gatsby: `deco-gold`, `porcelain`
- 聖誕 過年 新年 節慶 christmas new year festive holiday: `swiss-red-poster`, `deco-gold`, `beijing`
- 城市 天際線 旅行 旅遊 地標 city cities skyline travel trip tourism landmark: `london`, `new-york`, `tokyo`, `paris`, `singapore`, `shanghai`, `hong-kong`, `beijing`, `dubai`, `sydney`
- 英國 英倫 歐洲 britain british england europe: `london`, `paris`
- 美國 曼哈頓 america american manhattan nyc: `new-york`
- 法國 法式 浪漫 france french eiffel romantic: `paris`
- 東南亞 南洋 熱帶 southeast tropical: `singapore`
- 港式 粵式 cantonese: `hong-kong`
- 中東 阿聯 沙漠 desert arab emirates: `dubai`
- 澳洲 夏天 海邊 australia australian summer beach: `sydney`

## Pick by where it goes

- Slides: `matcha`, `swiss`, `bauhaus`, `braun`, `graphite`, `indigo-amber`, `default-dark`, `blueprint-dark`, `mondrian`, `concrete-atelier`, `concrete-bronze`, `full-dotted`, `klein-blue`, `porcelain`, `synthwave`, `deco-gold`, `new-york`, `tokyo`, `london`
- Reports & papers: `default`, `mono-print`, `blueprint`, `swiss`, `braun`, `graphite`, `concrete`, `concrete-clear`, `concrete-frosted`
- Handbooks & notices: `matcha`, `blueprint`, `default`, `bauhaus`, `braun`, `swiss`, `sketchy`, `ukiyoe`, `concrete-wood`, `apollo`, `porcelain`, `homework-grid`, `sydney`
- Technical docs: `blueprint`, `blueprint-dark`, `graphite`, `graphite-dark`, `terminal`, `default`, `mono-print`, `mono-print-dark`, `apollo`, `crt`
- Teaching: `homework-grid`, `macaron`, `riso-pink-green`, `sketchy`, `bauhaus`, `risograph`, `matcha`, `mondrian`, `blueprint`, `full-dotted`, `sydney`
- Posts & posters: `memphis`, `swiss-red-poster`, `riso-pink-green`, `macaron`, `klein-blue`, `seventies`, `synthwave`, `deco-gold`, `mondrian`, `constructivism`, `bauhaus`, `risograph`, `ukiyoe`, `crt`, `indigo-amber`, `sketchy`, `concrete-shadow`, `hong-kong`, `tokyo`, `paris`, `singapore`, `shanghai`, `beijing`, `dubai`, `new-york`, `london`, `sydney`
- Printing: `mono-print`, `default`, `blueprint`, `apollo`, `braun`, `swiss`, `sketchy`, `concrete`, `riso-pink-green`

## Before you hand it over

Read the report: no errors, and no lines left out that belong to the diagram. If you can view images, look at the SVG. Tell the user which style you used and how to change it.

## Styles

| id | tone | best for |
| --- | --- | --- |
| `concrete-fluted` | light | Architecture design docs, design-system showcases, polished technical decks |
| `concrete-bronze` | light | Product architecture proposals, comfortable long reads, portfolios |
| `concrete-frosted` | light | Clean modern technical docs, minimal product explainers, white papers |
| `concrete-clear` | light | Engineering blueprints, cloud security architecture, minimal tech showcases |
| `concrete-atelier` | light | Flagship system overviews, keynote visuals, brand engineering stories |
| `concrete-shadow` | dark | Dark-mode docs, dim-room presentations, developer dashboards |
| `concrete-light` | light | System diagrams that need depth and structure |
| `concrete-glass` | light | Cloud architecture, security boundaries, modern SaaS diagrams |
| `concrete-wood` | light | Human-centred projects, Japanese-style decks, friendly guided tours |
| `concrete-cedar` | light | Low-level architecture and infrastructure where craft and weight matter |
| `concrete` | light | Very restrained technical docs; the reference for the concrete series |
| `blueprint` | light | System design docs, RFCs, engineering blogs, team collaboration |
| `blueprint-dark` | dark | Dark-mode docs, evening presentations, monitoring runbooks |
| `default` | light | Long technical articles, white papers, architecture retrospectives |
| `default-dark` | dark | Dark blogs, talk slides |
| `graphite` | light | Developer-tool architecture, API specs, engineering decks |
| `graphite-dark` | dark | Developer-tool sites, dark product pages |
| `mono-print` | light | PDF papers, printable specs, patent figures |
| `mono-print-dark` | dark | Minimal dark decks, black-and-white sites |
| `mondrian` | light | Creative talks, highly recognisable architecture posters |
| `constructivism` | light | Technical manifestos, launch covers, diagrams people remember |
| `bauhaus` | light | Modern design systems, teaching diagrams, design-engineering teams |
| `ukiyoe` | light | East-Asian aesthetics decks, article illustrations, brand storytelling |
| `risograph` | light | Creative side projects, tech newsletters, lively architecture diagrams |
| `apollo` | light | Hardcore engineering, specifications, hardware, embedded and systems work |
| `braun` | light | Software architecture where functional clarity and precision matter most |
| `swiss` | light | Multi-node data flows, microservice topologies, operations overviews |
| `crt` | dark | Security, monitoring, low-level systems, retro developer talks |
| `matcha` | light | Knowledge bases, personal notes, relaxed technical reads |
| `indigo-amber` | dark | AI product sites, keynotes, dark technical docs |
| `sketchy` | light | Brainstorms, early architecture discussions, relaxed tutorials |
| `terminal` | dark | CLI tool READMEs, posts for terminal people |
| `full-dotted` | light | Full-screen slides, standalone project pages, workshop notes |
| `memphis` | light | Event posters, social posts, creative classes |
| `porcelain` | light | Cultural events, tea houses and restaurants, formal slides |
| `synthwave` | dark | Game and music projects, streams, dark slides |
| `riso-pink-green` | light | Zines, market flyers, course handouts |
| `macaron` | light | Class notices, planners and clubs, family events |
| `klein-blue` | dark | Opening slides, exhibition notices, brand pitches |
| `seventies` | light | Restaurants and shops, brand stories, retro events |
| `homework-grid` | light | Lesson handouts, class notices, nostalgic themes |
| `swiss-red-poster` | dark | Posters, emergency procedures, bold announcements |
| `deco-gold` | dark | Ceremony run-downs, bars and hotels, year-end galas |
| `london` | light | UK trips, study-abroad guides, formal slides |
| `new-york` | dark | Start-up and product decks, event schedules, dark pages |
| `tokyo` | dark | Trips to Japan, anime and game projects, dark slides |
| `paris` | light | Trips to France, patisseries and cafés, cultural events |
| `singapore` | light | Trips to Southeast Asia, green and sustainability topics, relaxed slides |
| `shanghai` | light | Beauty and fashion, bars and restaurants, vintage events |
| `hong-kong` | dark | Hong Kong food, night events, film and music projects |
| `beijing` | dark | Cultural events, holiday notices, history lessons |
| `dubai` | light | Trips to the Middle East, property and architecture, premium events |
| `sydney` | light | Trips to Australia, summer events, how-to guides |
