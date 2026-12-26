import { REPO, SITE } from "../../../core/project.js";

const COUNTER = "https://seafoamhare.goatcounter.com/count";
const STORAGE_SKIP = "skipgc";

function isSkipped() {
  try { return localStorage.getItem(STORAGE_SKIP) === "t"; } catch { return false; }
}

function send(fields: Record<string, string>) {
  if (!location.href.startsWith(SITE) || isSkipped()) return;
  const query = new URLSearchParams({ ...fields, ...(navigator.webdriver && { b: "153" }), rnd: Math.random().toString(36).slice(2) });
  navigator.sendBeacon(`${COUNTER}?${query}`);
}

export const count = (name: string) => send({ p: name, e: "true" });

function toggle() {
  const skip = !isSkipped();
  try {
    if (skip) localStorage.setItem(STORAGE_SKIP, "t");
    else localStorage.removeItem(STORAGE_SKIP);
    alert(skip ? "這個瀏覽器不再列入統計。\nThis browser is no longer counted." : "這個瀏覽器恢復列入統計。\nThis browser is counted again.");
  } catch { }
}

export function countVisits() {
  if (location.hash === "#toggle-goatcounter") toggle();
  const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  send({
    p: canonical ? new URL(canonical.href).pathname : location.pathname,
    t: document.title,
    r: document.referrer.startsWith(SITE) ? "" : document.referrer,
    q: location.search,
  });
  document.addEventListener("click", (e) => {
    const link = e.target instanceof Element && e.target.closest<HTMLAnchorElement>(`a[href^="${REPO}"]`);
    if (link) count(link.dataset.visit || "github");
  });
}
