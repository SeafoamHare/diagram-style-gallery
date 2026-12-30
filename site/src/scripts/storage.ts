export const KEYS = {
  theme: "dsg_theme_v1",
  language: "dsg_lang_v1",
  favourites: "dsg_favorites_v1",
  ownDiagrams: "dsg_own_diagrams_v1",
  diagram: "dsg_my_diagram_v1",
  olderDiagrams: "dsg_my_diagram_kept_v1",
  draftStyle: "dsg_draft_style_v1",
  starAsked: "dsg_star_asked_v1",
  sounds: "dsg_sounds_v1",
  hall: "dsg_hall_v1",
};
type Key = (typeof KEYS)[keyof typeof KEYS];

export function read(key: Key) {
  try { return localStorage.getItem(key); } catch { return null; }
}
export function readJson(key: Key): unknown {
  try { return JSON.parse(read(key) ?? "null"); } catch { return null; }
}
export function write(key: Key, text: string) {
  try {
    localStorage.setItem(key, text);
    return true;
  } catch { return false; }
}
