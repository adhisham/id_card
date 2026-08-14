import type { StampId } from "./types";
import type { ThemeColors } from "./themes";

export function drawStickerStamp(
  ctx: CanvasRenderingContext2D,
  stampId: StampId,
  x: number,
  y: number,
  theme: ThemeColors
): void {
  if (!stampId || stampId === "none") return;

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate((-12 * Math.PI) / 180);

  let label = "VERIFIED";
  let subText = "HH GOA 2026";
  let color = theme.coral;

  if (stampId === "approved") {
    label = "APPROVED";
    subText = "BUILDER PASS";
    color = theme.gold;
  } else if (stampId === "shipper") {
    label = "SHIP OR DIE";
    subText = "100% SHIPPED";
    color = theme.terminal;
  }

  // Draw stamp double border box
  const w = 170;
  const h = 54;
  const radius = 6;

  ctx.fillStyle = "rgba(4, 19, 24, 0.75)";
  ctx.beginPath();
  ctx.roundRect(-w / 2, -h / 2, w, h, radius);
  ctx.fill();

  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(-w / 2 + 4, -h / 2 + 4, w - 8, h - 8, radius - 2);
  ctx.stroke();

  // Stamp text
  ctx.fillStyle = color;
  ctx.font = "800 16px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(label, 0, -4);

  ctx.font = "700 9px monospace";
  ctx.fillText(subText, 0, 14);

  ctx.restore();
}
