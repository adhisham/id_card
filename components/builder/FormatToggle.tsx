"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { FormatMode } from "@/lib/constants";

interface FormatToggleProps {
  format: FormatMode;
  onChange: (format: FormatMode) => void;
}

export function FormatToggle({ format, onChange }: FormatToggleProps) {
  return (
    <div
      className="flex rounded-lg p-1 gap-1"
      style={{
        background: "rgba(7,1,14,0.9)",
        border: "1px solid rgba(255,0,127,0.2)",
      }}
      role="radiogroup"
      aria-label="Output format"
    >
      {([
        { value: "pfp" as const, label: "PFP FRAME", sub: "1080²", icon: "◈" },
        { value: "id-card" as const, label: "BUILDER ID", sub: "1080×1350", icon: "▣" },
      ] as const).map((option) => (
        <button
          key={option.value}
          type="button"
          role="radio"
          aria-checked={format === option.value}
          onClick={() => onChange(option.value)}
          className={cn(
            "relative flex-1 rounded-md px-3 py-3 text-center transition-all",
          )}
          style={{
            background: format === option.value
              ? "linear-gradient(135deg, rgba(255,0,127,0.2) 0%, rgba(0,240,255,0.1) 100%)"
              : "transparent",
            border: format === option.value
              ? "1px solid rgba(255,0,127,0.5)"
              : "1px solid transparent",
            boxShadow: format === option.value
              ? "0 0 16px rgba(255,0,127,0.2), inset 0 0 16px rgba(255,0,127,0.05)"
              : "none",
          }}
        >
          <span
            className="block font-mono text-xs font-black tracking-widest"
            style={{
              color: format === option.value ? "#ffffff" : "rgba(232,232,255,0.4)",
              textShadow: format === option.value ? "0 0 8px rgba(255,0,127,0.5)" : "none",
            }}
          >
            {option.icon} {option.label}
          </span>
          <span
            className="block font-mono text-[9px] mt-0.5"
            style={{ color: format === option.value ? "rgba(0,240,255,0.7)" : "rgba(232,232,255,0.2)" }}
          >
            {option.sub}
          </span>
        </button>
      ))}
    </div>
  );
}
