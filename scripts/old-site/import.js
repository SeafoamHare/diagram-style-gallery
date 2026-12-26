import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { CONTENT, DIAGRAMS, LANGS, cssFrom, folderFrom, load, promptFrom, readJson, readText, same, withNewCommand, writeJson } from "./shared.js";

const OLD = folderFrom(process.argv[2], "node scripts/old-site/import.js <folder with the old site>");
const problems = [];

globalThis.window = globalThis;
globalThis.location = new URL("https://example.com/?lang=en");
for (const file of ["i18n", "catalog", "flow-layout", "other-diagrams", "samples", "templates", "draw"]) await load(OLD, `${file}.js`);
const { DrawKit, FLOW_EVERYDAY, FLOW_GROUPS, FLOW_SAMPLES, I18N } = globalThis;
const TEMPLATE_PAGES = withNewCommand((await load(OLD, "tools/template-pages.mjs")).TEMPLATE_PAGES);
const { GUIDES, WORKFLOW } = await load(OLD, "tools/guide-pages.mjs");
const catalog = readJson(OLD, "catalog.json");
const english = readJson(OLD, "i18n/styles.en.json");

const lines = (text) => (text.includes("\n") ? text.split("\n") : text);
const both = (zh, en) => ({ zh, en });

function styleFrom(old) {
  const en = english[old.id];
  const { spec } = readJson(OLD, old.profilePath);
  const recipe = DrawKit.NOT_FOR_PICTURES.includes(old.id) ? undefined : DrawKit.recipeOf(old.id, old);
  const style = {
    name: both(old.name, old.enName),
    category: old.category, mode: old.mode, featured: old.featured,
    ...(old.added && { added: old.added }),
    ...(old.basedOn && { basedOn: old.basedOn }),
    tags: old.tags,
    inspiration: both(old.inspiration, en.inspiration),
    summary: both(old.summary, en.summary),
    bestFor: both(old.bestFor, en.bestFor),
    spec: both(spec, en.spec),
    swatches: old.swatches.map((s, i) => ({ hex: s.hex, zh: s.name, en: en.swatches[i] })),
    ...(!(recipe && same(old.cssVars, cssFrom(recipe))) && { cssVars: old.cssVars }),
    ...(recipe && { recipe }),
  };
  const drawn = DIAGRAMS.filter((d) => existsSync(join(OLD, "specimens", old.id, `${d}.html`)));
  if (!same(drawn, old.diagrams)) problems.push(`${old.id}: its specimens are not the diagrams in the catalog`);
  if (promptFrom(style) !== old.prompt) problems.push(`${old.id}: its prompt says something that the other fields do not`);
  return style;
}

const templateFrom = ({ id, zh, en, ...rest }) => {
  const side = (lang, { name, use, text }) => {
    const { variant, ...page } = TEMPLATE_PAGES[id][lang];
    return { name, use, text: lines(text), page, variant: { ...variant, text: lines(variant.text) } };
  };
  return { ...rest, zh: side("zh", zh), en: side("en", en) };
};

const guideFrom = (guide) => {
  const side = ({ sections, ...page }) => ({
    ...page,
    ...(page.placeholder && { placeholder: lines(page.placeholder) }),
    ...(page.text && { text: lines(page.text) }),
    sections: sections.map((s) => ({ ...s, ...(s.code && { code: lines(s.code) }) })),
  });
  return { ...guide, ...Object.fromEntries(LANGS.map((lang) => [lang, side(guide[lang])])) };
};

const files = {
  "gallery.json": {
    categories: catalog.categories, diagramLabels: catalog.diagramLabels, sources: catalog.sources,
    styles: catalog.styles.map((s) => s.id),
    templateGroups: FLOW_GROUPS.map(([id, zh, en]) => ({ id, zh, en })),
    templates: FLOW_SAMPLES.map((x) => x.id),
    guides: Object.keys(GUIDES),
  },
  "search.json": readJson(OLD, "i18n/search.json"),
  "example.json": { zh: lines(FLOW_EVERYDAY.zh), en: lines(FLOW_EVERYDAY.en) },
  "i18n/interface.en.json": I18N.EN,
  "i18n/diagrams.en.json": readJson(OLD, "i18n/diagram-text.en.json"),
  ...Object.fromEntries(catalog.styles.map((s) => [`styles/${s.id}/style.json`, styleFrom(s)])),
  ...Object.fromEntries(FLOW_SAMPLES.map((x) => [`templates/${x.id}.json`, templateFrom(x)])),
  ...Object.fromEntries(Object.entries(GUIDES).map(([id, guide]) => [`guides/${id}.json`, guideFrom(guide)])),
  ...Object.fromEntries(readdirSync(join(OLD, "community")).filter((name) => name.endsWith(".json")).map((name) => [`community/${name}`, readJson(OLD, "community", name)])),
};
if (problems.length) {
  for (const problem of problems) console.error(`✗ ${problem}`);
  process.exit(1);
}

const FOLDERS = ["styles", "templates", "guides", "community", "i18n"];
for (const folder of FOLDERS) { rmSync(join(CONTENT, folder), { recursive: true, force: true }); mkdirSync(join(CONTENT, folder)); }
for (const { id } of catalog.styles) cpSync(join(OLD, "specimens", id), join(CONTENT, "styles", id, "specimens"), { recursive: true });
for (const [path, value] of Object.entries(files)) writeJson(join(CONTENT, path), value);
writeFileSync(join(CONTENT, "guides/workflow.yml"), WORKFLOW);
if (readText(CONTENT, "guides/workflow.yml") !== WORKFLOW) throw new Error("the workflow was not written as it was");
console.log(`✓ ${catalog.styles.length} styles, ${FLOW_SAMPLES.length} templates, ${Object.keys(GUIDES).length} guides, ${Object.keys(I18N.EN).length} translations`);
