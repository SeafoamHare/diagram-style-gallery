/* ==========================================================================
   Diagram Style Gallery — the pieces the home page is made of
   Shared by the page and tools/build.mjs, which writes them into index.html, so
   readers and search engines get the gallery before any script has run. No DOM.
   ========================================================================== */
(function () {
  "use strict";

  const Engine = globalThis.DiagramEngine;
  const Draw = globalThis.DrawKit;
  const esc = Engine.escapeHtml;
  const t = (...args) => globalThis.I18N.t(...args);
  const lang = () => globalThis.I18N.lang;
  const isEn = () => lang() === "en";

  const HERO_STYLES = ["porcelain", "blueprint", "memphis", "sketchy", "synthwave"];
  const HERO_SAMPLES = ["leave-request", "returns", "onboarding", "research", "experiment", "order-system"]; // work, school and software
  // One style per family in turn, so the first screen shows how different they are. The colourful ones come round more often.
  const FAMILY_ORDER = ["color", "art", "color", "concrete", "color", "industrial", "custom", "color", "presets", "interactive"];
  const SHORT_DIAGRAM = { everyday: "日常", architecture: "架構", flowchart: "流程", sequence: "時序" };

  // The English home page lives one folder down and says where the files are.
  const asset = (path) => `${Parts.home}${path}`;

  // Built-in styles carry an `en` block; user and community styles have one language only.
  const field = (s, key) => (isEn() && s.en && s.en[key] ? s.en[key] : s[key]);
  const styleName = (s) => (isEn() && s.enName && !s.recipe ? s.enName : s.name);
  const altName = (s) => (s.recipe ? s.enName : isEn() ? s.name : s.enName);
  const recipeFor = (s) => s.recipe || Draw.recipeOf(s.id, s);

  // Drawn by the engine on this page, as opposed to a hand-made file.
  const isDrawn = (s, diag) => Boolean(s.recipe) || diag === "everyday";
  const drawn = (s, diag, prefix, tag = "div") =>
    `<${tag} class="custom-svg-thumb${diag === "everyday" ? " is-whole" : ""}" style="background:${recipeFor(s).wallColor}">${Engine.renderDiagramSVG(diag, recipeFor(s), prefix)}</${tag}>`;
  const thumbSrc = (s, diag) => asset(`thumbs/${isEn() ? "en/" : ""}${s.id}-${diag}.webp`);

  // `size` is "card" for grid tiles and "full" for large previews.
  function media(s, diag, size, eager) {
    if (s.recipe || (size !== "card" && isDrawn(s, diag))) return drawn(s, diag, `${size}-${s.id}-${diag}`);
    return `<img src="${thumbSrc(s, diag)}" width="960" height="737" alt="${esc(styleName(s))}, ${t(globalThis.DIAGRAM_GALLERY_CATALOG.diagramLabels[diag])}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" />`;
  }

  function interleave(all) {
    const demos = all.filter((s) => Draw.NOT_FOR_PICTURES.includes(s.id)); // pages to look at, not styles to draw in
    const list = all.filter((s) => !demos.includes(s));
    const lead = list.filter((s) => !FAMILY_ORDER.includes(s.category));
    const queues = new Map(FAMILY_ORDER.map((c) => [c, list.filter((s) => s.category === c)]));
    const mixed = [];
    while ([...queues.values()].some((q) => q.length)) for (const c of FAMILY_ORDER) mixed.push(...queues.get(c).splice(0, 1));
    return [...lead, ...mixed, ...demos];
  }

  /* ---- The top of the home page: the text on the left becomes the picture on the right ---- */
  const heroText = () => globalThis.FLOW_EVERYDAY[lang()];
  const heroPic = (s) => media(s, "everyday", "card", true);
  const heroStyles = (getStyle, current) => HERO_STYLES.map((id) => {
    const x = getStyle(id);
    return `<button data-hero="${id}" aria-pressed="${id === current}" class="${id === current ? "active" : ""}"><i style="background:linear-gradient(135deg, ${x.swatches[0].hex} 50%, ${x.cssVars["--color-accent"]} 50%)"></i>${esc(styleName(x).split(/ · |（| × | \/ /)[0])}</button>`;
  }).join("");
  const heroSamples = () => {
    const base = isEn() ? "en/" : "";
    return HERO_SAMPLES.map((id) => globalThis.FLOW_SAMPLES.find((x) => x.id === id))
      .map((x) => `<a class="chip" href="${asset(`${base}templates/${x.id}.html`)}" data-sample="${x.id}">${esc(x[lang()].name)}</a>`).join("")
      + `<a class="chip" href="${asset(`${base}templates.html`)}">${t("全部範本")} →</a>`;
  };

  const tabs = (cats, all, current) => cats.map((cat) => {
    const count = cat.id === "all" ? all.length : all.filter((s) => s.category === cat.id).length;
    const active = current === cat.id;
    return `<button class="cat-tab ${active ? "active" : ""}" aria-pressed="${active}" data-cat="${cat.id}">${t(cat.label)}<span class="n">${count}</span></button>`;
  }).join("");
  const useOptions = (uses) => [{ id: "all", label: "用途不限" }, ...uses].map((u) => `<option value="${u.id}">${t(u.label)}</option>`).join("");

  /* ---- One style in the gallery ---- */
  function card(s, { index = 0, diagram = "everyday", isFav = false, isCmp = false } = {}) {
    const diag = s.diagrams.includes(diagram) ? diagram : s.diagrams[0];
    const name = esc(styleName(s));
    const badge = s.isUserCustom ? `<span class="pill pill-custom">${t("自訂")}</span>`
      : s.isCommunity ? `<span class="pill pill-custom">${t("社群")}</span>` : "";
    const only = diag !== diagram
      ? `<span class="pill pill-note">${t("僅 {0}", s.diagrams.map((d) => t(SHORT_DIAGRAM[d])).join("/"))}</span>` : "";
    const byline = s.author
      ? `<a class="card-author" href="https://github.com/${s.author}" target="_blank" rel="noopener">${t("由 {0} 投稿", `@${s.author}`)}</a>`
      : `<div class="card-en">${esc(isEn() && s.en ? s.en.inspiration : altName(s))}</div>`;

    return `
      <article class="card ${isCmp ? "in-compare" : ""}">
        <div class="card-stage">
          <a class="stage-link" href="#style/${s.id}/${diag}" data-open-id="${s.id}" data-open-diag="${diag}">${media(s, diag, "card", index < 3)}</a>
          <div class="stage-badges"${s.added ? ` data-added="${s.added}"` : ""}>${badge}${only}</div>
          <div class="stage-quick">
            <button class="icon-btn ${isFav ? "fav-on" : ""}" data-fav="${s.id}" aria-pressed="${isFav}" title="${t(isFav ? "取消收藏" : "加入收藏")}" aria-label="${t(isFav ? "取消收藏" : "加入收藏")}">${isFav ? "★" : "☆"}</button>
            <button class="icon-btn ${isCmp ? "cmp-on" : ""}" data-cmp="${s.id}" aria-pressed="${isCmp}" title="${t("加入並排對比（最多 4 套）")}">${t(isCmp ? "✓ 對比中" : "＋ 對比")}</button>
          </div>
        </div>
        <div class="card-body">
          <div class="card-title-row">
            <div>
              <h2 class="card-title" data-open-id="${s.id}" data-open-diag="${diag}">${name}</h2>
              ${byline}
            </div>
            ${s.isUserCustom ? `<div class="card-own">
              <button class="btn btn-sm btn-ghost" data-rename-custom="${s.id}">${t("改名")}</button>
              <button class="btn btn-sm btn-ghost" data-del-custom="${s.id}">${t("刪除")}</button>
            </div>` : ""}
          </div>
          <p class="card-summary">${esc(s.isCommunity ? s.inspiration : field(s, "summary"))}</p>
          <button class="btn card-use" data-use="${s.id}">${t("用這套畫我的圖")}</button>
        </div>
      </article>`;
  }

  const inviteCard = () => `
    <article class="card card-invite">
      <div class="invite-mark" aria-hidden="true">＋</div>
      <h2 class="card-title">${t("這裡留給你的風格")}</h2>
      <p>${t("改一套成你喜歡的樣子，在「更多」裡按投稿。收錄後卡片會標上你的 GitHub 帳號。")}</p>
      <div class="card-actions">
        <button class="btn btn-sm" data-start-composer>${t("開始做一套")}</button>
        <a class="btn btn-sm" href="${Draw.REPO}/blob/main/CONTRIBUTING.md" target="_blank" rel="noopener">${t("怎麼投稿")}</a>
      </div>
    </article>`;

  const Parts = globalThis.HomeParts = {
    home: globalThis.document ? document.documentElement.dataset.home || "" : "",
    HERO_STYLES, field, styleName, altName, recipeFor, isDrawn, drawn, thumbSrc, media, interleave,
    heroText, heroPic, heroStyles, heroSamples, tabs, useOptions, card, inviteCard,
  };
})();
