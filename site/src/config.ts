import file from "../../config.json";

interface Config {
  defaultStyle?: string;
  home?: { styles?: string[]; templates?: string[] };
  gallery?: { mix?: string[] };
  shareCard?: { styles?: string[] };
}
export const config: Config = file;
