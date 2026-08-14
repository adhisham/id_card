"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { UploadZone } from "@/components/builder/UploadZone";
import { FormatToggle } from "@/components/builder/FormatToggle";
import { PhotoControls } from "@/components/builder/PhotoControls";
import { FieldControls } from "@/components/builder/FieldControls";
import { ActionBar } from "@/components/builder/ActionBar";
import { CanvasPreview, renderFinalCanvas } from "@/components/preview/CanvasPreview";
import { DEFAULT_CROP } from "@/lib/canvas/types";
import type { CropState, CardSide, StampId, StatusBadge, TemplateId, ThemeId } from "@/lib/canvas/types";
import type { FormatMode } from "@/lib/constants";
import { getDownloadFilename, getRandomBuilderTitle } from "@/lib/constants";
import { canvasToBlob } from "@/lib/canvas/imageUtils";
import { triggerDownload, buildXShareUrl } from "@/lib/sharing/client";

export function BuilderApp() {
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [format, setFormat] = useState<FormatMode>("pfp");
  const [crop, setCrop] = useState<CropState>(DEFAULT_CROP);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [builderTitle, setBuilderTitle] = useState("THE SHIPPER");
  const [statusBadge, setStatusBadge] = useState<StatusBadge>("READY TO SHIP");
  const [cardSide, setCardSide] = useState<CardSide>("front");
  const [themeId, setThemeId] = useState<ThemeId>("hh-neon-synth");
  const [templateId, setTemplateId] = useState<TemplateId>("cyber-matrix");
  const [stampId, setStampId] = useState<StampId>("none");
  const [tick, setTick] = useState(0);

  useEffect(() => {
    setBuilderTitle(getRandomBuilderTitle());
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const f = params.get("format");
      if (f === "id-card" || f === "pfp") {
        setFormat(f);
      }
    }
    // Blinking cursor tick
    const timer = setInterval(() => setTick((t) => t + 1), 800);
    return () => clearInterval(timer);
  }, []);

  const handleImageLoaded = useCallback((img: HTMLImageElement) => {
    setImage(img);
    setCrop(DEFAULT_CROP);
  }, []);

  const handleClear = useCallback(() => {
    setImage(null);
    setCrop(DEFAULT_CROP);
  }, []);

  const renderAndExport = useCallback(async (): Promise<Blob> => {
    if (!image) throw new Error("Upload a photo first.");
    const canvas = await renderFinalCanvas(
      image,
      format,
      crop,
      name,
      role,
      builderTitle,
      statusBadge,
      cardSide,
      themeId,
      templateId,
      stampId
    );
    return canvasToBlob(canvas);
  }, [image, format, crop, name, role, builderTitle, statusBadge, cardSide, themeId, templateId, stampId]);

  const handleDownload = useCallback(async () => {
    const blob = await renderAndExport();
    const filename = getDownloadFilename(name || "Builder", format);
    triggerDownload(blob, filename);
  }, [renderAndExport, name, format]);

  const handleCopyImage = useCallback(async () => {
    const blob = await renderAndExport();
    if (navigator.clipboard && typeof ClipboardItem !== "undefined") {
      await navigator.clipboard.write([
        new ClipboardItem({ "image/png": blob }),
      ]);
    } else {
      throw new Error("Clipboard copy is not supported on this browser.");
    }
  }, [renderAndExport]);

  const handleShare = useCallback(async (): Promise<string | null> => {
    const blob = await renderAndExport();
    const formData = new FormData();
    formData.append("image", blob, "share.png");
    formData.append("name", name);
    formData.append("role", role);
    formData.append("builderTitle", builderTitle);
    formData.append("format", format);
    const response = await fetch("/api/upload", { method: "POST", body: formData });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Failed to upload for sharing.");
    return buildXShareUrl(data.id);
  }, [renderAndExport, name, role, builderTitle, format]);

  const cursor = tick % 2 === 0 ? "_" : " ";

  return (
    <div className="relative min-h-dvh overflow-hidden" style={{ background: "#03000f" }}>
      {/* Cyber grid background */}
      <div className="absolute inset-0 grid-bg opacity-100 pointer-events-none" />
      {/* Scanline overlay */}
      <div className="absolute inset-0 scanline pointer-events-none z-10" />
      {/* Moving scanline */}
      <div className="scanline-move pointer-events-none absolute inset-0 z-10" />

      {/* Ambient neon glows */}
      <div
        className="absolute top-0 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(255,0,127,0.12) 0%, transparent 70%)", filter: "blur(40px)" }}
      />
      <div
        className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(0,240,255,0.10) 0%, transparent 70%)", filter: "blur(40px)" }}
      />

      <div className="relative z-20 mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* ── HEADER ── */}
        <header className="mb-8 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 font-mono text-xs transition-colors"
            style={{ color: "rgba(0,240,255,0.6)" }}
          >
            <span style={{ color: "#00f0ff" }}>{"<"}</span>
            <span>BACK</span>
            <span style={{ color: "#00f0ff" }}>{"/>"}</span>
          </Link>

          {/* Center title */}
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-2">
              <span
                className="font-mono text-xs pulse-neon"
                style={{ color: "#ff007f" }}
              >
                ●
              </span>
              <span className="font-mono text-xs font-bold tracking-[0.3em] flicker" style={{ color: "#00f0ff" }}>
                BUILDER MODE · LIVE
              </span>
              <span
                className="font-mono text-xs pulse-neon"
                style={{ color: "#ff007f" }}
              >
                ●
              </span>
            </div>
            <div className="font-mono text-[9px] mt-0.5" style={{ color: "rgba(255,0,127,0.5)" }}>
              HH-GOA-2026 // SYSTEM ONLINE{cursor}
            </div>
          </div>

          <div className="font-mono text-[10px] text-right" style={{ color: "rgba(0,240,255,0.4)" }}>
            <div>15.4909° N</div>
            <div>73.8278° E</div>
          </div>
        </header>

        {/* ── PAGE TITLE ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="font-display text-3xl font-black sm:text-4xl">
            <span style={{ color: "#ffffff" }}>{">"} BUILD YOUR </span>
            <span
              className="pulse-neon"
              style={{ color: "#ff007f", textShadow: "0 0 20px rgba(255,0,127,0.8)" }}
            >
              BUILDER ID
            </span>
            <span
              className="pulse-cyan"
              style={{ color: "#00f0ff", textShadow: "0 0 20px rgba(0,240,255,0.8)" }}
            >
              {cursor}
            </span>
          </h1>
          <p className="mt-1 font-mono text-xs" style={{ color: "rgba(0,240,255,0.5)" }}>
            {">"} GOA · INDIA · BUILD // SHIP // HACK // REPEAT_
          </p>
        </motion.div>

        {/* ── TWO-COLUMN LAYOUT ── */}
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
          {/* PREVIEW — left on mobile, right on desktop */}
          <div className="order-1 lg:order-2 lg:sticky lg:top-6 lg:self-start">
            {/* Preview HUD Frame */}
            <div
              className="relative rounded-xl p-1"
              style={{
                border: "1px solid rgba(255,0,127,0.4)",
                background: "rgba(7,1,14,0.9)",
                boxShadow: "0 0 30px rgba(255,0,127,0.15), 0 0 60px rgba(0,0,0,0.8)",
              }}
            >
              {/* HUD top bar */}
              <div
                className="flex items-center justify-between px-3 py-2 font-mono text-[10px] border-b"
                style={{ borderColor: "rgba(255,0,127,0.2)", color: "rgba(0,240,255,0.6)" }}
              >
                <span>{"// PREVIEW LIVE //"}</span>
                <span style={{ color: "#ff007f" }} className="pulse-neon">◉ RENDER</span>
              </div>
              <div className="p-2">
                <CanvasPreview
                  image={image}
                  format={format}
                  crop={crop}
                  onCropChange={setCrop}
                  name={name}
                  role={role}
                  builderTitle={builderTitle}
                  statusBadge={statusBadge}
                  cardSide={cardSide}
                  onCardSideChange={setCardSide}
                  themeId={themeId}
                  templateId={templateId}
                  stampId={stampId}
                />
              </div>
            </div>

            <div className="mt-4 lg:hidden">
              <ActionBar
                onDownload={handleDownload}
                onShare={handleShare}
                onCopyImage={handleCopyImage}
                disabled={!image}
              />
            </div>
          </div>

          {/* CONTROLS — right on mobile, left on desktop */}
          <div className="order-2 space-y-4 lg:order-1">
            <UploadZone
              onImageLoaded={handleImageLoaded}
              hasImage={!!image}
              onClear={handleClear}
            />

            <FormatToggle format={format} onChange={setFormat} />

            <PhotoControls crop={crop} onChange={setCrop} disabled={!image} />

            <FieldControls
              name={name}
              role={role}
              builderTitle={builderTitle}
              statusBadge={statusBadge}
              themeId={themeId}
              templateId={templateId}
              stampId={stampId}
              cardSide={cardSide}
              onNameChange={setName}
              onRoleChange={setRole}
              onBuilderTitleChange={setBuilderTitle}
              onStatusBadgeChange={setStatusBadge}
              onThemeChange={setThemeId}
              onTemplateChange={setTemplateId}
              onStampChange={setStampId}
              onCardSideChange={setCardSide}
              showIdFields={format === "id-card"}
            />

            <div className="hidden lg:block">
              <ActionBar
                onDownload={handleDownload}
                onShare={handleShare}
                onCopyImage={handleCopyImage}
                disabled={!image}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
