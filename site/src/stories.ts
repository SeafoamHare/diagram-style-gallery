import type { Both } from "./styles";

export type Story = Both<string[]> & { sources: { publisher: string; title: string; url: string }[] };

const storyFiles = import.meta.glob<Story>("../../content/styles/*/story.json", { eager: true, import: "default" });

export const storyOf = (id: string): Story | undefined => storyFiles[`../../content/styles/${id}/story.json`];
