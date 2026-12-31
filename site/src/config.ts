import file from "../../config.json";

interface Config {
  defaultStyle?: string;
  home?: { styles?: string[]; templates?: string[]; kinds?: Partial<Record<string, string>> };
  gallery?: { cardsAtATime?: number; mix?: string[]; kraft?: string[]; boards?: string[]; tape?: string[] };
  shareCard?: { styles?: string[] };
}
export const config: Config = file;
