import { HTML_LANG, OTHER } from "../addresses";
import { LANGUAGE_NAME } from "../texts";
import { byId, isNarrow, opensNewTab } from "./dom";
import { applyLanguage, isUnsureOfLanguage, language, onLanguageChange, switchLanguage, t } from "./language";
import { submitGuide } from "./project-links";
import { KEYS, write } from "./storage";

const isDark = () => document.documentElement.dataset.theme === "dark";

function render() {
  const theme = byId("btnTheme");
  theme.textContent = isDark() ? "☀" : "☾";
  theme.title = theme.ariaLabel = t(isDark() ? "切換成淺色" : "切換成深色");
  const link = byId<HTMLAnchorElement>("btnLang");
  const other = OTHER[language()];
  link.textContent = isUnsureOfLanguage() && !isNarrow() ? "View in English" : LANGUAGE_NAME[other];
  link.lang = link.hreflang = HTML_LANG[other];
  link.classList.toggle("btn-accent", isUnsureOfLanguage());
  byId<HTMLAnchorElement>("submitGuide").href = submitGuide(language());
}

export function startHeader() {
  applyLanguage();
  render();
  onLanguageChange(render);
  byId("btnTheme").onclick = () => {
    const theme = isDark() ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    write(KEYS.theme, theme);
    render();
  };
  byId("btnLang").onclick = (e) => {
    if (opensNewTab(e)) return;
    e.preventDefault();
    switchLanguage();
  };
}
