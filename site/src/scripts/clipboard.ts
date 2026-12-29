import { isNarrow } from "./dom";

function copyBySelecting(text: string) {
  const area = document.createElement("textarea");
  area.value = text;
  area.style.cssText = "position:fixed;opacity:0";
  document.body.append(area);
  area.select();
  try { return document.execCommand("copy"); } catch { return false; } finally { area.remove(); }
}

export async function copy(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch { return copyBySelecting(text); }
}

export async function shareSheet(data: ShareData): Promise<boolean | "cancelled"> {
  if (!("share" in navigator) || !isNarrow()) return false;
  try { await navigator.share(data); } catch (error) { return error instanceof Error && error.name === "AbortError" && "cancelled"; }
  return true;
}
