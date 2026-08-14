"use client";

import { useCallback, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, ImagePlus, Upload, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { processUploadedFile } from "@/lib/image/heic";
import { loadImageFromFile, validateImageDimensions } from "@/lib/canvas/imageUtils";

interface UploadZoneProps {
  onImageLoaded: (image: HTMLImageElement, file: File) => void;
  hasImage: boolean;
  onClear: () => void;
}

export function UploadZone({ onImageLoaded, hasImage, onClear }: UploadZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = useCallback(
    async (file: File) => {
      setError(null);
      setIsProcessing(true);
      try {
        const processed = await processUploadedFile(file);
        const img = await loadImageFromFile(processed);
        validateImageDimensions(img);
        onImageLoaded(img, processed);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Upload failed. Please try again.");
      } finally {
        setIsProcessing(false);
      }
    },
    [onImageLoaded]
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
    e.target.value = "";
  };

  if (hasImage) {
    return (
      <div
        className="flex items-center justify-between rounded-lg px-4 py-3 hud-corner"
        style={{
          background: "rgba(7,1,14,0.9)",
          border: "1px solid rgba(57,255,20,0.3)",
          boxShadow: "0 0 12px rgba(57,255,20,0.08)",
        }}
      >
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-md"
            style={{ background: "rgba(57,255,20,0.1)", border: "1px solid rgba(57,255,20,0.3)" }}
          >
            <Camera className="h-5 w-5" style={{ color: "#39ff14" }} aria-hidden="true" />
          </div>
          <div>
            <p className="font-mono text-sm font-bold" style={{ color: "#39ff14" }}>
              ✓ PHOTO LOADED
            </p>
            <p className="font-mono text-[10px]" style={{ color: "rgba(57,255,20,0.5)" }}>
              TAP TO REPLACE
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="rounded px-3 py-1.5 font-mono text-xs font-bold transition-all"
            style={{ color: "#ff007f", border: "1px solid rgba(255,0,127,0.3)" }}
            aria-label="Replace photo"
          >
            REPLACE
          </button>
          <button
            type="button"
            onClick={onClear}
            className="rounded p-1.5 transition-all"
            style={{ color: "rgba(232,232,255,0.4)", border: "1px solid rgba(232,232,255,0.1)" }}
            aria-label="Remove photo"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="image/*,.heic,.heif"
          capture="environment"
          className="hidden"
          onChange={onInputChange}
          aria-label="Upload photo"
        />
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <motion.div
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={onDrop}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); inputRef.current?.click(); }
        }}
        role="button"
        tabIndex={0}
        aria-label="Upload your photo"
        animate={{
          borderColor: isDragging ? "#ff007f" : "rgba(255,0,127,0.25)",
          boxShadow: isDragging
            ? "0 0 30px rgba(255,0,127,0.3), inset 0 0 30px rgba(255,0,127,0.05)"
            : "0 0 12px rgba(255,0,127,0.05)",
        }}
        className={cn(
          "relative flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-12 transition-colors",
        )}
        style={{ background: "rgba(7,1,14,0.8)", borderColor: "rgba(255,0,127,0.25)" }}
      >
        {/* Corner decorations */}
        {["tl","tr","bl","br"].map((pos) => (
          <div
            key={pos}
            className="absolute w-5 h-5 pointer-events-none"
            style={{
              top: pos.startsWith("t") ? 8 : "auto",
              bottom: pos.startsWith("b") ? 8 : "auto",
              left: pos.endsWith("l") ? 8 : "auto",
              right: pos.endsWith("r") ? 8 : "auto",
              borderTop: pos.startsWith("t") ? "2px solid #ff007f" : "none",
              borderBottom: pos.startsWith("b") ? "2px solid #ff007f" : "none",
              borderLeft: pos.endsWith("l") ? "2px solid #ff007f" : "none",
              borderRight: pos.endsWith("r") ? "2px solid #ff007f" : "none",
            }}
          />
        ))}

        <AnimatePresence mode="wait">
          {isProcessing ? (
            <motion.div
              key="processing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center gap-3"
            >
              <div
                className="h-10 w-10 animate-spin rounded-full border-2"
                style={{ borderColor: "rgba(255,0,127,0.2)", borderTopColor: "#ff007f" }}
              />
              <p className="font-mono text-xs" style={{ color: "rgba(0,240,255,0.7)" }}>
                PROCESSING IMAGE...
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center gap-4"
            >
              <div
                className="flex h-16 w-16 items-center justify-center rounded-full"
                style={{
                  background: "rgba(255,0,127,0.08)",
                  border: "2px solid rgba(255,0,127,0.4)",
                  boxShadow: "0 0 20px rgba(255,0,127,0.15)",
                }}
              >
                <Upload className="hidden h-7 w-7 sm:block" style={{ color: "#ff007f" }} aria-hidden="true" />
                <ImagePlus className="h-7 w-7 sm:hidden" style={{ color: "#ff007f" }} aria-hidden="true" />
              </div>
              <div className="text-center">
                <p className="font-mono text-sm font-bold" style={{ color: "#ffffff" }}>
                  <span className="hidden sm:inline" style={{ color: "rgba(232,232,255,0.6)" }}>DROP PHOTO OR </span>
                  <span style={{ color: "#ff007f", textShadow: "0 0 10px rgba(255,0,127,0.6)" }}>
                    TAP TO UPLOAD
                  </span>
                </p>
                <p className="mt-2 font-mono text-[10px]" style={{ color: "rgba(0,240,255,0.4)" }}>
                  JPG · PNG · WEBP · HEIC · MAX 15MB
                </p>
                <p className="mt-1 font-mono text-[10px]" style={{ color: "rgba(255,0,127,0.3)" }}>
                  {">"} REAL PHOTOS ONLY — NO CROPPING NEEDED
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <input
          ref={inputRef}
          type="file"
          accept="image/*,.heic,.heif"
          capture="environment"
          className="hidden"
          onChange={onInputChange}
          aria-label="Upload photo file"
        />
      </motion.div>

      {error && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          role="alert"
          className="rounded-lg px-3 py-2 font-mono text-xs"
          style={{ border: "1px solid rgba(255,0,127,0.4)", background: "rgba(255,0,127,0.08)", color: "#ff8080" }}
        >
          {"⚠ "}{error}
        </motion.p>
      )}
    </div>
  );
}
