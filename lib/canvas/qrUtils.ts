/**
 * Real scannable QR Code using the `qrcode` npm library.
 * The qrcode library renders directly to a canvas element,
 * which we then draw onto the main canvas.
 */
import QRCode from "qrcode";

/**
 * Draws a real, scannable QR code onto the canvas at (x, y) with the given size.
 * Returns a Promise — call this in an async render path.
 */
export async function drawRealQrCode(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  size: number,
  color = "#f4c430",
  bgColor = "#0d071a"
): Promise<void> {
  // Create a temporary off-screen canvas for the QR code
  const tempCanvas = document.createElement("canvas");
  tempCanvas.width = size;
  tempCanvas.height = size;

  await QRCode.toCanvas(tempCanvas, text, {
    width: size,
    margin: 1,
    color: {
      dark: color,    // QR module color (neon gold / pink etc.)
      light: bgColor, // Background color
    },
    errorCorrectionLevel: "M",
  });

  // Draw the rendered QR onto the main canvas
  ctx.drawImage(tempCanvas, x, y, size, size);
}

/**
 * Legacy fake QR — kept as synchronous fallback for preview renders
 * that can't await. NOT scannable.
 */
export function drawQrCode(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  size: number,
  color = "#f4c430",
  bgColor = "#0d071a"
): void {
  if (bgColor !== "transparent") {
    ctx.fillStyle = bgColor;
    ctx.fillRect(x, y, size, size);
  }

  const gridSize = 21;
  const cellSize = size / gridSize;
  const matrix: boolean[][] = Array.from({ length: gridSize }, () =>
    Array(gridSize).fill(false)
  );

  const addFinder = (fx: number, fy: number) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        if (
          r === 0 || r === 6 || c === 0 || c === 6 ||
          (r >= 2 && r <= 4 && c >= 2 && c <= 4)
        ) {
          matrix[fy + r][fx + c] = true;
        }
      }
    }
  };

  addFinder(0, 0);
  addFinder(gridSize - 7, 0);
  addFinder(0, gridSize - 7);

  for (let i = 8; i < gridSize - 8; i++) {
    if (i % 2 === 0) {
      matrix[6][i] = true;
      matrix[i][6] = true;
    }
  }

  let hash = 0;
  for (let i = 0; i < text.length; i++) {
    hash = (hash << 5) - hash + text.charCodeAt(i);
    hash |= 0;
  }

  for (let r = 0; r < gridSize; r++) {
    for (let c = 0; c < gridSize; c++) {
      if (r < 8 && c < 8) continue;
      if (r < 8 && c >= gridSize - 8) continue;
      if (r >= gridSize - 8 && c < 8) continue;
      if (r === 6 || c === 6) continue;
      matrix[r][c] = ((hash ^ (r * 31 + c * 17)) & 1) === 1;
    }
  }

  ctx.fillStyle = color;
  for (let r = 0; r < gridSize; r++) {
    for (let c = 0; c < gridSize; c++) {
      if (matrix[r][c]) {
        ctx.fillRect(
          Math.floor(x + c * cellSize),
          Math.floor(y + r * cellSize),
          Math.ceil(cellSize),
          Math.ceil(cellSize)
        );
      }
    }
  }
}
