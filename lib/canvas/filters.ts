import type { ImageFilter } from "./types";

export function getCanvasFilterString(filter: ImageFilter): string {
  switch (filter) {
    case "goa-glow":
      return "contrast(1.15) saturate(1.35) brightness(1.05)";
    case "cyber-noir":
      return "contrast(1.3) grayscale(0.85) hue-rotate(180deg) brightness(0.95)";
    case "matrix-green":
      return "contrast(1.4) sepia(1) hue-rotate(85deg) saturate(2.5) brightness(0.9)";
    case "sunset-flare":
      return "contrast(1.1) saturate(1.4) sepia(0.25) hue-rotate(-15deg)";
    case "normal":
    default:
      return "none";
  }
}
