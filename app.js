(function () {
  "use strict";

  const DATA = window.DIAGRAM_GALLERY_CATALOG;
  const E = window.DiagramEngine;
  const Share = window.ShareKit;
  const Composer = window.StyleComposer;
  const { t, localize } = window.I18N;
  const byId = (id) => document.getElementById(id);
  const esc = E.escapeHtml;

  const STORAGE_FAV = "dsg_favorites_v1";
  const STORAGE_THEME = "dsg_theme_v1";
  const DIAGRAMS = ["architecture", "flowchart", "sequence"];
  const SHORT_DIAGRAM = { architecture: "架構", flowchart: "流程", sequence: "時序" };
  const MATERIAL_CHIPS = ["清水模", "玻璃", "木作", "光影", "家具掛飾", "印刷", "互動"];
  // One style per family in turn, so the first screen shows how different they are.
  const FAMILY_ORDER = ["art", "concrete", "industrial", "custom", "presets", "interactive"];
  const isEn = () => window.I18N.lang === "en";
  const isNarrow = () => window.matchMedia("(max-width: 960px)").matches;

  const state = {
    viewMode: "gallery", // gallery | composer
    category: "all",
    diagram: "architecture",
    mode: "all",
    tag: "",
    query: "",
    onlyFavs: false,
    favorites: new Set(loadJson(STORAGE_FAV, [])),
    customStyles: [],
    communityStyles: [],
    compareIds: [],
    compareOpen: false,
    inspectorId: null,
    inspectorDiagram: "architecture",
    inspectorView: "live", // live | image
    compareView: "grid",
    compareRender: "image",
    compareDiagram: "architecture",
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
    byId("btnTheme").textContent = t(isDark ? "☀ 淺色工作室" : "☾ 深色暗房");
    byId("btnLang").textContent = isEn() ? "中文" : "English";
    const styles = DATA.totalStyles + state.communityStyles.length + state.customStyles.length;
    const diagrams = DATA.totalDiagrams + (state.communityStyles.length + state.customStyles.length) * 3;
    byId("headerCount").textContent = t("{0} 套風格 · {1} 份圖表", styles, diagrams);
  }

  /* ---- Toast, Clipboard, Sharing ---- */
  let toastTimer = null;
  function showToast(msg) {
    const el = byId("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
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
      navigator.share({ title, url }).catch((err) => { if (err.name !== "AbortError") copyText(url, t("分享連結")); });
    } else {
      copyText(url, t("分享連結"));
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

  // `size` is "card" for grid tiles and "full" for large previews.
  function mediaFor(s, diag, size, eager) {
    if (s.recipe) {
      return `<div class="custom-svg-thumb" style="background:${s.recipe.wallColor}">${E.renderDiagramSVG(diag, s.recipe, `${size}-${s.id}-${diag}`)}</div>`;
    }
    const src = `thumbs/${isEn() ? "en/" : ""}${s.id}-${diag}.webp`;
    return `<img src="${src}" width="960" height="737" alt="${esc(styleName(s))}, ${diagramLabel(diag)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" />`;
  }

  /* ---- Views & Routes ----
     #style/<id>[/<diagram>]  #compare/<id>,<id>[/<diagram>]  #composer[/<diagram>[/<preset>]]  #r/<recipe> */
  function routeHash() {
    if (state.inspectorId) return `#style/${state.inspectorId}/${state.inspectorDiagram}`;
    if (state.compareOpen) return `#compare/${state.compareIds.join(",")}/${state.compareDiagram}`;
    if (state.viewMode !== "composer") return "";
    const diagram = Composer.diagram(); // kept in the address so a reload shows the same diagram
    return diagram === DIAGRAMS[0] ? "#composer" : `#composer/${diagram}`;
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

  let openedRecipe = null;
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

    if (head === "r") {
      setViewMode("composer");
      if (rest[0] === openedRecipe) return; // Back to a link already opened: keep the edits made since.
      const shared = Share.decodeRecipe(rest[0] || "", Composer.BASE_RECIPE);
      if (shared) Composer.openShared(shared);
      else syncUrl("replace");
      openedRecipe = shared ? rest[0] : null;
      showToast(t(shared ? "已開啟分享的配方" : "連結中的配方無法讀取"));
      return;
    }
    if (head === "composer") {
      if (rest[1]) Composer.loadPreset(rest[1]);
      if ([...DIAGRAMS, "mine"].includes(rest[0])) Composer.setDiagram(rest[0]);
      setViewMode("composer");
      syncUrl("replace"); // Coming Back here must not reload the preset over later edits.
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
    for (const [view, btn, name] of [["galleryView", "btnModeGallery", "gallery"], ["composerView", "btnModeComposer", "composer"]]) {
      byId(view).classList.toggle("active", mode === name);
      byId(btn).classList.toggle("active", mode === name);
      byId(btn).setAttribute("aria-pressed", mode === name);
    }
    byId("btnFavOnly").style.display = mode === "gallery" ? "" : "none";
    if (mode === "composer") Composer.render();
    renderCompareDock();
    if (changed) window.scrollTo({ top: 0 });
  }

  function goTo(mode) {
    if (state.viewMode === mode) return;
    setViewMode(mode);
    syncUrl("push");
  }

  function openInComposer(id, diagram) {
    const s = getStyle(id);
    if (!s) return;
    if (state.inspectorId) hideInspector();
    if (state.compareOpen) hideCompare();
    if (s.recipe) Composer.loadCustomRecipe(s);
    else Composer.loadPreset(s.id);
    Composer.setDiagram(diagram || resolveDiagram(s, state.diagram));
    setViewMode("composer");
    syncUrl("push");
    showToast(t("已在工坊載入「{0}」的材質層", styleName(s)));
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
      if (state.tag && !s.tags.includes(state.tag)) return false;
      if (!q) return true;
      const hay = [
        s.id, s.name, s.enName, s.inspiration, s.summary, s.bestFor, s.author || "",
        ...s.tags, ...s.tags.map((x) => window.I18N.EN[x] || ""), ...s.swatches.map((w) => `${w.name} ${w.hex}`),
        ...(s.en ? [s.en.inspiration, s.en.summary, s.en.bestFor, ...s.en.swatches] : []),
      ].join(" ").toLowerCase();
      return q.split(/\s+/).every((word) => hay.includes(word));
    });
    return state.category === "all" ? interleaveFamilies(list) : list;
  }

  function interleaveFamilies(list) {
    const lead = list.filter((s) => !FAMILY_ORDER.includes(s.category));
    const queues = FAMILY_ORDER.map((c) => list.filter((s) => s.category === c));
    const mixed = [];
    while (queues.some((q) => q.length)) for (const q of queues) if (q.length) mixed.push(q.shift());
    return [...lead, ...mixed];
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

  function renderMaterialChips() {
    byId("materialChips").innerHTML = MATERIAL_CHIPS.map((tag) =>
      `<button class="chip ${state.tag === tag ? "active" : ""}" aria-pressed="${state.tag === tag}" data-tag="${tag}">${t(tag)}</button>`
    ).join("");
  }

  /* ---- Gallery ---- */
  function renderCard(s, index) {
    const diag = resolveDiagram(s, state.diagram);
    const isFav = state.favorites.has(s.id);
    const isCmp = state.compareIds.includes(s.id);
    const name = esc(styleName(s));
    const badge = s.isUserCustom ? `<span class="pill pill-custom">${t("自訂")}</span>`
      : s.isCommunity ? `<span class="pill pill-custom">${t("社群")}</span>`
      : s.featured ? `<span class="pill pill-featured">${t("精選")}</span>` : "";
    const only = diag !== state.diagram
      ? `<span class="pill pill-note">${t("僅 {0}", s.diagrams.map((d) => t(SHORT_DIAGRAM[d])).join("/"))}</span>` : "";
    const swatches = s.swatches.map((w, i) => {
      const label = `${esc(swatchName(s, i))} ${w.hex}`;
      return `<button class="swatch" style="background:${w.hex}" title="${t("{0}（點擊複製）", label)}" aria-label="${t("{0}（點擊複製）", label)}" data-copy-hex="${w.hex}" data-copy-name="${esc(swatchName(s, i))}"></button>`;
    }).join("");
    const byline = s.author
      ? `<a class="card-author" href="https://github.com/${s.author}" target="_blank" rel="noopener">${t("由 {0} 投稿", `@${s.author}`)}</a>`
      : `<div class="card-en">${esc(altName(s))}</div>`;

    return `
      <article class="card ${isCmp ? "in-compare" : ""}">
        <div class="card-stage">
          <a class="stage-link" href="#style/${s.id}/${diag}" data-open-id="${s.id}" data-open-diag="${diag}">${mediaFor(s, diag, "card", index < 3)}</a>
          <div class="stage-badges"><span class="pill">${s.mode === "dark" ? "DARK" : "LIGHT"}</span>${badge}${only}</div>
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
            ${s.isUserCustom ? `<button class="btn btn-sm btn-ghost" data-del-custom="${s.id}" title="${t("刪除此自訂風格")}">${t("刪除")}</button>` : ""}
          </div>
          <p class="card-summary">${esc(field(s, "summary"))}</p>
          <div class="swatch-row">${swatches}</div>
          <div class="card-tags">${s.tags.slice(0, 4).map((x) => `<span class="tag-mini">${t(x)}</span>`).join("")}</div>
          <div class="card-footer">
            <div class="diag-dots">${s.diagrams.map((d) =>
              `<button class="diag-dot ${d === diag ? "active" : ""}" data-open-id="${s.id}" data-open-diag="${d}" title="${t("直接開啟 {0}", diagramLabel(d))}">${t(SHORT_DIAGRAM[d])}</button>`).join("")}</div>
            <div class="card-actions">
              <button class="btn btn-sm" data-remix="${s.id}" title="${t("帶入材質工坊自由改色與換材質")}">${t("✦ 微調")}</button>
              <button class="btn btn-sm btn-primary" data-open-id="${s.id}" data-open-diag="${diag}">${t("檢視")}</button>
            </div>
          </div>
        </div>
      </article>`;
  }

  const INVITE_CARD = () => `
    <article class="card card-invite">
      <div class="invite-mark" aria-hidden="true">＋</div>
      <h2 class="card-title">${t("這裡留給你的風格")}</h2>
      <p>${t("在材質工坊調好一套，按「投稿」就能送出。收錄後卡片會標上你的 GitHub 帳號。")}</p>
      <div class="card-actions">
        <button class="btn btn-sm btn-primary" data-start-composer>${t("開始做一套")}</button>
        <a class="btn btn-sm" href="${Share.REPO}/blob/main/CONTRIBUTING.md" target="_blank" rel="noopener">${t("怎麼投稿")}</a>
      </div>
    </article>`;

  function renderGallery() {
    const list = getFilteredStyles();
    const favBtn = byId("btnFavOnly");
    favBtn.textContent = t("★ 收藏 ({0})", state.favorites.size);
    favBtn.classList.toggle("active", state.onlyFavs);
    favBtn.setAttribute("aria-pressed", state.onlyFavs);
    byId("resultMeta").textContent = t("顯示 {0} / {1} 套風格", list.length, allStyles().length);

    if (!list.length) {
      byId("galleryGrid").innerHTML = `
        <div class="empty-state" style="grid-column:1/-1">
          <h3>${t("沒有符合條件的風格")}</h3>
          <p>${t("試試清除關鍵字、切換分類，或切到「✦ 材質工坊」自己組裝一套全新風格。")}</p>
          <button class="btn" id="btnResetFilters" style="margin-top:0.85rem">${t("重設全部篩選")}</button>
        </div>`;
      byId("btnResetFilters").onclick = resetAllFilters;
      return;
    }
    const unfiltered = !state.query && !state.tag && !state.onlyFavs && state.mode === "all" && ["all", "community"].includes(state.category);
    byId("galleryGrid").innerHTML = list.map(renderCard).join("") + (unfiltered ? INVITE_CARD() : "");
  }

  function resetAllFilters() {
    Object.assign(state, { category: "all", mode: "all", tag: "", query: "", onlyFavs: false });
    byId("searchInput").value = "";
    syncFilterUI();
    renderGallery();
  }

  function syncFilterUI() {
    renderCategoryTabs();
    renderMaterialChips();
    for (const [sel, key, value] of [["#modeChips [data-mode]", "mode", state.mode], ["#globalDiagramSwitch button", "diagram", state.diagram]]) {
      document.querySelectorAll(sel).forEach((b) => {
        b.classList.toggle("active", b.dataset[key] === value);
        b.setAttribute("aria-pressed", b.dataset[key] === value);
      });
    }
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
      showToast(t("已從收藏移除"));
    } else {
      state.favorites.add(id);
      showToast(t("已加入收藏 ★"));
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
      wrap.innerHTML = `<iframe src="${s.files[diag]}" title="${title}"></iframe>`;
      return;
    }
    wrap.innerHTML = mediaFor(s, diag, "full", true);
    try {
      const html = await Share.fetchSpecimen(s.files[diag]);
      if (state.inspectorId !== s.id || state.inspectorDiagram !== diag || state.inspectorView !== "live") return;
      wrap.innerHTML = `<iframe srcdoc="${esc(html)}" title="${title}"></iframe>`;
    } catch { /* offline or file://: the preview stays */ }
  }

  async function downloadInspected(kind) {
    const s = getStyle(state.inspectorId);
    const diag = state.inspectorDiagram;
    try {
      const svg = s.recipe ? E.renderDiagramSVG(diag, s.recipe, "dsg") : Share.specimenSVG(await Share.fetchSpecimen(s.files[diag]));
      showToast(t("已下載 {0}", await Share.download(kind, `${s.id}-${diag}`, svg)));
    } catch {
      showToast(t("匯出失敗，請改用線上版網站再試"));
    }
  }

  function specUrl(s) {
    return `${Share.siteBase()}profiles/${s.id}${isEn() ? ".en" : ""}.md`;
  }

  function cssVariables(s) {
    const vars = s.cssVars ? Object.entries(s.cssVars).map(([k, v]) => `  ${k}: ${v};`) : [];
    return `:root {\n${[...vars, ...s.swatches.map((w, i) => `  --swatch-${i + 1}: ${w.hex}; /* ${swatchName(s, i)} */`)].join("\n")}\n}`;
  }

  function renderInspector() {
    const s = getStyle(state.inspectorId);
    const diag = state.inspectorDiagram;
    // On phones the full page would shrink to a sliver, so show the picture edge to edge.
    const live = state.inspectorView === "live" && !isNarrow();

    byId("inspectorTitle").textContent = styleName(s);
    const rawLink = byId("inspectorOpenRaw");
    rawLink.style.display = s.recipe ? "none" : "";
    if (!s.recipe) rawLink.href = s.files[diag];
    const viewBtn = byId("btnInspViewToggle");
    viewBtn.style.display = s.recipe ? "none" : "";
    viewBtn.textContent = t(state.inspectorView === "live" ? "切換靜態預覽" : "切換即時向量");

    byId("inspectorDiagramSwitch").innerHTML = DIAGRAMS.map((d) =>
      `<button class="${d === diag ? "active" : ""}" aria-pressed="${d === diag}" data-insp-diag="${d}" ${s.diagrams.includes(d) ? "" : "disabled"}>${diagramLabel(d)}</button>`
    ).join("");

    const wrap = byId("inspectorStageWrap");
    if (s.recipe && live) wrap.innerHTML = `<iframe srcdoc="${esc(E.buildStandaloneHTML(diag, s.recipe, s.name))}" title="${esc(s.name)}"></iframe>`;
    else if (live) showSpecimen(wrap, s, diag);
    else wrap.innerHTML = mediaFor(s, diag, "full", true);

    renderSidebar(s);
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

    byId("inspectorSidebar").innerHTML = `
      <div class="side-btns side-primary">
        <button class="btn btn-accent" id="btnSideMine">${t("✎ 用這套畫我的圖")}</button>
        <button class="btn btn-primary" id="btnSideCopyPrompt">${t("複製風格 Prompt")}</button>
      </div>
      <div class="side-section">
        <h4>${t("風格定位與靈感")}</h4>
        <p class="side-text"><strong style="color:var(--ink)">${esc(field(s, "inspiration"))}</strong></p>
        <p class="side-text" style="margin-top:0.35rem">${esc(field(s, "summary"))}</p>
        <p class="side-text" style="margin-top:0.4rem"><strong>${t("適用情境：")}</strong>${esc(field(s, "bestFor"))}</p>
        ${s.author ? `<p class="side-text" style="margin-top:0.4rem"><a class="card-author" href="https://github.com/${s.author}" target="_blank" rel="noopener">${t("由 {0} 投稿", `@${s.author}`)}</a></p>` : ""}
      </div>
      <div class="side-section">
        <h4>${t("色票系統（點擊複製 Hex）")}</h4>
        <div class="palette-list">${palettes}</div>
        <button class="btn btn-sm btn-ghost" id="btnSideCss">${t("複製整組 CSS 變數")}</button>
      </div>
      <div class="side-section">
        <h4>${t("交給 AI 照著畫")}</h4>
        <div class="prompt-box" tabindex="0">${esc(promptOf(s))}</div>
        ${s.recipe ? "" : `
        <div class="side-btns" style="margin-top:0.45rem">
          <button class="btn btn-sm" id="btnSideSpec" title="${t("含尺寸、字級、線寬與可直接貼用的 SVG 定義")}">${t("複製完整規格")}</button>
          <button class="btn btn-sm" id="btnSideAgent">${t("複製給 agent 的一行指令")}</button>
        </div>`}
      </div>
      <div class="side-section">
        <h4>${t("下載")}</h4>
        <div class="side-pair">
          <button class="btn btn-sm" id="btnSideSvg">⬇ SVG</button>
          <button class="btn btn-sm" id="btnSidePng">⬇ PNG</button>
        </div>
      </div>
      <div class="side-btns">
        <button class="btn btn-sm" id="btnSideRemix">${t("✦ 在材質工坊微調此風格")}</button>
        <div class="side-pair">
          <button class="btn btn-sm ${isCmp ? "btn-accent" : ""}" id="btnSideCmp">${t(isCmp ? "✓ 已在對比" : "＋ 加入對比")}</button>
          <button class="btn btn-sm" id="btnSideFav">${t(isFav ? "★ 已收藏" : "☆ 收藏")}</button>
        </div>
        <button class="btn btn-sm btn-ghost" id="btnSideCopyJson">${t("複製 Profile JSON")}</button>
      </div>`;

    const name = styleName(s);
    const on = (id, fn) => { if (byId(id)) byId(id).onclick = fn; };
    on("btnSideMine", () => openInComposer(s.id, "mine"));
    on("btnSideRemix", () => openInComposer(s.id, state.inspectorDiagram));
    on("btnSideCopyPrompt", () => copyText(promptOf(s), t("「{0}」風格 Prompt", name)));
    on("btnSideCss", () => copyText(cssVariables(s), t("CSS 變數")));
    on("btnSideSpec", async () => {
      try {
        const res = await fetch(specUrl(s));
        if (!res.ok) throw new Error(res.status);
        copyText(await res.text(), t("完整規格"));
      } catch { copyText(specUrl(s), t("完整規格")); }
    });
    on("btnSideAgent", () => copyText(t("請先閱讀 {0}，再依照其中規格繪製我的圖表。", specUrl(s)), t("agent 指令")));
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
    const renderBtn = byId("btnCmpRenderMode");
    renderBtn.style.display = state.compareView === "grid" ? "" : "none";
    renderBtn.textContent = t(state.compareRender === "live" ? "切換靜態快覽" : "切換即時向量");
    // Sharing only makes sense when everyone can see every style in the list.
    byId("btnCmpShare").style.display = state.compareIds.some((id) => getStyle(id).isUserCustom) ? "none" : "";

    if (state.compareView === "split") { renderSplit(); return; }

    byId("compareBody").innerHTML = `<div class="compare-grid">${state.compareIds.map((id) => {
      const s = getStyle(id);
      const diag = resolveDiagram(s, state.compareDiagram);
      const content = state.compareRender === "live" && !s.recipe && !isEn()
        ? `<iframe src="${s.files[diag]}" title="${esc(styleName(s))}"></iframe>`
        : mediaFor(s, diag, "full", true);
      const note = diag !== state.compareDiagram ? t("（無此圖，顯示{0}）", diagramLabel(diag)) : "";
      return `
        <div class="compare-cell">
          <div class="compare-cell-head">
            <span>${esc(styleName(s))} <span class="compare-note">${note}</span></span>
            <div style="display:flex;gap:0.35rem">
              <button class="btn btn-sm" data-remix="${s.id}">${t("✦ 微調")}</button>
              <button class="btn btn-sm" data-copy-prompt="${s.id}">Prompt</button>
            </div>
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
          <label>${t("左側：")} <select id="selSplitLeft">${opts(leftS.id)}</select></label>
          <span style="color:var(--soft)">${t("⇄ 拖曳滑桿或按 ←／→ 比較細節")}</span>
          <label>${t("右側：")} <select id="selSplitRight">${opts(rightS.id)}</select></label>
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
    ["[data-remix]", (el) => openInComposer(el.dataset.remix)],
    ["[data-del-custom]", (el) => {
      if (!window.confirm(t("確定要刪除這套自訂風格嗎？"))) return;
      state.compareIds = state.compareIds.filter((x) => x !== el.dataset.delCustom);
      Composer.deleteCustomStyle(el.dataset.delCustom);
      renderCompareDock();
    }],
    ["[data-copy-prompt]", (el) => { const s = getStyle(el.dataset.copyPrompt); copyText(promptOf(s), t("「{0}」風格 Prompt", styleName(s))); }],
    ["[data-fav]", (el) => toggleFavorite(el.dataset.fav)],
    ["[data-cmp]", (el) => toggleCompare(el.dataset.cmp)],
    ["[data-remove-cmp]", (el) => toggleCompare(el.dataset.removeCmp)],
    ["[data-open-id]", (el) => openInspector(el.dataset.openId, el.dataset.openDiag)],
    ["[data-insp-diag]", (el) => setInspectorDiagram(el.dataset.inspDiag)],
    ["[data-start-composer]", () => goTo("composer")],
  ];

  function bindEvents() {
    byId("btnModeGallery").onclick = () => goTo("gallery");
    byId("btnModeComposer").onclick = () => goTo("composer");
    byId("btnMine").onclick = () => { Composer.setDiagram("mine"); goTo("composer"); byId("mineSource").focus({ preventScroll: true }); };
    byId("btnTheme").onclick = toggleTheme;
    byId("btnLang").onclick = () => window.I18N.setLang(isEn() ? "zh" : "en");
    byId("btnFavOnly").onclick = () => { state.onlyFavs = !state.onlyFavs; renderGallery(); };

    const filter = (id, attr, change) => {
      byId(id).onclick = (e) => {
        const btn = e.target.closest(`[data-${attr}]`);
        if (!btn) return;
        const value = btn.dataset[attr];
        change(value);
        keepFocus(`#${id} [data-${attr}="${value}"]`, syncFilterUI);
        renderGallery();
      };
    };
    filter("categoryTabs", "cat", (v) => { state.category = v; });
    filter("globalDiagramSwitch", "diagram", (v) => { state.diagram = v; });
    filter("modeChips", "mode", (v) => { state.mode = v; });
    filter("materialChips", "tag", (v) => { state.tag = state.tag === v ? "" : v; });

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
    byId("btnInspViewToggle").onclick = () => {
      state.inspectorView = state.inspectorView === "live" ? "image" : "live";
      renderInspector();
    };
    byId("inspectorOpenRaw").onclick = async (e) => {
      if (!isEn()) return;
      e.preventDefault();
      const tab = window.open("", "_blank");
      const path = byId("inspectorOpenRaw").getAttribute("href");
      try {
        tab.location = URL.createObjectURL(new Blob([await Share.fetchSpecimen(path)], { type: "text/html" }));
      } catch { tab.location = new URL(path, location.href).href; }
    };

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
    byId("btnCmpRenderMode").onclick = () => {
      state.compareRender = state.compareRender === "image" ? "live" : "image";
      renderCompareModal();
    };

    document.addEventListener("keydown", (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || byId("submitDialog").open) return;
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
        else if ("123".includes(e.key)) setInspectorDiagram(DIAGRAMS[Number(e.key) - 1]);
        return;
      }
      if (e.key === "/" && state.viewMode === "gallery" && !state.compareOpen) {
        e.preventDefault();
        searchInput.focus();
      }
    });

    window.addEventListener("popstate", applyRoute);
    window.addEventListener("hashchange", () => { if (location.hash !== routeHash()) applyRoute(); });
    window.matchMedia("(max-width: 960px)").addEventListener("change", () => { if (state.inspectorId) renderInspector(); });
    window.I18N.onChange(renderAll);
  }

  function renderAll() {
    state.communityStyles = Composer.loadCommunityStyles();
    refreshCustomStyles();
    syncFilterUI();
    renderCompareDock();
    if (state.inspectorId) renderInspector();
    if (state.compareOpen) renderCompareModal();
  }

  window.GalleryApp = { showToast, copyText, shareLink, refreshCustomStyles, styleName, syncUrl };

  /* ---- Boot ---- */
  initTheme();
  window.I18N.apply();
  Composer.init();
  renderAll();
  bindEvents();
  applyRoute();
})();
