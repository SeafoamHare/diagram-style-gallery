export const byId = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;

const narrow = matchMedia("(max-width: 960px)");
export const isNarrow = () => narrow.matches;
export const onNarrowChange = (run: () => void) => narrow.addEventListener("change", run);
export const isTouch = () => matchMedia("(pointer: coarse)").matches;

export function closest<T extends HTMLElement = HTMLElement>(event: Event, selector: string) {
  return event.target instanceof Element ? event.target.closest<T>(selector) : null;
}
export const opensNewTab = (e: MouseEvent) => e.metaKey || e.ctrlKey || e.shiftKey;

export function keepFocus(selector: string, update: () => void) {
  const had = document.activeElement?.matches(selector);
  update();
  if (had) document.querySelector<HTMLElement>(selector)?.focus({ preventScroll: true });
}
