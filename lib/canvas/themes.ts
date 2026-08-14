import type { ThemeId } from "./types";

export interface ThemeColors {
  bg: string;
  panel: string;
  ocean: string;
  oceanLight: string;
  coral: string;
  sand: string;
  gold: string;
  terminal: string;
  muted: string;
  accentGlow: string;
}

export const THEMES: Record<ThemeId, ThemeColors> = {
  "hh-neon-synth": {
    bg: "#06030c",
    panel: "#0d071a",
    ocean: "#140a28",
    oceanLight: "#28124d",
    coral: "#ff007f", // Neon pink / magenta
    sand: "#ffffff",
    gold: "#00f0ff", // Neon cyan
    terminal: "#ff007f",
    muted: "rgba(255, 255, 255, 0.65)",
    accentGlow: "rgba(255, 0, 127, 0.35)",
  },
  "sunburn-cyber": {
    bg: "#041318",
    panel: "#091f26",
    ocean: "#0f3540",
    oceanLight: "#1a5c6e",
    coral: "#ff6b4a",
    sand: "#f5e6d3",
    gold: "#f4c430",
    terminal: "#39ff14",
    muted: "rgba(245, 230, 211, 0.55)",
    accentGlow: "rgba(255, 107, 74, 0.3)",
  },
  "goa-sunset": {
    bg: "#16071e",
    panel: "#250c33",
    ocean: "#38134a",
    oceanLight: "#5c1d78",
    coral: "#ff3b8d",
    sand: "#fde8f5",
    gold: "#ffb703",
    terminal: "#00f5d4",
    muted: "rgba(253, 232, 245, 0.55)",
    accentGlow: "rgba(255, 59, 141, 0.3)",
  },
  "cyber-terminal": {
    bg: "#050807",
    panel: "#0b120e",
    ocean: "#122019",
    oceanLight: "#1c382a",
    coral: "#00ff66",
    sand: "#e2f9ee",
    gold: "#00e5ff",
    terminal: "#00ff66",
    muted: "rgba(226, 249, 238, 0.55)",
    accentGlow: "rgba(0, 255, 102, 0.3)",
  },
  "baga-beach": {
    bg: "#071727",
    panel: "#0d263f",
    ocean: "#143a5e",
    oceanLight: "#20588a",
    coral: "#00d2ff",
    sand: "#fff8ec",
    gold: "#ffc107",
    terminal: "#39ff14",
    muted: "rgba(255, 248, 236, 0.55)",
    accentGlow: "rgba(0, 210, 255, 0.3)",
  },
};

export function getTheme(themeId: ThemeId = "hh-neon-synth"): ThemeColors {
  return THEMES[themeId] || THEMES["hh-neon-synth"];
}

