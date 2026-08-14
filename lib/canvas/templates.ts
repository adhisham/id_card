import type { TemplateId, ThemeId } from "./types";
import { getTheme } from "./themes";

export interface TemplateDefinition {
  id: TemplateId;
  name: string;
  subtitle: string;
  tag: string;
  color: string;
}

export const TEMPLATES: TemplateDefinition[] = [
  {
    id: "cyber-matrix",
    name: "Cyberpunk HUD",
    subtitle: "Neon Cyan & Matrix Glitch HUD",
    tag: "CYBER",
    color: "#00f0ff",
  },
  {
    id: "web3-crypto",
    name: "Web3 Crypto Pass",
    subtitle: "Blockchain Hash & Solana Node",
    tag: "CRYPTO",
    color: "#14f195",
  },
  {
    id: "hacker-house",
    name: "Hacker Terminal",
    subtitle: "Root Terminal & 200 OK Status",
    tag: "HACK",
    color: "#39ff14",
  },
  {
    id: "solar-goa",
    name: "Solar Goa Sunset",
    subtitle: "Coastal Gold & Electric Coral",
    tag: "GOA",
    color: "#ff6b4a",
  },
];

export function getTemplate(id?: TemplateId): TemplateDefinition {
  return TEMPLATES.find((t) => t.id === id) || TEMPLATES[0];
}

/**
 * Render template specific HUD & Crypto graphic overlays onto Canvas
 */
export function drawTemplateOverlay(
  ctx: CanvasRenderingContext2D,
  templateId: TemplateId,
  themeId: ThemeId | undefined,
  x: number,
  y: number,
  w: number,
  h: number,
  fonts: { display: string; mono: string }
): void {
  const theme = getTheme(themeId);
  ctx.save();

  switch (templateId) {
    case "cyber-matrix": {
      // Neon Cyberpunk HUD Reticles & Glitch Lines
      ctx.strokeStyle = "#00f0ff";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x + 10, y + 10, w - 20, h - 20);

      // HUD Corner Reticles
      const rSize = 16;
      ctx.strokeStyle = "#ff007f";
      ctx.lineWidth = 2.5;

      // Top-Left
      ctx.beginPath();
      ctx.moveTo(x + 4, y + 4 + rSize);
      ctx.lineTo(x + 4, y + 4);
      ctx.lineTo(x + 4 + rSize, y + 4);
      ctx.stroke();

      // Top-Right
      ctx.beginPath();
      ctx.moveTo(x + w - 4 - rSize, y + 4);
      ctx.lineTo(x + w - 4, y + 4);
      ctx.lineTo(x + w - 4, y + 4 + rSize);
      ctx.stroke();

      // Bottom-Left
      ctx.beginPath();
      ctx.moveTo(x + 4, y + h - 4 - rSize);
      ctx.lineTo(x + 4, y + h - 4);
      ctx.lineTo(x + 4 + rSize, y + h - 4);
      ctx.stroke();

      // Bottom-Right
      ctx.beginPath();
      ctx.moveTo(x + w - 4 - rSize, y + h - 4);
      ctx.lineTo(x + w - 4, y + h - 4);
      ctx.lineTo(x + w - 4, y + h - 4 - rSize);
      ctx.stroke();

      // Cyber Matrix text tag
      ctx.fillStyle = "#00f0ff";
      ctx.font = `700 10px ${fonts.mono}`;
      ctx.textAlign = "left";
      ctx.fillText("[ SYS.CYBER.HUD // 2026 ]", x + 16, y + 24);
      break;
    }

    case "web3-crypto": {
      // Web3 Crypto Hash String & Node Metadata
      ctx.fillStyle = "#14f195";
      ctx.font = `700 10px ${fonts.mono}`;
      ctx.textAlign = "left";
      ctx.fillText("HASH: 0x7F9A...8492 · BLOCK #849201", x + 16, y + 24);

      ctx.fillStyle = "#9945FF";
      ctx.textAlign = "right";
      ctx.fillText("SOLANA MAINNET", x + w - 16, y + 24);

      // Crypto Border Accent
      ctx.strokeStyle = "rgba(20, 241, 149, 0.4)";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x + 6, y + 6, w - 12, h - 12);
      break;
    }

    case "hacker-house": {
      // Hacker Terminal Prompt Header
      ctx.fillStyle = "#39ff14";
      ctx.font = `700 11px ${fonts.mono}`;
      ctx.textAlign = "left";
      ctx.fillText("root@hh-goa-2026:~# ./ship.sh", x + 16, y + 24);

      ctx.fillStyle = "rgba(57, 255, 20, 0.2)";
      ctx.fillRect(x + 12, y + 32, w - 24, 1);
      break;
    }

    case "solar-goa":
    default: {
      // Solar Goa Coastal Tag
      ctx.fillStyle = theme.gold;
      ctx.font = `700 10px ${fonts.mono}`;
      ctx.textAlign = "left";
      ctx.fillText("15.2993°N 74.1240°E · GOA 2026", x + 16, y + 24);
      break;
    }
  }

  ctx.restore();
}
