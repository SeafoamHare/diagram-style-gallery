interface Entry { depth: number; isZoom?: boolean }
const entry = (): Entry => ({ depth: 0, ...history.state });

export const canGoBack = () => entry().depth > 0;
export const isZoomEntry = () => Boolean(entry().isZoom);
export const here = () => location.pathname + location.search;

export function addEntry(url = location.href, isZoom = false) {
  try { history.pushState({ depth: entry().depth + 1, isZoom }, "", url); } catch { }
}
export function replaceEntry(url: string) {
  try { history.replaceState({ depth: entry().depth }, "", url); } catch { }
}
