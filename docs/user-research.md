# User research notes

[中文](user-research.zh-TW.md)

December 2026. **These people are simulated**, not interviewed. For each kind of person, we used a local copy of the site in a real browser, the way their situation would have them do it, and wrote down where they got stuck. The site had just gone live and there was no data on real use. Once real people give feedback, trust that instead.

## Six kinds of people

| Who | When they come | What they want to take away | What they want most |
|---|---|---|---|
| Office and HR staff | They need a picture for a procedure before an audit, or their manager wants one in ten minutes | A picture that fits on A4 or a slide | Page sizes, changing words by clicking a box, a column for each department |
| University students | They tap a link on social media at night, on a phone, with a report due tomorrow | A picture saved to their photos | Square and story shapes, seeing the picture before sharing it |
| Junior high school teachers | Preparing a lesson, with one picture for both the projector and a black-and-white worksheet | A picture the back row can read | Templates for schools, comparison tables, mind maps, large text |
| Open source maintainers | They do not like how Mermaid looks in their README | One command, right in both light and dark mode | Updating the README in place, a GitHub Action, ER and class diagrams |
| People who work with AI | They ask an AI for a diagram and get a link | A link that opens the finished picture | "Hand it to your AI" on the home page, links that open even when written imperfectly |
| Designers and enthusiasts | Looking for inspiration, or wanting to make a style with their name on it | Colours, a picture to show off, a page of their own | More colourful styles, where each style comes from, seeing the result after submitting |

## What we found, and what we did

- **Some diagrams were wrong without saying so.** Chinese step numbers, tables of procedures, "go back to step 3" and renamed steps. Fixed, and lines that cannot be read are now marked.
- **Many steps were hard to read.** With 22 steps on A4, the text shrank to 4 pt. There is now a choice of A4, 16:9, square and 9:16, and long diagrams fold into columns.
- **Every card looked the same.** No style had a coloured background. We added ten colourful styles and put them first.
- **Card descriptions did not match the pictures.** Some mentioned glass, for example, but a diagram without groups shows none. They now describe what the picture shows, and name the inspiration.
- **Search engines and browsers that run no scripts saw no styles.** The HTML of the home page now holds them all.
- **Changing one word meant finding it in the text again.** Now you can click the box and change it.
- **The site did not mention the command or how to use it with AI.** The home page and the guides now do.
- **Downloads did nothing inside Threads, Instagram and LINE.** The picture is now shown there, so it can be held and saved. This was only tried in a simulated browser and still needs checking on a real phone.

## Not done yet, most important first

1. **Swimlane diagrams**: a column for each department. Office staff want this most, and it needs a new layout.
2. **Style cards and a grid of nine**: one tall picture with the diagram on top and the name, inspiration and colours below, or the same text in nine styles. Posting it introduces the site.
3. **ER and class diagrams**: both can share a "box with fields".
4. **Comparison tables, mind maps and timelines**: teachers and students often call these diagrams too.
5. **Larger text and PNG on white**: for projectors and black-and-white printing.
6. **A local MCP server, and publishing to npm**: so that AI tools get the SVG directly.

## How to tell whether it works

Look at the counts that [`visits.js`](../visits.js) keeps: where people come from, how many draw compared with how many download, and how many look at each template and guide. First find out which pages really lead to downloads, then decide what to write more of.
