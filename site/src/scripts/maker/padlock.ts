const padlock = (shackle: string) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${shackle}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><rect x="5" y="11" width="14" height="9" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>`;
export const LOCKED = padlock("M8 11V8a4 4 0 0 1 8 0v3");
export const UNLOCKED = padlock("M8 11V8a4 4 0 0 1 7.5-2");
