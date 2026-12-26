(function () {
  "use strict";

  const CODE = "seafoamhare";
  const SITE = "https://seafoamhare.github.io/diagram-style-gallery/";
  const REPO = "https://github.com/SeafoamHare/diagram-style-gallery";
  const STORAGE_SKIP = "skipgc";

  function skipped() {
    try { return localStorage.getItem(STORAGE_SKIP) === "t"; } catch { return false; }
  }

  function send(fields) {
    if (!CODE || !location.href.startsWith(SITE) || skipped()) return;
    const q = new URLSearchParams({ ...fields, ...(navigator.webdriver && { b: 153 }), rnd: Math.random().toString(36).slice(2) });
    navigator.sendBeacon(`https://${CODE}.goatcounter.com/count?${q}`);
  }

  const count = (name) => send({ p: name, e: "true" });

  if (location.hash === "#toggle-goatcounter") {
    const skip = !skipped();
    try {
      if (skip) localStorage.setItem(STORAGE_SKIP, "t");
      else localStorage.removeItem(STORAGE_SKIP);
      alert(skip ? "這個瀏覽器不再列入統計。\nThis browser is no longer counted." : "這個瀏覽器恢復列入統計。\nThis browser is counted again.");
    } catch { }
  }

  const canonical = document.querySelector('link[rel="canonical"]');
  send({
    p: canonical ? new URL(canonical.href).pathname : location.pathname,
    t: document.title,
    r: document.referrer.startsWith(SITE) ? "" : document.referrer,
    q: location.search,
  });

  document.addEventListener("click", (e) => {
    const link = e.target.closest(`a[href^="${REPO}"]`);
    if (link) count(link.dataset.visit || "github");
  });

  window.VisitKit = { count };
})();
