"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { renderPfp } from "@/lib/canvas/renderPfp";
import { renderIdCard } from "@/lib/canvas/renderIdCard";
import { clampCrop, dragToCropDelta } from "@/lib/canvas/cropUtils";
import type { CropState, CardSide, StampId, StatusBadge, TemplateId, ThemeId } from "@/lib/canvas/types";
import type { FormatMode } from "@/lib/constants";
import { ID_CARD_HEIGHT, ID_CARD_WIDTH, PFP_SIZE } from "@/lib/constants";

interface CanvasPreviewProps {
  image: HTMLImageElement | null;
  format: FormatMode;
  crop: CropState;
  onCropChange: (crop: CropState) => void;
  name: string;
  role: string;
  builderTitle: string;
  statusBadge?: StatusBadge;
  themeId?: ThemeId;
  templateId?: TemplateId;
  stampId?: StampId;
  cardSide?: CardSide;
  onCardSideChange?: (side: CardSide) => void;
}

export function CanvasPreview({
  image,
  format,
  crop,
  onCropChange,
  name,
  role,
  builderTitle,
  statusBadge,
  themeId,
  templateId,
  stampId,
  cardSide = "front",
  onCardSideChange,
}: CanvasPreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dragRef = useRef<{ startX: number; startY: number; startCrop: CropState } | null>(null);
  const pinchRef = useRef<{ distance: number; startZoom: number } | null>(null);
  const [containerWidth, setContainerWidth] = useState(400);

  const aspectRatio = format === "pfp" ? 1 : ID_CARD_HEIGHT / ID_CARD_WIDTH;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry) setContainerWidth(entry.contentRect.width);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const render = useCallback(async () => {
    const displayCanvas = canvasRef.current;
    if (!displayCanvas || !image) return;

    let outputCanvas: HTMLCanvasElement;
    if (format === "pfp") {
      outputCanvas = renderPfp({ image, crop, themeId, templateId, stampId, preview: true });
    } else {
      outputCanvas = await renderIdCard({
        image, crop, name, role, builderTitle,
        statusBadge, cardSide, themeId, templateId, stampId,
        preview: true,
      });
    }

    const dpr = window.devicePixelRatio || 1;
    const displayW = containerWidth;
    const displayH = displayW * aspectRatio;

    displayCanvas.width = displayW * dpr;
    displayCanvas.height = displayH * dpr;
    displayCanvas.style.width = `${displayW}px`;
    displayCanvas.style.height = `${displayH}px`;

    const ctx = displayCanvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(dpr, dpr);
    ctx.drawImage(outputCanvas, 0, 0, displayW, displayH);
  }, [
    image, format, crop, name, role, builderTitle,
    statusBadge, cardSide, themeId, templateId, stampId,
    containerWidth, aspectRatio,
  ]);

  useEffect(() => { render(); }, [render]);

  const handlePointerDown = (e: React.PointerEvent) => {
    if (!image) return;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    dragRef.current = { startX: e.clientX, startY: e.clientY, startCrop: { ...crop } };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragRef.current || !image) return;
    const deltaX = e.clientX - dragRef.current.startX;
    const deltaY = e.clientY - dragRef.current.startY;
    const { dOffsetX, dOffsetY } = dragToCropDelta(
      deltaX, deltaY, containerWidth, containerWidth * aspectRatio,
      dragRef.current.startCrop.zoom
    );
    onCropChange(clampCrop({
      ...dragRef.current.startCrop,
      offsetX: dragRef.current.startCrop.offsetX - dOffsetX,
      offsetY: dragRef.current.startCrop.offsetY - dOffsetY,
    }));
  };

  const handlePointerUp = () => { dragRef.current = null; };

  const getTouchDistance = (touches: React.TouchList) => {
    if (touches.length < 2) return 0;
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.hypot(dx, dy);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      pinchRef.current = { distance: getTouchDistance(e.touches), startZoom: crop.zoom };
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2 && pinchRef.current) {
      e.preventDefault();
      const scale = getTouchDistance(e.touches) / pinchRef.current.distance;
      onCropChange(clampCrop({ ...crop, zoom: pinchRef.current.startZoom * scale }));
    }
  };

  const handleTouchEnd = () => { pinchRef.current = null; };

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden rounded-xl"
      style={{ border: "1px solid rgba(255,0,127,0.2)", background: "#03000f", minHeight: !image ? "280px" : undefined }}
    >
      {/* ── FRONT / BACK FLIP BAR — visible in id-card mode ── */}
      {format === "id-card" && (
        <div
          className="flex items-center justify-between px-3 py-2"
          style={{ borderBottom: "1px solid rgba(255,0,127,0.2)", background: "rgba(3,0,15,0.98)" }}
        >
          <span className="font-mono text-[10px] font-bold tracking-widest" style={{ color: "rgba(0,240,255,0.5)" }}>
            ◈ ID CARD MODE
          </span>
          <div
            className="flex rounded-lg p-0.5"
            style={{ background: "rgba(0,0,0,0.7)", border: "1px solid rgba(255,0,127,0.25)" }}
          >
            {(["front", "back"] as CardSide[]).map((side) => (
              <button
                key={side}
                type="button"
                onClick={() => onCardSideChange?.(side)}
                className="rounded px-5 py-1.5 font-mono text-xs font-black tracking-widest transition-all"
                style={{
                  background: cardSide === side
                    ? "linear-gradient(135deg, rgba(255,0,127,0.35), rgba(0,240,255,0.15))"
                    : "transparent",
                  border: cardSide === side ? "1px solid rgba(255,0,127,0.7)" : "1px solid transparent",
                  color: cardSide === side ? "#ffffff" : "rgba(232,232,255,0.3)",
                  boxShadow: cardSide === side ? "0 0 14px rgba(255,0,127,0.3)" : "none",
                  textShadow: cardSide === side ? "0 0 8px rgba(255,0,127,0.6)" : "none",
                }}
              >
                {side === "front" ? "◈ FRONT" : "◩ BACK"}
              </button>
            ))}
          </div>
        </div>
      )}

      {!image ? (
        <div className="flex aspect-[3/4] min-h-[280px] flex-col items-center justify-center gap-4 p-8 text-center sm:aspect-square">
          <div
            className="h-20 w-20 rounded-full flex items-center justify-center"
            style={{ border: "2px dashed rgba(255,0,127,0.3)", background: "rgba(255,0,127,0.03)" }}
          >
            <span style={{ fontSize: "2rem", opacity: 0.4 }}>◈</span>
          </div>
          <div>
            <p className="font-mono text-xs font-bold" style={{ color: "rgba(255,0,127,0.5)" }}>
              {">"} AWAITING PHOTO INPUT
            </p>
            <p className="font-mono text-[10px] mt-1" style={{ color: "rgba(0,240,255,0.3)" }}>
              Upload a photo to see live preview
            </p>
          </div>
        </div>
      ) : (
        <motion.div
          key={`${format}-${cardSide}`}
          initial={{ opacity: 0, rotateY: cardSide === "back" ? -15 : 15 }}
          animate={{ opacity: 1, rotateY: 0 }}
          transition={{ duration: 0.3 }}
        >
          <canvas
            ref={canvasRef}
            className="block w-full touch-none cursor-grab active:cursor-grabbing"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            aria-label="Live preview of your builder identity"
            role="img"
          />
        </motion.div>
      )}

      {image && format === "pfp" && (
        <div
          className="absolute left-3 top-3 rounded px-2 py-1 font-mono text-[10px] backdrop-blur-sm"
          style={{ background: "rgba(3,0,15,0.8)", border: "1px solid rgba(57,255,20,0.3)", color: "#39ff14" }}
        >
          PFP MODE · LIVE
        </div>
      )}
    </div>
  );
}

/** Render final output canvas at full resolution — async for real QR */
export async function renderFinalCanvas(
  image: HTMLImageElement,
  format: FormatMode,
  crop: CropState,
  name: string,
  role: string,
  builderTitle: string,
  statusBadge?: StatusBadge,
  cardSide?: CardSide,
  themeId?: ThemeId,
  templateId?: TemplateId,
  stampId?: StampId,
  shareUrl?: string
): Promise<HTMLCanvasElement> {
  if (format === "pfp") {
    return renderPfp({ image, crop, themeId, templateId, stampId, preview: false });
  }
  return renderIdCard({
    image, crop, name, role, builderTitle,
    statusBadge, cardSide, themeId, templateId, stampId,
    shareUrl, preview: false,
  });
}

export { PFP_SIZE, ID_CARD_WIDTH, ID_CARD_HEIGHT };
