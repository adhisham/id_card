export interface CanvasFonts {
  display: string;
  mono: string;
}

let cachedFonts: CanvasFonts | null = null;

export function getCanvasFonts(): CanvasFonts {
  if (cachedFonts) return cachedFonts;

  if (typeof document !== "undefined") {
    const root = getComputedStyle(document.documentElement);
    cachedFonts = {
      display: root.getPropertyValue("--font-space-grotesk").trim() || "'Space Grotesk', sans-serif",
      mono: root.getPropertyValue("--font-jetbrains-mono").trim() || "'JetBrains Mono', monospace",
    };
  } else {
    cachedFonts = {
      display: "'Space Grotesk', sans-serif",
      mono: "'JetBrains Mono', monospace",
    };
  }

  return cachedFonts;
}

export function resetFontCache(): void {
  cachedFonts = null;
}
