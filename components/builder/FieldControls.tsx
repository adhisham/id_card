import { Cpu, Palette, Award, Shuffle, FlipHorizontal, User, Code2, Zap } from "lucide-react";
import { getRandomBuilderTitle } from "@/lib/constants";
import type { CardSide, StampId, StatusBadge, TemplateId, ThemeId } from "@/lib/canvas/types";
import { TEMPLATES } from "@/lib/canvas/templates";
import { cn } from "@/lib/utils";

interface FieldControlsProps {
  name: string;
  role: string;
  builderTitle: string;
  statusBadge: StatusBadge;
  themeId: ThemeId;
  templateId: TemplateId;
  stampId: StampId;
  cardSide: CardSide;
  onNameChange: (v: string) => void;
  onRoleChange: (v: string) => void;
  onBuilderTitleChange: (v: string) => void;
  onStatusBadgeChange: (v: StatusBadge) => void;
  onThemeChange: (v: ThemeId) => void;
  onTemplateChange: (v: TemplateId) => void;
  onStampChange: (v: StampId) => void;
  onCardSideChange: (v: CardSide) => void;
  showIdFields: boolean;
}

const THEMES: { id: ThemeId; label: string; accent: string }[] = [
  { id: "hh-neon-synth", label: "NEON SYNTH", accent: "#ff007f" },
  { id: "sunburn-cyber", label: "SUNBURN CYBER", accent: "#f4c430" },
  { id: "goa-sunset", label: "GOA SUNSET", accent: "#ff6b4a" },
  { id: "cyber-terminal", label: "TERMINAL", accent: "#39ff14" },
  { id: "baga-beach", label: "BAGA AZURE", accent: "#00f0ff" },
];

const STATUSES: StatusBadge[] = [
  "READY TO SHIP",
  "BUILDING IN PUBLIC",
  "SOLANA / AI BUILDER",
  "0X GOA FOUNDER",
  "NIGHT OWL",
];

const STAMPS: { id: StampId; label: string; color: string }[] = [
  { id: "none", label: "NONE", color: "rgba(232,232,255,0.3)" },
  { id: "verified", label: "VERIFIED", color: "#39ff14" },
  { id: "approved", label: "APPROVED", color: "#00f0ff" },
  { id: "shipper", label: "SHIP/DIE", color: "#ff007f" },
];

function CyberPanel({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="rounded-xl p-4 space-y-5"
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

function CyberInput({
  id,
  placeholder,
  value,
  onChange,
  "aria-label": ariaLabel,
}: {
  id: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  "aria-label"?: string;
}) {
  return (
    <input
      id={id}
      type="text"
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label={ariaLabel}
      className="w-full rounded-lg px-3 py-2.5 font-mono text-sm transition-all outline-none"
      style={{
        background: "rgba(0,0,0,0.5)",
        border: "1px solid rgba(255,0,127,0.2)",
        color: "#e8e8ff",
        caretColor: "#ff007f",
      }}
      onFocus={(e) => {
        e.currentTarget.style.border = "1px solid rgba(255,0,127,0.6)";
        e.currentTarget.style.boxShadow = "0 0 12px rgba(255,0,127,0.15)";
      }}
      onBlur={(e) => {
        e.currentTarget.style.border = "1px solid rgba(255,0,127,0.2)";
        e.currentTarget.style.boxShadow = "none";
      }}
    />
  );
}

export function FieldControls({
  name,
  role,
  builderTitle,
  statusBadge,
  themeId,
  templateId,
  stampId,
  cardSide,
  onNameChange,
  onRoleChange,
  onBuilderTitleChange,
  onStatusBadgeChange,
  onThemeChange,
  onTemplateChange,
  onStampChange,
  onCardSideChange,
  showIdFields,
}: FieldControlsProps) {
  return (
    <CyberPanel>
      {/* ── CARD SIDE FLIP ── */}
      {showIdFields && (
        <div className="space-y-2">
          <SectionLabel icon={FlipHorizontal} label="CARD VIEW" color="#00f0ff" />
          <div
            className="flex rounded-lg p-1 gap-1"
            style={{ background: "rgba(0,0,0,0.5)", border: "1px solid rgba(0,240,255,0.15)" }}
          >
            {(["front", "back"] as CardSide[]).map((side) => (
              <button
                key={side}
                type="button"
                onClick={() => onCardSideChange(side)}
                className="flex-1 rounded-md py-2 font-mono text-xs font-black tracking-widest transition-all"
                style={{
                  background: cardSide === side
                    ? "linear-gradient(135deg, rgba(255,0,127,0.25), rgba(0,240,255,0.15))"
                    : "transparent",
                  border: cardSide === side ? "1px solid rgba(255,0,127,0.5)" : "1px solid transparent",
                  color: cardSide === side ? "#ffffff" : "rgba(232,232,255,0.35)",
                  boxShadow: cardSide === side ? "0 0 12px rgba(255,0,127,0.2)" : "none",
                }}
              >
                {side === "front" ? "◈ FRONT" : "◩ BACK"}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── TEMPLATE MODE ── */}
      <div className="space-y-2">
        <SectionLabel icon={Cpu} label="CARD TEMPLATE" color="#39ff14" />
        <div className="grid grid-cols-2 gap-2">
          {TEMPLATES.map((tmpl) => (
            <button
              key={tmpl.id}
              type="button"
              onClick={() => onTemplateChange(tmpl.id)}
              className="rounded-lg px-3 py-2.5 text-left transition-all"
              style={{
                background: templateId === tmpl.id ? "rgba(57,255,20,0.08)" : "rgba(0,0,0,0.4)",
                border: templateId === tmpl.id ? "1px solid rgba(57,255,20,0.5)" : "1px solid rgba(255,255,255,0.06)",
                boxShadow: templateId === tmpl.id ? "0 0 10px rgba(57,255,20,0.12)" : "none",
              }}
            >
              <div className="flex items-center justify-between">
                <span
                  className="font-mono text-xs font-bold"
                  style={{ color: templateId === tmpl.id ? "#39ff14" : "rgba(232,232,255,0.5)" }}
                >
                  {tmpl.name}
                </span>
                <span
                  className="font-mono text-[8px]"
                  style={{ color: "rgba(57,255,20,0.4)" }}
                >
                  [{tmpl.tag}]
                </span>
              </div>
              <p className="mt-0.5 font-mono text-[9px]" style={{ color: "rgba(232,232,255,0.25)" }}>
                {tmpl.subtitle}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* ── THEME PALETTE ── */}
      <div className="space-y-2">
        <SectionLabel icon={Palette} label="NEON PALETTE" color="#f4c430" />
        <div className="grid grid-cols-2 gap-2">
          {THEMES.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => onThemeChange(t.id)}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-left transition-all"
              style={{
                background: themeId === t.id ? `${t.accent}15` : "rgba(0,0,0,0.4)",
                border: themeId === t.id ? `1px solid ${t.accent}80` : "1px solid rgba(255,255,255,0.06)",
                boxShadow: themeId === t.id ? `0 0 10px ${t.accent}30` : "none",
              }}
            >
              <div
                className="h-3 w-3 rounded-full flex-shrink-0"
                style={{
                  background: t.accent,
                  boxShadow: themeId === t.id ? `0 0 8px ${t.accent}` : "none",
                }}
              />
              <span
                className="font-mono text-[10px] font-bold"
                style={{ color: themeId === t.id ? "#ffffff" : "rgba(232,232,255,0.4)" }}
              >
                {t.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* ── STICKER STAMP ── */}
      <div className="space-y-2">
        <SectionLabel icon={Award} label="ACCESS SEAL" color="#f4c430" />
        <div className="grid grid-cols-4 gap-1.5">
          {STAMPS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => onStampChange(s.id)}
              className="rounded py-2 text-center font-mono text-[9px] font-black transition-all"
              style={{
                background: stampId === s.id ? `${s.color}18` : "rgba(0,0,0,0.4)",
                border: stampId === s.id ? `1px solid ${s.color}70` : "1px solid rgba(255,255,255,0.06)",
                color: stampId === s.id ? s.color : "rgba(232,232,255,0.35)",
                boxShadow: stampId === s.id ? `0 0 8px ${s.color}30` : "none",
              }}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── BUILDER INFO ── */}
      {showIdFields && (
        <>
          <div className="h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(255,0,127,0.3), transparent)" }} />

          <div className="space-y-4">
            <SectionLabel icon={User} label="BUILDER IDENTITY" color="#ff007f" />

            {/* Name */}
            <div className="space-y-1.5">
              <label htmlFor="name-input" className="font-mono text-[10px] tracking-widest" style={{ color: "rgba(0,240,255,0.6)" }}>
                {">"} BUILDER NAME
              </label>
              <CyberInput
                id="name-input"
                placeholder="ADISH A M"
                value={name}
                onChange={onNameChange}
                aria-label="Your name"
              />
            </div>

            {/* Stack / Role */}
            <div className="space-y-1.5">
              <label htmlFor="role-input" className="font-mono text-[10px] tracking-widest" style={{ color: "rgba(0,240,255,0.6)" }}>
                {">"} STACK / ROLE
              </label>
              <CyberInput
                id="role-input"
                placeholder="AI / PRODUCT BUILDER"
                value={role}
                onChange={onRoleChange}
                aria-label="Your stack or role"
              />
            </div>

            {/* Builder Title */}
            <div className="space-y-1.5">
              <label htmlFor="title-input" className="font-mono text-[10px] tracking-widest" style={{ color: "rgba(0,240,255,0.6)" }}>
                {">"} BUILDER TITLE
              </label>
              <div className="flex gap-2">
                <input
                  id="title-input"
                  type="text"
                  placeholder="THE SYSTEM BREAKER"
                  value={builderTitle}
                  onChange={(e) => onBuilderTitleChange(e.target.value.toUpperCase())}
                  aria-label="Builder title"
                  className="flex-1 rounded-lg px-3 py-2.5 font-mono text-sm outline-none transition-all"
                  style={{
                    background: "rgba(0,0,0,0.5)",
                    border: "1px solid rgba(255,0,127,0.3)",
                    color: "#ff007f",
                    caretColor: "#ff007f",
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.border = "1px solid rgba(255,0,127,0.7)";
                    e.currentTarget.style.boxShadow = "0 0 12px rgba(255,0,127,0.2)";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.border = "1px solid rgba(255,0,127,0.3)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                />
                <button
                  type="button"
                  onClick={() => onBuilderTitleChange(getRandomBuilderTitle())}
                  aria-label="Randomize builder title"
                  title="Random title"
                  className="rounded-lg px-3 transition-all"
                  style={{
                    background: "rgba(255,0,127,0.1)",
                    border: "1px solid rgba(255,0,127,0.3)",
                    color: "#ff007f",
                  }}
                >
                  <Shuffle className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Status Badge */}
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest" style={{ color: "rgba(57,255,20,0.6)" }}>
                <Zap className="h-3 w-3" />
                <span>{">"} STATUS INDICATOR</span>
              </div>
              <select
                value={statusBadge}
                onChange={(e) => onStatusBadgeChange(e.target.value as StatusBadge)}
                className="w-full rounded-lg px-3 py-2.5 font-mono text-xs outline-none transition-all"
                style={{
                  background: "rgba(0,0,0,0.6)",
                  border: "1px solid rgba(57,255,20,0.3)",
                  color: "#39ff14",
                }}
              >
                {STATUSES.map((st) => (
                  <option key={st} value={st} style={{ background: "#03000f", color: "#e8e8ff" }}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </>
      )}
    </CyberPanel>
  );
}
