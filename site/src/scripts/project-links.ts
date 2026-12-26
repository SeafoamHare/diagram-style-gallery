import { REPO } from "../../../core/project.js";
import type { Lang } from "../addresses";

export const submitGuide = (lang: Lang) => `${REPO}/blob/main/CONTRIBUTING${lang === "en" ? "" : ".zh-TW"}.md`;
