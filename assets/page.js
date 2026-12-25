/* The buttons on the static pages: copy, share, and draw what was pasted. Without scripts the pages still read well. */
(function () {
  "use strict";
  const en = document.documentElement.lang === "en";
  const say = (zh, english) => (en ? english : zh);

  let timer = null;
  const note = document.createElement("p");
  note.className = "note";
  note.setAttribute("role", "status");
  document.body.append(note);
  function tell(text) {
    note.textContent = text;
    note.classList.add("on");
    clearTimeout(timer);
    timer = setTimeout(() => note.classList.remove("on"), 2400);
  }

  function copy(text) {
    const done = () => tell(say("已複製", "Copied"));
    const byHand = () => {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.cssText = "position:fixed;opacity:0";
      document.body.append(area);
      area.select();
      try { if (document.execCommand("copy")) done(); else throw new Error(); } catch { tell(say("複製失敗，請手動選取", "Copying failed. Select the text by hand.")); }
      area.remove();
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, byHand);
    else byHand();
  }

  document.addEventListener("click", (e) => {
    const from = e.target.closest("[data-copy], [data-share]");
    if (!from) return;
    if (from.dataset.copy !== undefined) {
      copy(from.dataset.copy || document.getElementById(from.getAttribute("aria-controls")).textContent);
      return;
    }
    const url = document.querySelector('link[rel="canonical"]').href;
    const phone = window.matchMedia("(max-width: 960px)").matches;
    if (navigator.share && phone) navigator.share({ title: document.title, url }).catch((err) => { if (err.name !== "AbortError") copy(url); });
    else copy(url);
  });

  for (const form of document.querySelectorAll("form.paste")) {
    const area = form.querySelector("textarea");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!area.value.trim()) { area.focus(); return; }
      location.href = `${form.getAttribute("action")}#draw/${form.dataset.style}/${encodeURIComponent(area.value)}`;
    });
  }
})();
