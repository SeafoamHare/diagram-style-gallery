import { ABOUT_PATH, LANGS, address, guidePath, stylePath, templatePath } from "../addresses";
import { guides } from "../gallery";
import { styles, submittedStyles } from "../styles";
import { templates } from "../templates";

const paths = ["", "templates.html", ABOUT_PATH, ...guides.map((g) => guidePath(g.id)), ...templates.map((x) => templatePath(x.id)), ...styles.map((s) => stylePath(s.id))];
const urls = [...LANGS.flatMap((lang) => paths.map((path) => address(lang, path))), ...submittedStyles.map((s) => address("zh", stylePath(s.id)))];

export const GET = () => new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${url}</loc></url>`).join("\n")}
</urlset>
`);
