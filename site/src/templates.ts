import galleryFile from "../../content/gallery.json";
import { choose, inTurn } from "../../core/choose.js";
import { config } from "./config";
import type { Both } from "./styles";

export type Text = string | string[];

interface TemplateSide {
  name: string;
  use: string;
  text: Text;
  page: { title: string; heading: string; lead: string; decide: string[] };
  variant: { name: string; why: string; text: Text };
}
interface TemplateFile extends Both<TemplateSide> { style: string; group: string; kind?: string }
export interface Template extends TemplateFile { id: string }

const templateFiles = import.meta.glob<TemplateFile>("../../content/templates/*.json", { eager: true, import: "default" });

export const templates: Template[] = galleryFile.templates.map((id) => ({ ...templateFiles[`../../content/templates/${id}.json`], id }));
export const templateGroups = galleryFile.templateGroups;
export const homeTemplates = choose(inTurn(templates, (template) => template.group, templateGroups.map(({ id }) => id)), 6, config.home?.templates);
export const textOf = (text: Text) => (Array.isArray(text) ? text.join("\n") : text);
