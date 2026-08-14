export type ImageFilter = "normal" | "goa-glow" | "cyber-noir" | "matrix-green" | "sunset-flare";
export type ThemeId = "hh-neon-synth" | "sunburn-cyber" | "goa-sunset" | "cyber-terminal" | "baga-beach";
export type TemplateId = "cyber-matrix" | "web3-crypto" | "hacker-house" | "solar-goa";
export type StatusBadge = "READY TO SHIP" | "BUILDING IN PUBLIC" | "SOLANA / AI BUILDER" | "0X GOA FOUNDER" | "NIGHT OWL";
export type StampId = "none" | "verified" | "approved" | "shipper";
export type CardSide = "front" | "back";

export interface CropState {
  offsetX: number;
  offsetY: number;
  zoom: number;
  rotation: number; // 0, 90, 180, 270
  flipH: boolean;
  filter: ImageFilter;
}

export interface RenderContext {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  dpr: number;
}

export interface PhotoRenderParams {
  image: HTMLImageElement | ImageBitmap;
  crop: CropState;
  themeId?: ThemeId;
  templateId?: TemplateId;
  stampId?: StampId;
}

export interface PfpRenderParams extends PhotoRenderParams {
  preview?: boolean;
}

export interface IdCardRenderParams extends PhotoRenderParams {
  name: string;
  role: string;
  builderTitle: string;
  statusBadge?: StatusBadge;
  cardSide?: CardSide;
  shareUrl?: string;
  preview?: boolean;
}



export const DEFAULT_CROP: CropState = {
  offsetX: 0,
  offsetY: 0,
  zoom: 1,
  rotation: 0,
  flipH: false,
  filter: "normal",
};

