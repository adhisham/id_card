import { roundRectPath } from "./imageUtils";

/**
 * Draw the iconic HH Hacker House bold monogram logo
 */
export function drawHhLogo(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  color: string = "#ffffff"
): void {
  ctx.save();
  ctx.fillStyle = color;

  const barW = size * 0.28;
  const gap = size * 0.14;

  // Left 'H' vertical bars & crossbar
  ctx.fillRect(x, y, barW, size);
  ctx.fillRect(x + barW + gap, y, barW, size);
  ctx.fillRect(x, y + size * 0.38, barW * 2 + gap, size * 0.24);

  // Right 'H' connected offset
  const rightX = x + barW * 2 + gap * 2;
  ctx.fillRect(rightX, y, barW, size);
  ctx.fillRect(rightX + barW + gap, y, barW, size);
  ctx.fillRect(rightX, y + size * 0.38, barW * 2 + gap, size * 0.24);

  ctx.restore();
}

/**
 * Draw synthwave pixelated palm tree graphic
 */
export function drawNeonPalmTree(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string = "#ff007f"
): void {
  ctx.save();
  ctx.fillStyle = color;

  // Trunk
  const trunkW = Math.max(4, w * 0.12);
  const trunkX = x + w / 2 - trunkW / 2;
  ctx.fillRect(trunkX, y + h * 0.35, trunkW, h * 0.65);

  // Palm Leaves
  ctx.beginPath();

  // Top Left Leaf
  ctx.moveTo(x + w / 2, y + h * 0.35);
  ctx.quadraticCurveTo(x + w * 0.1, y + h * 0.1, x, y + h * 0.45);
  ctx.quadraticCurveTo(x + w * 0.25, y + h * 0.25, x + w / 2, y + h * 0.35);

  // Top Right Leaf
  ctx.moveTo(x + w / 2, y + h * 0.35);
  ctx.quadraticCurveTo(x + w * 0.9, y + h * 0.1, x + w, y + h * 0.45);
  ctx.quadraticCurveTo(x + w * 0.75, y + h * 0.25, x + w / 2, y + h * 0.35);

  // Mid Left Leaf
  ctx.moveTo(x + w / 2, y + h * 0.35);
  ctx.quadraticCurveTo(x + w * 0.05, y + h * 0.3, x + w * 0.05, y + h * 0.6);
  ctx.quadraticCurveTo(x + w * 0.3, y + h * 0.4, x + w / 2, y + h * 0.35);

  // Mid Right Leaf
  ctx.moveTo(x + w / 2, y + h * 0.35);
  ctx.quadraticCurveTo(x + w * 0.95, y + h * 0.3, x + w * 0.95, y + h * 0.6);
  ctx.quadraticCurveTo(x + w * 0.7, y + h * 0.4, x + w / 2, y + h * 0.35);

  ctx.fill();
  ctx.restore();
}

/**
 * Draw biometric fingerprint scanner HUD graphic
 */
export function drawFingerprint(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  color: string = "#ff007f"
): void {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;

  for (let r = radius * 0.25; r <= radius; r += radius * 0.18) {
    ctx.beginPath();
    ctx.arc(x, y, r, Math.PI * 0.25, Math.PI * 1.75);
    ctx.stroke();
  }

  // Center core arc
  ctx.beginPath();
  ctx.arc(x, y, radius * 0.15, 0, Math.PI * 2);
  ctx.stroke();

  ctx.restore();
}

/**
 * Draw World Map Dot Matrix HUD
 */
export function drawWorldMapHUD(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string = "rgba(0, 240, 255, 0.25)"
): void {
  ctx.save();
  ctx.fillStyle = color;

  const cols = 28;
  const rows = 14;
  const cellW = w / cols;
  const cellH = h / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      // Simulate world map continent cluster dots
      const isLand =
        (r >= 3 && r <= 7 && c >= 4 && c <= 10) || // Americas
        (r >= 8 && r <= 12 && c >= 6 && c <= 11) || // South America
        (r >= 2 && r <= 8 && c >= 13 && c <= 19) || // Europe / Africa
        (r >= 3 && r <= 9 && c >= 18 && c <= 26); // Asia / Aus

      if (isLand && (r + c) % 2 === 0) {
        ctx.beginPath();
        ctx.arc(x + c * cellW + cellW / 2, y + r * cellH + cellH / 2, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  ctx.restore();
}
