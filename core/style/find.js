/**
 * @param {string} asked
 * @param {import("../types.d.ts").FoundStyle[]} all
 * @param {Record<string, string[]>} [moods]
 * @returns {string}
 */
export function findStyleId(asked, all, moods = {}) {
  const bare = (text) => text.toLowerCase().replace(/[\s_-]+/g, "");
  const wanted = bare(asked);
  if (!wanted) return "";
  const words = asked.toLowerCase().split(/[\s_-]+/).filter(Boolean);
  const hay = (s) => `${s.id} ${s.words}`.toLowerCase();
  const mood = Object.entries(moods).find(([names]) => names.split(" ").some((name) => words.includes(name)));
  const found = all.find((s) => bare(s.id) === wanted)
    || all.find((s) => bare(s.id).includes(wanted) || wanted.includes(bare(s.id)))
    || (mood && all.find((s) => s.id === mood[1][0]))
    || all.find((s) => words.every((w) => hay(s).includes(w)));
  return found ? found.id : "";
}

export function searchWords(id, style, { uses, words }) {
  return [
    style.name.zh, style.name.en,
    style.mode === "dark" ? "深色 暗色 dark night" : "淺色 亮色 light",
    ...uses.filter((use) => use.styles.includes(id)).map((use) => `${use.label} ${use.words}`),
    ...Object.entries(words).filter(([, ids]) => ids.includes(id)).map(([names]) => names),
    ...style.tags,
  ].join(" ");
}
