import { PFP_SIZE } from "@/lib/constants";
import { drawHhLogo, drawNeonPalmTree } from "./badgeGraphics";
import { drawCoverImage } from "./cropUtils";
import { getCanvasFonts } from "./fonts";
import {
  createRenderContext,
  drawGridPattern,
  roundRectPath,
} from "./imageUtils";
import { drawStickerStamp } from "./stamps";
import { getTheme } from "./themes";
import type { PfpRenderParams } from "./types";

export function renderPfp(params: PfpRenderParams): HTMLCanvasElement {
  const { image, crop, themeId = "hh-neon-synth", stampId, preview = false } = params;
  const size = PFP_SIZE;
  const { canvas, ctx, width, height } = createRenderContext(size, size, preview);
  const fonts = getCanvasFonts();
  const theme = getTheme(themeId);

  // Background
  ctx.fillStyle = theme.bg;
  ctx.fillRect(0, 0, width, height);

  // Atmospheric Glow
  const glow = ctx.createRadialGradient(width / 2, height / 2, 100, width / 2, height / 2, 520);
  glow.addColorStop(0, "rgba(255, 0, 127, 0.25)");
  glow.addColorStop(1, "transparent");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // Grid
  drawGridPattern(ctx, 0, 0, width, height, 40, "rgba(255, 0, 127, 0.08)");

  const margin = 36;
  const photoSize = 780;
  const photoX = Math.floor((width - photoSize) / 2);
  const photoY = 110;

  // Outer Border
  ctx.strokeStyle = theme.coral;
  ctx.lineWidth = 2.5;
  roundRectPath(ctx, margin, margin, width - margin * 2, height - margin * 2, 24);
  ctx.stroke();

  // Top Header: HH Logo Left, GOA 2026 Center, Coordinates Right
  const logoX = margin + 24;
  const logoY = margin + 18;
  drawHhLogo(ctx, logoX, logoY, 36, "#ffffff");

  ctx.fillStyle = theme.coral;
  ctx.font = `900 32px ${fonts.display}`;
  ctx.textAlign = "center";
  ctx.fillText("GOA 2026", width / 2, margin + 44);

  ctx.fillStyle = theme.gold;
  ctx.font = `600 12px ${fonts.mono}`;
  ctx.textAlign = "right";
  ctx.fillText("15.4909° N 73.8278° E", width - margin - 24, margin + 42);

  // Photo Container
  ctx.fillStyle = "#000000";
  roundRectPath(ctx, photoX, photoY, photoSize, photoSize, 20);
  ctx.fill();

  ctx.save();
  roundRectPath(ctx, photoX, photoY, photoSize, photoSize, 20);
  ctx.clip();
  drawCoverImage({
    ctx,
    image,
    destX: photoX,
    destY: photoY,
    destW: photoSize,
    destH: photoSize,
    crop,
  });
  ctx.restore();

  // Photo Border & Neon Corner Reticles
  ctx.strokeStyle = theme.coral;
  ctx.lineWidth = 2.5;
  roundRectPath(ctx, photoX, photoY, photoSize, photoSize, 20);
  ctx.stroke();

  const retLen = 24;
  ctx.strokeStyle = theme.gold;
  ctx.lineWidth = 3;
  const corners: [number, number, number, number][] = [
    [photoX, photoY, 1, 1],
    [photoX + photoSize, photoY, -1, 1],
    [photoX, photoY + photoSize, 1, -1],
    [photoX + photoSize, photoY + photoSize, -1, -1],
  ];
  for (const [cx, cy, dx, dy] of corners) {
    ctx.beginPath();
    ctx.moveTo(cx, cy + dy * retLen);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx + dx * retLen, cy);
    ctx.stroke();
  }

  // Draw optional Stamp
  if (stampId && stampId !== "none") {
    drawStickerStamp(ctx, stampId, photoX + photoSize - 100, photoY + 90, theme);
  }

  // Floating Cyber Pill Capsule pinned over bottom photo
  const pillW = 680;
  const pillH = 70;
  const pillX = width / 2 - pillW / 2;
  const pillY = photoY + photoSize - 35;

  ctx.save();
  ctx.fillStyle = "rgba(13, 7, 26, 0.95)";
  roundRectPath(ctx, pillX, pillY, pillW, pillH, 35);
  ctx.fill();

  ctx.strokeStyle = theme.coral;
  ctx.lineWidth = 2;
  roundRectPath(ctx, pillX, pillY, pillW, pillH, 35);
  ctx.stroke();

  ctx.fillStyle = theme.coral;
  ctx.font = `900 28px ${fonts.display}`;
  ctx.textAlign = "center";
  ctx.fillText("HACKER HOUSE GOA", width / 2 - 110, pillY + 44);

  ctx.fillStyle = theme.gold;
  ctx.font = `700 18px ${fonts.mono}`;
  ctx.fillText("#FrameInGoa", width / 2 + 150, pillY + 44);
  ctx.restore();

  // Footer Metadata
  const footY = height - margin - 20;
  ctx.fillStyle = theme.muted;
  ctx.font = `600 12px ${fonts.mono}`;
  ctx.textAlign = "left";
  ctx.fillText("BUILD // SHIP // HACK // REPEAT_", margin + 24, footY);

  ctx.textAlign = "right";
  ctx.fillText("28 - 31 OCT 2026", width - margin - 24, footY);

  return canvas;
}
