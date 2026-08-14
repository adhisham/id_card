import { ID_CARD_HEIGHT, ID_CARD_WIDTH } from "@/lib/constants";
import {
  drawFingerprint,
  drawHhLogo,
  drawNeonPalmTree,
  drawWorldMapHUD,
} from "./badgeGraphics";
import { drawCoverImage } from "./cropUtils";
import { getCanvasFonts } from "./fonts";
import {
  createRenderContext,
  drawGridPattern,
  roundRectPath,
} from "./imageUtils";
import { drawQrCode, drawRealQrCode } from "./qrUtils";
import { drawStickerStamp } from "./stamps";
import { getTheme } from "./themes";
import type { IdCardRenderParams, StampId } from "./types";


export async function renderIdCard(params: IdCardRenderParams): Promise<HTMLCanvasElement> {
  const {
    image,
    crop,
    name,
    role,
    builderTitle,
    statusBadge = "READY TO SHIP",
    cardSide = "front",
    shareUrl = "https://hh-goa-2026.vercel.app",
    themeId = "hh-neon-synth",
    stampId,
    preview = false,
  } = params;

  const { canvas, ctx, width, height } = createRenderContext(
    ID_CARD_WIDTH,
    ID_CARD_HEIGHT,
    preview
  );
  const fonts = getCanvasFonts();
  const theme = getTheme(themeId);

  // Outer canvas pitch black synthwave background
  ctx.fillStyle = theme.bg;
  ctx.fillRect(0, 0, width, height);

  // Cyber Grid background
  drawGridPattern(ctx, 0, 0, width, height, 40, "rgba(255, 0, 127, 0.08)");

  const margin = 36;
  const cardW = width - margin * 2; // 1008
  const cardH = height - margin * 2; // 1278
  const cardX = margin; // 36
  const cardY = margin; // 36

  // Card Outer Glow & Body
  ctx.save();
  ctx.shadowColor = theme.coral;
  ctx.shadowBlur = 24;

  ctx.fillStyle = theme.panel;
  roundRectPath(ctx, cardX, cardY, cardW, cardH, 24);
  ctx.fill();
  ctx.restore();

  // Card Border
  ctx.strokeStyle = theme.coral;
  ctx.lineWidth = 2.5;
  roundRectPath(ctx, cardX, cardY, cardW, cardH, 24);
  ctx.stroke();

  // Top Lanyard Slot Cutout
  const holeW = 90;
  const holeH = 16;
  const holeX = width / 2 - holeW / 2;
  const holeY = cardY + 16;

  ctx.fillStyle = "#000000";
  roundRectPath(ctx, holeX, holeY, holeW, holeH, 8);
  ctx.fill();
  ctx.strokeStyle = theme.gold;
  ctx.lineWidth = 1.5;
  roundRectPath(ctx, holeX, holeY, holeW, holeH, 8);
  ctx.stroke();

  if (cardSide === "back") {
    renderBackSide(ctx, cardX, cardY, cardW, cardH, name, fonts, theme);
  } else {
    await renderFrontSide(
      ctx,
      cardX,
      cardY,
      cardW,
      cardH,
      image,
      crop,
      name,
      role,
      builderTitle,
      statusBadge,
      stampId,
      shareUrl,
      fonts,
      theme
    );
  }

  return canvas;
}

async function renderFrontSide(
  ctx: CanvasRenderingContext2D,
  cardX: number,
  cardY: number,
  cardW: number,
  cardH: number,
  image: HTMLImageElement | ImageBitmap,
  crop: any,
  name: string,
  role: string,
  builderTitle: string,
  statusBadge: string,
  stampId: StampId | undefined,
  shareUrl: string,
  fonts: { display: string; mono: string },
  theme: any
): Promise<void> {

  // Top Left: HH Monogram Logo
  const logoX = cardX + 32;
  const logoY = cardY + 54;
  drawHhLogo(ctx, logoX, logoY, 56, "#ffffff");

  ctx.fillStyle = "#ffffff";
  ctx.font = `800 13px ${fonts.mono}`;
  ctx.textAlign = "left";
  ctx.fillText("HACKER HOUSE", logoX, logoY + 76);
  ctx.fillStyle = theme.gold;
  ctx.fillText("GOA 2026", logoX, logoY + 92);

  // Top Center Brush Script Text: GOA 2026
  ctx.save();
  ctx.font = `900 68px ${fonts.display}`;
  ctx.fillStyle = theme.coral;
  ctx.fillText("GOA", cardX + 320, cardY + 115);

  ctx.fillStyle = theme.gold;
  ctx.font = `900 72px ${fonts.display}`;
  ctx.fillText("2026", cardX + 480, cardY + 185);
  ctx.restore();

  // Top Right Tech Metadata
  ctx.fillStyle = theme.coral;
  ctx.font = `600 11px ${fonts.mono}`;
  ctx.textAlign = "right";
  ctx.fillText("> BUILD // SHIP // HACK // REPEAT_", cardX + cardW - 32, cardY + 68);

  ctx.fillStyle = theme.gold;
  ctx.fillText("15.4909° N  73.8278° E  ⊕", cardX + cardW - 32, cardY + 92);

  // --- LEFT SIDE: PHOTO AREA ---
  const photoX = cardX + 32;
  const photoY = cardY + 220;
  const photoW = 440;
  const photoH = 590;

  // Photo Outer Cyber HUD Frame
  ctx.fillStyle = "#000000";
  roundRectPath(ctx, photoX, photoY, photoW, photoH, 16);
  ctx.fill();

  ctx.save();
  roundRectPath(ctx, photoX, photoY, photoW, photoH, 16);
  ctx.clip();
  drawCoverImage({
    ctx,
    image,
    destX: photoX,
    destY: photoY,
    destW: photoW,
    destH: photoH,
    crop,
  });
  ctx.restore();

  // Photo Corner Reticles (Neon Pink)
  const retLen = 28;
  ctx.strokeStyle = theme.coral;
  ctx.lineWidth = 3;

  const corners: [number, number, number, number][] = [
    [photoX, photoY, 1, 1],
    [photoX + photoW, photoY, -1, 1],
    [photoX, photoY + photoH, 1, -1],
    [photoX + photoW, photoY + photoH, -1, -1],
  ];
  for (const [cx, cy, dx, dy] of corners) {
    ctx.beginPath();
    ctx.moveTo(cx, cy + dy * retLen);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx + dx * retLen, cy);
    ctx.stroke();
  }

  // Left Photo Vertical Text
  ctx.save();
  ctx.translate(photoX - 12, photoY + photoH - 20);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = theme.gold;
  ctx.font = `600 11px ${fonts.mono}`;
  ctx.fillText("AI X CRYPTO X COMMUNITY", 0, 0);
  ctx.restore();

  // Tech ID Bar below photo
  ctx.fillStyle = theme.coral;
  ctx.font = `600 11px ${fonts.mono}`;
  ctx.textAlign = "left";
  ctx.fillText("|||||||||| ID: HHGOA2026", photoX, photoY + photoH + 24);

  // Sticker Stamp overlay
  if (stampId && stampId !== "none") {
    drawStickerStamp(ctx, stampId, photoX + photoW - 100, photoY + 90, theme);
  }

  // --- RIGHT SIDE: BUILDER INFO AREA ---
  const infoX = photoX + photoW + 36;
  const infoY = photoY;
  const infoW = cardW - photoW - 100;

  // BUILDER ID Header
  ctx.fillStyle = theme.gold;
  ctx.font = `700 13px ${fonts.mono}`;
  ctx.textAlign = "left";
  ctx.fillText("BUILDER ID ///---", infoX, infoY + 24);

  // BUILDER NAME
  const displayName = (name || "YOUR NAME _").toUpperCase();
  ctx.fillStyle = "#ffffff";
  let nameFontSize = 46;
  ctx.font = `900 ${nameFontSize}px ${fonts.display}`;
  while (ctx.measureText(displayName).width > infoW && nameFontSize > 26) {
    nameFontSize -= 2;
    ctx.font = `900 ${nameFontSize}px ${fonts.display}`;
  }
  ctx.fillText(displayName, infoX, infoY + 84);

  // STACK / ROLE Header & Box
  const roleY = infoY + 140;
  ctx.fillStyle = theme.coral;
  ctx.font = `700 12px ${fonts.mono}`;
  ctx.fillText("STACK / ROLE", infoX, roleY);

  const roleBoxW = infoW;
  const roleBoxH = 88;
  ctx.fillStyle = "rgba(0, 240, 255, 0.05)";
  roundRectPath(ctx, infoX, roleY + 12, roleBoxW, roleBoxH, 10);
  ctx.fill();
  ctx.strokeStyle = theme.gold;
  ctx.lineWidth = 1.5;
  roundRectPath(ctx, infoX, roleY + 12, roleBoxW, roleBoxH, 10);
  ctx.stroke();

  const displayRole = (role || "FULL STACK DEVELOPER\nWEB3 ENTHUSIAST").toUpperCase();
  const roleLines = displayRole.split("\n");
  ctx.fillStyle = "#ffffff";
  ctx.font = `700 16px ${fonts.mono}`;
  ctx.fillText(roleLines[0] || "", infoX + 16, roleY + 44);
  if (roleLines[1]) {
    ctx.fillText(roleLines[1], infoX + 16, roleY + 70);
  }

  // BUILDER TITLE Header & Pill
  const titleY = roleY + 135;
  ctx.fillStyle = theme.coral;
  ctx.font = `700 12px ${fonts.mono}`;
  ctx.fillText("BUILDER TITLE", infoX, titleY);

  const titlePillW = infoW;
  const titlePillH = 50;
  ctx.fillStyle = "rgba(255, 0, 127, 0.12)";
  roundRectPath(ctx, infoX, titleY + 12, titlePillW, titlePillH, 10);
  ctx.fill();
  ctx.strokeStyle = theme.coral;
  ctx.lineWidth = 1.5;
  roundRectPath(ctx, infoX, titleY + 12, titlePillW, titlePillH, 10);
  ctx.stroke();

  const displayTitle = (builderTitle || "THE SYSTEM BREAKER").toUpperCase();
  ctx.fillStyle = theme.sand;
  ctx.font = `800 16px ${fonts.mono}`;
  ctx.fillText(`> ${displayTitle} 💀`, infoX + 16, titleY + 43);

  // ── FILLER ZONE: CRYPTO TOKEN TICKER ($HH / $GOA) ──
  const chartY = titleY + 75;

  // Header Bar
  ctx.textAlign = "left";
  ctx.fillStyle = "#39ff14";
  ctx.font = `700 12px ${fonts.mono}`;
  ctx.fillText("TOKEN TICKER // $HHGOA", infoX, chartY);

  ctx.textAlign = "right";
  ctx.fillStyle = "#39ff14";
  ctx.font = `800 13px ${fonts.mono}`;
  ctx.fillText("+420.69% 🚀  $1,337.69", infoX + infoW, chartY);

  // Main Chart Box Container
  const chartBoxY = chartY + 14;
  const chartBoxH = 175;
  ctx.fillStyle = "rgba(7, 1, 14, 0.9)";
  roundRectPath(ctx, infoX, chartBoxY, infoW, chartBoxH, 12);
  ctx.fill();
  ctx.strokeStyle = "rgba(57, 255, 20, 0.35)";
  ctx.lineWidth = 1.5;
  roundRectPath(ctx, infoX, chartBoxY, infoW, chartBoxH, 12);
  ctx.stroke();

  // Horizontal Grid Lines inside Chart
  ctx.strokeStyle = "rgba(57, 255, 20, 0.08)";
  ctx.lineWidth = 1;
  for (let g = 1; g <= 3; g++) {
    const gy = chartBoxY + (chartBoxH / 4) * g;
    ctx.beginPath();
    ctx.moveTo(infoX + 10, gy);
    ctx.lineTo(infoX + infoW - 10, gy);
    ctx.stroke();
  }

  // Chart Curve Points (Parabolic Bull Run Spike)
  const chartPoints: [number, number][] = [
    [0.05, 0.85],
    [0.15, 0.80],
    [0.25, 0.82],
    [0.35, 0.65],
    [0.45, 0.70],
    [0.55, 0.45],
    [0.65, 0.52],
    [0.75, 0.25],
    [0.85, 0.30],
    [0.95, 0.12],
  ];

  const graphX = infoX + 16;
  const graphY = chartBoxY + 16;
  const graphW = infoW - 32;
  const graphH = chartBoxH - 32;

  // Gradient Fill under Chart
  const chartGrad = ctx.createLinearGradient(0, graphY, 0, graphY + graphH);
  chartGrad.addColorStop(0, "rgba(57, 255, 20, 0.35)");
  chartGrad.addColorStop(0.6, "rgba(0, 240, 255, 0.15)");
  chartGrad.addColorStop(1, "rgba(7, 1, 14, 0.0)");

  ctx.beginPath();
  ctx.moveTo(graphX + chartPoints[0][0] * graphW, graphY + graphH);
  for (let i = 0; i < chartPoints.length; i++) {
    const px = graphX + chartPoints[i][0] * graphW;
    const py = graphY + chartPoints[i][1] * graphH;
    ctx.lineTo(px, py);
  }
  ctx.lineTo(graphX + chartPoints[chartPoints.length - 1][0] * graphW, graphY + graphH);
  ctx.closePath();
  ctx.fillStyle = chartGrad;
  ctx.fill();

  // Glowing Neon Trend Line
  ctx.save();
  ctx.shadowColor = "#39ff14";
  ctx.shadowBlur = 12;
  ctx.strokeStyle = "#39ff14";
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let i = 0; i < chartPoints.length; i++) {
    const px = graphX + chartPoints[i][0] * graphW;
    const py = graphY + chartPoints[i][1] * graphH;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();
  ctx.restore();

  // Peak Point Pulse Beacon
  const peakX = graphX + chartPoints[chartPoints.length - 1][0] * graphW;
  const peakY = graphY + chartPoints[chartPoints.length - 1][1] * graphH;

  ctx.fillStyle = "#39ff14";
  ctx.beginPath();
  ctx.arc(peakX, peakY, 6, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(peakX, peakY, 9, 0, Math.PI * 2);
  ctx.stroke();

  // Peak ATH Price Tag Overlay
  ctx.fillStyle = "rgba(57, 255, 20, 0.2)";
  roundRectPath(ctx, peakX - 90, peakY - 10, 80, 22, 6);
  ctx.fill();
  ctx.strokeStyle = "#39ff14";
  ctx.lineWidth = 1;
  roundRectPath(ctx, peakX - 90, peakY - 10, 80, 22, 6);
  ctx.stroke();

  ctx.fillStyle = "#ffffff";
  ctx.font = `800 10px ${fonts.mono}`;
  ctx.textAlign = "center";
  ctx.fillText("ATH $1.33K", peakX - 50, peakY + 4);

  // Token Metrics Footer Row (Below Chart Box)
  const tokenStatsY = chartBoxY + chartBoxH + 18;
  const tokenMetrics = [
    { label: "MCAP", val: "$100M", col: theme.gold },
    { label: "HOLDERS", val: "2,026", col: theme.coral },
    { label: "CHAIN", val: "SOLANA", col: "#00f0ff" },
    { label: "STAKE", val: "100%", col: "#39ff14" },
  ];
  const tW = Math.floor(infoW / 4) - 4;
  for (let i = 0; i < tokenMetrics.length; i++) {
    const tx = infoX + i * (tW + 5);
    ctx.fillStyle = `${tokenMetrics[i].col}10`;
    roundRectPath(ctx, tx, tokenStatsY, tW, 44, 8);
    ctx.fill();
    ctx.strokeStyle = `${tokenMetrics[i].col}40`;
    ctx.lineWidth = 1;
    roundRectPath(ctx, tx, tokenStatsY, tW, 44, 8);
    ctx.stroke();

    ctx.fillStyle = "rgba(232, 232, 255, 0.4)";
    ctx.font = `600 9px ${fonts.mono}`;
    ctx.textAlign = "center";
    ctx.fillText(tokenMetrics[i].label, tx + tW / 2, tokenStatsY + 16);

    ctx.fillStyle = tokenMetrics[i].col;
    ctx.font = `800 12px ${fonts.mono}`;
    ctx.fillText(tokenMetrics[i].val, tx + tW / 2, tokenStatsY + 34);
  }

  // --- BOTTOM SECTION ---
  const botY = cardY + cardH - 330;


  // Bottom Left Box: Palm Tree & Event Details
  const botLeftW = 540;
  const botLeftH = 220;
  ctx.fillStyle = "rgba(13, 7, 26, 0.9)";
  roundRectPath(ctx, photoX, botY, botLeftW, botLeftH, 14);
  ctx.fill();
  ctx.strokeStyle = theme.coral;
  ctx.lineWidth = 1.5;
  roundRectPath(ctx, photoX, botY, botLeftW, botLeftH, 14);
  ctx.stroke();

  // Pixel Palm Tree on Left
  drawNeonPalmTree(ctx, photoX + 16, botY + 30, 80, 140, theme.coral);

  // Event Text Right of Palm Tree
  const evX = photoX + 116;
  ctx.fillStyle = "#ffffff";
  ctx.font = `800 18px ${fonts.display}`;
  ctx.fillText("HACKER HOUSE GOA 2026", evX, botY + 48);

  ctx.fillStyle = theme.coral;
  ctx.font = `700 15px ${fonts.mono}`;
  ctx.fillText("28 - 31 OCT 2026", evX, botY + 84);

  ctx.fillStyle = theme.gold;
  ctx.font = `600 15px ${fonts.mono}`;
  ctx.fillText("GOA, INDIA", evX, botY + 120);

  ctx.fillStyle = theme.muted;
  ctx.font = `600 13px ${fonts.mono}`;
  ctx.fillText("</>   010101   >_", evX, botY + 164);

  // Bottom Right Box: Scannable QR Code
  const qrBoxW = 340;
  const qrBoxH = 220;
  const qrBoxX = photoX + botLeftW + 36;
  ctx.fillStyle = "rgba(13, 7, 26, 0.9)";
  roundRectPath(ctx, qrBoxX, botY, qrBoxW, qrBoxH, 14);
  ctx.fill();
  ctx.strokeStyle = theme.gold;
  ctx.lineWidth = 1.5;
  roundRectPath(ctx, qrBoxX, botY, qrBoxW, qrBoxH, 14);
  ctx.stroke();

  const qrSize = 170;
  await drawRealQrCode(
    ctx,
    shareUrl,
    qrBoxX + qrBoxW / 2 - qrSize / 2,
    botY + qrBoxH / 2 - qrSize / 2,
    qrSize,
    theme.gold,
    "#0d071a"
  );

  // Footer Tag Center
  ctx.fillStyle = theme.gold;
  ctx.font = `800 16px ${fonts.mono}`;
  ctx.textAlign = "center";
  ctx.fillText("#FrameInGoa", cardX + cardW / 2, cardY + cardH - 32);
}

function renderBackSide(
  ctx: CanvasRenderingContext2D,
  cardX: number,
  cardY: number,
  cardW: number,
  cardH: number,
  name: string,
  fonts: { display: string; mono: string },
  theme: any
): void {
  // Top Header Line
  ctx.fillStyle = theme.gold;
  ctx.font = `700 14px ${fonts.mono}`;
  ctx.textAlign = "left";
  ctx.fillText("// HACKER HOUSE GOA 2026 //", cardX + 32, cardY + 68);

  ctx.fillStyle = theme.coral;
  ctx.fillText("BUILDER ID", cardX + 32, cardY + 92);

  // Top Right Logo
  drawHhLogo(ctx, cardX + cardW - 88, cardY + 54, 48, theme.coral);

  // Center World Map HUD Panel
  const mapX = cardX + 32;
  const mapY = cardY + 140;
  const mapW = cardW - 64;
  const mapH = 580;

  ctx.fillStyle = "#000000";
  roundRectPath(ctx, mapX, mapY, mapW, mapH, 18);
  ctx.fill();
  ctx.strokeStyle = theme.gold;
  ctx.lineWidth = 1.5;
  roundRectPath(ctx, mapX, mapY, mapW, mapH, 18);
  ctx.stroke();

  // World Map Matrix & Central Target Circle
  drawWorldMapHUD(ctx, mapX + 40, mapY + 40, mapW - 80, mapH - 240, "rgba(0, 240, 255, 0.3)");

  const circleX = mapX + mapW / 2;
  const circleY = mapY + 180;
  ctx.strokeStyle = theme.coral;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(circleX, circleY, 80, 0, Math.PI * 2);
  ctx.stroke();

  drawHhLogo(ctx, circleX - 32, circleY - 32, 64, theme.coral);
  ctx.fillStyle = theme.gold;
  ctx.font = `800 14px ${fonts.mono}`;
  ctx.textAlign = "center";
  ctx.fillText("GOA", circleX, circleY + 54);

  // Vertical text along side borders
  ctx.fillStyle = theme.gold;
  ctx.font = `600 12px ${fonts.mono}`;
  ctx.textAlign = "center";

  ctx.save();
  ctx.translate(mapX + 20, mapY + mapH / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillText("DECENTRALIZED", 0, 0);
  ctx.restore();

  ctx.save();
  ctx.translate(mapX + mapW - 20, mapY + mapH / 2);
  ctx.rotate(Math.PI / 2);
  ctx.fillText("BUILT BY BUILDERS", 0, 0);
  ctx.restore();

  // Manifesto Paragraph
  const manY = mapY + 360;
  ctx.fillStyle = "#ffffff";
  ctx.font = `600 17px ${fonts.mono}`;
  ctx.textAlign = "center";
  ctx.fillText("Hacker House Goa is a builder residency", mapX + mapW / 2, manY);
  ctx.fillText("for dreamers and doers.", mapX + mapW / 2, manY + 32);
  ctx.fillText("We build. We ship. We hack.", mapX + mapW / 2, manY + 64);
  ctx.fillText("We create the future together.", mapX + mapW / 2, manY + 96);

  ctx.fillStyle = theme.coral;
  ctx.font = `700 13px ${fonts.mono}`;
  ctx.fillText("// THIS ID BELONGS TO A BUILDER //", mapX + mapW / 2, mapY + mapH - 32);

  // Bottom Left: Fingerprint Scanner HUD
  const fBoxX = mapX;
  const fBoxY = mapY + mapH + 32;
  const fBoxW = 460;
  const fBoxH = 220;

  ctx.fillStyle = "#000000";
  roundRectPath(ctx, fBoxX, fBoxY, fBoxW, fBoxH, 14);
  ctx.fill();
  ctx.strokeStyle = theme.coral;
  ctx.lineWidth = 1.5;
  roundRectPath(ctx, fBoxX, fBoxY, fBoxW, fBoxH, 14);
  ctx.stroke();

  drawFingerprint(ctx, fBoxX + 80, fBoxY + fBoxH / 2, 60, theme.coral);

  ctx.fillStyle = theme.gold;
  ctx.font = `700 15px ${fonts.mono}`;
  ctx.textAlign = "left";
  ctx.fillText("ACCESS GRANTED", fBoxX + 180, fBoxY + 70);

  ctx.fillStyle = theme.muted;
  ctx.font = `600 12px ${fonts.mono}`;
  ctx.fillText("BUILDER LEVEL", fBoxX + 180, fBoxY + 110);

  ctx.fillStyle = theme.coral;
  ctx.font = `900 24px ${fonts.display}`;
  ctx.fillText("BUILDER", fBoxX + 180, fBoxY + 148);

  // Bottom Right: Circular Badge Seal
  const sBoxX = fBoxX + fBoxW + 32;
  const sBoxW = mapW - fBoxW - 32;
  const sCircleX = sBoxX + sBoxW / 2;
  const sCircleY = fBoxY + fBoxH / 2;

  ctx.strokeStyle = theme.gold;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(sCircleX, sCircleY, 90, 0, Math.PI * 2);
  ctx.stroke();

  drawHhLogo(ctx, sCircleX - 32, sCircleY - 32, 64, theme.coral);

  // Bottom Barcode & Footer
  const barY = cardY + cardH - 70;
  ctx.fillStyle = theme.coral;
  ctx.font = `700 13px ${fonts.mono}`;
  ctx.textAlign = "left";
  ctx.fillText("BUILD // SHIP // HACK // REPEAT_", cardX + 32, barY);

  ctx.textAlign = "right";
  ctx.fillText("HH-GOA-2026", cardX + cardW - 32, barY);

  ctx.fillStyle = theme.gold;
  for (let i = 0; i < 90; i++) {
    const bw = i % 5 === 0 ? 4 : i % 3 === 0 ? 3 : 1.5;
    ctx.fillRect(cardX + 32 + i * 10, barY + 16, bw, 28);
  }
}
