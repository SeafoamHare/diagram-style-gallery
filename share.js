/* ==========================================================================
   Diagram Style Gallery — share links, GitHub submission links, SVG/PNG export
   ========================================================================== */
(function () {
  "use strict";

  const E = window.DiagramEngine;
  const Draw = window.DrawKit;
  const { SITE, REPO } = Draw;
  const DIAGRAMS = ["architecture", "flowchart", "sequence", "mine"];
  const MAX_SOURCE = 20000; // characters of diagram text a link may carry
  const GITHUB_HANDLE = /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i;

  /* ---- Recipe links: #r/<base64url(JSON array)> ----
     Values are stored by position to keep links short, so this list is append-only. */
  const LINK_KEYS = [
    "wallTexture", "wallColor", "wallIntensity", "lightMode", "lightColor", "lightOpacity", "shadowMode", "shadowStrength",
    "glassType", "glassColor", "glassOpacity", "glassBorderColor", "glassHardware", "nodeStyle", "nodeSurface", "nodeSecondary",
    "nodeHeroFill", "nodeRadius", "trimColor", "inkColor", "mutedColor", "accentColor", "linkColor", "strokeWeight",
    "titleFont", "eyebrowTag", "headerBar", "frame",
  ];

  function toBase64Url(text) {
    let bin = "";
    for (const b of new TextEncoder().encode(text)) bin += String.fromCharCode(b);
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function fromBase64Url(code) {
    const bin = atob(code.replace(/-/g, "+").replace(/_/g, "/"));
    return new TextDecoder("utf-8", { fatal: true }).decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
  }

  // `mine` ({ source, title, focus, dir, paper }) travels along only when that diagram is on screen and is not the sample.
  function encodeRecipe({ name, diagram, recipe, mine }) {
    const data = [1, name || "", DIAGRAMS.indexOf(diagram), LINK_KEYS.map((k) => recipe[k])];
    if (diagram === "mine" && mine && mine.source.trim()) {
      // `dir` only applies to text that does not say its direction itself.
      data.push(mine.source, mine.title, mine.focus === undefined ? null : mine.focus, mine.dir || "", ...(mine.paper ? [mine.paper] : []));
    }
    return toBase64Url(JSON.stringify(data));
  }

  /* ---- Links anyone can write by hand: #draw/<style id>[@<page shape>]/<percent-encoded text> ---- */
  const IS_SHARED = /^#(?:r|draw)\//;
  const drawUrl = (styleId, source) => `${siteBase()}#draw/${styleId}/${encodeURIComponent(source)}`;
  /* Assistants get the encoding slightly wrong all the time: a bare %, + for a space, everything encoded
     twice, \\n or &gt; as they stood in their answer, or a link cut off in the middle. All of that can be read. */
  const decodeRuns = (text) => text.replace(/(?:%[\da-f]{2})+/gi, (run) => // a character cut in half is left out
    new TextDecoder().decode(Uint8Array.from(run.match(/[\da-f]{2}/gi), (byte) => parseInt(byte, 16))).replace(/\ufffd/g, ""));
  function readDrawText(text) {
    let s;
    try { s = decodeURIComponent(text); } catch { s = decodeRuns(/%[\da-f]{2}/i.test(text) ? text.replace(/%[\da-f]?$/i, "") : text); }
    if (!/\s/.test(s) && /%(?:20|0a|3e|e[3-9]%)/i.test(s)) s = decodeRuns(s);
    if (!/ /.test(s) && /\+[-=.]*>|>\+|(?:^|\n)(?:flowchart|graph|title:)\+/.test(s)) s = s.replace(/\+/g, " ");
    if (!/\n/.test(s)) s = s.replace(/\\n/g, "\n");
    return s.replace(/&(gt|lt|amp|quot);/g, (m, name) => ({ gt: ">", lt: "<", amp: "&", quot: '"' })[name]).slice(0, MAX_SOURCE);
  }
  // A link without a style has its text right after #draw/.
  function decodeDraw(hash) {
    const [, first, text] = hash.match(/^#draw\/([^/]*)(?:\/([\s\S]*))?$/) || [, ""];
    const head = readDrawText(first).trim();
    if (/\n|[-=]>|→/.test(head)) return { styleId: "", source: readDrawText(hash.slice(6)) };
    const [styleId, page = ""] = head.split("@");
    const paper = page.toLowerCase().replace(/x/, ":"); // blueprint@16:9, or @16x9 where a colon is trouble
    return { styleId, source: readDrawText(text || ""), ...(Object.hasOwn(Draw.PAPERS, paper) && { paper }) };
  }

  // A style by its id, or by what someone remembered of it: "Blueprint", "blue-print", "ukiyo-e", "japanese".
  function findStyleId(asked) {
    const { styles, community = [], moods = {} } = window.DIAGRAM_GALLERY_CATALOG;
    const all = [...styles.filter((s) => !Draw.NOT_FOR_PICTURES.includes(s.id)), ...community];
    const bare = (text) => text.toLowerCase().replace(/[\s_-]+/g, "");
    const wanted = bare(asked);
    if (!wanted) return "";
    const words = asked.toLowerCase().split(/[\s_-]+/).filter(Boolean);
    const hay = (s) => [s.id, s.name, s.enName || "", s.searchWords || "", ...(s.tags || [])].join(" ").toLowerCase();
    const mood = Object.entries(moods).find(([names]) => names.split(" ").some((name) => words.includes(name)));
    const found = all.find((s) => bare(s.id) === wanted)
      || all.find((s) => bare(s.id).includes(wanted) || wanted.includes(bare(s.id)))
      || (mood && all.find((s) => s.id === mood[1][0]))
      || all.find((s) => words.every((w) => hay(s).includes(w)));
    return found ? found.id : "";
  }

  // Links come from strangers: every field is validated, and null means "do not use any of it".
  function decodeRecipe(code, base) {
    try {
      const [version, name, diagram, values, source, title, focus, dir, paper] = JSON.parse(fromBase64Url(code));
      if (version !== 1 || !Array.isArray(values)) return null;
      const raw = {};
      LINK_KEYS.forEach((k, i) => { if (values[i] !== undefined && values[i] !== null) raw[k] = values[i]; });
      const { recipe, invalid } = E.sanitizeRecipe(raw, base);
      if (invalid.length) return null;
      const hasMine = typeof source === "string";
      return {
        name: String(name || "").slice(0, 60),
        diagram: DIAGRAMS[diagram] || "architecture",
        recipe,
        mine: hasMine ? { source: source.slice(0, MAX_SOURCE), title: String(title || "").slice(0, 120), ...(typeof focus === "string" && { focus: focus.slice(0, 200) }), ...(/^(?:LR|TD)$/.test(dir) && { dir }), ...(Object.hasOwn(Draw.PAPERS, paper) && { paper }) } : null,
      };
    } catch { return null; }
  }

  // The English home page lives one folder down and says where the files are.
  const home = () => document.documentElement.dataset.home || "";
  const asset = (path) => `${home()}${path}`;

  // Opened from disk, links should still point somewhere other people can reach.
  function siteBase() {
    return /^https?:$/.test(location.protocol) ? new URL(home() || "./", location.href.split(/[?#]/)[0]).href : SITE;
  }

  // Built-in styles share their static page because link previews cannot read a #hash.
  function styleUrl(style) {
    const page = (window.I18N && window.I18N.lang === "en" && style.en && style.en.page) || style.page;
    return page ? `${siteBase()}${page}` : `${siteBase()}#style/${style.id}`;
  }

  // The preview link lets whoever reviews the style see it, drawn around `sample`, with one click.
  // Opens a style of the visitor's own, on a sample diagram instead of theirs.
  const ownStyleUrl = (name, recipe, sample = "") => `${SITE}#r/${encodeRecipe({ name, diagram: "mine", recipe, mine: { source: sample, title: "" } })}`;

  function submissionUrl({ name, inspiration, author, recipe, sample = "" }) {
    const entry = { name, inspiration, ...(author && { author }), recipe };
    const q = new URLSearchParams({
      template: "submit-style.yml",
      title: `[Style] ${name}`,
      style: name,
      inspiration,
      ...(author && { author }),
      preview: ownStyleUrl(name, recipe, sample),
      recipe: JSON.stringify(entry, null, 1),
    });
    return `${REPO}/issues/new?${q}`;
  }

  /* ---- SVG / PNG ---- */
  function parseSVG(markup) {
    const doc = new DOMParser().parseFromString(markup, "image/svg+xml");
    if (doc.querySelector("parsererror")) throw new Error("invalid svg");
    return doc.documentElement;
  }

  function standaloneSVG(markup) {
    parseSVG(markup); // refuses anything that is not valid
    return Draw.standaloneSVG(markup);
  }

  /* An SVG drawn as an image cannot reach the page's web fonts, so a PNG would fall back to system
     fonts. Embed the subsets it uses. They come from the stylesheet this page already loads. */
  async function fontStyles(svg) {
    const css = await (await fetch(document.querySelector('link[href*="fonts.googleapis.com/css2"]').href)).text();
    const faces = [...css.matchAll(/@font-face\s*\{([^}]+)\}/g)].map(([rule, body]) => ({
      rule,
      family: body.match(/font-family:\s*'([^']+)'/)[1],
      weight: Number(body.match(/font-weight:\s*(\d+)/)[1]),
      italic: /font-style:\s*italic/.test(body),
      url: body.match(/url\(([^)]+)\)/)[1],
      ranges: (body.match(/unicode-range:\s*([^;]+)/) || [, "U+0-10FFFF"])[1].split(",").map((part) => {
        const [lo, hi] = part.trim().slice(2).split("-").map((x) => parseInt(x, 16));
        return [lo, hi || lo];
      }),
    })).filter((f) => !f.italic);
    const used = new Set();
    for (const el of svg.querySelectorAll("text")) {
      const stack = (el.getAttribute("font-family") || "").split(",").map((x) => x.trim().replace(/['"]/g, ""));
      const weight = Number(el.getAttribute("font-weight")) || 400;
      for (const ch of new Set(el.textContent)) {
        const cp = ch.codePointAt(0);
        const covers = (f) => f.ranges.some(([lo, hi]) => cp >= lo && cp <= hi);
        for (const family of stack) {
          const found = faces.filter((f) => f.family === family && covers(f));
          if (!found.length) continue;
          used.add(found.reduce((a, b) => (Math.abs(b.weight - weight) < Math.abs(a.weight - weight) ? b : a)));
          break;
        }
      }
    }
    const data = new Map();
    await Promise.all([...new Set([...used].map((f) => f.url))].map(async (url) => {
      const blob = await (await fetch(url)).blob();
      data.set(url, await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      }));
    }));
    return [...used].map((f) => f.rule.replace(f.url, data.get(f.url))).join("\n");
  }

  async function withFonts(text) {
    const svg = parseSVG(text);
    const timeout = new Promise((resolve) => setTimeout(resolve, 6000, ""));
    const css = await Promise.race([fontStyles(svg), timeout]).catch(() => ""); // offline: system fonts
    if (!css) return text;
    const style = svg.ownerDocument.createElementNS("http://www.w3.org/2000/svg", "style");
    style.textContent = css;
    svg.prepend(style);
    return new XMLSerializer().serializeToString(svg);
  }

  async function toPNG({ text, w, h }) {
    const scale = Math.min(4, Math.max(2, 1920 / w));
    const url = URL.createObjectURL(new Blob([await withFonts(text)], { type: "image/svg+xml;charset=utf-8" }));
    try {
      const img = new Image(w, h);
      img.src = url;
      await img.decode();
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(w * scale);
      canvas.height = Math.round(h * scale);
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      return await new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("no blob"))), "image/png"));
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  function saveBlob(filename, blob) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  const pngBlob = (markup) => toPNG(standaloneSVG(markup));

  // kind: "svg" | "png" | "html"
  async function download(kind, basename, content) {
    const filename = `${basename}.${kind}`;
    if (kind === "html") {
      saveBlob(filename, new Blob([content], { type: "text/html;charset=utf-8" }));
      return filename;
    }
    const svg = standaloneSVG(content);
    saveBlob(filename, kind === "png" ? await toPNG(svg) : new Blob([svg.text], { type: "image/svg+xml;charset=utf-8" }));
    return filename;
  }

  /* ---- Built-in specimens ---- */
  async function fetchSpecimen(path) {
    const res = await fetch(asset(path));
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return E.translateDiagram(await res.text());
  }

  // Interactive specimens style their SVG from the page, so that CSS has to travel with it.
  function specimenSVG(html) {
    const doc = new DOMParser().parseFromString(html, "text/html");
    const svg = doc.querySelector("svg");
    if (svg.querySelector("[class]")) {
      const style = doc.createElementNS("http://www.w3.org/2000/svg", "style");
      style.textContent = [...doc.querySelectorAll("style")].map((s) => s.textContent).join("\n");
      svg.prepend(style);
    }
    return new XMLSerializer().serializeToString(svg);
  }

  window.ShareKit = {
    SITE, REPO, GITHUB_HANDLE, MAX_SOURCE, LINK_KEYS, IS_SHARED,
    encodeRecipe, decodeRecipe, drawUrl, decodeDraw, findStyleId, asset, siteBase, styleUrl, ownStyleUrl, submissionUrl,
    download, pngBlob, saveBlob, fetchSpecimen, specimenSVG,
  };
})();
