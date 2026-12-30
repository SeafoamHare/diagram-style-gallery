import { byId, closest, isNarrow } from "./dom";
import { addEntry, isZoomEntry } from "./history";

let scale = 1;
let width = 0;
const dialog = () => byId<HTMLDialogElement>("zoomDialog");
const picture = () => byId("zoomBody").querySelector<SVGSVGElement | HTMLImageElement>("svg, img");

function setScale(wanted: number) {
  const body = byId("zoomBody");
  const next = Math.min(4, Math.max(0.1, wanted));
  const middle = [(body.scrollLeft + body.clientWidth / 2) / scale, (body.scrollTop + body.clientHeight / 2) / scale];
  scale = next;
  const shown = picture();
  if (shown) shown.style.width = `${Math.round(width * next)}px`;
  body.scrollTo(middle[0] * next - body.clientWidth / 2, middle[1] * next - body.clientHeight / 2);
  const percent = Math.round(next * 100);
  byId("zoomLevel").textContent = `${percent}%`;
  for (const step of byId("zoomSteps").querySelectorAll<HTMLElement>("[data-zoom]")) step.ariaPressed = String(Number(step.dataset.zoom) === percent);
}

export function openZoom(markup: string, background: string) {
  const body = byId("zoomBody");
  body.style.background = background;
  body.innerHTML = markup;
  const svg = body.querySelector("svg");
  for (const name of ["width", "height", "style"]) svg?.removeAttribute(name);
  width = svg ? svg.viewBox.baseVal.width : 960;
  scale = 1;
  dialog().showModal();
  addEntry(location.href, true);
  const height = svg ? svg.viewBox.baseVal.height : 0;
  const fit = body.clientWidth / width;
  const whole = Math.min(fit, height ? body.clientHeight / height : fit);
  if (isNarrow()) setScale(Math.max(0.65, Math.min(1, fit * 2)));
  else setScale(fit < 1 && height > body.clientHeight ? whole : Math.max(1, Math.min(2, fit)));
  body.scrollTo(0, 0);
  if (isNarrow()) body.querySelector("[data-node]")?.scrollIntoView({ block: "nearest", inline: "center" });
}

function zoomAt(e: MouseEvent, wanted: number) {
  const shown = picture();
  if (!shown) return;
  const from = shown.getBoundingClientRect();
  const [x, y] = [(e.clientX - from.left) / from.width, (e.clientY - from.top) / from.height];
  setScale(wanted);
  const to = shown.getBoundingClientRect();
  byId("zoomBody").scrollBy(to.left + x * to.width - e.clientX, to.top + y * to.height - e.clientY);
}

function zoomIntoClick(e: MouseEvent) {
  const body = byId("zoomBody");
  const shown = closest(e, "svg, img");
  if (!shown) return;
  const box = shown.getBoundingClientRect();
  const whole = scale * Math.min(body.clientWidth / box.width, body.clientHeight / box.height);
  zoomAt(e, scale < 0.95 ? 1 : scale < 1.9 && whole >= 1 ? 2 : whole);
}

export function closeZoomNow() {
  if (!dialog().open) return false;
  dialog().close();
  return true;
}
function close() {
  if (isZoomEntry()) history.back();
  else dialog().close();
}

export function startZoom() {
  const body = byId("zoomBody");
  byId("btnZoomIn").onclick = () => setScale(scale * 1.25);
  byId("btnZoomOut").onclick = () => setScale(scale / 1.25);
  byId("zoomSteps").onclick = (e) => {
    const percent = Number(closest(e, "[data-zoom]")?.dataset.zoom);
    if (percent) setScale(percent / 100);
  };
  body.onclick = zoomIntoClick;
  body.addEventListener("wheel", (e) => {
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    zoomAt(e, scale * Math.exp(-e.deltaY / 300));
  }, { passive: false });
  byId("btnZoomClose").onclick = close;
  dialog().addEventListener("cancel", (e) => { e.preventDefault(); close(); });
  dialog().addEventListener("close", () => { body.innerHTML = ""; });
}
