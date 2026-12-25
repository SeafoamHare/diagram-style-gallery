/* ==========================================================================
   Diagram Style Gallery — anonymous counts of visits and of the buttons that matter
   Sends a page's path or an event's name to GoatCounter, without cookies.
   The visitor's text, titles and the part of the address after # are never sent:
   shared links carry whole diagrams there. That is also why this does not load
   GoatCounter's own script.
   ========================================================================== */
(function () {
  "use strict";

  const CODE = ""; // yours in https://<code>.goatcounter.com; while it is empty nothing is sent
  const SITE = "https://seafoamhare.github.io/diagram-style-gallery/";
  const REPO = "https://github.com/SeafoamHare/diagram-style-gallery";
  const STORAGE_SKIP = "skipgc"; // the name GoatCounter's own script uses

  function skipped() {
    try { return localStorage.getItem(STORAGE_SKIP) === "t"; } catch { return false; }
  }

  // Copies of the site, local servers and files opened from disk are not counted.
  function send(fields) {
    if (!CODE || !location.href.startsWith(SITE) || skipped()) return;
    const q = new URLSearchParams({ ...fields, ...(navigator.webdriver && { b: 153 }), rnd: Math.random().toString(36).slice(2) });
    navigator.sendBeacon(`https://${CODE}.goatcounter.com/count?${q}`);
  }

  const count = (name) => send({ p: name, e: "true" });

  // Open the site with #toggle-goatcounter to leave your own visits out, and again to count them.
  if (location.hash === "#toggle-goatcounter") {
    const skip = !skipped();
    try {
      if (skip) localStorage.setItem(STORAGE_SKIP, "t");
      else localStorage.removeItem(STORAGE_SKIP);
      alert(skip ? "這個瀏覽器不再列入統計。\nThis browser is no longer counted." : "這個瀏覽器恢復列入統計。\nThis browser is counted again.");
    } catch { /* storage is off, so there is nothing to remember it with */ }
  }

  const canonical = document.querySelector('link[rel="canonical"]');
  send({
    p: canonical ? new URL(canonical.href).pathname : location.pathname,
    t: document.title,
    r: document.referrer.startsWith(SITE) ? "" : document.referrer,
    q: location.search, // where a campaign link says it came from
  });

  document.addEventListener("click", (e) => {
    const link = e.target.closest(`a[href^="${REPO}"]`);
    if (link) count(link.dataset.visit || "github");
  });

  window.VisitKit = { count };
})();
