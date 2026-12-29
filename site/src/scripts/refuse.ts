import type { Planned } from "../../../core/types";

export function orRefuse(source: string, run: () => Planned): Planned {
  try { return run(); } catch (problem) {
    console.error(problem);
    return { ok: false, error: { line: 1, code: "syntax", detail: source.trim().split("\n")[0].slice(0, 40) } };
  }
}
