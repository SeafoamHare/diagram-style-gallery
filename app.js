(function () {
  "use strict";

  const DATA = window.DIAGRAM_GALLERY_CATALOG;
  if (!DATA) {
    document.body.innerHTML = "<p style='padding:2rem'>catalog.js 未載入。</p>";
    return;
  }

  const STORAGE_FAV = "dsg_favorites_v1";
  const STORAGE_THEME = "dsg_theme_v1";
  const MATERIAL_CHIPS = ["清水模", "玻璃", "木作", "光影", "家具掛飾", "印刷", "互動"];

  const state = {
    category: "all",
    diagram: "architecture",
    mode: "all",       // all | light | dark
    tag: "",           // quick material tag
    query: "",
    onlyFavs: false,
    favorites: new Set(loadJson(STORAGE_FAV, [])),
    compareIds: [],    // up to 4 style ids
    inspectorId: null,
    inspectorDiagram: "architecture",
    inspectorView: "iframe", // iframe | image
    compareView: "grid",     // grid | split
    compareRender: "image",  // image | iframe
    compareDiagram: "architecture",
    splitLeft: null,
    splitRight: null,
    splitPct: 50,
  };

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveFavorites() {
    try {
      localStorage.setItem(STORAGE_FAV, JSON.stringify([...state.favorites]));
    } catch {}
  }

  function initTheme() {
    let saved = "light";
    try { saved = localStorage.getItem(STORAGE_THEME) || "light"; } catch {}
    document.documentElement.setAttribute("data-theme", saved);
    updateThemeBtn();
  }

  function toggleTheme() {
    const cur = document.documentElement.getAttribute("data-theme") || "light";
    const next = cur === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem(STORAGE_THEME, next); } catch {}
    updateThemeBtn();
  }

  function updateThemeBtn() {
    const btn = document.getElementById("btnTheme");
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    btn.textContent = isDark ? "☀ 淺色工作室" : "☾ 深色暗房";
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 1900);
  }

  function copyText(text, label) {
    const ok = () => showToast(`已複製 ${label}`);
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
    try { document.execCommand("copy"); cb(); } catch { showToast("複製失敗，請手動選取"); }
    document.body.removeChild(ta);
  }

  function getStyle(id) {
    return DATA.styles.find((s) => s.id === id);
  }

  function resolveDiagram(style, preferred) {
    if (style.diagrams.includes(preferred)) return preferred;
    return style.diagrams[0];
  }

  function getFilteredStyles() {
    const q = state.query.trim().toLowerCase();
    return DATA.styles.filter((s) => {
      if (state.onlyFavs && !state.favorites.has(s.id)) return false;
      if (state.category !== "all" && s.category !== state.category) return false;
      if (state.mode !== "all" && s.mode !== state.mode) return false;
      if (state.tag && !s.tags.includes(state.tag)) return false;
      if (q) {
        const hay = [
          s.id, s.name, s.enName, s.inspiration, s.summary, s.bestFor,
          ...s.tags, ...s.swatches.map((w) => `${w.name} ${w.hex}`),
        ].join(" ").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderCategoryTabs() {
    const el = document.getElementById("categoryTabs");
    el.innerHTML = DATA.categories.map((cat) => {
      const count = cat.id === "all"
        ? DATA.styles.length
        : DATA.styles.filter((s) => s.category === cat.id).length;
      const active = state.category === cat.id ? "active" : "";
      return `<button class="cat-tab ${active}" data-cat="${cat.id}">${cat.label}<span class="n">${count}</span></button>`;
    }).join("");
  }

  function renderMaterialChips() {
    const el = document.getElementById("materialChips");
    el.innerHTML = MATERIAL_CHIPS.map((t) => {
      const active = state.tag === t ? "active" : "";
      return `<button class="chip ${active}" data-tag="${t}">${t}</button>`;
    }).join("");
  }

  function renderGallery() {
    const list = getFilteredStyles();
    const grid = document.getElementById("galleryGrid");
    const meta = document.getElementById("resultMeta");
    const favBtn = document.getElementById("btnFavOnly");
    favBtn.textContent = `★ 收藏 (${state.favorites.size})`;
    favBtn.classList.toggle("active", state.onlyFavs);

    meta.textContent = `顯示 ${list.length} / ${DATA.totalStyles} 套風格`;

    if (list.length === 0) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1">
          <h3>沒有符合條件的風格</h3>
          <p>試試清除關鍵字或切換其他分類／材質標籤。</p>
          <button class="btn" id="btnResetFilters" style="margin-top:0.85rem">重設全部篩選</button>
        </div>`;
      const reset = document.getElementById("btnResetFilters");
      if (reset) reset.onclick = resetAllFilters;
      return;
    }

    grid.innerHTML = list.map((s) => {
      const diag = resolveDiagram(s, state.diagram);
      const thumb = s.thumbs[diag];
      const isFav = state.favorites.has(s.id);
      const isCmp = state.compareIds.includes(s.id);
      const fallbackNote = diag !== state.diagram
        ? `<span class="pill pill-note">僅 ${s.diagrams.map((d) => DATA.diagramLabels[d].replace("Agent ", "").replace("系統", "").replace("工具", "")).join("/")}</span>`
        : "";

      const swatches = s.swatches.map((w) =>
        `<button class="swatch" style="background:${w.hex}" title="${w.name} ${w.hex}（點擊複製）" data-copy-hex="${w.hex}" data-copy-name="${w.name}"></button>`
      ).join("");

      const tags = s.tags.slice(0, 4).map((t) => `<span class="tag-mini">${t}</span>`).join("");

      const diagDots = s.diagrams.map((d) => {
        const short = d === "architecture" ? "架構" : d === "flowchart" ? "流程" : "時序";
        return `<button class="diag-dot ${d === diag ? "active" : ""}" data-open-id="${s.id}" data-open-diag="${d}" title="直接開啟 ${DATA.diagramLabels[d]}">${short}</button>`;
      }).join("");

      return `
        <article class="card ${isCmp ? "in-compare" : ""}">
          <div class="card-stage" data-open-id="${s.id}" data-open-diag="${diag}">
            <img src="${thumb}" alt="${s.name} - ${DATA.diagramLabels[diag]}" loading="lazy" />
            <div class="stage-badges">
              <span class="pill">${s.mode === "dark" ? "DARK" : "LIGHT"}</span>
              ${s.featured ? `<span class="pill pill-featured">精選</span>` : ""}
              ${fallbackNote}
            </div>
            <div class="stage-quick">
              <button class="icon-btn ${isFav ? "fav-on" : ""}" data-fav="${s.id}" title="${isFav ? "取消收藏" : "加入收藏"}">${isFav ? "★" : "☆"}</button>
              <button class="icon-btn ${isCmp ? "cmp-on" : ""}" data-cmp="${s.id}" title="加入並排對比（最多 4 套）">${isCmp ? "✓ 對比中" : "＋ 對比"}</button>
            </div>
          </div>
          <div class="card-body">
            <div class="card-title-row">
              <div>
                <h2 class="card-title" data-open-id="${s.id}" data-open-diag="${diag}">${s.name}</h2>
                <div class="card-en">${s.enName}</div>
              </div>
            </div>
            <p class="card-summary">${s.summary}</p>
            <div class="swatch-row">${swatches}</div>
            <div class="card-tags">${tags}</div>
            <div class="card-footer">
              <div class="diag-dots">${diagDots}</div>
              <div class="card-actions">
                <button class="btn btn-sm" data-copy-prompt="${s.id}">複製 Prompt</button>
                <button class="btn btn-sm btn-primary" data-open-id="${s.id}" data-open-diag="${diag}">檢視原圖</button>
              </div>
            </div>
          </div>
        </article>`;
    }).join("");
  }

  function resetAllFilters() {
    state.category = "all";
    state.mode = "all";
    state.tag = "";
    state.query = "";
    state.onlyFavs = false;
    document.getElementById("searchInput").value = "";
    syncFilterUI();
    renderGallery();
  }

  function syncFilterUI() {
    renderCategoryTabs();
    renderMaterialChips();
    document.querySelectorAll("[data-mode]").forEach((b) => {
      b.classList.toggle("active", b.dataset.mode === state.mode);
    });
    document.querySelectorAll("#globalDiagramSwitch button").forEach((b) => {
      b.classList.toggle("active", b.dataset.diagram === state.diagram);
    });
  }

  function toggleFavorite(id) {
    if (state.favorites.has(id)) {
      state.favorites.delete(id);
      showToast("已從收藏移除");
    } else {
      state.favorites.add(id);
      showToast("已加入收藏 ★");
    }
    saveFavorites();
    renderGallery();
  }

  function toggleCompare(id) {
    const idx = state.compareIds.indexOf(id);
    if (idx >= 0) {
      state.compareIds.splice(idx, 1);
    } else {
      if (state.compareIds.length >= 4) {
        showToast("並排對比最多可選 4 套風格");
        return;
      }
      state.compareIds.push(id);
    }
    renderCompareDock();
    renderGallery();
    if (state.inspectorId === id) renderInspector();
  }

  function renderCompareDock() {
    const dock = document.getElementById("compareDock");
    const chips = document.getElementById("dockChips");
    const goBtn = document.getElementById("btnOpenCompare");

    dock.classList.toggle("visible", state.compareIds.length > 0);
    chips.innerHTML = state.compareIds.map((id) => {
      const s = getStyle(id);
      return `<span class="dock-chip">${s.name} <button data-remove-cmp="${id}" aria-label="移除">×</button></span>`;
    }).join("");

    goBtn.disabled = state.compareIds.length < 2;
    goBtn.textContent = state.compareIds.length < 2
      ? "再選 1 套即可對比"
      : `開始並排對比 (${state.compareIds.length})`;
  }

  /* ---- Inspector Modal ---- */
  function openInspector(id, diag) {
    const s = getStyle(id);
    if (!s) return;
    state.inspectorId = id;
    state.inspectorDiagram = resolveDiagram(s, diag || state.diagram);
    document.getElementById("inspectorModal").classList.add("open");
    document.body.style.overflow = "hidden";
    renderInspector();
  }

  function closeInspector() {
    state.inspectorId = null;
    document.getElementById("inspectorModal").classList.remove("open");
    document.getElementById("inspectorStageWrap").innerHTML = "";
    document.body.style.overflow = "";
  }

  function stepInspector(delta) {
    if (!state.inspectorId) return;
    const list = getFilteredStyles();
    if (!list.length) return;
    const idx = list.findIndex((s) => s.id === state.inspectorId);
    const nextIdx = (idx + delta + list.length) % list.length;
    const next = list[nextIdx];
    state.inspectorId = next.id;
    state.inspectorDiagram = resolveDiagram(next, state.inspectorDiagram);
    renderInspector();
  }

  function renderInspector() {
    const s = getStyle(state.inspectorId);
    if (!s) return;
    const diag = resolveDiagram(s, state.inspectorDiagram);
    state.inspectorDiagram = diag;

    document.getElementById("inspectorTitle").textContent = `${s.name} · ${s.enName}`;
    document.getElementById("inspectorOpenRaw").href = s.files[diag];

    // Diagram switcher buttons inside inspector
    const sw = document.getElementById("inspectorDiagramSwitch");
    sw.innerHTML = ["architecture", "flowchart", "sequence"].map((d) => {
      const avail = s.diagrams.includes(d);
      const active = d === diag ? "active" : "";
      return `<button class="${active}" data-insp-diag="${d}" ${avail ? "" : "disabled style='opacity:0.35;cursor:not-allowed'"}>${DATA.diagramLabels[d]}</button>`;
    }).join("");

    // Render view toggle
    const viewBtn = document.getElementById("btnInspViewToggle");
    viewBtn.textContent = state.inspectorView === "iframe" ? "切換靜態預覽" : "切換即時向量";

    const wrap = document.getElementById("inspectorStageWrap");
    if (state.inspectorView === "iframe") {
      wrap.innerHTML = `<iframe src="${s.files[diag]}" title="${s.name} ${DATA.diagramLabels[diag]}"></iframe>`;
    } else {
      wrap.innerHTML = `<img class="preview-hi" src="${s.thumbs[diag]}" alt="${s.name}" />`;
    }

    // Sidebar Recipe Panel
    const isCmp = state.compareIds.includes(s.id);
    const isFav = state.favorites.has(s.id);
    const palettes = s.swatches.map((w) => `
      <button class="palette-item" data-copy-hex="${w.hex}" data-copy-name="${w.name}">
        <span class="palette-dot" style="background:${w.hex}"></span>
        <span class="palette-info">
          <div class="palette-name">${w.name}</div>
          <div class="palette-hex">${w.hex}</div>
        </span>
      </button>`).join("");

    const profileJsonText = JSON.stringify({
      id: s.id,
      name: s.name,
      enName: s.enName,
      mode: s.mode,
      swatches: s.swatches,
      cssVars: s.cssVars,
      tags: s.tags,
      prompt: s.prompt,
    }, null, 2);

    document.getElementById("inspectorSidebar").innerHTML = `
      <div class="side-section">
        <h4>風格定位與靈感</h4>
        <p class="side-text"><strong style="color:var(--ink)">${s.inspiration}</strong></p>
        <p class="side-text" style="margin-top:0.35rem">${s.summary}</p>
        <p class="side-text" style="margin-top:0.4rem"><strong>適用情境：</strong>${s.bestFor}</p>
      </div>
      <div class="side-section">
        <h4>色票系統（點擊複製 Hex）</h4>
        <div class="palette-list">${palettes}</div>
      </div>
      <div class="side-section">
        <h4>可複用風格 Prompt（畫新圖直接貼上）</h4>
        <div class="prompt-box">${escapeHtml(s.prompt)}</div>
      </div>
      <div class="side-btns">
        <button class="btn btn-primary" id="btnSideCopyPrompt">複製風格 Prompt</button>
        <button class="btn" id="btnSideCopyJson">複製 Profile JSON</button>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.45rem">
          <button class="btn ${isCmp ? "btn-accent" : ""}" id="btnSideCmp">${isCmp ? "✓ 已在對比" : "＋ 加入對比"}</button>
          <button class="btn" id="btnSideFav">${isFav ? "★ 已收藏" : "☆ 收藏"}</button>
        </div>
        <a class="btn btn-ghost" href="${s.profilePath}" download="${s.id}.json" style="font-size:0.78rem">下載獨立配方檔 ${s.id}.json</a>
      </div>`;

    document.getElementById("btnSideCopyPrompt").onclick = () => copyText(s.prompt, `「${s.name}」風格 Prompt`);
    document.getElementById("btnSideCopyJson").onclick = () => copyText(profileJsonText, `${s.id} Profile JSON`);
    document.getElementById("btnSideCmp").onclick = () => toggleCompare(s.id);
    document.getElementById("btnSideFav").onclick = () => { toggleFavorite(s.id); renderInspector(); };
  }

  /* ---- Compare Modal (Grid + Split Curtain) ---- */
  function openCompare() {
    if (state.compareIds.length < 2) return;
    state.compareDiagram = state.diagram;
    state.splitLeft = state.compareIds[0];
    state.splitRight = state.compareIds[1];
    state.splitPct = 50;
    document.getElementById("compareModal").classList.add("open");
    document.body.style.overflow = "hidden";
    renderCompareModal();
  }

  function closeCompare() {
    document.getElementById("compareModal").classList.remove("open");
    document.getElementById("compareBody").innerHTML = "";
    document.body.style.overflow = "";
  }

  function renderCompareModal() {
    document.querySelectorAll("#compareDiagramSwitch button").forEach((b) => {
      b.classList.toggle("active", b.dataset.cmpDiag === state.compareDiagram);
    });
    document.getElementById("btnCmpGrid").classList.toggle("active", state.compareView === "grid");
    document.getElementById("btnCmpSplit").classList.toggle("active", state.compareView === "split");
    const renderBtn = document.getElementById("btnCmpRenderMode");
    renderBtn.style.display = state.compareView === "grid" ? "inline-flex" : "none";
    renderBtn.textContent = state.compareRender === "iframe" ? "切換靜態快覽" : "切換即時向量";

    const body = document.getElementById("compareBody");

    if (state.compareView === "grid") {
      const cells = state.compareIds.map((id) => {
        const s = getStyle(id);
        const diag = resolveDiagram(s, state.compareDiagram);
        const content = state.compareRender === "iframe"
          ? `<iframe src="${s.files[diag]}" title="${s.name}"></iframe>`
          : `<img src="${s.thumbs[diag]}" alt="${s.name}" />`;
        const note = diag !== state.compareDiagram ? `（無此圖，顯示${DATA.diagramLabels[diag]}）` : "";
        return `
          <div class="compare-cell">
            <div class="compare-cell-head">
              <span>${s.name} <span style="font-weight:400;color:var(--soft);font-size:0.76rem">${note}</span></span>
              <div style="display:flex;gap:0.35rem">
                <button class="btn btn-sm" data-copy-prompt="${s.id}">複製 Prompt</button>
                <a class="btn btn-sm" href="${s.files[diag]}" target="_blank" rel="noopener">原檔 ↗</a>
              </div>
            </div>
            <div class="compare-cell-stage">${content}</div>
          </div>`;
      }).join("");
      body.innerHTML = `<div class="compare-grid">${cells}</div>`;
      return;
    }

    // Split Curtain Mode (pixel-aligned wipe between any 2 selected styles)
    const leftS = getStyle(state.splitLeft) || getStyle(state.compareIds[0]);
    const rightS = getStyle(state.splitRight) || getStyle(state.compareIds[1]);
    const leftDiag = resolveDiagram(leftS, state.compareDiagram);
    const rightDiag = resolveDiagram(rightS, state.compareDiagram);

    const opts = (selId) => state.compareIds.map((id) => {
      const s = getStyle(id);
      return `<option value="${id}" ${id === selId ? "selected" : ""}>${s.name}</option>`;
    }).join("");

    body.innerHTML = `
      <div class="split-wrap">
        <div class="split-bar">
          <span>左側：</span><select id="selSplitLeft">${opts(leftS.id)}</select>
          <span style="color:var(--soft)">⇄ 拖曳中間滑桿左右比較細節</span>
          <span>右側：</span><select id="selSplitRight">${opts(rightS.id)}</select>
        </div>
        <div class="split-stage" id="splitStage">
          <img src="${rightS.thumbs[rightDiag]}" alt="${rightS.name}" />
          <div class="split-top" id="splitTop" style="clip-path:inset(0 ${100 - state.splitPct}% 0 0)">
            <img src="${leftS.thumbs[leftDiag]}" alt="${leftS.name}" />
          </div>
          <div class="split-handle" id="splitHandle" style="left:${state.splitPct}%">
            <div class="split-knob">⇄</div>
          </div>
          <span class="split-label left">${leftS.name}</span>
          <span class="split-label right">${rightS.name}</span>
        </div>
      </div>`;

    document.getElementById("selSplitLeft").onchange = (e) => { state.splitLeft = e.target.value; renderCompareModal(); };
    document.getElementById("selSplitRight").onchange = (e) => { state.splitRight = e.target.value; renderCompareModal(); };

    const stage = document.getElementById("splitStage");
    const topEl = document.getElementById("splitTop");
    const handle = document.getElementById("splitHandle");
    let dragging = false;

    const moveAt = (clientX) => {
      const rect = stage.getBoundingClientRect();
      const pct = Math.max(2, Math.min(98, ((clientX - rect.left) / rect.width) * 100));
      state.splitPct = pct;
      topEl.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
      handle.style.left = `${pct}%`;
    };

    stage.onpointerdown = (e) => { dragging = true; stage.setPointerCapture(e.pointerId); moveAt(e.clientX); };
    stage.onpointermove = (e) => { if (dragging) moveAt(e.clientX); };
    stage.onpointerup = () => { dragging = false; };
  }

  function escapeHtml(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  /* ---- Global Event Delegation ---- */
  function bindEvents() {
    document.getElementById("btnTheme").onclick = toggleTheme;
    document.getElementById("btnFavOnly").onclick = () => {
      state.onlyFavs = !state.onlyFavs;
      renderGallery();
    };

    document.getElementById("categoryTabs").onclick = (e) => {
      const btn = e.target.closest("[data-cat]");
      if (!btn) return;
      state.category = btn.dataset.cat;
      syncFilterUI();
      renderGallery();
    };

    document.getElementById("globalDiagramSwitch").onclick = (e) => {
      const btn = e.target.closest("[data-diagram]");
      if (!btn) return;
      state.diagram = btn.dataset.diagram;
      syncFilterUI();
      renderGallery();
    };

    document.getElementById("modeChips").onclick = (e) => {
      const btn = e.target.closest("[data-mode]");
      if (!btn) return;
      state.mode = btn.dataset.mode;
      syncFilterUI();
      renderGallery();
    };

    document.getElementById("materialChips").onclick = (e) => {
      const btn = e.target.closest("[data-tag]");
      if (!btn) return;
      state.tag = state.tag === btn.dataset.tag ? "" : btn.dataset.tag;
      syncFilterUI();
      renderGallery();
    };

    const searchInput = document.getElementById("searchInput");
    searchInput.oninput = (e) => {
      state.query = e.target.value;
      renderGallery();
    };

    // Click delegation across gallery & modals
    document.body.addEventListener("click", (e) => {
      const hexBtn = e.target.closest("[data-copy-hex]");
      if (hexBtn) {
        e.stopPropagation();
        copyText(hexBtn.dataset.copyHex, `${hexBtn.dataset.copyName} ${hexBtn.dataset.copyHex}`);
        return;
      }

      const promptBtn = e.target.closest("[data-copy-prompt]");
      if (promptBtn) {
        e.stopPropagation();
        const s = getStyle(promptBtn.dataset.copyPrompt);
        if (s) copyText(s.prompt, `「${s.name}」風格 Prompt`);
        return;
      }

      const favBtn = e.target.closest("[data-fav]");
      if (favBtn) {
        e.stopPropagation();
        toggleFavorite(favBtn.dataset.fav);
        return;
      }

      const cmpBtn = e.target.closest("[data-cmp]");
      if (cmpBtn) {
        e.stopPropagation();
        toggleCompare(cmpBtn.dataset.cmp);
        return;
      }

      const rmCmp = e.target.closest("[data-remove-cmp]");
      if (rmCmp) {
        toggleCompare(rmCmp.dataset.removeCmp);
        return;
      }

      const openEl = e.target.closest("[data-open-id]");
      if (openEl) {
        openInspector(openEl.dataset.openId, openEl.dataset.openDiag);
        return;
      }

      const inspDiag = e.target.closest("[data-insp-diag]");
      if (inspDiag && !inspDiag.disabled) {
        state.inspectorDiagram = inspDiag.dataset.inspDiag;
        renderInspector();
        return;
      }
    });

    // Compare dock buttons
    document.getElementById("btnOpenCompare").onclick = openCompare;
    document.getElementById("btnClearCompare").onclick = () => {
      state.compareIds = [];
      renderCompareDock();
      renderGallery();
    };

    // Inspector modal controls
    document.getElementById("btnCloseInspector").onclick = closeInspector;
    document.getElementById("inspectorModal").onclick = (e) => {
      if (e.target.id === "inspectorModal") closeInspector();
    };
    document.getElementById("btnInspPrev").onclick = () => stepInspector(-1);
    document.getElementById("btnInspNext").onclick = () => stepInspector(1);
    document.getElementById("btnInspViewToggle").onclick = () => {
      state.inspectorView = state.inspectorView === "iframe" ? "image" : "iframe";
      renderInspector();
    };

    // Compare modal controls
    document.getElementById("btnCloseCompare").onclick = closeCompare;
    document.getElementById("compareModal").onclick = (e) => {
      if (e.target.id === "compareModal") closeCompare();
    };
    document.getElementById("compareDiagramSwitch").onclick = (e) => {
      const btn = e.target.closest("[data-cmp-diag]");
      if (!btn) return;
      state.compareDiagram = btn.dataset.cmpDiag;
      renderCompareModal();
    };
    document.getElementById("btnCmpGrid").onclick = () => { state.compareView = "grid"; renderCompareModal(); };
    document.getElementById("btnCmpSplit").onclick = () => { state.compareView = "split"; renderCompareModal(); };
    document.getElementById("btnCmpRenderMode").onclick = () => {
      state.compareRender = state.compareRender === "image" ? "iframe" : "image";
      renderCompareModal();
    };

    // Keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && document.activeElement !== searchInput && !state.inspectorId) {
        e.preventDefault();
        searchInput.focus();
        return;
      }
      if (e.key === "Escape") {
        if (state.inspectorId) closeInspector();
        else if (document.getElementById("compareModal").classList.contains("open")) closeCompare();
        return;
      }
      if (state.inspectorId) {
        if (e.key === "ArrowLeft") stepInspector(-1);
        else if (e.key === "ArrowRight") stepInspector(1);
        else if (e.key === "1") { state.inspectorDiagram = "architecture"; renderInspector(); }
        else if (e.key === "2") { state.inspectorDiagram = "flowchart"; renderInspector(); }
        else if (e.key === "3") { state.inspectorDiagram = "sequence"; renderInspector(); }
      }
    });
  }

  /* ---- Boot ---- */
  initTheme();
  document.getElementById("headerCount").textContent = `${DATA.totalStyles} 套風格 · ${DATA.totalDiagrams} 份圖表`;
  syncFilterUI();
  renderCompareDock();
  renderGallery();
  bindEvents();
})();
