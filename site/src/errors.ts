import file from "../../content/i18n/errors.json";
import type { Lang } from "./addresses";

export const ERRORS: Record<string, Record<Lang, string>> = file;
