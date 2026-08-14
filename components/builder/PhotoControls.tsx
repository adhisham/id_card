"use client";

import { RotateCcw, RotateCw, FlipHorizontal, Sparkles } from "lucide-react";
import type { CropState, ImageFilter } from "@/lib/canvas/types";
import { resetCrop } from "@/lib/canvas/cropUtils";
import { cn } from "@/lib/utils";

interface PhotoControlsProps {
  crop: CropState;
  onChange: (crop: CropState) => void;
  disabled?: boolean;
}

const FILTERS: { id: ImageFilter; label: string; color: string }[] = [
  { id: "normal", label: "NORMAL", color: "rgba(232,232,255,0.6)" },
  { id: "goa-glow", label: "GOA GLOW", color: "#f4c430" },
  { id: "cyber-noir", label: "CYBER NOIR", color: "#00f0ff" },
  { id: "matrix-green", label: "MATRIX", color: "#39ff14" },
  { id: "sunset-flare", label: "SUNSET", color: "#ff007f" },
];

function CyberPanel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn("rounded-xl p-4 space-y-4", className)}
      style={{
        background: "rgba(7,1,14,0.9)",
        border: "1px solid rgba(255,0,127,0.2)",
        boxShadow: "0 0 20px rgba(255,0,127,0.05)",
      }}
    >
      {children}
    </div>
  );
}

function SectionLabel({ icon: Icon, label, color = "#ff007f" }: { icon?: any; label: string; color?: string }) {
  return (
    <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color }}>
      {Icon && <Icon className="h-3 w-3" />}
      <span>{"//"} {label}</span>
    </div>
  );
}

export function PhotoControls({ crop, onChange, disabled }: PhotoControlsProps) {
  const handleRotate = () => onChange({ ...crop, rotation: (crop.rotation + 90) % 360 });
  const handleFlip = () => onChange({ ...crop, flipH: !crop.flipH });

  return (
    <CyberPanel>
      {/* Header */}
      <div className="flex items-center justify-between">
        <SectionLabel label="PHOTO MATRIX" />
        <button
          type="button"
          disabled={disabled}
          onClick={() => onChange(resetCrop())}
          className="flex items-center gap-1.5 rounded px-2 py-1 font-mono text-[10px] transition-all"
          style={{
            color: "rgba(0,240,255,0.6)",
            border: "1px solid rgba(0,240,255,0.2)",
          }}
          aria-label="Reset photo position and zoom"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          RESET
        </button>
      </div>

      {/* Transform Buttons */}
      <div className="flex gap-2">
        {[
          { label: "ROTATE 90°", icon: RotateCw, action: handleRotate },
          { label: "FLIP PHOTO", icon: FlipHorizontal, action: handleFlip, active: crop.flipH },
        ].map(({ label, icon: Icon, action, active }) => (
          <button
            key={label}
            type="button"
            disabled={disabled}
            onClick={action}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg py-2.5 font-mono text-xs font-bold transition-all"
            style={{
              background: active ? "rgba(255,0,127,0.15)" : "rgba(0,0,0,0.4)",
              border: active ? "1px solid rgba(255,0,127,0.6)" : "1px solid rgba(255,255,255,0.08)",
              color: active ? "#ff007f" : "rgba(232,232,255,0.7)",
              boxShadow: active ? "0 0 12px rgba(255,0,127,0.2)" : "none",
            }}
          >
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            {label}
          </button>
        ))}
      </div>

      {/* Filter Selection */}
      <div className="space-y-2">
        <SectionLabel icon={Sparkles} label="PHOTO FILTER" color="#f4c430" />
        <div className="grid grid-cols-5 gap-1.5">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              disabled={disabled}
              onClick={() => onChange({ ...crop, filter: f.id })}
              className="rounded py-2 text-center font-mono text-[9px] font-bold transition-all leading-tight"
              style={{
                background: crop.filter === f.id ? `${f.color}20` : "rgba(0,0,0,0.4)",
                border: crop.filter === f.id ? `1px solid ${f.color}` : "1px solid rgba(255,255,255,0.08)",
                color: crop.filter === f.id ? f.color : "rgba(232,232,255,0.4)",
                boxShadow: crop.filter === f.id ? `0 0 8px ${f.color}40` : "none",
              }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Sliders */}
      {[
        { id: "zoom-slider", label: "ZOOM", min: 1, max: 3, step: 0.01, value: crop.zoom, key: "zoom" as const },
        { id: "offsetx-slider", label: "HORIZONTAL", min: -1, max: 1, step: 0.01, value: crop.offsetX, key: "offsetX" as const },
        { id: "offsety-slider", label: "VERTICAL", min: -1, max: 1, step: 0.01, value: crop.offsetY, key: "offsetY" as const },
      ].map(({ id, label, min, max, step, value, key }) => (
        <div key={id} className="space-y-1.5">
          <div className="flex justify-between font-mono text-[10px]">
            <span style={{ color: "rgba(0,240,255,0.6)" }}>{label}</span>
            <span style={{ color: "rgba(255,0,127,0.7)" }}>{value.toFixed(2)}</span>
          </div>
          <input
            id={id}
            type="range"
            min={min}
            max={max}
            step={step}
            value={value}
            disabled={disabled}
            onChange={(e) => onChange({ ...crop, [key]: parseFloat(e.target.value) })}
            className="w-full"
            aria-label={label}
          />
        </div>
      ))}

      <p className="font-mono text-[10px]" style={{ color: "rgba(0,240,255,0.25)" }}>
        {">"} DRAG PREVIEW TO REPOSITION · PINCH TO ZOOM
      </p>
    </CyberPanel>
  );
}
