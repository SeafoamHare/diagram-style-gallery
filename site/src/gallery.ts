import galleryFile from "../../content/gallery.json";
import workflow from "../../content/guides/workflow.yml?raw";
import type { Both, Style } from "./styles";
import type { Text } from "./templates";

export interface GuideSection { h: string; p?: string; list?: string[]; code?: Text }
interface GuideSide {
  title: string; heading: string; lead: string; sections: GuideSection[];
  box?: string; go?: string; placeholder?: Text; text?: Text;
  copy?: string; use?: string; see?: string; all?: string;
}
interface GuideFile extends Both<GuideSide> { style: string; themes?: boolean }
export interface Guide extends GuideFile { id: string }

const specimenFiles = import.meta.glob<string>("../../content/styles/*/specimens/*.html", { eager: true, import: "default", query: "?raw" });
const guideFiles = import.meta.glob<GuideFile>("../../content/guides/*.json", { eager: true, import: "default" });

export const specimenHtml = (style: Style, diagram = style.specimens[0]) => specimenFiles[`../../content/styles/${style.id}/specimens/${diagram}.html`];
export const guides: Guide[] = galleryFile.guides.map((id) => ({ ...guideFiles[`../../content/guides/${id}.json`], id }));
export const guideWorkflow = workflow;
