(function () {
  "use strict";

  const DATA = window.DIAGRAM_GALLERY_CATALOG;
  const E = window.DiagramEngine;
  const Share = window.ShareKit;
  const Composer = window.StyleComposer;
  const { t } = window.I18N;
  const byId = (id) => document.getElementById(id);
  const esc = E.escapeHtml;

  const STORAGE_FAV = "dsg_favorites_v1";
  const STORAGE_THEME = "dsg_theme_v1";
  const STUDIES = ["architecture", "flowchart", "sequence"]; // drawn by hand for each style
  const DIAGRAMS = ["everyday", ...STUDIES];
  const SHORT_DIAGRAM = { everyday: "日常", architecture: "架構", flowchart: "流程", sequence: "時序" };
  const HERO_STYLES = ["porcelain", "blueprint", "memphis", "sketchy", "synthwave"];
  // One style per family in turn, so the first screen shows how different they are.
  const FAMILY_ORDER = ["color", "art", "color", "concrete", "color", "industrial", "custom", "color", "presets", "interactive"]; // whose turn it is; the colourful ones come round more often
  const isEn = () => window.I18N.lang === "en";
  const isNarrow = () => window.matchMedia("(max-width: 960px)").matches;

  const state = {
    viewMode: "gallery", // gallery | composer
    category: "all",
    diagram: "everyday",
    mode: "all",
    use: "all",
    query: "",
    onlyFavs: false,
    favorites: new Set([loadJson(STORAGE_FAV, [])].flat()),
    customStyles: [],
    communityStyles: [],
    compareIds: [],
    compareOpen: false,
    inspectorId: null,
    inspectorDiagram: "everyday",
    compareView: "grid",
    compareDiagram: "everyday",
    splitLeft: null,
    splitRight: null,
    splitPct: 50,
  };

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch { return fallback; }
  }

  function saveFavorites() {
    try { localStorage.setItem(STORAGE_FAV, JSON.stringify([...state.favorites])); } catch {}
  }

  /* ---- Theme & Language ---- */
  function initTheme() {
    let saved = null;
    try { saved = localStorage.getItem(STORAGE_THEME); } catch {}
    if (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches) saved = "dark";
    document.documentElement.setAttribute("data-theme", saved === "dark" ? "dark" : "light");
  }

  function toggleTheme() {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem(STORAGE_THEME, next); } catch {}
    renderHeader();
  }

  function renderHeader() {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const themeName = t(isDark ? "切換成淺色" : "切換成深色");
    byId("btnTheme").textContent = isDark ? "☀" : "☾";
    byId("btnTheme").title = themeName;
    byId("btnTheme").setAttribute("aria-label", themeName);
    byId("btnLang").textContent = isEn() ? "中文" : "English";
  }

  /* ---- Toast, Clipboard, Sharing ---- */
  let toastTimer = null;
  function showToast(msg, ms = 2400) {
    const el = byId("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), ms);
  }

  function copyText(text, label) {
    const ok = () => showToast(t("已複製 {0}", label));
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(ok).catch(() => fallbackCopy(text, ok));
    } else {
      fallbackCopy(text, ok);
    }
  }

  function fallbackCopy(text, cb) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); cb(); } catch { showToast(t("複製失敗，請手動選取")); }
    document.body.removeChild(ta);
  }

  // Phones get the system share sheet; everywhere else the link goes to the clipboard.
  function shareLink(url, title) {
    if (navigator.share && isNarrow()) {
      navigator.share({ title, url }).catch((err) => { if (err.name !== "AbortError") copyText(url, t("連結")); });
    } else {
      copyText(url, t("連結"));
    }
  }

  /* ---- Style Lookups ---- */
  function allStyles() {
    return [...state.customStyles, ...DATA.styles, ...state.communityStyles];
  }

  function getStyle(id) {
    return allStyles().find((s) => s.id === id);
  }

  function resolveDiagram(style, preferred) {
    return style.diagrams.includes(preferred) ? preferred : style.diagrams[0];
  }

  // Built-in styles carry an `en` block; user and community styles have one language only.
  function field(s, key) {
    return isEn() && s.en && s.en[key] ? s.en[key] : s[key];
  }
  const styleName = (s) => (isEn() && s.enName && !s.recipe ? s.enName : s.name);
  const altName = (s) => (s.recipe ? s.enName : isEn() ? s.name : s.enName);
  const swatchName = (s, i) => (isEn() && s.en ? s.en.swatches[i] : s.swatches[i].name);
  const promptOf = (s) => (s.recipe ? E.buildPromptFromRecipe(s.recipe, s.name) : field(s, "prompt"));
  const diagramLabel = (d) => t(DATA.diagramLabels[d]);

  const recipeFor = (s) => s.recipe || window.DrawKit.recipeOf(s.id, s);
  // Drawn by the engine on this page, as opposed to a hand-made file.
  const isDrawn = (s, diag) => Boolean(s.recipe) || diag === "everyday";
  const drawn = (s, diag, prefix, tag = "div") =>
    `<${tag} class="custom-svg-thumb${diag === "everyday" ? " is-whole" : ""}" style="background:${recipeFor(s).wallColor}">${E.renderDiagramSVG(diag, recipeFor(s), prefix)}</${tag}>`;
  const thumbSrc = (s, diag) => Share.asset(`thumbs/${isEn() ? "en/" : ""}${s.id}-${diag}.webp`);

  // Small picture for the style picker; the name is written next to it.
  function thumbnail(s) {
    if (s.recipe) return drawn(s, "everyday", `pick-${s.id}`, "span");
    return `<img src="${thumbSrc(s, "everyday")}" width="960" height="737" alt="" loading="lazy" decoding="async" />`;
  }

  // `size` is "card" for grid tiles and "full" for large previews.
  function mediaFor(s, diag, size, eager) {
    if (s.recipe || (size !== "card" && isDrawn(s, diag))) return drawn(s, diag, `${size}-${s.id}-${diag}`);
    return `<img src="${thumbSrc(s, diag)}" width="960" height="737" alt="${esc(styleName(s))}, ${diagramLabel(diag)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" />`;
  }

  /* ---- The top of the home page: the text on the left becomes the picture on the right ---- */
  let heroStyle = HERO_STYLES[0];
  function renderHero() {
    const s = getStyle(heroStyle);
    byId("heroText").textContent = window.FLOW_EVERYDAY[window.I18N.lang];
    byId("heroPic").innerHTML = mediaFor(s, "everyday", "card", true);
    byId("heroStyles").innerHTML = HERO_STYLES.map((id) => {
      const x = getStyle(id);
      return `<button data-hero="${id}" aria-pressed="${id === heroStyle}" class="${id === heroStyle ? "active" : ""}"><i style="background:linear-gradient(135deg, ${x.swatches[0].hex} 50%, ${x.cssVars["--color-accent"]} 50%)"></i>${esc(styleName(x).split(/ · |（| × | \/ /)[0])}</button>`;
    }).join("");
    byId("heroSamples").innerHTML = window.FLOW_SAMPLES.slice(0, 6).map((x) => `<button class="chip" data-sample="${x.id}">${esc(x[window.I18N.lang].name)}</button>`).join("")
      + `<a class="chip" href="${Share.asset(isEn() ? "en/templates.html" : "templates.html")}">${t("全部範本")} →</a>`;
  }

  function startSample(id) {
    if (!Composer.useSample(id)) return false;
    Composer.pictureFirst(true);
    if (state.viewMode === "composer") syncUrl("replace");
    else goTo("composer");
    return true;
  }

  /* ---- Views & Routes ----
     #style/<id>[/<diagram>]  #compare/<id>,<id>[/<diagram>]  #composer[/<diagram>[/<preset>]]
     #template/<id>[/<preset>]  #draw/<preset>/<percent-encoded text>  #r/<recipe>
     #composer alone is the visitor's own diagram. */
  function routeHash() {
    if (state.inspectorId) return `#style/${state.inspectorId}/${state.inspectorDiagram}`;
    if (state.compareOpen) return `#compare/${state.compareIds.join(",")}/${state.compareDiagram}`;
    if (state.viewMode !== "composer") return "";
    if (Composer.isBorrowed() && Share.IS_SHARED.test(location.hash)) return location.hash; // until the visitor changes something
    const template = Composer.openTemplate();
    if (template) return `#template/${template}`;
    const diagram = Composer.diagram(); // kept in the address so a reload shows the same diagram
    return diagram === "mine" ? "#composer" : `#composer/${diagram}`;
  }

  // push: a new step the Back button can undo. replace: the same step with other details.
  function syncUrl(how) {
    const hash = routeHash();
    if (hash === location.hash) return;
    const url = hash || location.pathname + location.search;
    try {
      history[how === "push" ? "pushState" : "replaceState"]({ depth: ((history.state && history.state.depth) || 0) + (how === "push" ? 1 : 0) }, "", url);
    } catch { /* some browsers refuse history changes on file:// pages */ }
  }

  // Close a dialog by going back when we opened it, so Back never reopens it.
  function leaveDialog(close) {
    if (history.state && history.state.depth > 0) history.back();
    else { close(); syncUrl("replace"); }
  }

  function applyRoute() {
    const [head, ...rest] = location.hash.slice(1).split("/");
    if (head === "style" && getStyle(rest[0])) {
      if (state.compareOpen) hideCompare();
      showInspector(rest[0], rest[1]);
      return;
    }
    if (head === "compare") {
      const ids = (rest[0] || "").split(",").filter((id, i, all) => getStyle(id) && all.indexOf(id) === i).slice(0, 4);
      if (ids.length >= 2) {
        if (state.inspectorId) hideInspector();
        state.compareIds = ids;
        renderCompareDock();
        showCompare(DIAGRAMS.includes(rest[1]) ? rest[1] : state.diagram);
        return;
      }
    }
    if (state.inspectorId) hideInspector();
    if (state.compareOpen) hideCompare();
    if (["r", "draw", "template"].includes(head)) Composer.pictureFirst(true);

    if (head === "r") {
      setViewMode("composer");
      const shared = Share.decodeRecipe(rest[0] || "", Composer.BASE_RECIPE);
      if (shared) Composer.openShared(shared);
      else syncUrl("replace");
      showToast(t(!shared ? "連結中的配方無法讀取" : shared.mine ? "已開啟連結裡的圖，你改的是自己的一份" : "已套用連結裡的風格"));
      return;
    }
    if (head === "draw") {
      setViewMode("composer");
      const { styleId, source, paper } = Share.decodeDraw(location.hash);
      const known = Share.findStyleId(styleId);
      if (source.trim()) Composer.openShared({ ...Composer.preset(known || window.DrawKit.DEFAULT_STYLE), diagram: "mine", mine: { source, paper } });
      else {
        if (known) Composer.pickStyle(known);
        Composer.setDiagram("mine");
        syncUrl("replace");
      }
      if (!source.trim()) showToast(t("連結裡沒有圖的文字，請對方重新傳一次完整的連結"), 6000);
      else if (styleId && !known) showToast(t("找不到連結中的風格"));
      return;
    }
    if (head === "composer") {
      if (getStyle(rest[1])) Composer.pickStyle(rest[1]);
      if ([...STUDIES, "mine"].includes(rest[0])) Composer.setDiagram(rest[0]);
      else if (!rest[0]) Composer.setDiagram("mine");
      setViewMode("composer");
      syncUrl("replace"); // Coming Back here must not reload the preset over later edits.
      return;
    }
    if (head === "template" && Composer.useSample(rest[0])) {
      if (getStyle(rest[1])) Composer.pickStyle(rest[1]);
      setViewMode("composer");
      syncUrl("replace");
      return;
    }
    if (head === "style" || head === "compare") {
      showToast(t("找不到連結中的風格"));
      syncUrl("replace");
    }
    if (head !== "galleryGrid") setViewMode("gallery");
  }

  function setViewMode(mode) {
    const changed = state.viewMode !== mode;
    state.viewMode = mode;
    document.body.dataset.view = mode;
    byId("galleryView").classList.toggle("active", mode === "gallery");
    byId("composerView").classList.toggle("active", mode === "composer");
    if (mode === "composer") Composer.render();
    // The button that switched views is gone now; its counterpart sits in the same place.
    if (changed && !document.activeElement.getClientRects().length) byId(mode === "composer" ? "btnModeGallery" : "btnModeComposer").focus({ preventScroll: true });
    renderCompareDock();
    if (changed) window.scrollTo({ top: 0 });
  }

  function goTo(mode) {
    if (state.viewMode === mode) return;
    setViewMode(mode);
    syncUrl("push");
  }

  function openInComposer(id) {
    if (!getStyle(id)) return;
    if (state.inspectorId) hideInspector();
    if (state.compareOpen) hideCompare();
    Composer.pickStyle(id);
    Composer.setDiagram("mine");
    setViewMode("composer");
    syncUrl("push");
  }

  function startMine() {
    Composer.pictureFirst(false);
    Composer.setDiagram("mine");
    goTo("composer");
    if (!isNarrow()) byId("mineSource").focus({ preventScroll: true }); // on a phone the keyboard would hide the page
  }

  function refreshCustomStyles() {
    state.customStyles = Composer.loadCustomStyles();
    renderHeader();
    renderCategoryTabs();
    renderGallery();
  }

  /* ---- Filters ---- */
  function getFilteredStyles() {
    const q = state.query.trim().toLowerCase();
    const list = allStyles().filter((s) => {
      if (state.onlyFavs && !state.favorites.has(s.id)) return false;
      if (state.category !== "all" && s.category !== state.category) return false;
      if (state.mode !== "all" && s.mode !== state.mode) return false;
      if (state.use !== "all" && !(s.uses || []).includes(state.use)) return false;
      if (!q) return true;
      const hay = [
        s.id, s.name, s.enName, s.inspiration, s.summary, s.bestFor, s.author || "", s.searchWords || "",
        ...s.tags, ...s.tags.map((x) => window.I18N.EN[x] || ""), ...s.swatches.map((w) => `${w.name} ${w.hex}`),
        ...(s.en ? [s.en.inspiration, s.en.summary, s.en.bestFor, ...s.en.swatches] : []),
      ].join(" ").toLowerCase();
      return q.split(/\s+/).every((word) => hay.includes(word));
    });
    return state.category === "all" ? interleaveFamilies(list) : list;
  }

  function interleaveFamilies(all) {
    const demos = all.filter((s) => window.DrawKit.NOT_FOR_PICTURES.includes(s.id)); // pages to look at, not styles to draw in
    const list = all.filter((s) => !demos.includes(s));
    const lead = list.filter((s) => !FAMILY_ORDER.includes(s.category));
    const queues = new Map(FAMILY_ORDER.map((c) => [c, list.filter((s) => s.category === c)]));
    const mixed = [];
    while ([...queues.values()].some((q) => q.length)) for (const c of FAMILY_ORDER) mixed.push(...queues.get(c).splice(0, 1));
    return [...lead, ...mixed, ...demos];
  }

  function renderCategoryTabs() {
    const cats = [...DATA.categories];
    if (state.communityStyles.length) cats.push({ id: "community", label: "社群投稿" });
    if (state.customStyles.length) cats.splice(1, 0, { id: "custom-user", label: "✦ 我的自訂" });
    if (!cats.some((c) => c.id === state.category)) state.category = "all";
    const listAll = allStyles();
    byId("categoryTabs").innerHTML = cats.map((cat) => {
      const count = cat.id === "all" ? listAll.length : listAll.filter((s) => s.category === cat.id).length;
      const active = state.category === cat.id;
      return `<button class="cat-tab ${active ? "active" : ""}" aria-pressed="${active}" data-cat="${cat.id}">${t(cat.label)}<span class="n">${count}</span></button>`;
    }).join("");
  }

  /* ---- Gallery ---- */
  function renderCard(s, index) {
    const diag = resolveDiagram(s, state.diagram);
    const isFav = state.favorites.has(s.id);
    const isCmp = state.compareIds.includes(s.id);
    const name = esc(styleName(s));
    const badge = s.isUserCustom ? `<span class="pill pill-custom">${t("自訂")}</span>`
      : s.isCommunity ? `<span class="pill pill-custom">${t("社群")}</span>` : "";
    const only = diag !== state.diagram
      ? `<span class="pill pill-note">${t("僅 {0}", s.diagrams.map((d) => t(SHORT_DIAGRAM[d])).join("/"))}</span>` : "";
    const byline = s.author
      ? `<a class="card-author" href="https://github.com/${s.author}" target="_blank" rel="noopener">${t("由 {0} 投稿", `@${s.author}`)}</a>`
      : `<div class="card-en">${esc(altName(s))}</div>`;

    return `
      <article class="card ${isCmp ? "in-compare" : ""}">
        <div class="card-stage">
          <a class="stage-link" href="#style/${s.id}/${diag}" data-open-id="${s.id}" data-open-diag="${diag}">${mediaFor(s, diag, "card", index < 3)}</a>
          <div class="stage-badges">${badge}${only}</div>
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

  const INVITE_CARD = () => `
    <article class="card card-invite">
      <div class="invite-mark" aria-hidden="true">＋</div>
      <h2 class="card-title">${t("這裡留給你的風格")}</h2>
      <p>${t("改一套成你喜歡的樣子，在「更多」裡按投稿。收錄後卡片會標上你的 GitHub 帳號。")}</p>
      <div class="card-actions">
        <button class="btn btn-sm" data-start-composer>${t("開始做一套")}</button>
        <a class="btn btn-sm" href="${Share.REPO}/blob/main/CONTRIBUTING.md" target="_blank" rel="noopener">${t("怎麼投稿")}</a>
      </div>
    </article>`;

  function renderGallery() {
    const favBtn = byId("btnFavOnly");
    if (!state.favorites.size) state.onlyFavs = false;
    favBtn.hidden = !state.favorites.size;
    favBtn.textContent = t("★ 收藏 ({0})", state.favorites.size);
    favBtn.classList.toggle("active", state.onlyFavs);
    favBtn.setAttribute("aria-pressed", state.onlyFavs);
    const list = getFilteredStyles();
    const total = allStyles().length;
    byId("resultMeta").textContent = list.length === total ? "" : t("顯示 {0} / {1} 套風格", list.length, total);

    if (!list.length) {
      byId("galleryGrid").innerHTML = `
        <div class="empty-state" style="grid-column:1/-1">
          <h3>${t("沒有符合條件的風格")}</h3>
          <p>${t("試試別的關鍵字，或清除篩選。")}</p>
          <button class="btn" id="btnResetFilters" style="margin-top:0.85rem">${t("重設全部篩選")}</button>
        </div>`;
      byId("btnResetFilters").onclick = resetAllFilters;
      return;
    }
    const unfiltered = !state.query && !state.onlyFavs && state.mode === "all" && state.use === "all" && ["all", "community"].includes(state.category);
    byId("galleryGrid").innerHTML = list.map(renderCard).join("") + (unfiltered ? INVITE_CARD() : "");
  }

  function resetAllFilters() {
    Object.assign(state, { category: "all", mode: "all", use: "all", query: "", onlyFavs: false });
    byId("searchInput").value = "";
    syncFilterUI();
    renderGallery();
  }

  function syncFilterUI() {
    renderCategoryTabs();
    byId("useSelect").innerHTML = [{ id: "all", label: "用途不限" }, ...DATA.uses].map((u) => `<option value="${u.id}">${t(u.label)}</option>`).join("");
    byId("useSelect").value = state.use;
    byId("modeSelect").value = state.mode;
    byId("diagramSelect").value = state.diagram;
  }

  // Re-rendering replaces the pressed button, so hand focus to its successor.
  function keepFocus(selector, update) {
    const had = document.activeElement && document.activeElement.matches(selector);
    update();
    if (had) { const next = document.querySelector(selector); if (next) next.focus({ preventScroll: true }); }
  }

  function toggleFavorite(id) {
    if (state.favorites.has(id)) {
      state.favorites.delete(id);
    } else {
      state.favorites.add(id);
    }
    saveFavorites();
    keepFocus(`[data-fav="${id}"]`, renderGallery);
  }

  function toggleCompare(id) {
    const idx = state.compareIds.indexOf(id);
    if (idx >= 0) {
      state.compareIds.splice(idx, 1);
    } else {
      if (state.compareIds.length >= 4) {
        showToast(t("並排對比最多可選 4 套風格"));
        return;
      }
      state.compareIds.push(id);
    }
    renderCompareDock();
    keepFocus(`[data-cmp="${id}"]`, renderGallery);
    if (state.inspectorId === id) renderInspector();
  }

  function renderCompareDock() {
    byId("compareDock").classList.toggle("visible", state.compareIds.length > 0 && state.viewMode === "gallery");
    byId("dockChips").innerHTML = state.compareIds.map(getStyle).filter(Boolean).map((s) =>
      `<span class="dock-chip">${esc(styleName(s))} <button data-remove-cmp="${s.id}" aria-label="${t("移除 {0}", esc(styleName(s)))}">×</button></span>`
    ).join("");
    const goBtn = byId("btnOpenCompare");
    goBtn.disabled = state.compareIds.length < 2;
    goBtn.textContent = state.compareIds.length < 2 ? t("再選 1 套即可對比") : t("開始並排對比 ({0})", state.compareIds.length);
  }

  /* ---- Dialog plumbing: background goes inert, focus moves in and returns ---- */
  let returnFocus = null;
  function openDialog(modal) {
    if (!modal.classList.contains("open")) {
      const el = document.activeElement;
      returnFocus = el && el !== document.body ? el.dataset.openId ? `[data-open-id="${el.dataset.openId}"]` : el.id ? `#${el.id}` : null : null;
    }
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    document.querySelectorAll("[data-bg]").forEach((el) => { el.inert = true; });
    modal.querySelector(".modal-panel").focus({ preventScroll: true });
  }

  function closeDialog(modal) {
    modal.classList.remove("open");
    document.body.style.overflow = "";
    document.querySelectorAll("[data-bg]").forEach((el) => { el.inert = false; });
    const target = returnFocus && document.querySelector(returnFocus);
    if (target) target.focus({ preventScroll: true });
    returnFocus = null;
  }

  /* ---- Inspector ---- */
  function openInspector(id, diag) {
    if (!getStyle(id)) return;
    showInspector(id, diag || state.diagram);
    syncUrl("push");
  }

  function showInspector(id, diag) {
    const wasOpen = Boolean(state.inspectorId);
    state.inspectorId = id;
    state.inspectorDiagram = resolveDiagram(getStyle(id), diag || state.diagram);
    if (!wasOpen) openDialog(byId("inspectorModal"));
    renderInspector();
  }

  function hideInspector() {
    state.inspectorId = null;
    byId("inspectorStageWrap").innerHTML = "";
    closeDialog(byId("inspectorModal"));
  }

  const closeInspector = () => leaveDialog(hideInspector);

  function setInspectorDiagram(d) {
    if (!getStyle(state.inspectorId).diagrams.includes(d)) return;
    state.inspectorDiagram = d;
    renderInspector();
    syncUrl("replace");
  }

  function stepInspector(delta) {
    const list = getFilteredStyles();
    if (!list.length) return;
    const idx = list.findIndex((s) => s.id === state.inspectorId);
    const next = list[(idx + delta + list.length) % list.length];
    state.inspectorId = next.id;
    state.inspectorDiagram = resolveDiagram(next, state.inspectorDiagram);
    renderInspector();
    syncUrl("replace");
  }

  // Specimens are authored in Chinese. The English UI loads a translated copy instead.
  async function showSpecimen(wrap, s, diag) {
    const title = `${esc(styleName(s))}, ${diagramLabel(diag)}`;
    if (!isEn()) {
      wrap.innerHTML = `<iframe src="${Share.asset(s.files[diag])}" title="${title}"></iframe>`;
      return;
    }
    wrap.innerHTML = mediaFor(s, diag, "full", true);
    try {
      const html = await Share.fetchSpecimen(s.files[diag]);
      if (state.inspectorId !== s.id || state.inspectorDiagram !== diag) return;
      wrap.innerHTML = `<iframe srcdoc="${esc(html)}" title="${title}"></iframe>`;
    } catch { /* offline or file://: the preview stays */ }
  }

  const inspectedSVG = async (s, diag, prefix) =>
    (isDrawn(s, diag) ? E.renderDiagramSVG(diag, recipeFor(s), prefix) : Share.specimenSVG(await Share.fetchSpecimen(s.files[diag])));

  /* ---- Enlarged view, shared by the inspector (phones) and "my diagram" ---- */
  const zoom = { scale: 1, width: 0 };
  function setZoom(scale) {
    const body = byId("zoomBody");
    const next = Math.min(4, Math.max(0.1, scale));
    const midX = (body.scrollLeft + body.clientWidth / 2) / zoom.scale;
    const midY = (body.scrollTop + body.clientHeight / 2) / zoom.scale;
    zoom.scale = next;
    body.querySelector("svg, img").style.width = `${Math.round(zoom.width * next)}px`;
    body.scrollTo(midX * next - body.clientWidth / 2, midY * next - body.clientHeight / 2);
    byId("zoomLevel").textContent = `${Math.round(next * 100)}%`;
  }

  function openZoom(markup, background) {
    const body = byId("zoomBody");
    body.style.background = background;
    body.innerHTML = markup;
    const svg = body.querySelector("svg");
    if (svg) { svg.removeAttribute("width"); svg.removeAttribute("height"); svg.removeAttribute("style"); }
    zoom.width = svg ? svg.viewBox.baseVal.width : 960;
    zoom.scale = 1;
    byId("zoomDialog").showModal();
    // A step of its own in the history, so Back closes the picture and not the page under it.
    try { history.pushState({ depth: ((history.state && history.state.depth) || 0) + 1, zoom: true }, ""); } catch { /* file:// in some browsers */ }
    const fit = body.clientWidth / zoom.width;
    const height = svg ? svg.viewBox.baseVal.height : 0;
    const whole = Math.min(fit, height ? body.clientHeight / height : fit);
    // Phones start with about half the picture across, large enough to read without losing the whole.
    // A picture larger than the screen both ways starts as a whole: its corner may well be empty.
    if (isNarrow()) setZoom(Math.max(0.65, Math.min(1, fit * 2)));
    else setZoom(fit < 1 && height > body.clientHeight ? whole : Math.max(1, Math.min(2, fit)));
    body.scrollTo(0, 0);
    const first = body.querySelector("[data-node]");
    if (first && isNarrow()) first.scrollIntoView({ block: "nearest", inline: "center" });
  }

  // Click a spot to read it, click again to step back.
  function zoomAt(e, scale) {
    const body = byId("zoomBody");
    const pic = body.querySelector("svg, img");
    if (!pic) return;
    const from = pic.getBoundingClientRect();
    const [fx, fy] = [(e.clientX - from.left) / from.width, (e.clientY - from.top) / from.height];
    setZoom(scale);
    const to = pic.getBoundingClientRect();
    body.scrollBy(to.left + fx * to.width - e.clientX, to.top + fy * to.height - e.clientY);
  }

  function closeZoom() {
    if (history.state && history.state.zoom) history.back();
    else byId("zoomDialog").close();
  }

  async function zoomInspected() {
    const s = getStyle(state.inspectorId);
    const diag = state.inspectorDiagram;
    const wall = s.recipe ? s.recipe.wallColor : (s.cssVars && s.cssVars["--color-paper"]) || s.swatches[0].hex;
    let markup;
    try { markup = await inspectedSVG(s, diag, "zoom"); } catch { markup = mediaFor(s, diag, "zoom", true); }
    if (state.inspectorId === s.id) openZoom(markup, wall);
  }

  async function downloadInspected(kind) {
    const s = getStyle(state.inspectorId);
    const diag = state.inspectorDiagram;
    try {
      const svg = await inspectedSVG(s, diag, "dsg");
      showToast(t("已下載 {0}", await Share.download(kind, `${s.id}-${diag}`, svg)));
      if (window.VisitKit) window.VisitKit.count("download-sample");
    } catch {
      showToast(t("匯出失敗，請改用線上版網站再試"));
    }
  }

  // One text that works in any chat: the style, where the full spec is, and a place for the content.
  function promptForAI(prompt, spec, content, styleId) {
    return [
      prompt,
      styleId && Composer.preset(styleId) ? window.DrawKit.agentShortcut(styleId, window.I18N.lang) : "",
      spec ? t("完整規格在 {0} ，能開網頁的話請先讀完再畫。", spec) : "",
      content ? `${t("我的圖：")}\n\n\`\`\`\n${content.trim()}\n\`\`\`` : t("我的圖：（把你的步驟、系統說明或 Mermaid 貼在這裡）"),
    ].filter(Boolean).join("\n\n");
  }

  function specUrl(id) {
    return `${Share.siteBase()}profiles/${id}${isEn() ? ".en" : ""}.md`;
  }

  function cssVariables(s) {
    const vars = s.cssVars ? Object.entries(s.cssVars).map(([k, v]) => `  ${k}: ${v};`) : [];
    return `:root {\n${[...vars, ...s.swatches.map((w, i) => `  --swatch-${i + 1}: ${w.hex}; /* ${swatchName(s, i)} */`)].join("\n")}\n}`;
  }

  function renderInspector() {
    const s = getStyle(state.inspectorId);
    const diag = state.inspectorDiagram;
    // On phones the full page would shrink to a sliver, so show the picture edge to edge.
    const live = !isNarrow();

    byId("inspectorTitle").textContent = styleName(s);
    byId("inspectorDiagramSwitch").innerHTML = DIAGRAMS.map((d) =>
      `<button class="${d === diag ? "active" : ""}" aria-pressed="${d === diag}" data-insp-diag="${d}" ${s.diagrams.includes(d) ? "" : "disabled"}>${diagramLabel(d)}</button>`
    ).join("");

    const wrap = byId("inspectorStageWrap");
    if (diag === "everyday" && live) wrap.innerHTML = mediaFor(s, diag, "full", true);
    else if (s.recipe && live) wrap.innerHTML = `<iframe srcdoc="${esc(E.buildStandaloneHTML(diag, s.recipe, s.name))}" title="${esc(s.name)}"></iframe>`;
    else if (live) showSpecimen(wrap, s, diag);
    else wrap.innerHTML = `<button class="stage-tap" data-zoom-inspected aria-label="${t("放大")}">${mediaFor(s, diag, "full", true)}<span class="btn btn-sm">⤢ ${t("放大")}</span></button>`;

    renderSidebar(s);
  }

  async function openRaw(path) {
    const tab = window.open("", "_blank");
    try {
      tab.location = isEn() ? URL.createObjectURL(new Blob([await Share.fetchSpecimen(path)], { type: "text/html" })) : new URL(Share.asset(path), location.href).href;
    } catch { tab.location = new URL(Share.asset(path), location.href).href; }
  }

  function renderSidebar(s) {
    const isCmp = state.compareIds.includes(s.id);
    const isFav = state.favorites.has(s.id);
    const palettes = s.swatches.map((w, i) => `
      <button class="palette-item" data-copy-hex="${w.hex}" data-copy-name="${esc(swatchName(s, i))}">
        <span class="palette-dot" style="background:${w.hex}"></span>
        <span class="palette-info">
          <span class="palette-name">${esc(swatchName(s, i))}</span>
          <span class="palette-hex">${w.hex}</span>
        </span>
      </button>`).join("");

    const moreOpen = byId("sideMore") && byId("sideMore").open;
    byId("inspectorSidebar").innerHTML = `
      <div class="side-btns side-primary">
        <button class="btn btn-accent" id="btnSideMine">${t("用這套畫我的圖")}</button>
        <button class="btn" id="btnSideCopyPrompt">${t("複製給 AI")}</button>
      </div>
      <div class="side-section">
        <p class="side-text"><strong style="color:var(--ink)">${esc(field(s, "inspiration"))}</strong></p>
        <p class="side-text">${esc(field(s, "summary"))}</p>
        <p class="side-text"><strong>${t("適用情境：")}</strong>${esc(field(s, "bestFor"))}</p>
        ${s.author ? `<p class="side-text"><a class="card-author" href="https://github.com/${s.author}" target="_blank" rel="noopener">${t("由 {0} 投稿", `@${s.author}`)}</a></p>` : ""}
        ${s.basedOn ? `<p class="side-text"><a class="card-author" href="${DATA.sources[s.basedOn].url}" target="_blank" rel="noopener">${t("改作自 {0} 的 {1}（MIT 授權）", DATA.sources[s.basedOn].holder, s.basedOn)}</a></p>` : ""}
      </div>
      <div class="side-section">
        <h4>${t("色票（點一下複製）")}</h4>
        <div class="palette-list">${palettes}</div>
      </div>
      <div class="side-pair">
        <button class="btn btn-sm" id="btnSideFav" aria-pressed="${isFav}">${t(isFav ? "★ 已收藏" : "☆ 收藏")}</button>
        <button class="btn btn-sm ${isCmp ? "active" : ""}" id="btnSideCmp" aria-pressed="${isCmp}">${t(isCmp ? "✓ 已在對比" : "＋ 加入對比")}</button>
      </div>
      <details class="side-more" id="sideMore" ${moreOpen ? "open" : ""}>
        <summary>${t("下載與開發者選項")}</summary>
        <div class="side-pair">
          <button class="btn btn-sm" id="btnSideSvg">${t("下載 SVG")}</button>
          <button class="btn btn-sm" id="btnSidePng">${t("下載 PNG")}</button>
          ${s.recipe ? "" : `
          <button class="btn btn-sm" id="btnSideSpec" title="${t("含尺寸、字級、線寬與可直接貼用的 SVG 定義")}">${t("複製完整規格")}</button>
          ${isDrawn(s, state.inspectorDiagram) ? "" : `<button class="btn btn-sm" id="btnSideRaw">${t("開原始 HTML")}</button>`}`}
          <button class="btn btn-sm" id="btnSideCss">${t("複製 CSS 變數")}</button>
          <button class="btn btn-sm" id="btnSideCopyJson">${t("複製 JSON")}</button>
        </div>
      </details>`;

    const name = styleName(s);
    const on = (id, fn) => { if (byId(id)) byId(id).onclick = fn; };
    on("btnSideMine", () => openInComposer(s.id));
    on("btnSideCopyPrompt", () => copyText(promptForAI(promptOf(s), s.recipe ? "" : specUrl(s.id), "", s.id), t("「{0}」的說明，貼給 AI 就能照著畫", name)));
    on("btnSideCss", () => copyText(cssVariables(s), t("CSS 變數")));
    on("btnSideSpec", async () => {
      try {
        const res = await fetch(specUrl(s.id));
        if (!res.ok) throw new Error(res.status);
        copyText(await res.text(), t("完整規格"));
      } catch { copyText(specUrl(s.id), t("完整規格")); }
    });
    on("btnSideRaw", () => openRaw(s.files[state.inspectorDiagram]));
    on("btnSideSvg", () => downloadInspected("svg"));
    on("btnSidePng", () => downloadInspected("png"));
    on("btnSideCopyJson", () => copyText(JSON.stringify(s.recipe || {
      id: s.id, name: s.name, enName: s.enName, mode: s.mode,
      swatches: s.swatches, cssVars: s.cssVars, tags: s.tags, prompt: field(s, "prompt"),
    }, null, 2), `${s.id} JSON`));
    on("btnSideCmp", () => { toggleCompare(s.id); byId("btnSideCmp").focus(); });
    on("btnSideFav", () => { toggleFavorite(s.id); renderSidebar(s); byId("btnSideFav").focus(); });
  }

  /* ---- Compare (Grid + Split Curtain) ---- */
  function openCompare() {
    if (state.compareIds.length < 2) return;
    showCompare(state.diagram);
    syncUrl("push");
  }

  function showCompare(diagram) {
    state.compareDiagram = diagram;
    [state.splitLeft, state.splitRight] = state.compareIds;
    state.splitPct = 50;
    if (!state.compareOpen) openDialog(byId("compareModal"));
    state.compareOpen = true;
    renderCompareModal();
  }

  function hideCompare() {
    state.compareOpen = false;
    byId("compareBody").innerHTML = "";
    closeDialog(byId("compareModal"));
  }

  const closeCompare = () => leaveDialog(hideCompare);

  function renderCompareModal() {
    document.querySelectorAll("#compareDiagramSwitch button").forEach((b) => {
      b.classList.toggle("active", b.dataset.cmpDiag === state.compareDiagram);
    });
    byId("btnCmpGrid").classList.toggle("active", state.compareView === "grid");
    byId("btnCmpSplit").classList.toggle("active", state.compareView === "split");
    // Sharing only makes sense when everyone can see every style in the list.
    byId("btnCmpShare").style.display = state.compareIds.some((id) => getStyle(id).isUserCustom) ? "none" : "";

    if (state.compareView === "split") { renderSplit(); return; }

    byId("compareBody").innerHTML = `<div class="compare-grid">${state.compareIds.map((id) => {
      const s = getStyle(id);
      const diag = resolveDiagram(s, state.compareDiagram);
      const content = mediaFor(s, diag, "full", true);
      const note = diag !== state.compareDiagram ? t("（無此圖，顯示{0}）", diagramLabel(diag)) : "";
      return `
        <div class="compare-cell">
          <div class="compare-cell-head">
            <span>${esc(styleName(s))} <span class="compare-note">${note}</span></span>
            <button class="btn btn-sm btn-accent" data-use="${s.id}">${t("用這套")}</button>
          </div>
          <div class="compare-cell-stage">${content}</div>
        </div>`;
    }).join("")}</div>`;
  }

  function renderSplit() {
    const leftS = getStyle(state.splitLeft) || getStyle(state.compareIds[0]);
    const rightS = getStyle(state.splitRight) || getStyle(state.compareIds[1]);
    const opts = (selId) => state.compareIds.map((id) =>
      `<option value="${id}" ${id === selId ? "selected" : ""}>${esc(styleName(getStyle(id)))}</option>`).join("");
    const layer = (s) => mediaFor(s, resolveDiagram(s, state.compareDiagram), "split", true);

    byId("compareBody").innerHTML = `
      <div class="split-wrap">
        <div class="split-bar">
          <div class="split-pick"><label>${t("左側：")} <select id="selSplitLeft">${opts(leftS.id)}</select></label> <button class="btn btn-sm btn-accent" data-use="${leftS.id}">${t("用這套")}</button></div>
          <span style="color:var(--soft)">${t("⇄ 拖曳滑桿或按 ←／→ 比較細節")}</span>
          <div class="split-pick"><label>${t("右側：")} <select id="selSplitRight">${opts(rightS.id)}</select></label> <button class="btn btn-sm btn-accent" data-use="${rightS.id}">${t("用這套")}</button></div>
        </div>
        <div class="split-stage" id="splitStage">
          <div class="split-layer">${layer(rightS)}</div>
          <div class="split-layer" id="splitTop">${layer(leftS)}</div>
          <div class="split-handle" id="splitHandle" role="slider" tabindex="0" aria-label="${t("疊圖位置")}" aria-valuemin="2" aria-valuemax="98"><div class="split-knob" aria-hidden="true">⇄</div></div>
          <span class="split-label left">${esc(styleName(leftS))}</span>
          <span class="split-label right">${esc(styleName(rightS))}</span>
        </div>
      </div>`;

    byId("selSplitLeft").onchange = (e) => { state.splitLeft = e.target.value; renderSplit(); };
    byId("selSplitRight").onchange = (e) => { state.splitRight = e.target.value; renderSplit(); };

    const stage = byId("splitStage");
    const handle = byId("splitHandle");
    const moveTo = (pct) => {
      state.splitPct = Math.max(2, Math.min(98, pct));
      byId("splitTop").style.clipPath = `inset(0 ${100 - state.splitPct}% 0 0)`;
      handle.style.left = `${state.splitPct}%`;
      handle.setAttribute("aria-valuenow", Math.round(state.splitPct));
    };
    const moveAt = (x) => { const r = stage.getBoundingClientRect(); moveTo(((x - r.left) / r.width) * 100); };
    let dragging = false;
    stage.onpointerdown = (e) => { dragging = true; stage.setPointerCapture(e.pointerId); moveAt(e.clientX); };
    stage.onpointermove = (e) => { if (dragging) moveAt(e.clientX); };
    stage.onpointerup = stage.onpointercancel = () => { dragging = false; };
    handle.onkeydown = (e) => {
      const step = { ArrowLeft: -4, ArrowRight: 4 }[e.key];
      if (step) { e.preventDefault(); moveTo(state.splitPct + step); }
    };
    moveTo(state.splitPct);
  }

  /* ---- Global Events ---- */
  const CLICK_ACTIONS = [
    ["[data-copy-hex]", (el) => copyText(el.dataset.copyHex, `${el.dataset.copyName} ${el.dataset.copyHex}`)],
    ["[data-use]", (el) => openInComposer(el.dataset.use)],
    ["[data-zoom-inspected]", zoomInspected],
    ["[data-rename-custom]", (el) => {
      const s = getStyle(el.dataset.renameCustom);
      const name = window.prompt(t("新的名稱："), s.name);
      if (name && name.trim()) Composer.renameCustomStyle(s.id, name.trim().slice(0, 60));
    }],
    ["[data-del-custom]", (el) => {
      if (!window.confirm(t("確定要刪除這套自訂風格嗎？"))) return;
      state.compareIds = state.compareIds.filter((x) => x !== el.dataset.delCustom);
      state.favorites.delete(el.dataset.delCustom);
      saveFavorites();
      Composer.deleteCustomStyle(el.dataset.delCustom);
      renderCompareDock();
    }],
    ["[data-fav]", (el) => toggleFavorite(el.dataset.fav)],
    ["[data-cmp]", (el) => toggleCompare(el.dataset.cmp)],
    ["[data-remove-cmp]", (el) => toggleCompare(el.dataset.removeCmp)],
    ["[data-open-id]", (el) => openInspector(el.dataset.openId, el.dataset.openDiag)],
    ["[data-insp-diag]", (el) => setInspectorDiagram(el.dataset.inspDiag)],
    ["[data-start-composer]", startMine],
    ["[data-sample]", (el) => startSample(el.dataset.sample)],
    ["[data-hero]", (el) => { heroStyle = el.dataset.hero; keepFocus(`[data-hero="${heroStyle}"]`, renderHero); }],
    ["#heroPic", () => openInspector(heroStyle, "everyday")],
  ];

  function bindEvents() {
    byId("btnModeGallery").onclick = () => goTo("gallery");
    byId("btnModeComposer").onclick = startMine;
    byId("brandHome").onclick = (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      goTo("gallery");
      window.scrollTo({ top: 0 });
    };
    byId("btnTheme").onclick = toggleTheme;
    byId("btnLang").onclick = () => window.I18N.setLang(isEn() ? "zh" : "en");
    byId("btnFavOnly").onclick = () => { state.onlyFavs = !state.onlyFavs; renderGallery(); };

    byId("categoryTabs").onclick = (e) => {
      const btn = e.target.closest("[data-cat]");
      if (!btn) return;
      state.category = btn.dataset.cat;
      keepFocus(`#categoryTabs [data-cat="${state.category}"]`, syncFilterUI);
      renderGallery();
    };
    byId("useSelect").onchange = (e) => { state.use = e.target.value; renderGallery(); };
    byId("modeSelect").onchange = (e) => { state.mode = e.target.value; renderGallery(); };
    byId("diagramSelect").onchange = (e) => { state.diagram = e.target.value; renderGallery(); };

    const searchInput = byId("searchInput");
    searchInput.oninput = (e) => { state.query = e.target.value; renderGallery(); };

    document.body.addEventListener("click", (e) => {
      for (const [selector, run] of CLICK_ACTIONS) {
        const el = e.target.closest(selector);
        if (!el) continue;
        // Let modified clicks on style links open a new tab as usual.
        if (el.tagName === "A" && (e.metaKey || e.ctrlKey || e.shiftKey)) return;
        e.preventDefault();
        run(el);
        return;
      }
    });

    byId("btnOpenCompare").onclick = openCompare;
    byId("btnClearCompare").onclick = () => { state.compareIds = []; renderCompareDock(); renderGallery(); };

    byId("btnCloseInspector").onclick = closeInspector;
    byId("btnInspPrev").onclick = () => stepInspector(-1);
    byId("btnInspNext").onclick = () => stepInspector(1);
    byId("btnInspShare").onclick = () => {
      const s = getStyle(state.inspectorId);
      // A style saved in this browser means nothing to others, so send its recipe instead.
      const url = s.isUserCustom
        ? `${Share.siteBase()}#r/${Share.encodeRecipe({ name: s.name, diagram: state.inspectorDiagram, recipe: s.recipe })}`
        : Share.styleUrl(s);
      shareLink(url, styleName(s));
    };
    byId("btnZoomIn").onclick = () => setZoom(zoom.scale * 1.25);
    byId("btnZoomOut").onclick = () => setZoom(zoom.scale / 1.25);
    byId("zoomBody").onclick = (e) => {
      const body = byId("zoomBody");
      const pic = e.target.closest("svg, img");
      if (!pic) return;
      const box = pic.getBoundingClientRect();
      const whole = zoom.scale * Math.min(body.clientWidth / box.width, body.clientHeight / box.height);
      zoomAt(e, zoom.scale < 0.95 ? 1 : zoom.scale < 1.9 && whole >= 1 ? 2 : whole);
    };
    byId("zoomBody").addEventListener("wheel", (e) => {
      if (!e.ctrlKey && !e.metaKey) return; // plain scrolling moves the picture
      e.preventDefault();
      zoomAt(e, zoom.scale * Math.exp(-e.deltaY / 300));
    }, { passive: false });
    byId("btnZoomClose").onclick = closeZoom;
    byId("zoomDialog").addEventListener("cancel", (e) => { e.preventDefault(); closeZoom(); });
    byId("zoomDialog").addEventListener("close", () => { byId("zoomBody").innerHTML = ""; });

    byId("btnCloseCompare").onclick = closeCompare;
    byId("btnCmpShare").onclick = () => shareLink(`${Share.siteBase()}${routeHash()}`, t("風格對比"));
    for (const [id, close] of [["inspectorModal", closeInspector], ["compareModal", closeCompare]]) {
      byId(id).addEventListener("click", (e) => { if (e.target.id === id) close(); });
    }
    byId("compareDiagramSwitch").onclick = (e) => {
      const btn = e.target.closest("[data-cmp-diag]");
      if (!btn) return;
      state.compareDiagram = btn.dataset.cmpDiag;
      renderCompareModal();
      syncUrl("replace");
    };
    byId("btnCmpGrid").onclick = () => { state.compareView = "grid"; renderCompareModal(); };
    byId("btnCmpSplit").onclick = () => { state.compareView = "split"; renderCompareModal(); };
    // Menus close like menus: on a choice, a click elsewhere, or Escape.
    const menu = byId("moreMenu");
    document.addEventListener("click", (e) => {
      if (!menu.open || e.target.closest("#moreMenu > summary")) return;
      if (menu.contains(document.activeElement)) menu.querySelector("summary").focus({ preventScroll: true });
      menu.open = false;
    });
    menu.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { menu.open = false; menu.querySelector("summary").focus(); }
    });

    // Paste a diagram anywhere and it is drawn: no button or box to find first.
    document.addEventListener("paste", (e) => {
      if (e.target.closest("input, textarea") || state.inspectorId || state.compareOpen || document.querySelector("dialog[open]")) return;
      const text = e.clipboardData ? e.clipboardData.getData("text/plain") : "";
      if (!Composer.readsAsDiagram(text)) return;
      e.preventDefault();
      Composer.useText(text);
      if (state.viewMode === "composer") syncUrl("replace");
      else goTo("composer");
    });

    document.addEventListener("keydown", (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || document.querySelector("dialog[open]")) return;
      const typing = e.target.matches("input, textarea, select");
      if (e.key === "Escape") {
        if (state.inspectorId) closeInspector();
        else if (state.compareOpen) closeCompare();
        return;
      }
      if (typing) return;
      if (state.inspectorId) {
        if (e.key === "ArrowLeft") stepInspector(-1);
        else if (e.key === "ArrowRight") stepInspector(1);
        else if ("1234".includes(e.key)) setInspectorDiagram(DIAGRAMS[Number(e.key) - 1]);
        return;
      }
      if (e.key === "/" && state.viewMode === "gallery" && !state.compareOpen) {
        e.preventDefault();
        searchInput.focus();
      }
    });

    window.addEventListener("popstate", () => {
      if (byId("zoomDialog").open) byId("zoomDialog").close();
      else applyRoute();
    });
    window.addEventListener("hashchange", () => { if (location.hash !== routeHash()) applyRoute(); });
    window.matchMedia("(max-width: 960px)").addEventListener("change", () => { if (state.inspectorId) renderInspector(); });
    window.I18N.onChange(renderAll);
  }

  function renderAll() {
    state.communityStyles = Composer.loadCommunityStyles();
    refreshCustomStyles();
    renderHero();
    syncFilterUI();
    renderCompareDock();
    if (state.inspectorId) renderInspector();
    if (state.compareOpen) renderCompareModal();
  }

  window.GalleryApp = {
    showToast, copyText, shareLink, refreshCustomStyles, styleName, syncUrl, isNarrow, getStyle, thumbnail, promptForAI, specUrl, openZoom,
    // The interactive and the animated sample differ from "default" only in ways a picture cannot show.
    pickerStyles: () => interleaveFamilies(allStyles()).filter((s) => !window.DrawKit.NOT_FOR_PICTURES.includes(s.id)),
  };

  /* ---- Boot ---- */
  initTheme();
  window.I18N.apply();
  Composer.init();
  renderAll();
  bindEvents();
  applyRoute();
})();
