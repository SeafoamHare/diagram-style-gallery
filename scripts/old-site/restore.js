import { cpSync, existsSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { CONTENT, DIAGRAMS, LANGS, cssFrom, folderFrom, promptFrom, readJson, readText, withOldCommand, withoutGitOption } from "./shared.js";

const OLD = folderFrom(process.argv[2], "node scripts/old-site/restore.js <copy of the old site, whose data is replaced>");
if (existsSync(join(OLD, "core"))) { console.error("✗ this is not the old site"); process.exit(2); }

const write = (path, text) => writeFileSync(join(OLD, path), text);
const writeJson = (path, value) => write(path, `${JSON.stringify(value, null, 2)}\n`);
const text = (value) => (Array.isArray(value) ? value.join("\n") : value);
const code = (value) => JSON.stringify(value, null, 1);
const replaceObject = (path, name, value) => {
  const before = readText(OLD, path);
  const after = before.replace(new RegExp(`(\\n  const ${name} = )\\{[\\s\\S]*?\\n  \\};`), (m, head) => `${head}${code(value)};`);
  if (after === before) throw new Error(`${path} has no ${name}`);
  write(path, after);
};

const gallery = readJson(CONTENT, "gallery.json");
const styles = gallery.styles.map((id) => ({ id, ...readJson(CONTENT, "styles", id, "style.json"), diagrams: DIAGRAMS.filter((d) => existsSync(join(CONTENT, "styles", id, "specimens", `${d}.html`))) }));

const catalogStyles = styles.map((s) => ({
  id: s.id, name: s.name.zh, enName: s.name.en,
  ...(s.basedOn && { basedOn: s.basedOn }),
  category: s.category, mode: s.mode, featured: s.featured,
  ...(s.added && { added: s.added }),
  tags: s.tags, inspiration: s.inspiration.zh, summary: s.summary.zh, bestFor: s.bestFor.zh,
  swatches: s.swatches.map(({ zh, hex }) => ({ name: zh, hex })),
  cssVars: s.cssVars || cssFrom(s.recipe),
  diagrams: s.diagrams, files: Object.fromEntries(s.diagrams.map((d) => [d, `specimens/${s.id}/${d}.html`])),
  profilePath: `profiles/${s.id}.json`, prompt: promptFrom(s),
}));
writeJson("catalog.json", {
  totalStyles: styles.length, totalDiagrams: styles.reduce((n, s) => n + s.diagrams.length, 0),
  categories: gallery.categories, diagramLabels: gallery.diagramLabels, sources: gallery.sources, styles: catalogStyles,
});
writeJson("i18n/styles.en.json", Object.fromEntries(styles.map((s) => [s.id, {
  inspiration: s.inspiration.en, summary: s.summary.en, bestFor: s.bestFor.en, spec: s.spec.en, swatches: s.swatches.map((w) => w.en),
}])));
rmSync(join(OLD, "specimens"), { recursive: true });
styles.forEach((s, i) => {
  const { id, name, enName, category, mode, inspiration, summary, tags, swatches, cssVars, prompt } = catalogStyles[i];
  writeJson(`profiles/${s.id}.json`, { id, name, enName, category, mode, inspiration, summary, tags, swatches, cssVars, spec: s.spec.zh, prompt });
  cpSync(join(CONTENT, "styles", s.id, "specimens"), join(OLD, "specimens", s.id), { recursive: true });
});
replaceObject("draw.js", "PRESET_RECIPES", Object.fromEntries(styles.filter((s) => s.recipe).map((s) => [s.id, s.recipe])));
replaceObject("draw.js", "SIGNATURES", {});

writeJson("i18n/search.json", readJson(CONTENT, "search.json"));
writeJson("i18n/diagram-text.en.json", readJson(CONTENT, "i18n/diagrams.en.json"));
replaceObject("i18n.js", "EN", readJson(CONTENT, "i18n/interface.en.json"));

const templates = gallery.templates.map((id) => ({ id, ...readJson(CONTENT, "templates", `${id}.json`) }));
const sides = (make) => Object.fromEntries(LANGS.map((lang) => [lang, make(lang)]));
const example = readJson(CONTENT, "example.json");
write("samples.js", `globalThis.FLOW_EVERYDAY = ${code(sides((lang) => text(example[lang])))};
globalThis.FLOW_GROUPS = ${code(gallery.templateGroups.map(({ id, zh, en }) => [id, zh, en]))};
globalThis.FLOW_SAMPLES = ${code(templates.map(({ zh, en, ...rest }) => ({ ...rest, ...sides((lang) => { const { name, use, text: body } = { zh, en }[lang]; return { name, use, text: text(body) }; }) })))};
`);
write("tools/template-pages.mjs", `export const TEMPLATE_PAGES = ${code(withOldCommand(Object.fromEntries(templates.map((x) => [x.id, sides((lang) => ({ ...x[lang].page, variant: { ...x[lang].variant, text: text(x[lang].variant.text) } }))]))))};\n`);

const guide = (id) => {
  const { zh, en, ...rest } = readJson(CONTENT, "guides", `${id}.json`);
  return { ...rest, ...sides((lang) => {
    const page = { zh, en }[lang];
    return { ...page, ...(page.placeholder && { placeholder: text(page.placeholder) }), ...(page.text && { text: text(page.text) }), sections: page.sections.map((s) => ({ ...s, ...(s.code && { code: text(s.code) }) })) };
  }) };
};
write("tools/guide-pages.mjs", `export const GUIDES = ${code(Object.fromEntries(gallery.guides.map((id) => [id, withoutGitOption(guide(id))])))};\nexport const WORKFLOW = ${code(readText(CONTENT, "guides/workflow.yml"))};\n`);

for (const name of readdirSync(join(OLD, "community"))) rmSync(join(OLD, "community", name));
cpSync(join(CONTENT, "community"), join(OLD, "community"), { recursive: true });
console.log("✓ the data of the old site is replaced");
