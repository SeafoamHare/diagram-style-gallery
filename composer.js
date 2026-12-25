/* ==========================================================================
   Diagram Style Gallery — the drawing page: text, style, main colour, advanced settings, download
   ========================================================================== */
(function () {
  "use strict";

  const E = window.DiagramEngine;
  const Flow = window.FlowLayout;
  const Share = window.ShareKit;
  const Draw = window.DrawKit;
  const Edit = window.TextEdit;
  const { t, localize } = window.I18N;
  const STORAGE_CUSTOM = "dsg_custom_styles_v1";
  const STORAGE_MINE = "dsg_my_diagram_v1";
  let savedMine = ""; // the diagram as this tab last read or wrote it; here, because the text is read while the page starts
  const STORAGE_MINE_KEPT = "dsg_my_diagram_kept_v1";
  const STORAGE_DRAFT = "dsg_draft_style_v1"; // the style being worked on, so closing the page loses nothing
  const STORAGE_STAR_ASKED = "dsg_star_asked_v1";
  const byId = (id) => document.getElementById(id);
  const toast = (msg) => window.GalleryApp && window.GalleryApp.showToast(msg);
  const count = (event) => window.VisitKit && window.VisitKit.count(event); // blockers may remove visits.js

  /* ---- Choices in the advanced settings ---- */
  const WALL_TEXTURES = [
    { id: "none", label: "素面紙", preview: "background:var(--sw-bg)" },
    { id: "pcone", label: "P-cone 清水模", preview: "background:radial-gradient(circle,rgba(25,27,30,0.34) 1.4px,transparent 1.5px) 0 0/14px 14px,linear-gradient(90deg,rgba(25,27,30,0.12) 1px,transparent 1px) 0 0/28px 28px,var(--sw-bg)" },
    { id: "cedar", label: "杉板紋板模", preview: "background:repeating-linear-gradient(180deg,rgba(255,255,255,0.22) 0 7px,rgba(25,25,24,0.12) 7px 8px,rgba(25,25,24,0.04) 8px 15px,rgba(25,25,24,0.12) 15px 16px),var(--sw-bg)" },
    { id: "grid", label: "工程格線", preview: "background:linear-gradient(rgba(25,30,36,0.12) 1px,transparent 1px) 0 0/10px 10px,linear-gradient(90deg,rgba(25,30,36,0.12) 1px,transparent 1px) 0 0/10px 10px,var(--sw-bg)" },
    { id: "dots", label: "點陣紙", preview: "background:radial-gradient(circle,rgba(25,30,36,0.28) 1px,transparent 1.1px) 0 0/8px 8px,var(--sw-bg)" },
    { id: "washi", label: "和紙纖維", preview: "background:repeating-linear-gradient(0deg,transparent 0 5px,rgba(110,82,48,0.14) 5px 6px,transparent 6px 11px),var(--sw-bg)" },
    { id: "crt", label: "CRT 掃描", preview: "background:repeating-linear-gradient(180deg,rgba(0,0,0,0.28) 0 2px,transparent 2px 4px),var(--sw-bg)" },
  ];

  const WALL_COLORS = [
    { name: "純清水模", hex: "#dad9d4" },
    { name: "暖灰泥", hex: "#ddd9d0" },
    { name: "冷銀灰", hex: "#d6dbdc" },
    { name: "象牙紙", hex: "#f7f5ee" },
    { name: "藍圖淡藍", hex: "#f4f7fb" },
    { name: "泛黃海報", hex: "#efe5cf" },
    { name: "玄武黑模", hex: "#1b1d1f" },
    { name: "深夜靛藍", hex: "#0f1629" },
    { name: "櫻花粉", hex: "#ffd9e8" },
    { name: "檸檬奶", hex: "#fdf0b5" },
    { name: "薄荷", hex: "#d5f0e2" },
    { name: "晴空藍", hex: "#cfe4fb" },
    { name: "群青藍", hex: "#0a2fa8" },
    { name: "夜紫", hex: "#1a0b2e" },
  ];

  const LIGHT_MODES = [
    { id: "none", label: "無光束" },
    { id: "skylight", label: "斜射晨光" },
    { id: "dual-beam", label: "雙束天光" },
    { id: "gallery-cone", label: "藝廊頂光" },
  ];

  const LIGHT_COLORS = [
    { name: "暖晨光", hex: "#fff9e8" },
    { name: "純白光", hex: "#ffffff" },
    { name: "藝廊琥珀", hex: "#f6d5a0" },
    { name: "冷月光", hex: "#d8f0f6" },
  ];

  const SHADOW_MODES = [
    { id: "none", label: "無陰影" },
    { id: "soft", label: "離牆軟陰影" },
    { id: "hard", label: "硬邊日照影" },
    { id: "riso", label: "Riso 錯版" },
  ];

  const GLASS_TYPES = [
    { id: "none", label: "無玻璃細線", preview: "border:1px dashed rgba(30,32,36,0.35);background:transparent" },
    { id: "fluted", label: "長虹玻璃", preview: "background:repeating-linear-gradient(90deg,rgba(255,255,255,0.85) 0 2px,rgba(210,220,220,0.6) 2px 4px,rgba(35,45,50,0.22) 4px 5px);border-top:2px solid #2b2e31;border-bottom:2px solid #2b2e31" },
    { id: "bronze", label: "茶色玻璃", preview: "background:linear-gradient(135deg,rgba(139,105,72,0.52),rgba(105,77,52,0.28));border:1px solid rgba(104,74,46,0.55)" },
    { id: "frosted", label: "玉砂霧玻", preview: "background:linear-gradient(135deg,rgba(255,255,255,0.88),rgba(232,232,226,0.65));border:1px solid rgba(90,94,98,0.35)" },
    { id: "clear", label: "超白清玻", preview: "background:linear-gradient(135deg,rgba(210,238,238,0.55) 0 38%,rgba(255,255,255,0.85) 42% 50%,rgba(210,238,238,0.35) 54% 100%);border:1px solid rgba(24,88,97,0.55)" },
    { id: "smoked", label: "煙燻黑玻", preview: "background:linear-gradient(135deg,rgba(34,42,46,0.62),rgba(18,22,26,0.42));border:1px solid rgba(180,205,212,0.45)" },
  ];

  // What comes with each kind of glass when it is picked.
  const GLASS_LOOKS = {
    fluted: { glassColor: "#e4eceb", glassOpacity: 0.54, glassBorderColor: "#2d3033", glassHardware: "rail" },
    bronze: { glassColor: "#7a5b3e", glassOpacity: 0.34, glassBorderColor: "#684a2e", glassHardware: "none" },
    frosted: { glassColor: "#f8f8f5", glassOpacity: 0.62, glassBorderColor: "#606468", glassHardware: "none" },
    clear: { glassColor: "#d6ecec", glassOpacity: 0.50, glassBorderColor: "#185861", glassHardware: "pins" },
    smoked: { glassColor: "#2a3940", glassOpacity: 0.28, glassBorderColor: "#b8d4da", glassHardware: "none" },
  };

  const GLASS_COLORS = [
    { name: "低鐵冰青", hex: "#dff0ef" },
    { name: "暖煙茶玻", hex: "#7a5b3e" },
    { name: "乳白玉砂", hex: "#f8f8f5" },
    { name: "冷霧灰玻", hex: "#cbd2d6" },
    { name: "琥珀暖玻", hex: "#c89962" },
    { name: "煙燻青黑", hex: "#2a3940" },
  ];

  const NODE_STYLES = [
    { id: "gallery", label: "美術館掛畫" },
    { id: "shelf", label: "實木層板底" },
    { id: "wood-core", label: "檜木紋核心" },
    { id: "stripe", label: "左側模組條" },
    { id: "flat", label: "極簡扁平框" },
    { id: "solid-hero", label: "實心焦點塊" },
    { id: "color-block", label: "角色色塊" },
    { id: "sketchy", label: "手繪白板框" },
  ];

  const NODE_SURFACES = [
    { name: "藝廊純白", hex: "#ffffff" },
    { name: "暖灰泥白", hex: "#faf9f5" },
    { name: "淺石灰", hex: "#f1efe9" },
    { name: "礦物冷白", hex: "#f4f8f8" },
    { name: "暗石面", hex: "#24272a" },
    { name: "深夜靛面", hex: "#17223d" },
  ];

  const TRIM_COLORS = [
    { name: "暖橡木", hex: "#9c6d42" },
    { name: "深胡桃", hex: "#7b3d16" },
    { name: "淺鋁灰", hex: "#cfc9be" },
    { name: "氧化青鋼", hex: "#2c6870" },
    { name: "包浩斯黃", hex: "#d9a404" },
    { name: "霧黑鐵", hex: "#26282b" },
  ];

  const ACCENT_PAIRS = [
    { name: "胡桃 × 板岩藍", accent: "#85421a", link: "#27475e", hero: "#faf4ea" },
    { name: "玻璃青 × 鋼鐵藍", accent: "#185861", link: "#224668", hero: "#f0f7f7" },
    { name: "耐候鏽 × 冷鋼藍", accent: "#9e3b20", link: "#2a435c", hero: "#f9f1ee" },
    { name: "抹茶綠 × 焙茶棕", accent: "#2f6b47", link: "#7a5230", hero: "#edf4ef" },
    { name: "琥珀金 × 月光青", accent: "#e2a45c", link: "#7ac0cc", hero: "#2f271e" },
    { name: "風格紅 × 鈷藍", accent: "#c21e26", link: "#184799", hero: "#fbefef" },
  ];

  const BASE_RECIPE = Draw.PRESET_RECIPES["concrete-fluted"];

  /* ---- Composer State ---- */
  const cState = {
    diagram: "mine",
    recipe: { ...BASE_RECIPE },
    baseId: "", // the gallery style this started from
    original: { ...BASE_RECIPE }, // that style untouched, to reset the main colour and to spot unchanged submissions
    mainColor: "", // the visitor's own colour, kept while they try other styles
    borrowed: false, // true while showing a shared link, which must not replace the visitor's draft
    linkedText: false, // the text came with a link, written by someone else or by an assistant
    locks: { wall: false, light: false, glass: false, nodes: false, colors: false },
    openLayers: { wall: false, light: false, glass: false, nodes: false, colors: false },
    activeLayer: "",
    history: [],
    future: [],
    editingCustomId: null,
    name: "", // what this recipe is called in prompts, links and filenames
    mine: loadMine(),
    mineKept: loadKept(), // the visitor's own diagrams set aside by shared ones and examples, newest last
  };

  /* ---- "My diagram": Mermaid source kept in this browser only ---- */
  const PLACEHOLDER = {
    zh: "客戶下單 -> 有庫存？\n有庫存？ -> 出貨：有\n有庫存？ -> 通知客戶：沒有",
    en: "Customer orders -> In stock?\nIn stock? -> Ship it: yes\nIn stock? -> Tell the customer: no",
  };
  // focus: the id of the box picked as the focal point, "" for none, undefined to let the parser decide.
  // dir: "LR" or "TD" once the visitor turned a diagram whose text names no direction.
  // paper: the shape of the page it has to fill, one of Draw.PAPERS.
  function readKept(m) {
    return {
      source: m.source,
      title: String(m.title || ""),
      focus: typeof m.focus === "string" ? m.focus : undefined,
      dir: /^(?:LR|TD)$/.test(m.dir) ? m.dir : undefined,
      paper: Object.hasOwn(Draw.PAPERS, m.paper) ? m.paper : undefined,
    };
  }

  function loadMine() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_MINE));
      if (saved && typeof saved.source === "string") {
        savedMine = JSON.stringify(readKept(saved));
        return { ...readKept(saved), own: true, plan: null, stats: null, error: null };
      }
    } catch {}
    return null;
  }
  // Written only when it changed here, so a second tab never puts older text back.
  function storeMine(mine = cState.mine) {
    const text = JSON.stringify(readKept(mine));
    if (text === savedMine) return;
    savedMine = text;
    try { localStorage.setItem(STORAGE_MINE, text); } catch {}
  }

  function loadKept() {
    try {
      const list = JSON.parse(localStorage.getItem(STORAGE_MINE_KEPT));
      if (Array.isArray(list)) return list.filter((m) => m && typeof m.source === "string").map(readKept);
    } catch {}
    return [];
  }

  let savedDraft = "";
  const draftText = () => {
    const { recipe, name, editingCustomId, baseId, original, mainColor } = cState;
    return JSON.stringify({ recipe, name, editingCustomId, baseId, original, mainColor });
  };
  // The same goes for the style.
  function storeDraft() {
    const text = draftText();
    if (cState.borrowed || text === savedDraft) return;
    savedDraft = text;
    try { localStorage.setItem(STORAGE_DRAFT, text); } catch {}
  }

  // The visitor changed something: from here on it is their own work and no longer the shared link.
  function claim() {
    const { mine } = cState;
    if (cState.borrowed) {
      cState.borrowed = false;
      if (cState.diagram === "mine" && mine && !mine.own && !mine.sample) { // a shared picture in a new style must survive a reload
        mine.own = true;
        storeMine(mine);
      }
    }
    if (document.body.dataset.view === "composer" && /^#(?:r|draw|template)\//.test(location.hash)) window.GalleryApp.syncUrl("replace");
  }

  function restoreDraft() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_DRAFT));
      const { recipe, invalid } = E.sanitizeRecipe(saved.recipe, BASE_RECIPE);
      if (invalid.length) return false;
      Object.assign(cState, {
        recipe,
        original: E.sanitizeRecipe(saved.original || {}, recipe).recipe,
        name: String(saved.name || ""),
        baseId: String(saved.baseId || ""),
        mainColor: /^#[\da-f]{6}$/i.test(saved.mainColor) ? saved.mainColor : "",
        editingCustomId: saved.editingCustomId || null,
      });
      savedDraft = draftText();
      return true;
    } catch { return false; }
  }

  function store(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  }

  // The template on screen, as long as nothing in it was changed.
  const templateOf = (m) => (m && !m.title && m.focus === undefined && !m.dir && !m.paper ? window.FLOW_SAMPLES.find((x) => [x.zh.text, x.en.text].includes(m.source)) : undefined);
  const openTemplate = () => {
    const found = cState.diagram === "mine" && !cState.borrowed && !(cState.mine && cState.mine.own) && templateOf(cState.mine);
    return found ? found.id : "";
  };

  // Shared diagrams, examples and pasted ones never overwrite what the visitor wrote; it stays a click away.
  function setAside() {
    const { mine, mineKept } = cState;
    if (!mine || !mine.own || !mine.source.trim() || templateOf(mine)) return;
    cState.mineKept = [...mineKept.filter((m) => m.source !== mine.source), readKept(mine)].slice(-10);
    store(STORAGE_MINE_KEPT, cState.mineKept);
  }

  function showBorrowed(input) {
    setAside();
    cState.mine = null; // a text that cannot be drawn must not show the visitor's own picture instead
    setMine({ ...input, own: false });
  }

  // A ready-made text to change. The visitor's own text, if any, stays one click away.
  function useSample(id) {
    const sample = window.FLOW_SAMPLES.find((x) => x.id === id);
    if (!sample) return false;
    showBorrowed({ source: sample[window.I18N.lang].text });
    count(`template-${id}`);
    Object.assign(cState, { diagram: "mine", borrowed: false, linkedText: false });
    renderComposer();
    return true;
  }

  // Pressing the button again walks through every diagram kept.
  const otherKept = () => cState.mineKept.filter((m) => m.source !== cState.mine.source);
  function restoreKept() {
    const { mine } = cState;
    if (cState.borrowed) restoreDraft(); // the picture comes back in the style it had
    Object.assign(cState, { borrowed: false, linkedText: false });
    const rest = otherKept();
    const next = rest.pop();
    cState.mineKept = mine.own && mine.source.trim() ? [readKept(mine), ...rest] : rest;
    store(STORAGE_MINE_KEPT, cState.mineKept);
    setMine({ ...next, own: true });
    claim();
    renderComposer();
  }

  // Upright phones get diagrams that run downwards on a narrow page, so the words stay readable.
  const uprightPhone = window.matchMedia("(max-width: 640px) and (orientation: portrait)");

  // `own` marks text the visitor wrote. Without any text, a sample shows what will happen.
  function drawMine({ source, title = "", focus, dir, paper, own = false }) {
    const sample = !source.trim();
    const phone = uprightPhone.matches;
    const res = Draw.planOf(sample ? PLACEHOLDER[window.I18N.lang] : source, { focus, dir, paper, prefer: phone ? "TD" : "", page: phone ? 380 : undefined });
    const prev = cState.mine;
    cState.mine = { source, title, focus, dir, paper, own, sample, plan: (prev && !prev.sample && prev.plan) || null, stats: null, error: null };
    if (!res.ok) { cState.mine.error = res.error; return; } // the last diagram that worked stays on screen
    cState.mine.stats = res.graph;
    cState.mine.plan = res.plan;
  }

  // The visitor's own text is kept; shared diagrams and examples are not.
  function setMine(input) {
    drawMine(input);
    if (cState.mine.own) storeMine();
  }

  // Text the visitor typed or pasted just became a picture. Once per page load is enough to know.
  let drawn = false;
  function countDrawn() {
    const { own, sample, error } = cState.mine;
    if (drawn || !own || sample || error) return;
    drawn = true;
    count("draw");
  }

  // The title field wins over a title written in the Mermaid text.
  const mineTitle = () => cState.mine.title || (cState.mine.stats && cState.mine.stats.title) || "";

  function ensureMine() {
    const m = cState.mine;
    if (!m) drawMine({ source: "" });
    else if (!m.plan && !m.error) drawMine(m);
  }

  // Used by the gallery page too: pasting anywhere starts a diagram.
  function useText(text) {
    setAside();
    // An edited copy of the same diagram keeps its title and highlight, a new diagram starts without them.
    const lines = (s) => new Set(s.split("\n").map((l) => l.trim()).filter(Boolean));
    const [old, now] = [lines(cState.mine.source), lines(text)];
    const kept = [...now].filter((l) => old.has(l)).length * 2 > Math.max(old.size, now.size) ? cState.mine : {};
    setMine({ title: kept.title, focus: kept.focus, dir: kept.dir, paper: cState.mine.paper, source: text, own: true });
    countDrawn();
    cState.diagram = "mine";
    cState.linkedText = false;
    claim();
    renderComposer();
  }

  function readsAsDiagram(text) {
    if (!/\n|->|→|=>|```/.test(text.trim()) || text.length > Share.MAX_SOURCE) return false;
    const res = Flow.parse(text);
    return res.ok ? res.graph.nodes.length > 1 : Flow.isWholeDiagram(text);
  }

  // Everything a visitor can switch to: diagrams of their own that were set aside, then the templates.
  let listKey = "";
  function renderMineList() {
    const { lang } = window.I18N;
    const list = byId("mineSample");
    const kept = otherKept();
    const key = JSON.stringify([lang, kept]);
    if (key !== listKey) {
      listKey = key;
      const option = (value, name) => `<option value="${value}">${E.escapeHtml(name)}</option>`;
      const sample = (x) => option(x.id, x[lang].name);
      const nameOf = (m) => {
        const res = Flow.parse(m.source);
        return (m.title || (res.ok && (res.graph.title || res.graph.nodes[0].lines[0])) || m.source.trim().split("\n")[0]).slice(0, 40);
      };
      list.innerHTML = option("", t(kept.length ? "我的舊圖與範本…" : "從範本開始…"))
        + (kept.length ? `<optgroup label="${t("我的舊圖")}">${kept.map((m, i) => option(`kept:${i}`, nameOf(m))).reverse().join("")}${option("forget", t("（刪除全部舊圖）"))}</optgroup>` : "")
        + window.FLOW_GROUPS.map(([group, zh, en]) => `<optgroup label="${window.I18N.lang === "en" ? en : zh}">${window.FLOW_SAMPLES.filter((x) => x.group === group).map(sample).join("")}</optgroup>`).join("");
    }
    list.value = "";
  }

  function chooseFromList(value) {
    const kept = value.match(/^kept:(\d+)$/);
    if (kept) {
      const chosen = otherKept()[Number(kept[1])];
      cState.linkedText = false;
      setAside();
      cState.mineKept = cState.mineKept.filter((m) => m.source !== chosen.source);
      store(STORAGE_MINE_KEPT, cState.mineKept);
      setMine({ ...chosen, own: true });
      claim();
      renderComposer();
    } else if (value === "forget") {
      if (window.confirm(t("刪除清單裡的舊圖嗎？畫面上這張會留著。"))) {
        cState.mineKept = [];
        store(STORAGE_MINE_KEPT, []);
      }
      renderMinePanel(false);
    } else {
      useSample(value);
    }
  }

  function selectLine(line) {
    const box = byId("mineSource");
    const before = box.value.split("\n").slice(0, line - 1).join("\n").length;
    const start = before + (line > 1 ? 1 : 0);
    box.focus();
    box.setSelectionRange(start, start + box.value.slice(start).split("\n")[0].length);
    box.scrollTop = (line - 3) * parseFloat(getComputedStyle(box).lineHeight);
  }

  // A change made on the picture. From here on the diagram is the visitor's own.
  function changePicture(patch) {
    setMine({ ...cState.mine, ...patch, own: true });
    countDrawn();
    claim();
    renderStage();
    renderMinePanel(true);
  }

  // Points the words would have on the real page. Under 7 on paper or 12 on a slide nobody can read them.
  function tooSmall() {
    const { paper, plan, error } = cState.mine;
    const width = { a4: 595, "a4-wide": 842, "16:9": 960 }[paper];
    if (!width || error) return "";
    const points = Math.round((Flow.FONT.title * width) / Math.max(plan.width, plan.height * plan.ratio, plan.page));
    if (points >= (paper === "16:9" ? 12 : 7)) return "";
    return t(paper === "16:9" ? "放到投影片上字只有 {0} 級，建議拆成兩張" : "印在 A4 上字只有 {0} 級，建議拆成兩張", points);
  }

  const isFromLink = () => cState.linkedText && cState.mine.error && cState.mine.error.code !== "empty";
  function renderMinePanel(resetText) {
    const panel = byId("minePanel");
    panel.hidden = cState.diagram !== "mine";
    byId("minePaper").hidden = panel.hidden;
    byId("btnMineFlip").hidden = panel.hidden || cState.mine.sample || Boolean(cState.mine.stats && cState.mine.stats.kind === "sequence");
    if (panel.hidden) return;
    const m = cState.mine;
    byId("minePaper").value = m.paper || "";
    byId("btnMineClear").hidden = !m.source.trim();
    byId("btnMineRestore").hidden = !otherKept().length;
    const ask = byId("btnMineAsk");
    ask.hidden = !m.error || !(isFromLink() || ["unsupported", "wish", "boxart", "compare"].includes(m.error.code));
    ask.textContent = ask.hidden ? "" : t(isFromLink() ? "把錯誤複製給 AI" : m.error.code === "unsupported" ? "複製給 AI 畫" : "請 AI 整理成步驟");
    renderMineList();
    byId("mineSource").placeholder = `${t("貼上 Mermaid，或直接打步驟：")}\n\n${PLACEHOLDER[window.I18N.lang]}`;
    if (resetText) {
      byId("mineSource").value = m.source;
      byId("mineTitle").value = m.title;
    }
    const status = byId("mineStatus");
    status.classList.toggle("error", Boolean(m.error));
    if (m.error) {
      const why = t(Draw.PARSE_ERRORS[m.error.code], m.error.detail);
      if (m.error.code === "empty") { status.textContent = why; return; }
      status.innerHTML = '<button type="button" class="as-text"></button>';
      status.firstChild.textContent = t("第 {0} 行：{1}", m.error.line, why);
      status.firstChild.onclick = () => selectLine(m.error.line);
      return;
    }
    const [slip] = (!m.sample && m.stats.renamed) || [];
    if (slip) { // one step under two names: say so, and mend it with one click
      status.innerHTML = '<span></span> <button type="button" class="as-text"></button>';
      status.firstChild.textContent = t("「{0}」前面沒有線連過來，是不是「{1}」？", slip.lost, slip.like);
      status.lastChild.textContent = t("改成同一個");
      status.lastChild.onclick = () => {
        const mended = Edit.rename(m.source, slip.lost, slip.like);
        if (mended) changePicture({ source: mended.source });
        else selectLine(m.source.split("\n").findIndex((l) => l.includes(slip.lost)) + 1);
      };
      return;
    }
    status.textContent = m.sample ? t("現在是範例，貼上或打字就會換成你的。") : [
      tooSmall(),
      t(m.stats.kind === "sequence" ? "{0} 個角色 · {1} 則訊息" : "{0} 個方塊 · {1} 條線", m.stats.nodes.length, m.stats.edges.length),
      m.stats.others ? t("文字裡還有 {0} 張圖，這裡只畫第一張", m.stats.others) : "",
      m.stats.skipped ? t("略過 {0} 行不像步驟的文字", m.stats.skipped) : "",
      m.stats.ignored ? t("略過 {0} 行樣式設定，外觀由風格決定", m.stats.ignored) : "",
    ].filter(Boolean).join(" · ");
  }

  function cloneRecipe(r) { return JSON.parse(JSON.stringify(r)); }

  // Undo/redo also restores which saved style is being edited, so saving never targets the wrong one.
  const SNAPSHOT = ["recipe", "original", "editingCustomId", "name", "baseId", "mainColor"];
  function snapshot() {
    return JSON.parse(JSON.stringify(Object.fromEntries(SNAPSHOT.map((k) => [k, cState[k]]))));
  }

  function restoreSnapshot(snap) {
    Object.assign(cState, snap);
    renderComposer();
  }

  function pushHistory() {
    cState.history.push(snapshot());
    if (cState.history.length > 40) cState.history.shift();
    cState.future = [];
  }

  const EYEBROW_FIELDS = ["wallTexture", "glassType", "nodeStyle"];

  // Once the materials change, a caption naming the preset's materials would be wrong.
  function syncEyebrow(before) {
    if (EYEBROW_FIELDS.some((k) => before[k] !== cState.recipe[k])) cState.recipe.eyebrowTag = E.materialEyebrow(cState.recipe);
  }

  const secondaryFor = (surface) => (E.isDarkHex(surface) ? E.blendHex(surface, "#000000", 0.16) : E.blendHex(surface, cState.recipe.wallColor, 0.25));

  function mutateRecipe(patch) {
    pushHistory();
    claim();
    const before = { ...cState.recipe };
    Object.assign(cState.recipe, patch);
    syncEyebrow(before);
    renderComposer();
  }

  function smartSetWallColor(hex) {
    pushHistory();
    claim();
    const before = { ...cState.recipe };
    const wasDark = E.isDarkHex(cState.recipe.wallColor);
    const nowDark = E.isDarkHex(hex);
    cState.recipe.wallColor = hex;

    // Automatically harmonize unlocked node/text layers when crossing Light <-> Dark threshold
    if (wasDark !== nowDark) {
      if (!cState.locks.nodes) {
        if (nowDark) {
          cState.recipe.nodeSurface = E.blendHex(hex, "#ffffff", 0.06);
          cState.recipe.nodeSecondary = E.blendHex(hex, "#ffffff", 0.03);
          cState.recipe.nodeHeroFill = E.blendHex(hex, cState.recipe.accentColor, 0.16);
          cState.recipe.trimColor = "#636870";
        } else {
          cState.recipe.nodeSurface = "#faf9f5";
          cState.recipe.nodeSecondary = "#f1f0eb";
          cState.recipe.nodeHeroFill = "#faf4ea";
          cState.recipe.trimColor = "#cfc9be";
        }
      }
      if (!cState.locks.colors) {
        if (nowDark) {
          cState.recipe.inkColor = "#eeede9";
          cState.recipe.mutedColor = "#b6b9be";
          cState.recipe.accentColor = "#e2a45c";
          cState.recipe.linkColor = "#7ac0cc";
        } else {
          cState.recipe.inkColor = "#1c1d1f";
          cState.recipe.mutedColor = "#404347";
          cState.recipe.accentColor = "#85421a";
          cState.recipe.linkColor = "#27475e";
        }
      }
      if (!cState.locks.glass && cState.recipe.glassType !== "none") {
        if (nowDark) {
          cState.recipe.glassType = "smoked";
          cState.recipe.glassColor = "#cde6eb";
          cState.recipe.glassOpacity = 0.12;
          cState.recipe.glassBorderColor = "#b8d4da";
        } else if (cState.recipe.glassType === "smoked") {
          cState.recipe.glassType = "fluted";
          cState.recipe.glassColor = "#e4eceb";
          cState.recipe.glassOpacity = 0.54;
          cState.recipe.glassBorderColor = "#2d3033";
        }
      }
    }
    // The visitor's own colour stays theirs on any wall.
    if (cState.mainColor && !cState.locks.colors) cState.recipe = Draw.withMainColor(cState.recipe, cState.mainColor);
    syncEyebrow(before);
    renderComposer();
  }

  function shuffleUnlocked() {
    pushHistory();
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const r = cState.recipe;
    const before = { ...r };
    if (!cState.locks.wall) {
      r.wallTexture = pick(["pcone", "pcone", "cedar", "none", "dots", "grid", "washi"]);
      const wc = pick(WALL_COLORS);
      r.wallColor = wc.hex;
      r.wallIntensity = +(0.10 + Math.random() * 0.08).toFixed(2);
    }
    const dark = E.isDarkHex(r.wallColor);
    if (!cState.locks.light) {
      r.lightMode = pick(["none", "skylight", "dual-beam", "gallery-cone"]);
      r.lightColor = dark ? "#f6d5a0" : pick(["#fff9e8", "#ffffff"]);
      r.lightOpacity = dark ? 0.13 : 0.26;
      r.shadowMode = pick(["soft", "hard", "none", "riso"]);
      r.shadowStrength = dark ? 0.34 : 0.13;
    }
    if (!cState.locks.glass) {
      r.glassType = dark ? pick(["smoked", "none"]) : pick(["fluted", "bronze", "frosted", "clear", "none"]);
      Object.assign(r, GLASS_LOOKS[r.glassType], dark && r.glassType === "smoked" && { glassColor: "#cde6eb", glassOpacity: 0.12 });
    }
    if (!cState.locks.nodes) {
      r.nodeStyle = pick(["gallery", "shelf", "wood-core", "stripe", "flat", "solid-hero", "color-block"]);
      r.nodeRadius = pick([0, 0, 2, 6]);
      if (dark) {
        r.nodeSurface = E.blendHex(r.wallColor, "#ffffff", 0.06);
        r.nodeSecondary = E.blendHex(r.wallColor, "#ffffff", 0.03);
        r.trimColor = "#636870";
      } else {
        r.nodeSurface = pick(["#ffffff", "#faf9f5", "#f9fafa"]);
        r.nodeSecondary = pick(["#f1f0eb", "#eff2f1", "#f3f2ee"]);
        r.trimColor = pick(["#9c6d42", "#cfc9be", "#8d9698", "#7b3d16"]);
      }
    }
    if (!cState.locks.colors) {
      if (dark) {
        r.inkColor = "#eeede9"; r.mutedColor = "#b6b9be";
        r.accentColor = pick(["#e2a45c", "#e8a838", "#6ba4ff", "#86f5ac"]);
        r.linkColor = pick(["#7ac0cc", "#67c1d6", "#7ec8e3"]);
        r.nodeHeroFill = E.blendHex(r.wallColor, r.accentColor, 0.16);
      } else {
        const pair = pick(ACCENT_PAIRS.filter((p) => !E.isDarkHex(p.hero)));
        r.inkColor = "#1c1d1f"; r.mutedColor = "#404347";
        r.accentColor = pair.accent; r.linkColor = pair.link;
        if (!cState.locks.nodes) r.nodeHeroFill = pair.hero;
      }
      r.titleFont = pick(["sans", "sans", "serif", "mono"]);
      r.headerBar = { fluted: "fluted", bronze: "bronze", clear: "clear" }[r.glassType] || (r.nodeStyle === "wood-core" ? "wood" : pick(["rule", "rule", "none", "shapes", "primaries", "seal"]));
    }
    cState.recipe = E.autoFixContrast(cState.recipe);
    syncEyebrow(before);
    renderComposer();
    toast(t("已依未鎖定圖層混搭新組合 🎲"));
  }

  const preset = (id) => Draw.styleById(id, window.I18N.lang);

  // The interactive and the animated sample cannot be drawn in; as a picture they look like "default".
  function loadPreset(id) {
    const { recipe, ...found } = preset(id) || preset("default");
    loadRecipe(recipe, found);
  }

  function changeMainColor(hex) {
    claim();
    setMainColor(hex);
  }

  function setMainColor(hex) {
    cState.mainColor = hex;
    const { accentColor, linkColor, nodeHeroFill } = cState.original;
    cState.recipe = hex ? Draw.withMainColor(cState.recipe, hex) : { ...cState.recipe, accentColor, linkColor, nodeHeroFill };
  }

  // `keepColor`: a gallery style takes on the visitor's main colour, a shared or saved one stays as it is.
  function loadRecipe(recipe, { name = "", editingCustomId = null, baseId = "", keepColor = true, borrowed = false } = {}) {
    pushHistory();
    if (borrowed) cState.borrowed = true;
    else claim();
    Object.assign(cState, { recipe: cloneRecipe(recipe), original: cloneRecipe(recipe), editingCustomId, name, baseId });
    setMainColor(keepColor ? cState.mainColor : "");
    renderComposer();
  }

  function pickStyle(id) {
    const own = window.GalleryApp.getStyle(id);
    if (own && own.recipe) loadRecipe(own.recipe, { name: own.name, editingCustomId: own.isUserCustom ? id : null, baseId: id, keepColor: false });
    else loadPreset(id);
  }

  function pickAnyStyle() {
    const others = window.GalleryApp.pickerStyles().filter((s) => s.id !== cState.baseId);
    pickStyle(others[Math.floor(Math.random() * others.length)].id);
  }

  /* ---- Custom Styles Persistence ---- */
  function buildCustomEntry(id, name, recipe, savedAt) {
    const r = cloneRecipe(recipe);
    return {
      id,
      name,
      enName: "Custom studio recipe",
      category: "custom-user",
      mode: E.isDarkHex(r.wallColor) ? "dark" : "light",
      featured: false,
      isUserCustom: true,
      tags: [
        "自訂",
        r.wallTexture === "pcone" || r.wallTexture === "cedar" ? "清水模" : "客製",
        ...(r.glassType !== "none" ? ["玻璃"] : []),
        ...(r.lightMode !== "none" ? ["光影"] : []),
        ...(r.nodeStyle === "wood-core" || r.nodeStyle === "shelf" ? ["木作"] : []),
        ...(r.nodeStyle === "gallery" ? ["家具掛飾"] : []),
      ],
      inspiration: t("使用者於材質工坊自訂組裝"),
      summary: buildBOMText(r),
      bestFor: t("自訂專案架構、流程與時序圖表"),
      swatches: [
        { name: t("底牆"), hex: r.wallColor },
        { name: t("玻璃"), hex: r.glassColor },
        { name: t("節點"), hex: r.nodeSurface },
        { name: t("焦點"), hex: r.accentColor },
        { name: t("遠端"), hex: r.linkColor },
      ],
      diagrams: ["everyday", "architecture", "flowchart", "sequence"],
      recipe: r,
      prompt: E.buildPromptFromRecipe(r, name),
      savedAt,
    };
  }

  // Rebuild every entry from its name and validated recipe, so nothing stored is trusted as markup.
  function loadCustomStyles() {
    let stored;
    try { stored = JSON.parse(localStorage.getItem(STORAGE_CUSTOM)); } catch { return []; }
    if (!Array.isArray(stored)) return [];
    return stored
      .filter((x) => x && /^custom-[\w-]+$/.test(x.id) && x.recipe && typeof x.recipe === "object")
      .map((x) => buildCustomEntry(
        x.id,
        String(x.name),
        E.sanitizeRecipe(x.recipe, BASE_RECIPE).recipe,
        x.savedAt,
      ));
  }

  // Accepted submissions live in community/*.json and reach the page through catalog.js.
  function loadCommunityStyles() {
    return (window.DIAGRAM_GALLERY_CATALOG.community || []).map((x) => ({
      ...buildCustomEntry(x.id, x.name, E.sanitizeRecipe(x.recipe, BASE_RECIPE).recipe),
      enName: "",
      category: "community",
      isUserCustom: false,
      isCommunity: true,
      inspiration: x.inspiration,
      page: x.page,
      author: Share.GITHUB_HANDLE.test(x.author) ? x.author : "",
    }));
  }

  // Returns false when the browser refuses to store (quota exceeded, storage disabled).
  function saveCustomStyles(arr) {
    try {
      localStorage.setItem(STORAGE_CUSTOM, JSON.stringify(arr));
      return true;
    } catch { return false; }
  }

  // Saves straight away under a sensible name; the card in the gallery offers a rename.
  function saveCurrentAsCustom(asNew) {
    const list = loadCustomStyles();
    const editing = asNew ? null : list.find((x) => x.id === cState.editingCustomId);
    const stem = cState.name && !cState.editingCustomId ? t("我的 {0}", cState.name) : cState.name || t("我的風格");
    let name = editing ? editing.name : stem;
    for (let n = 2; !editing && list.some((x) => x.name === name); n++) name = `${stem} ${n}`;
    const id = editing ? editing.id : `custom-${Date.now().toString(36)}`;
    const entry = buildCustomEntry(id, name, cState.recipe, new Date().toISOString());
    if (!saveCustomStyles(editing ? list.map((x) => (x.id === id ? entry : x)) : [entry, ...list])) {
      toast(t("儲存失敗：瀏覽器空間不足或已停用儲存，請先用「複製 JSON」備份"));
      return;
    }
    Object.assign(cState, { editingCustomId: id, name, baseId: id, original: cloneRecipe(cState.recipe), mainColor: "", borrowed: false });
    window.GalleryApp.refreshCustomStyles();
    renderComposer();
    toast(t(editing ? "已更新「{0}」✓" : "已存成「{0}」，在所有風格的最前面", name));
  }

  function renameCustomStyle(id, name) {
    const list = loadCustomStyles().map((x) => (x.id === id ? buildCustomEntry(id, name, x.recipe, x.savedAt) : x));
    if (!saveCustomStyles(list)) return;
    if (cState.editingCustomId === id) { cState.name = name; storeDraft(); }
    window.GalleryApp.refreshCustomStyles();
  }

  function deleteCustomStyle(id) {
    if (!saveCustomStyles(loadCustomStyles().filter((x) => x.id !== id))) {
      toast(t("刪除失敗：瀏覽器已停用儲存"));
      return;
    }
    if (cState.editingCustomId === id) cState.editingCustomId = null;
    if (window.GalleryApp) {
      window.GalleryApp.refreshCustomStyles();
      toast(t("已刪除自訂風格"));
    }
  }

  /* ---- Export ---- */
  const slugify = (name) => name.trim().toLowerCase().replace(/[\s/\\:*?"<>|]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);

  function exportBasename() {
    const { stats } = cState.mine || {};
    if (cState.diagram === "mine") return slugify(mineTitle() || (stats ? stats.nodes[0].lines[0] : "")) || "diagram";
    return `${slugify(cState.name) || "custom"}-${cState.diagram}`;
  }

  // Links and files must hold what the visitor sees, which a source with an error cannot give.
  function blockedByError() {
    if (cState.diagram !== "mine" || !cState.mine.error) return false;
    toast(t("文字還有地方看不懂，修好後就能下載或分享"));
    return true;
  }

  const exportPrefix = () => Draw.idPrefix(exportBasename(), cState.recipe);

  // What leaves the page: the visitor's title is drawn into the picture.
  const pictureOf = (prefix) => E.renderDiagramSVG(cState.diagram, cState.recipe, prefix, cState.mine && { ...cState.mine, title: mineTitle() });

  // Someone has their picture: count it, and ask for a star the first time only.
  function pictureTaken(event) {
    count(event);
    try {
      if (localStorage.getItem(STORAGE_STAR_ASKED)) return;
      localStorage.setItem(STORAGE_STAR_ASKED, "1");
    } catch { return; } // it could not be remembered, so it would come back every time
    // A style they changed themselves is one the gallery would like to have.
    byId("starAskText").textContent = t(isChanged() ? "這套風格是你調出來的，要不要放進圖鑑？" : "覺得好用嗎？傳給也要畫流程圖的人。");
    byId("btnAskSubmit").hidden = !isChanged();
    byId("btnAskShare").hidden = isChanged();
    byId("starAsk").hidden = false;
  }

  // Phones hand the picture to the share sheet, where "save image" puts it in the photo album.
  const canSendPicture = () => window.GalleryApp && window.GalleryApp.isNarrow() && Boolean(navigator.canShare)
    && navigator.canShare({ files: [new File([""], "a.png", { type: "image/png" })] });
  // Browsers inside other apps ignore downloads without a word, so there the picture is shown to be held and saved.
  const insideAnApp = /FBAN|FBAV|Instagram|Barcelona|Threads|\bLine\/|MicroMessenger/.test(navigator.userAgent);
  function holdPicture(blob, filename) {
    const reader = new FileReader(); // these browsers can save a data: address, but not every one a blob:
    reader.onload = () => {
      byId("heldPicture").src = reader.result;
      byId("heldPicture").alt = filename;
      byId("pictureDialog").showModal();
      pictureTaken("hold-image");
    };
    reader.readAsDataURL(blob);
  }
  async function savePng() {
    if (blockedByError()) return;
    toast(t("正在產生圖片…"));
    try {
      const blob = await Share.pngBlob(pictureOf(exportPrefix()));
      const filename = `${exportBasename()}.png`;
      const files = [new File([blob], filename, { type: "image/png" })];
      if (canSendPicture()) {
        try { await navigator.share({ files }); pictureTaken("share-image"); return; } catch (err) { if (err.name === "AbortError") return; }
      }
      if (insideAnApp) { holdPicture(blob, filename); return; }
      Share.saveBlob(filename, blob);
      toast(t("已下載 {0}", filename));
      pictureTaken("download-png");
    } catch { toast(t("匯出失敗，請改用線上版網站再試")); }
  }

  async function copyImage() {
    if (blockedByError()) return;
    toast(t("正在產生圖片…"));
    try {
      // The promise goes in directly: Safari only allows the copy while the click is being handled.
      await navigator.clipboard.write([new ClipboardItem({ "image/png": Share.pngBlob(pictureOf(exportPrefix())) })]);
      toast(t("已複製圖片，可以直接貼到簡報"));
      pictureTaken("copy-image");
    } catch { toast(t("這個瀏覽器不能複製圖片，請改用下載 PNG")); }
  }

  async function downloadCurrent(kind) {
    if (blockedByError()) return;
    const content = kind === "html"
      ? E.buildStandaloneHTML(cState.diagram, cState.recipe, "", cState.mine && { ...cState.mine, title: mineTitle() })
      : pictureOf(exportPrefix());
    try {
      toast(t("已下載 {0}", await Share.download(kind, exportBasename(), content)));
      pictureTaken(`download-${kind}`);
    } catch {
      toast(t("匯出失敗，請改用線上版網站再試"));
    }
  }

  function downloadAll3HTML() {
    ["architecture", "flowchart", "sequence"].forEach((d, i) => {
      setTimeout(() => Share.download("html", `${slugify(cState.name) || "custom"}-${d}`, E.buildStandaloneHTML(d, cState.recipe)), i * 240);
    });
    toast(t("正在下載全套 3 份獨立 HTML（架構 / 流程 / 時序）"));
  }

  function shareUrl() {
    return `${Share.siteBase()}#r/${Share.encodeRecipe({ name: cState.name, diagram: cState.diagram, recipe: cState.recipe, mine: { ...cState.mine, dir: cState.mine.stats && cState.mine.stats.auto ? cState.mine.stats.direction : "" } })}`;
  }

  /* ---- Submit to the gallery: a pre-filled GitHub issue ---- */
  // Not a gallery style as it was.
  function isChanged() {
    return !cState.baseId || Boolean(cState.editingCustomId) || JSON.stringify(cState.recipe) !== JSON.stringify(cState.original);
  }

  function openSubmitDialog() {
    // A gallery style as it was is not a submission.
    if (!isChanged()) {
      toast(t("這套和圖鑑裡的一樣，先換個顏色或材質再投稿"));
      byId("advanced").open = true;
      return;
    }
    if (!byId("submitName").value && cState.editingCustomId) byId("submitName").value = cState.name;
    byId("submitError").textContent = "";
    byId("submitDialog").showModal();
  }

  // The small caption over the sample diagrams still names the style this one started from.
  const ownRecipe = (name) => ({ ...cState.recipe, eyebrowTag: name.toUpperCase() });

  function sendSubmission(e) {
    const name = byId("submitName").value.trim();
    const inspiration = byId("submitInspiration").value.trim();
    if (!name || !inspiration) {
      e.preventDefault();
      byId("submitError").textContent = t(name ? "寫一句靈感來源，會印在卡片上" : "請先取個名字");
      byId(name ? "submitInspiration" : "submitName").focus();
      return;
    }
    window.open(Share.submissionUrl({ name, inspiration, recipe: ownRecipe(name), sample: window.FLOW_EVERYDAY[window.I18N.lang] }), "_blank", "noopener");
  }

  // For those without a GitHub account: anyone who opens the link can draw with the style.
  function copyOwnStyle() {
    const name = byId("submitName").value.trim() || cState.name || t("自訂風格");
    window.GalleryApp.copyText(Share.ownStyleUrl(name, ownRecipe(name), window.FLOW_EVERYDAY[window.I18N.lang]), t("風格連結"));
  }

  // For text that is not steps yet: any assistant can turn it into lines this page reads.
  const rewritePrompt = () => {
    const { source, sample } = cState.mine;
    const { zh, en } = {
      zh: "請把下面的內容整理成流程步驟，只回覆步驟，不要說明。\n格式：\n- 第一行寫標題，用冒號結尾。\n- 之後一行一條連線：「步驟A -> 步驟B」。\n- 判斷用「？」結尾，每個答案各寫一行：「有庫存？ -> 出貨：有」「有庫存？ -> 通知客戶：沒有」。\n- 每個步驟 12 字以內；同一個步驟每次都用一樣的名字。\n- 不要加原文沒有的步驟。",
      en: "Turn the text below into the steps of a flow. Reply with the steps only, no explanation.\nFormat:\n- First line: a title ending with a colon.\n- Then one link per line: \"Step A -> Step B\".\n- Decisions end with \"?\" and get one line per answer: \"In stock? -> Ship it: yes\" and \"In stock? -> Tell the customer: no\".\n- Keep each step under six words, and always write the same step the same way.\n- Do not add steps that are not in the text.",
    };
    const ask = window.I18N.lang === "en" ? en : zh;
    return `${ask}\n\n${sample ? t("（把你的內容貼在這裡）") : source.trim()}`;
  };
  // An assistant wrote the link, so it is the one to mend it.
  function linkErrorPrompt() {
    const { source, error } = cState.mine;
    const why = t(Draw.PARSE_ERRORS[error.code], error.detail);
    return window.I18N.lang === "en"
      ? `The diagram link you gave me cannot be drawn. Line ${error.line}: ${why}\n\nThe text in it was:\n\n${source.trim()}\n\nPlease correct it and give me a new link: ${Share.SITE}#draw/${cState.baseId || Draw.DEFAULT_STYLE}/<text>, with the text encoded as encodeURIComponent does.`
      : `你給我的流程圖連結畫不出來。第 ${error.line} 行：${why}\n\n連結裡的文字是：\n\n${source.trim()}\n\n請修正後給我新的連結：${Share.SITE}#draw/${cState.baseId || Draw.DEFAULT_STYLE}/<文字>，文字要用 encodeURIComponent 編碼。`;
  }
  const copyRewrite = () => window.GalleryApp.copyText(rewritePrompt(), t("給 AI 的說明"));

  const promptText = () => {
    // A gallery style as it is has a full spec, and the command and links know it by its id.
    const { baseId, recipe, original, mine, name, diagram } = cState;
    const style = preset(baseId) && JSON.stringify(recipe) === JSON.stringify(original) ? baseId : "";
    return window.GalleryApp.promptForAI(
      E.buildPromptFromRecipe(recipe, name || t("自訂風格")),
      style && window.GalleryApp.getStyle(style).profilePath ? window.GalleryApp.specUrl(style) : "",
      mine && !mine.sample && diagram === "mine" ? mine.source : "",
      style,
      mine && mine.error && mine.error.code === "unsupported" ? mine.error.detail : "",
    );
  };

  function buildBOMText(r) {
    return [
      `${t("牆：")}${E.shortLabel("wallTexture", r.wallTexture)}`,
      `${t("玻：")}${r.glassType === "none" ? t("無") : E.shortLabel("glassType", r.glassType)}`,
      `${t("框：")}${E.shortLabel("nodeStyle", r.nodeStyle)}`,
    ].join(" · ");
  }

  /* ---- Render Composer Stage + 5-Layer Sample Drawer ---- */
  function renderStage() {
    const r = cState.recipe;
    const isMine = cState.diagram === "mine";
    if (isMine) ensureMine();
    const meta = E.diagramMeta(cState.diagram);
    const borderCol = E.isDarkHex(r.wallColor) ? "rgba(255,255,255,0.14)" : "rgba(24,26,28,0.16)";
    const drawable = !isMine || cState.mine.plan;
    storeDraft();

    const stageEl = byId("composerStage");
    stageEl.style.background = r.wallColor;
    stageEl.style.color = r.inkColor;
    stageEl.innerHTML = `
      <div class="comp-preview-frame" data-raw>
        ${isMine ? "" : `<p class="comp-eyebrow" style="color:${r.mutedColor}">${meta.eyebrow} · ${E.escapeHtml((r.eyebrowTag || "CUSTOM STUDIO").toUpperCase())}</p>
        <h2 class="comp-title">${E.renderTitleStrip(r, meta.title)}</h2>`}
        <div class="comp-svg-box${isMine ? " is-mine" : ""}"${isMine ? "" : ` style="border:1px solid ${borderCol}"`}>
          ${drawable
            ? pictureOf("live")
            : `<p class="mine-empty">${t("文字看得懂之後，圖會出現在這裡。")}</p>`}
        </div>
      </div>`;

    const stale = isMine && Boolean(cState.mine.error);
    stageEl.classList.toggle("is-stale", stale);
    stageEl.classList.toggle("is-mine", isMine);
    stageEl.dataset.note = stale && drawable ? t("這是上一版的圖") : isMine && cState.mine.sample ? t("範例") : "";
    byId("previewHint").hidden = !isMine || stale;

    // One tab stop for the whole picture; the arrow keys walk from box to box.
    const boxes = [...stageEl.querySelectorAll("[data-node]")];
    if (isMine && !stale) {
      const start = boxes.find((b) => b.dataset.node === cState.mine.focus) || boxes[0];
      for (const b of boxes) {
        b.setAttribute("tabindex", b === start ? 0 : -1);
        b.setAttribute("role", "button");
        b.setAttribute("aria-label", b.dataset.node.length > 40 || !cState.mine.stats.steps ? b.textContent.trim().replace(/\s+/g, " ") : b.dataset.node);
      }
    }
    if (editing) markBox();

    const wcag = E.evaluateRecipeContrast(r);
    byId("wcagBadge").hidden = wcag.ok;
    byId("wcagBadge").textContent = t("有些字看不清楚，幫我修正");
  }

  /* ---- Style picker & main colour ---- */
  const MAIN_COLORS = [
    { name: "藍", hex: "#1b4f9c" }, { name: "綠", hex: "#2f6b47" },
    { name: "橘", hex: "#b4530a" }, { name: "紅", hex: "#b3261e" }, { name: "紫", hex: "#5b3fa8" },
  ];

  let pickerKey = "";
  let revealedId = "";
  // Scrolls the list alone. scrollIntoView would move the page as well.
  function revealChosen() {
    const box = byId("stylePicker");
    const chosen = box.querySelector(".active");
    if (!chosen) return;
    const a = box.getBoundingClientRect();
    const b = chosen.getBoundingClientRect();
    if (b.top < a.top || b.bottom > a.bottom) box.scrollTop += b.top - a.top - 4;
    if (b.left < a.left || b.right > a.right) box.scrollLeft += b.left - a.left - 4;
  }

  function renderPicker() {
    const app = window.GalleryApp;
    if (!app) return;
    const styles = app.pickerStyles();
    const key = `${window.I18N.lang}|${styles.map((s) => `${s.id}${s.savedAt || ""}${s.recipe ? s.name : ""}`).join()}`;
    const box = byId("stylePicker");
    if (key !== pickerKey) {
      pickerKey = key;
      box.innerHTML = styles.map((s) => `
        <button class="pick" data-pick="${s.id}">
          <span class="pick-pic">${app.thumbnail(s)}</span>
          <span class="pick-name">${E.escapeHtml(app.styleName(s))}</span>
        </button>`).join("");
    }
    for (const b of box.children) {
      b.classList.toggle("active", b.dataset.pick === cState.baseId);
      b.setAttribute("aria-pressed", b.dataset.pick === cState.baseId);
    }
    if (revealedId !== cState.baseId && box.offsetParent) {
      revealedId = cState.baseId;
      revealChosen();
    }
  }

  function renderMainColor() {
    const on = cState.mainColor.toLowerCase();
    const known = MAIN_COLORS.some((c) => c.hex === on);
    byId("mainColor").innerHTML = `
      <button class="btn btn-sm ${on ? "" : "active"}" data-main="" aria-pressed="${!on}">${t("原色")}</button>
      ${MAIN_COLORS.map((c) => `<button class="c-swatch ${c.hex === on ? "selected" : ""}" style="background:${c.hex}" data-main="${c.hex}" aria-pressed="${c.hex === on}" title="${t(c.name)}" aria-label="${t(c.name)}"></button>`).join("")}
      <label class="c-picker-btn ${on && !known ? "selected" : ""}" ${on && !known ? `style="background:${on}"` : ""} title="${t("自己選顏色")}">
        <input type="color" id="mainColorInput" value="${on || cState.recipe.accentColor}" aria-label="${t("自己選顏色")}" />
        <span>${on && !known ? "" : "+"}</span>
      </label>
      <input type="text" class="hex-input" id="mainHex" value="${on}" maxlength="7" spellcheck="false" autocapitalize="off" autocomplete="off" placeholder="#1b4f9c" aria-label="${t("主色色碼")}" aria-describedby="colorNote" />`;
    renderColorNote();
  }

  // The visitor's colour is changed only when text in it could not be read; then the page says so.
  function renderColorNote() {
    const wanted = cState.mainColor.toLowerCase();
    const used = cState.recipe.accentColor.toLowerCase();
    byId("colorNote").textContent = wanted && used !== wanted ? t("{0} 在這個底色上看不清楚，圖裡改用 {1}", wanted, used) : "";
  }

  function renderComposer() {
    closeBox();
    renderStage();
    renderMinePanel(true);
    renderPicker();
    renderMainColor();
    document.querySelectorAll("#composerDiagSwitch button").forEach((b) => {
      const on = b.dataset.cdiag === cState.diagram;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on);
    });
    byId("maker").classList.toggle("no-text", cState.diagram !== "mine");
    byId("btnCompPng").textContent = t(canSendPicture() ? "傳送或儲存圖片" : "下載 PNG");
    byId("btnCompUndo").hidden = cState.history.length === 0;
    byId("btnCompRedo").hidden = cState.future.length === 0;
    byId("btnCompSave").textContent = t(cState.editingCustomId ? "更新這套風格" : "存成我的風格");
    byId("btnCompSaveNew").hidden = !cState.editingCustomId;
    renderDrawer();
  }

  function renderLayerHead(key, num, title, summary) {
    const locked = cState.locks[key];
    const open = cState.openLayers[key];
    const active = cState.activeLayer === key ? "is-active" : "";
    return `
      <div class="layer-head ${active}" data-toggle-layer="${key}">
        <div class="layer-head-left">
          <span class="layer-num">${num}</span>
          <div>
            <div class="layer-name">${title}</div>
            <div class="layer-mini">${summary}</div>
          </div>
        </div>
        <div class="layer-head-right">
          <button class="lock-btn ${locked ? "locked" : ""}" data-lock="${key}" title="${locked ? "已鎖定（混搭時不變更）" : "未鎖定"}">${locked ? "🔒" : "🔓"}</button>
          <span class="chev">${open ? "▾" : "▸"}</span>
        </div>
      </div>`;
  }

  function swatchStrip(list, currentHex, attrName, customPickerId) {
    const chips = list.map((c) => {
      const sel = currentHex.toLowerCase() === c.hex.toLowerCase() ? "selected" : "";
      return `<button class="c-swatch ${sel}" style="background:${c.hex}" title="${t(c.name)} ${c.hex}" aria-label="${t(c.name)} ${c.hex}" data-swatch-field="${attrName}" data-swatch-val="${c.hex}"></button>`;
    }).join("");
    return `
      <div class="c-swatch-row">
        ${chips}
        <label class="c-picker-btn" title="自訂任意顏色">
          <input type="color" id="${customPickerId}" value="${currentHex}" data-color-field="${attrName}" />
          <span>+</span>
        </label>
        <span class="c-hex-readout">${currentHex}</span>
      </div>`;
  }

  function renderDrawer() {
    const r = cState.recipe;
    const el = byId("composerDrawer");
    const scrollTop = el.scrollTop;

    const choices = (field) => E.optionsOf(field).map((id) =>
      `<button class="pill-choice ${(r[field] || "none") === id ? "active" : ""}" data-field="${field}" data-val="${id}">${E.shortLabel(field, id)}</button>`).join("");
    const wallDark = E.isDarkHex(r.wallColor);
    const tileInk = wallDark ? "rgba(255,255,255,0.34)" : "rgba(25,27,30,0.32)";
    const tileLine = wallDark ? "rgba(255,255,255,0.18)" : "rgba(25,27,30,0.13)";
    const wallTiles = WALL_TEXTURES.map((t) => {
      const pv = t.preview
        .replace(/rgba\(25,27,30,0\.34\)/g, tileInk)
        .replace(/rgba\(25,30,36,0\.28\)/g, tileInk)
        .replace(/rgba\(25,27,30,0\.12\)/g, tileLine)
        .replace(/rgba\(25,30,36,0\.12\)/g, tileLine)
        .replace(/rgba\(25,25,24,0\.12\)/g, tileLine)
        .replace(/rgba\(110,82,48,0\.14\)/g, tileLine);
      return `
      <button class="mat-tile ${r.wallTexture === t.id ? "active" : ""}" data-field="wallTexture" data-val="${t.id}">
        <span class="mat-preview" style="--sw-bg:${r.wallColor};${pv}"></span>
        <span class="mat-label">${t.label}</span>
      </button>`;
    }).join("");

    const lightTiles = LIGHT_MODES.map((t) =>
      `<button class="pill-choice ${r.lightMode === t.id ? "active" : ""}" data-field="lightMode" data-val="${t.id}">${t.label}</button>`
    ).join("");

    const shadowTiles = SHADOW_MODES.map((t) =>
      `<button class="pill-choice ${r.shadowMode === t.id ? "active" : ""}" data-field="shadowMode" data-val="${t.id}">${t.label}</button>`
    ).join("");

    const glassTiles = GLASS_TYPES.map((g) => `
      <button class="mat-tile ${r.glassType === g.id ? "active" : ""}" data-glass-preset="${g.id}">
        <span class="mat-preview" style="${g.preview}"></span>
        <span class="mat-label">${g.label}</span>
      </button>`).join("");

    const nodeTiles = NODE_STYLES.map((n) =>
      `<button class="pill-choice ${r.nodeStyle === n.id ? "active" : ""}" data-field="nodeStyle" data-val="${n.id}">${n.label}</button>`
    ).join("");

    const pairBtns = ACCENT_PAIRS.map((p, i) => `
      <button class="pair-btn" data-pair-idx="${i}" title="${t(p.name)}">
        <span class="pair-dots"><i style="background:${p.accent}"></i><i style="background:${p.link}"></i></span>
        <span>${p.name}</span>
      </button>`).join("");

    el.innerHTML = `
      <!-- Layer 1: Wall -->
      <section class="layer-card ${cState.activeLayer === "wall" ? "highlight" : ""}" id="layer-wall">
        ${renderLayerHead("wall", "01", "底牆材質", `${E.shortLabel("wallTexture", r.wallTexture)} · ${r.wallColor}`)}
        ${cState.openLayers.wall ? `
          <div class="layer-body">
            <div class="mat-grid">${wallTiles}</div>
            <div class="ctrl-label">底牆色彩（選深色自動切換暗室文字）</div>
            ${swatchStrip(WALL_COLORS, r.wallColor, "wallColor", "pickWallColor")}
            ${r.wallTexture !== "none" ? `
              <div class="slider-row">
                <span>紋理濃淡</span>
                <input type="range" min="0.04" max="0.28" step="0.01" value="${r.wallIntensity}" data-range="wallIntensity" />
                <span class="slider-val">${Math.round(r.wallIntensity * 100)}%</span>
              </div>` : ""}
          </div>` : ""}
      </section>

      <!-- Layer 2: Light & Shadow -->
      <section class="layer-card ${cState.activeLayer === "light" ? "highlight" : ""}" id="layer-light">
        ${renderLayerHead("light", "02", "空間光影", `${E.shortLabel("lightMode", r.lightMode)} · ${E.shortLabel("shadowMode", r.shadowMode)}`)}
        ${cState.openLayers.light ? `
          <div class="layer-body">
            <div class="ctrl-label">自然採光光束</div>
            <div class="pill-grid">${lightTiles}</div>
            ${r.lightMode !== "none" ? `
              <div class="ctrl-label">光束色溫</div>
              ${swatchStrip(LIGHT_COLORS, r.lightColor, "lightColor", "pickLightColor")}
              <div class="slider-row">
                <span>光束強度</span>
                <input type="range" min="0.06" max="0.48" step="0.02" value="${r.lightOpacity}" data-range="lightOpacity" />
                <span class="slider-val">${Math.round(r.lightOpacity * 100)}%</span>
              </div>` : ""}
            <div class="ctrl-label" style="margin-top:0.55rem">物件離牆陰影 / 錯版</div>
            <div class="pill-grid">${shadowTiles}</div>
            ${r.shadowMode !== "none" ? `
              <div class="slider-row">
                <span>陰影濃度</span>
                <input type="range" min="0.05" max="0.42" step="0.01" value="${r.shadowStrength}" data-range="shadowStrength" />
                <span class="slider-val">${Math.round(r.shadowStrength * 100)}%</span>
              </div>` : ""}
          </div>` : ""}
      </section>

      <!-- Layer 3: Glass Partitions -->
      <section class="layer-card ${cState.activeLayer === "glass" ? "highlight" : ""}" id="layer-glass">
        ${renderLayerHead("glass", "03", "玻璃隔間", r.glassType === "none" ? "極簡細線（無玻璃）" : `${E.shortLabel("glassType", r.glassType)} · ${r.glassColor}`)}
        ${cState.openLayers.glass ? `
          <div class="layer-body">
            <div class="mat-grid mat-grid-3">${glassTiles}</div>
            ${r.glassType !== "none" ? `
              <div class="ctrl-label">玻璃著色</div>
              ${swatchStrip(GLASS_COLORS, r.glassColor, "glassColor", "pickGlassColor")}
              <div class="slider-row">
                <span>玻璃霧度</span>
                <input type="range" min="0.08" max="0.86" step="0.02" value="${r.glassOpacity}" data-range="glassOpacity" />
                <span class="slider-val">${Math.round(r.glassOpacity * 100)}%</span>
              </div>
              <div class="ctrl-label">隔間五金樣式</div>
              <div class="pill-grid">
                <button class="pill-choice ${r.glassHardware === "none" ? "active" : ""}" data-field="glassHardware" data-val="none">無五金</button>
                <button class="pill-choice ${r.glassHardware === "rail" ? "active" : ""}" data-field="glassHardware" data-val="rail">上下鋁框軌</button>
                <button class="pill-choice ${r.glassHardware === "pins" ? "active" : ""}" data-field="glassHardware" data-val="pins">點支角釘</button>
              </div>
              <div class="ctrl-label">玻璃框／五金色彩</div>
              ${swatchStrip([
                { name: "霧黑鋁", hex: "#2d3033" },
                { name: "古銅棕", hex: "#684a2e" },
                { name: "低鐵青", hex: "#185861" },
                { name: "陽極銀", hex: "#606468" },
                { name: "月銀白", hex: "#b8d4da" },
              ], r.glassBorderColor, "glassBorderColor", "pickGlassBorder")}` : ""}
          </div>` : ""}
      </section>

      <!-- Layer 4: Nodes (Furniture & Wall-Art) -->
      <section class="layer-card ${cState.activeLayer === "nodes" ? "highlight" : ""}" id="layer-nodes">
        ${renderLayerHead("nodes", "04", "家具與掛飾", `${E.shortLabel("nodeStyle", r.nodeStyle)} · rx ${r.nodeRadius}`)}
        ${cState.openLayers.nodes ? `
          <div class="layer-body">
            <div class="ctrl-label">物件語彙與收邊工藝</div>
            <div class="pill-grid">${nodeTiles}</div>
            <div class="ctrl-label">主物件表面色（避免被牆吃掉）</div>
            ${swatchStrip(NODE_SURFACES, r.nodeSurface, "nodeSurface", "pickNodeSurface")}
            <div class="ctrl-label">核心主件面色</div>
            ${swatchStrip([
              { name: "棉紙白", hex: "#faf4ea" },
              { name: "淡檜木", hex: "#f5ebd9" },
              { name: "冰青白", hex: "#f1f7f7" },
              { name: "柔藍底", hex: "#e6effa" },
              { name: "暗木面", hex: "#2f271e" },
              { name: "深海面", hex: "#182c4e" },
            ], r.nodeHeroFill, "nodeHeroFill", "pickHeroFill")}
            <div class="ctrl-label">層板／模組條／收邊色</div>
            ${swatchStrip(TRIM_COLORS, r.trimColor, "trimColor", "pickTrimColor")}
            <div class="ctrl-label">導角造型</div>
            <div class="pill-grid">
              <button class="pill-choice ${r.nodeRadius === 0 ? "active" : ""}" data-num-field="nodeRadius" data-val="0">純直角 0px</button>
              <button class="pill-choice ${r.nodeRadius === 2 ? "active" : ""}" data-num-field="nodeRadius" data-val="2">微倒角 2px</button>
              <button class="pill-choice ${r.nodeRadius === 6 ? "active" : ""}" data-num-field="nodeRadius" data-val="6">柔圓角 6px</button>
            </div>
          </div>` : ""}
      </section>

      <!-- Layer 5: Colors, Routes & Typography -->
      <section class="layer-card ${cState.activeLayer === "colors" ? "highlight" : ""}" id="layer-colors">
        ${renderLayerHead("colors", "05", "色彩、動線與字體", `${r.accentColor} / ${r.linkColor} · ${r.titleFont}`)}
        ${cState.openLayers.colors ? `
          <div class="layer-body">
            <div class="ctrl-label">建築策展主題配色組合</div>
            <div class="pair-grid">${pairBtns}</div>
            <div class="ctrl-label">核心焦點主色</div>
            ${swatchStrip([
              { name: "胡桃褐", hex: "#85421a" },
              { name: "氧化青", hex: "#185861" },
              { name: "耐候鏽", hex: "#9e3b20" },
              { name: "工程藍", hex: "#1b4f9c" },
              { name: "抹茶綠", hex: "#2f6b47" },
              { name: "琥珀金", hex: "#e2a45c" },
            ], r.accentColor, "accentColor", "pickAccentColor")}
            <div class="ctrl-label">遠端 API 連線色</div>
            ${swatchStrip([
              { name: "板岩藍", hex: "#27475e" },
              { name: "鋼鐵藍", hex: "#224668" },
              { name: "氧化青", hex: "#2c4c48" },
              { name: "焙茶棕", hex: "#7a5230" },
              { name: "月光青", hex: "#7ac0cc" },
              { name: "原色藍", hex: "#184799" },
            ], r.linkColor, "linkColor", "pickLinkColor")}
            <div class="ctrl-label">主墨文字色</div>
            ${swatchStrip([
              { name: "炭墨", hex: "#1c1d1f" },
              { name: "藏青", hex: "#1a2744" },
              { name: "墨松", hex: "#1f2e24" },
              { name: "鈷藍", hex: "#1d4499" },
              { name: "石灰白", hex: "#eeede9" },
              { name: "磷光綠", hex: "#86f5ac" },
            ], r.inkColor, "inkColor", "pickInkColor")}
            <div class="ctrl-label">連線線寬</div>
            <div class="pill-grid">
              <button class="pill-choice ${r.strokeWeight === 0.9 ? "active" : ""}" data-num-field="strokeWeight" data-val="0.9">極細 0.9</button>
              <button class="pill-choice ${r.strokeWeight === 1.1 ? "active" : ""}" data-num-field="strokeWeight" data-val="1.1">標準 1.1</button>
              <button class="pill-choice ${r.strokeWeight === 1.6 ? "active" : ""}" data-num-field="strokeWeight" data-val="1.6">粗線 1.6</button>
              <button class="pill-choice ${r.strokeWeight === 2.1 ? "active" : ""}" data-num-field="strokeWeight" data-val="2.1">地鐵 2.1</button>
            </div>
            <div class="ctrl-label">標題字體與頁首飾條</div>
            <div class="pill-grid">
              <button class="pill-choice ${r.titleFont === "sans" ? "active" : ""}" data-field="titleFont" data-val="sans">現代無襯線</button>
              <button class="pill-choice ${r.titleFont === "serif" ? "active" : ""}" data-field="titleFont" data-val="serif">編輯部襯線</button>
              <button class="pill-choice ${r.titleFont === "mono" ? "active" : ""}" data-field="titleFont" data-val="mono">工程等寬</button>
            </div>
            <div class="pill-grid" style="margin-top:0.35rem">
              ${choices("headerBar")}
            </div>
            <div class="ctrl-label">圖的外框</div>
            <div class="pill-grid">
              ${choices("frame")}
            </div>
          </div>` : ""}
      </section>`;
    localize(el);
    el.scrollTop = scrollTop;
  }

  /* ---- Changing a box on the picture ----
     Every letter is applied to the text as it was when the box was opened, so nothing half-typed stays behind. */
  let editing = null; // { id, start: { source, focus, own… }, startId }
  const boxNode = (id) => cState.mine.stats && cState.mine.stats.nodes.find((n) => n.id === id);
  const boxOnStage = (id) => [...byId("composerStage").querySelectorAll("[data-node]")].find((b) => b.dataset.node === id);

  function openBox(id, { typing = false, selectAll = true } = {}) {
    closeBox();
    const node = boxNode(id);
    if (!node) return;
    const { mine } = cState;
    editing = { id, startId: id, start: { ...readKept(mine), source: mine.sample ? PLACEHOLDER[window.I18N.lang] : mine.source, own: mine.own, sample: mine.sample } };
    const name = (node.lines[0] || "").trim();
    const field = byId("boxName");
    field.value = name;
    field.hidden = !name; // the start and end dots of a state diagram
    byId("boxEdit").hidden = false;
    byId("btnBoxNext").hidden = Boolean(cState.mine.stats.kind);
    renderBoxEditor();
    placeBoxEditor();
    if (typing && name) {
      field.focus({ preventScroll: true });
      if (selectAll) field.select();
    } else if (typing) byId("btnBoxFocus").focus({ preventScroll: true });
  }

  function closeBox() {
    if (!editing) return;
    editing = null;
    byId("boxEdit").hidden = true;
    byId("boxNote").textContent = "";
    markBox();
  }

  function markBox() {
    for (const b of byId("composerStage").querySelectorAll("[data-node]")) b.classList.toggle("is-edited", Boolean(editing) && b.dataset.node === editing.id);
  }

  function renderBoxEditor() {
    const node = boxNode(editing.id);
    if (!node) { closeBox(); return; }
    const on = node.role === "core";
    byId("btnBoxFocus").setAttribute("aria-pressed", on);
    byId("btnBoxFocus").classList.toggle("active", on);
    markBox();
  }

  // Under the box, or above it where the window ends; never outside the picture's width.
  function placeBoxEditor() {
    const pop = byId("boxEdit");
    const box = boxOnStage(editing.id);
    if (!box) return;
    const [at, stage, frame] = [box, byId("composerStage"), pop.offsetParent || document.body].map((el) => el.getBoundingClientRect());
    const below = at.bottom + 10 + pop.offsetHeight < window.innerHeight || at.top < pop.offsetHeight + 20;
    const left = Math.min(Math.max(at.left + at.width / 2 - pop.offsetWidth / 2, stage.left + 6), stage.right - pop.offsetWidth - 6);
    pop.style.left = `${left - frame.left}px`;
    pop.style.top = `${(below ? at.bottom + 10 : at.top - 10 - pop.offsetHeight) - frame.top}px`;
  }

  function renameBox() {
    const wanted = byId("boxName").value.trim();
    const { start, startId } = editing;
    const note = byId("boxNote");
    note.textContent = "";
    if (!wanted) return;
    const res = Edit.rename(start.source, startId, wanted);
    if (!res) {
      note.innerHTML = '<span></span> <button type="button" class="as-text"></button>';
      note.firstChild.textContent = t("這個字要在文字裡改。");
      note.lastChild.textContent = t("帶我去");
      note.lastChild.onclick = () => {
        const line = start.source.split("\n").findIndex((l) => l.includes(startId)) + 1;
        closeBox();
        selectLine(Math.max(1, line));
      };
      return;
    }
    if (res.source === cState.mine.source && res.id === editing.id) return;
    editing.id = res.id;
    changePicture({ source: res.source, focus: start.focus === startId ? res.id : start.focus });
    if (editing) renderBoxEditor();
  }

  function bindBoxEditor(focusBox) {
    let wait = null;
    const settle = () => { clearTimeout(wait); if (editing) renameBox(); };
    const field = byId("boxName");
    field.addEventListener("input", () => { clearTimeout(wait); wait = setTimeout(() => { if (editing) renameBox(); }, 140); });
    const finish = () => {
      settle();
      if (!editing) return;
      if (byId("boxNote").textContent) return; // it could not be done: the note says where to do it
      const { id } = editing;
      closeBox();
      focusBox(id);
    };
    byId("boxEdit").addEventListener("submit", (e) => { e.preventDefault(); finish(); });
    byId("boxEdit").addEventListener("keydown", (e) => {
      if (e.key === "Enter" && e.isComposing) return; // choosing a character, not finishing
      if (e.key !== "Escape") return;
      e.preventDefault();
      e.stopPropagation();
      clearTimeout(wait);
      const { start, startId } = editing;
      if (cState.mine.source !== start.source && !(start.sample && !cState.mine.own)) {
        setMine(start.sample ? { source: "" } : { ...cState.mine, ...start });
        if (start.own || start.sample) storeMine();
        renderStage();
        renderMinePanel(true);
      }
      closeBox();
      focusBox(startId);
    });
    byId("btnBoxFocus").onclick = () => {
      settle();
      if (!editing) return;
      const { id } = editing;
      const node = boxNode(id);
      const focus = node && node.role === "core" ? "" : id;
      Object.assign(editing.start, { focus: focus === id ? editing.startId : focus });
      changePicture({ source: cState.mine.sample ? editing.start.source : cState.mine.source, focus });
      if (editing) renderBoxEditor();
    };
    byId("btnBoxNext").onclick = () => {
      settle();
      if (!editing) return;
      const source = cState.mine.sample ? editing.start.source : cState.mine.source;
      const res = Edit.addAfter(source, editing.id, t("新步驟"));
      if (!res) { byId("boxNote").textContent = t("這張圖要在文字裡加步驟。"); return; }
      closeBox();
      changePicture({ source: res.source });
      openBox(res.id, { typing: true });
    };
    document.addEventListener("pointerdown", (e) => {
      if (!editing || e.target.closest("#boxEdit")) return;
      settle();
      closeBox();
    });
    window.addEventListener("resize", () => { if (editing && !window.matchMedia("(pointer: coarse)").matches) placeBoxEditor(); }); // a phone's keyboard resizes the window too
  }

  /* ---- Bind All Composer Events ---- */
  function initComposer() {
    if (!restoreDraft()) {
      loadPreset(Draw.DEFAULT_STYLE);
      cState.history = [];
    }

    byId("stylePicker").onclick = (e) => {
      const btn = e.target.closest("[data-pick]");
      if (btn) pickStyle(btn.dataset.pick);
    };
    byId("btnLucky").onclick = pickAnyStyle;

    byId("mainColor").onclick = (e) => {
      const btn = e.target.closest("[data-main]");
      if (!btn) return;
      const { main } = btn.dataset;
      pushHistory();
      changeMainColor(main);
      renderComposer();
      byId("mainColor").querySelector(`[data-main="${main}"]`).focus();
    };
    let choosing = false;
    byId("mainColor").addEventListener("input", (e) => {
      if (e.target.id === "mainHex") return;
      if (!choosing) { pushHistory(); choosing = true; } // one undo step for the whole drag
      changeMainColor(e.target.value);
      renderStage();
      renderColorNote();
    });
    byId("mainColor").addEventListener("change", (e) => {
      choosing = false;
      if (e.target.id === "mainHex") {
        const [, hex] = e.target.value.trim().match(/^#?([\da-f]{6}|[\da-f]{3})$/i) || [];
        if (!hex && e.target.value.trim()) {
          byId("colorNote").textContent = t("色碼要像 #1b4f9c 這樣");
          return;
        }
        pushHistory();
        changeMainColor(hex ? `#${(hex.length === 3 ? hex.replace(/./g, "$&$&") : hex).toLowerCase()}` : "");
      }
      renderComposer();
    });
    byId("wcagBadge").onclick = () => { pushHistory(); cState.recipe = E.autoFixContrast(cState.recipe); renderComposer(); };

    byId("composerDiagSwitch").onclick = (e) => {
      const btn = e.target.closest("[data-cdiag]");
      if (!btn) return;
      cState.diagram = btn.dataset.cdiag;
      renderComposer();
      window.GalleryApp.syncUrl("replace");
    };

    // My diagram
    let typing = null;
    const readMine = () => {
      clearTimeout(typing);
      setMine(cState.mine);
      countDrawn();
      renderStage();
      renderMinePanel(false);
    };
    const onType = () => {
      const source = byId("mineSource").value;
      typedHere = true;
      const [old, now] = [cState.mine.source.trim(), source.trim()];
      if (old && now.length * 4 < old.length && now.length < 12) { // emptied, or selected and typed over: this starts afresh
        if (readsAsDiagram(old)) setAside();
        cState.mine.focus = cState.mine.dir = undefined;
        byId("mineTitle").value = "";
      }
      Object.assign(cState.mine, { source, title: byId("mineTitle").value.trim(), own: true });
      storeMine(); // kept even if the page closes right now
      claim();
      clearTimeout(typing);
      typing = setTimeout(readMine, 160);
    };
    byId("mineSource").addEventListener("input", onType);
    byId("mineTitle").addEventListener("input", onType);
    // Pasting replaces what is left from the last visit, and a complete diagram replaces any older one.
    // Neither should land in the middle of the old text.
    let typedHere = false;
    byId("mineSource").addEventListener("paste", (e) => {
      const box = e.target;
      const text = e.clipboardData ? e.clipboardData.getData("text/plain") : "";
      const replacesAll = box.selectionEnd - box.selectionStart >= box.value.trim().length;
      if (!box.value.trim() || !(Flow.isWholeDiagram(text) || ((!typedHere || replacesAll) && readsAsDiagram(text)))) return;
      e.preventDefault();
      useText(text);
      toast(t("已換成新貼的圖，舊的可以按「換回」"));
    });
    byId("btnMineAsk").onclick = () => {
      if (isFromLink()) window.GalleryApp.copyText(linkErrorPrompt(), t("給 AI 的說明"));
      else if (cState.mine.error && cState.mine.error.code !== "unsupported") copyRewrite();
      else window.GalleryApp.copyText(promptText(), t("給 AI 的說明"));
    };
    byId("btnMineRewrite").onclick = copyRewrite;
    byId("btnMineFlip").onclick = () => {
      const { mine } = cState;
      const flip = { LR: "TD", RL: "TD", TD: "LR", TB: "LR", BT: "LR" };
      if (!mine.stats) return;
      changePicture(mine.stats.auto ? { dir: flip[mine.stats.direction] }
        : { source: mine.source.replace(/^(\s*(?:flowchart|graph))\b(?:([ \t]+)(LR|RL|TD|TB|BT)\b)?/m, (m, head, gap, dir) => `${head} ${flip[dir] || "LR"}`) });
    };
    byId("minePaper").onchange = (e) => {
      const { mine } = cState;
      const paper = e.target.value || undefined;
      count(`paper-${paper || "auto"}`);
      if (mine.sample) { drawMine({ ...mine, paper }); renderStage(); } // the page shape is kept for the text to come
      else changePicture({ paper });
    };
    byId("mineSample").onchange = (e) => {
      chooseFromList(e.target.value);
      window.GalleryApp.syncUrl("replace");
    };
    byId("btnMineRestore").onclick = restoreKept;
    byId("btnMineClear").onclick = () => {
      useText("");
      byId("mineSource").focus();
    };

    byId("btnCompShuffle").onclick = shuffleUnlocked;
    byId("btnCompUndo").onclick = () => {
      if (!cState.history.length) return;
      cState.future.push(snapshot());
      claim();
      restoreSnapshot(cState.history.pop());
      if (byId("btnCompUndo").hidden) byId("btnCompRedo").focus();
    };
    byId("btnCompRedo").onclick = () => {
      if (!cState.future.length) return;
      cState.history.push(snapshot());
      claim();
      restoreSnapshot(cState.future.pop());
      if (byId("btnCompRedo").hidden) byId("btnCompUndo").focus();
    };

    // Export / Save Buttons
    byId("btnCompSave").onclick = () => saveCurrentAsCustom(false);
    byId("btnCompSaveNew").onclick = () => saveCurrentAsCustom(true);
    byId("btnCompShare").onclick = () => {
      if (blockedByError()) return;
      if (cState.diagram === "mine" && cState.mine.source.length > Share.MAX_SOURCE) toast(t("圖太大，連結放不下，請改傳圖片"));
      else {
        const { stats } = cState.mine;
        const title = cState.diagram === "mine" && (mineTitle() || (stats && stats.nodes[0].lines[0]));
        window.GalleryApp.shareLink(shareUrl(), title || cState.name || t("自訂風格"));
        count("share-link");
      }
    };
    byId("btnCompSubmit").onclick = openSubmitDialog;
    byId("btnSubmitCancel").onclick = () => byId("submitDialog").close();
    byId("btnSubmitLink").onclick = copyOwnStyle;
    byId("btnAskSubmit").onclick = openSubmitDialog;
    byId("btnAskShare").onclick = () => window.GalleryApp.shareLink(Share.siteBase(), document.title);
    byId("submitDialog").addEventListener("close", () => document.querySelector("#moreMenu > summary").focus({ preventScroll: true }));
    byId("submitForm").addEventListener("submit", (e) => { if (e.submitter && e.submitter.value === "send") sendSubmission(e); });
    byId("btnCompCopyPrompt").onclick = () => window.GalleryApp.copyText(promptText(), t("給 AI 的說明"));
    byId("btnCompTheme").onclick = () => {
      const { mine } = cState;
      const own = cState.diagram === "mine" && mine.stats && !mine.stats.steps ? mine.source.trim() : "";
      const theme = Draw.mermaidTheme(cState.recipe);
      // The line belongs after the front matter, which has to come first.
      const text = !own ? theme : own.startsWith("---") ? own.replace(/^(---\n[\s\S]*?\n---\n)/, (front) => `${front}${theme}\n`) : `${theme}\n${own}`;
      window.GalleryApp.copyText(text, t("Mermaid 主題，貼在圖的第一行"));
      count("copy-theme");
    };
    byId("btnCompPng").onclick = savePng;
    byId("btnCompCopyImage").onclick = copyImage;
    byId("btnCompCopyImage").hidden = !(window.ClipboardItem && navigator.clipboard && navigator.clipboard.write) || canSendPicture(); // the share sheet covers it
    byId("starAskLink").onclick = () => { byId("starAsk").hidden = true; };
    byId("btnStarAskClose").onclick = () => {
      byId("starAsk").hidden = true;
      byId("btnCompPng").focus({ preventScroll: true });
    };
    byId("btnCompSvg").onclick = () => downloadCurrent("svg");
    byId("btnCompHtml").onclick = () => downloadCurrent("html");
    byId("btnZoom").onclick = () => {
      if (cState.diagram !== "mine" || cState.mine.plan) window.GalleryApp.openZoom(pictureOf("zoom"), cState.recipe.wallColor);
    };
    byId("btnCompDownloadAll").onclick = downloadAll3HTML;
    byId("btnCompCopyJson").onclick = () => window.GalleryApp.copyText(JSON.stringify(cState.recipe, null, 2), t("5 層配方 JSON"));
    byId("btnCompImportJson").onclick = () => {
      const raw = window.prompt(t("貼上先前匯出的 5 層配方 JSON："));
      if (!raw) return;
      try {
        const parsed = JSON.parse(raw);
        if (!parsed.wallColor || !parsed.inkColor) throw new Error("missing fields");
        const { recipe, invalid } = E.sanitizeRecipe(parsed, cState.recipe);
        if (invalid.length) {
          toast(t("未匯入，JSON 欄位值無效：{0}", invalid.join(", ")));
          return;
        }
        loadRecipe(recipe, { keepColor: false });
        toast(t("已成功匯入配方 JSON ✓"));
      } catch {
        toast(t("JSON 格式錯誤，請確認後再試"));
      }
    };

    const focusBox = (id) => {
      for (const b of byId("composerStage").querySelectorAll("[data-node]")) {
        b.setAttribute("tabindex", b.dataset.node === id ? 0 : -1);
        if (b.dataset.node === id) b.focus({ preventScroll: true });
      }
    };
    byId("composerStage").addEventListener("keydown", (e) => {
      const box = e.target.closest("[data-node]");
      if (!box) return;
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      const all = [...byId("composerStage").querySelectorAll("[data-node]")];
      if (step) focusBox(all[(all.indexOf(box) + step + all.length) % all.length].dataset.node);
      else if (e.key === "Enter" || e.key === " ") box.dispatchEvent(new MouseEvent("click", { bubbles: true, detail: 0 }));
      else return;
      e.preventDefault();
    });

    bindBoxEditor(focusBox);

    // Click a box of your own diagram to change it.
    // With the advanced settings open, a click elsewhere jumps to that material.
    byId("composerStage").addEventListener("click", (e) => {
      const box = e.target.closest("[data-node]");
      if (box && cState.diagram === "mine" && !cState.mine.error) {
        openBox(box.dataset.node, { typing: e.detail === 0 || !window.matchMedia("(pointer: coarse)").matches }); // detail 0: from the keyboard
        return;
      }
      if (!byId("advanced").open) return;
      const target = e.target.closest("[data-layer]");
      if (!target) return;
      const map = { wall: "wall", glass: "glass", nodes: "nodes", connectors: "colors", heading: "colors" };
      const layer = map[target.dataset.layer];
      if (!layer) return;
      cState.activeLayer = layer;
      cState.openLayers[layer] = true;
      renderDrawer();
      const card = byId(`layer-${layer}`);
      if (card) card.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    // Drawer Click & Input Delegation
    const drawer = byId("composerDrawer");
    drawer.addEventListener("click", (e) => {
      const lockBtn = e.target.closest("[data-lock]");
      if (lockBtn) {
        e.stopPropagation();
        const k = lockBtn.dataset.lock;
        cState.locks[k] = !cState.locks[k];
        renderDrawer();
        return;
      }

      const head = e.target.closest("[data-toggle-layer]");
      if (head) {
        const k = head.dataset.toggleLayer;
        cState.openLayers[k] = !cState.openLayers[k];
        cState.activeLayer = k;
        renderDrawer();
        return;
      }

      const glassPreset = e.target.closest("[data-glass-preset]");
      if (glassPreset) {
        const glassType = glassPreset.dataset.glassPreset;
        mutateRecipe({ glassType, ...GLASS_LOOKS[glassType] });
        return;
      }

      const fieldBtn = e.target.closest("[data-field]");
      if (fieldBtn) {
        mutateRecipe({ [fieldBtn.dataset.field]: fieldBtn.dataset.val });
        return;
      }

      const numBtn = e.target.closest("[data-num-field]");
      if (numBtn) {
        mutateRecipe({ [numBtn.dataset.numField]: Number(numBtn.dataset.val) });
        return;
      }

      const pairBtn = e.target.closest("[data-pair-idx]");
      if (pairBtn) {
        const p = ACCENT_PAIRS[Number(pairBtn.dataset.pairIdx)];
        if (p) {
          const patch = { accentColor: p.accent, linkColor: p.link };
          if (!cState.locks.nodes) patch.nodeHeroFill = E.isDarkHex(cState.recipe.wallColor) ? E.blendHex(cState.recipe.wallColor, p.accent, 0.16) : p.hero;
          mutateRecipe(patch);
        }
        return;
      }

      // Curated Swatches. The field name lives in the attribute value because HTML lowercases attribute names.
      const sw = e.target.closest("[data-swatch-field]");
      if (sw) {
        const { swatchField: prop, swatchVal: v } = sw.dataset;
        if (prop === "wallColor") smartSetWallColor(v);
        else if (prop === "nodeSurface") {
          mutateRecipe({ nodeSurface: v, nodeSecondary: secondaryFor(v) });
        } else {
          mutateRecipe({ [prop]: v });
        }
      }
    });

    drawer.addEventListener("pointerdown", (e) => {
      if (e.target.matches("[data-range], [data-color-field]")) {
        pushHistory();
      }
    });

    drawer.addEventListener("input", (e) => {
      if (e.target.matches("[data-range]")) {
        const prop = e.target.dataset.range;
        cState.recipe[prop] = Number(e.target.value);
        // Live update without flooding undo stack; show readout live
        const valEl = e.target.parentElement.querySelector(".slider-val");
        if (valEl) valEl.textContent = `${Math.round(cState.recipe[prop] * 100)}%`;
        renderStage();
      } else if (e.target.matches("[data-color-field]")) {
        const prop = e.target.dataset.colorField;
        const val = e.target.value;
        if (prop === "wallColor") {
          cState.recipe.wallColor = val;
        } else if (prop === "nodeSurface") {
          cState.recipe.nodeSurface = val;
          cState.recipe.nodeSecondary = secondaryFor(val);
        } else {
          cState.recipe[prop] = val;
        }
        const hexEl = e.target.closest(".c-swatch-row")?.querySelector(".c-hex-readout");
        if (hexEl) hexEl.textContent = val;
        renderStage();
      }
    });

    drawer.addEventListener("change", (e) => {
      if (e.target.matches("[data-range]") || e.target.matches("[data-color-field]")) {
        // Re-sync full drawer readouts & swatches after drag completes
        renderComposer();
      }
    });

    // Keyboard Undo/Redo inside Composer
    document.addEventListener("keydown", (e) => {
      if (!byId("composerView").classList.contains("active")) return;
      if (e.target.matches("input[type=text], textarea")) return; // leave text undo to the field
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z") {
        e.preventDefault();
        byId(e.shiftKey ? "btnCompRedo" : "btnCompUndo").click();
      }
    });

    renderComposer();
  }

  // Opens a decoded share link: recipe, name, diagram and optionally the sender's own diagram.
  function openShared({ name, diagram, recipe, mine, baseId }) {
    if (mine) {
      showBorrowed(mine);
      cState.linkedText = true;
    }
    cState.diagram = diagram;
    loadRecipe(recipe, { name, keepColor: false, borrowed: true, baseId });
  }

  window.I18N.onChange(() => {
    if (cState.mine) drawMine(cState.mine); // the sample speaks the page's language
    renderComposer();
  });

  uprightPhone.addEventListener("change", () => {
    if (cState.mine) drawMine(cState.mine);
    renderStage();
  });

  // Another tab saved something: take it over, so this one never writes an older version back.
  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_MINE || e.key === STORAGE_MINE_KEPT) {
      cState.mineKept = loadKept();
      if (cState.mine && (cState.mine.own || cState.mine.sample)) drawMine(loadMine() || { source: "" });
    } else if (e.key === STORAGE_DRAFT) {
      if (cState.borrowed || !restoreDraft()) return;
    } else if (e.key === STORAGE_CUSTOM) window.GalleryApp.refreshCustomStyles();
    else return;
    renderComposer();
  });

  window.StyleComposer = {
    BASE_RECIPE,
    init: initComposer,
    loadPreset,
    preset,
    pickStyle,
    useText,
    useSample,
    readsAsDiagram,
    renameCustomStyle,
    loadCustomStyles,
    loadCommunityStyles,
    deleteCustomStyle,
    openShared,
    render: renderComposer,
    diagram: () => cState.diagram,
    isBorrowed: () => cState.borrowed,
    openTemplate,
    // On narrow screens the picture comes before the text for someone who followed a link to it.
    pictureFirst: (on) => byId("maker").classList.toggle("picture-first", on),
    setDiagram: (d) => { cState.diagram = d; renderComposer(); },
  };
})();
