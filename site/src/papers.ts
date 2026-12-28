import file from "../../content/papers.json";
import type { Lang } from "./addresses";

interface Paper {
  id: string;
  name: Record<Lang, string>;
  print?: { medium: string; width: number };
}
interface Medium {
  smallest: number;
  warning: Record<Lang, string>;
}
export const papers: Paper[] = file.papers;
export const media: Record<string, Medium> = file.media;
