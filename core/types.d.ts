export type Lang = "zh" | "en";

export interface Recipe {
  wallTexture: string; wallColor: string; wallIntensity: number;
  lightMode: string; lightColor: string; lightOpacity: number;
  shadowMode: string; shadowStrength: number;
  glassType: string; glassColor: string; glassOpacity: number; glassBorderColor: string; glassHardware: string; glassEdge?: string; zoneFace?: string; zoneRadius?: number;
  nodeStyle: string; nodeFill?: string; heroFace?: string; boxFace?: string; nodeSurface: string; nodeSecondary: string; nodeHeroFill: string; nodeRadius: number; nodeGlassOpacity?: number;
  trimColor: string; inkColor: string; mutedColor: string; accentColor: string; linkColor: string;
  strokeWeight: number; titleFont: string; eyebrowTag: string; headerBar: string; frame?: string; lineStyle?: string; focusMark?: string; endMarks?: string;
}

export interface RecipeField { type?: string; enum?: string[]; minimum?: number; maximum?: number; maxLength?: number; pattern?: string }

export type Decorations = Record<string, string>;
export interface ItemLook { fill?: string; edge?: string; fillColour?: string; edgeColour?: string }
export type Looks = Record<string, ItemLook>;
export type Moves = Record<string, [number, number]>;
export interface Layout { dir: string; paper?: string; nodes: Moves }
export interface Paint { face?: string; line?: string; fill?: string; colour?: string; haze?: number }
export interface PlanOptions { focus?: string | string[]; dir?: string; prefer?: string; page?: number; paper?: string; decorations?: Decorations; looks?: Looks; layout?: Layout }
export interface Planned { ok: boolean; graph?: any; plan?: any; error?: { line: number; code: string; detail?: string } }
export interface Picture { plan: any; title?: string; ratio?: number; marksItems?: boolean }
export type ExampleKind = "architecture" | "flowchart" | "sequence";
export type Words = Record<string, string>;

export interface OwnDrawing { source: string; title: string; focus?: string | string[]; dir?: string; paper?: string; decorations?: Decorations; looks?: Looks; layout?: Layout }
export interface Shared { name: string; diagram: ExampleKind | "mine"; recipe: Recipe; mine?: OwnDrawing | null }
export interface FoundStyle { id: string; words: string }
