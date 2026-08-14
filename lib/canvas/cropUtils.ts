import { getCanvasFilterString } from "./filters";
import type { CropState } from "./types";

export interface DrawCoverImageOptions {
  ctx: CanvasRenderingContext2D;
  image: HTMLImageElement | ImageBitmap;
  destX: number;
  destY: number;
  destW: number;
  destH: number;
  crop: CropState;
  clipPath?: Path2D;
}

/**
 * Draw image with cover-style cropping — never stretches.
 * offsetX/Y shift the crop center (-1 to 1), zoom scales above cover baseline.
 */
export function drawCoverImage({
  ctx,
  image,
  destX,
  destY,
  destW,
  destH,
  crop,
  clipPath,
}: DrawCoverImageOptions): void {
  const rotation = crop.rotation || 0;
  const isRotated90 = rotation === 90 || rotation === 270;

  const rawW = image.width;
  const rawH = image.height;

  const imgW = isRotated90 ? rawH : rawW;
  const imgH = isRotated90 ? rawW : rawH;

  const baseScale = Math.max(destW / imgW, destH / imgH);
  const scale = baseScale * crop.zoom;

  const scaledW = imgW * scale;
  const scaledH = imgH * scale;

  const maxShiftX = Math.max(0, (scaledW - destW) / 2);
  const maxShiftY = Math.max(0, (scaledH - destH) / 2);

  const drawX = destX + (destW - scaledW) / 2 - crop.offsetX * maxShiftX;
  const drawY = destY + (destH - scaledH) / 2 - crop.offsetY * maxShiftY;

  ctx.save();
  if (clipPath) {
    ctx.clip(clipPath);
  } else {
    ctx.beginPath();
    ctx.rect(destX, destY, destW, destH);
    ctx.clip();
  }

  // Set native Canvas filter string for artifact-free rendering
  if (crop.filter && crop.filter !== "normal") {
    ctx.filter = getCanvasFilterString(crop.filter);
  }

  // Handle transformation around image center
  const centerX = drawX + scaledW / 2;
  const centerY = drawY + scaledH / 2;

  ctx.translate(centerX, centerY);
  if (crop.flipH) ctx.scale(-1, 1);
  if (rotation !== 0) ctx.rotate((rotation * Math.PI) / 180);

  const drawImgW = isRotated90 ? scaledH : scaledW;
  const drawImgH = isRotated90 ? scaledW : scaledH;

  ctx.drawImage(image, -drawImgW / 2, -drawImgH / 2, drawImgW, drawImgH);
  ctx.restore();
}


export function clampCrop(crop: CropState): CropState {
  return {
    ...crop,
    offsetX: Math.max(-1, Math.min(1, crop.offsetX)),
    offsetY: Math.max(-1, Math.min(1, crop.offsetY)),
    zoom: Math.max(1, Math.min(3, crop.zoom)),
  };
}

export function resetCrop(): CropState {
  return {
    offsetX: 0,
    offsetY: 0,
    zoom: 1,
    rotation: 0,
    flipH: false,
    filter: "normal",
  };
}


/**
 * Convert drag delta in preview pixels to crop offset delta.
 */
export function dragToCropDelta(
  deltaX: number,
  deltaY: number,
  previewW: number,
  previewH: number,
  zoom: number
): { dOffsetX: number; dOffsetY: number } {
  const sensitivity = 2 / Math.max(previewW, previewH) / zoom;
  return {
    dOffsetX: deltaX * sensitivity,
    dOffsetY: deltaY * sensitivity,
  };
}
