import type { Both } from "./styles";

const storyFiles = import.meta.glob<Both<string[]>>("../../content/styles/*/story.json", { eager: true, import: "default" });

export const storyOf = (id: string): Both<string[]> | undefined => storyFiles[`../../content/styles/${id}/story.json`];
