"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Zap } from "lucide-react";
import { useEffect, useState } from "react";

const GLITCH_CHARS = "!@#$%^&*0123456789ABCDEF><[]{}";

function GlitchText({ text }: { text: string }) {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    let frame = 0;
    const interval = setInterval(() => {
      frame++;
      if (frame > 12) { setDisplay(text); clearInterval(interval); return; }
      setDisplay(
        text.split("").map((c, i) =>
          Math.random() < 0.3 ? GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)] : c
        ).join("")
      );
    }, 50);
    return () => clearInterval(interval);
  }, [text]);

  return <span>{display}</span>;
}

export function Hero() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setTick((n) => n + 1), 800);
    return () => clearInterval(t);
  }, []);

  const cursor = tick % 2 === 0 ? "_" : " ";

  return (
    <section className="relative min-h-dvh overflow-hidden" style={{ background: "#03000f" }}>
      {/* Cyber grid */}
      <div className="absolute inset-0 grid-bg pointer-events-none" />
      {/* Scanlines */}
      <div className="absolute inset-0 scanline pointer-events-none opacity-60" />
      <div className="scanline-move pointer-events-none absolute inset-0" />

      {/* Ambient neon glows */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[600px] w-[600px] rounded-full"
        style={{ background: "radial-gradient(circle, rgba(255,0,127,0.18) 0%, transparent 70%)", filter: "blur(60px)" }} />
      <div className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(0,240,255,0.12) 0%, transparent 70%)", filter: "blur(60px)" }} />
      <div className="pointer-events-none absolute top-1/3 -left-20 h-80 w-80 rounded-full"
        style={{ background: "radial-gradient(circle, rgba(244,196,48,0.08) 0%, transparent 70%)", filter: "blur(60px)" }} />

      <div className="relative z-10 mx-auto flex min-h-dvh max-w-6xl flex-col px-5 py-8 sm:px-8">
        {/* ── HEADER ── */}
        <motion.header
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex items-center justify-between pb-4"
          style={{ borderBottom: "1px solid rgba(255,0,127,0.15)" }}
        >
          <div className="flex items-center gap-2 font-mono text-xs tracking-widest">
            {/* HH Logo mark */}
            <div
              className="flex h-7 w-7 items-center justify-center rounded font-black text-xs"
              style={{
                background: "rgba(255,0,127,0.1)",
                border: "1px solid rgba(255,0,127,0.4)",
                color: "#ff007f",
                textShadow: "0 0 8px rgba(255,0,127,0.8)",
              }}
            >
              HH
            </div>
            <span className="font-bold" style={{ color: "#00f0ff", textShadow: "0 0 8px rgba(0,240,255,0.5)" }}>
              HH-GOA-2026
            </span>
          </div>
          <div className="flex items-center gap-4 font-mono text-xs" style={{ color: "rgba(232,232,255,0.5)" }}>
            <span>15.4909° N · 73.8278° E</span>
            <span className="hidden sm:inline" style={{ color: "#f4c430", textShadow: "0 0 8px rgba(244,196,48,0.4)" }}>
              #FrameInGoa
            </span>
          </div>
        </motion.header>

        {/* ── HERO CONTENT ── */}
        <div className="flex flex-1 flex-col items-center justify-center py-12 text-center">
          {/* Status pill */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="mb-8 inline-flex items-center gap-2.5 rounded-full px-5 py-2 font-mono text-xs backdrop-blur-md"
            style={{
              background: "rgba(7,1,14,0.9)",
              border: "1px solid rgba(57,255,20,0.4)",
              color: "#39ff14",
              boxShadow: "0 0 16px rgba(57,255,20,0.15)",
            }}
          >
            <span
              className="inline-block h-2 w-2 rounded-full pulse-neon"
              style={{ background: "#39ff14", boxShadow: "0 0 8px #39ff14" }}
            />
            <span className="tracking-widest">SYSTEM ONLINE</span>
            <span style={{ color: "rgba(57,255,20,0.3)" }}>•</span>
            <span style={{ color: "rgba(232,232,255,0.5)" }}>GOA · OCT 2026</span>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-display font-black leading-none tracking-tight"
            style={{ fontSize: "clamp(3.5rem, 12vw, 9rem)" }}
          >
            <span
              className="block pulse-neon"
              style={{ color: "#ff007f", textShadow: "0 0 40px rgba(255,0,127,0.6), 0 0 80px rgba(255,0,127,0.2)" }}
            >
              GOA
            </span>
            <span
              className="block pulse-cyan"
              style={{ color: "#00f0ff", textShadow: "0 0 40px rgba(0,240,255,0.6), 0 0 80px rgba(0,240,255,0.2)" }}
            >
              2026
            </span>
          </motion.h1>

          {/* Hacker House text */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="mt-3 font-mono text-sm font-bold tracking-[0.4em]"
            style={{ color: "rgba(232,232,255,0.5)" }}
          >
            {">"} HACKER HOUSE GOA {"<"}
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="mt-6 font-display text-xl font-black tracking-widest sm:text-2xl"
            style={{ color: "#ffffff" }}
          >
            BUILD
            <span style={{ color: "#ff007f", textShadow: "0 0 12px rgba(255,0,127,0.6)" }}> // SHIP</span>
            <span style={{ color: "#00f0ff", textShadow: "0 0 12px rgba(0,240,255,0.6)" }}> // HACK</span>
            <span style={{ color: "#f4c430" }}> // REPEAT{cursor}</span>
          </motion.p>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55 }}
            className="mt-4 max-w-xl font-mono text-sm leading-relaxed"
            style={{ color: "rgba(232,232,255,0.55)" }}
          >
            Create your builder identity. Turn your photo into an official<br />
            <span style={{ color: "#ff007f" }}>HH Goa 2026</span> branded graphic in seconds — no signup needed.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.65 }}
            className="mt-10 flex flex-col items-center gap-4"
          >
            <Link
              href="/builder"
              className="shimmer-effect group relative inline-flex h-16 min-w-[300px] items-center justify-center gap-3 rounded-xl font-mono text-sm font-black uppercase tracking-[0.2em] transition-all active:scale-[0.98]"
              style={{
                background: "linear-gradient(135deg, #ff007f 0%, #cc0066 100%)",
                border: "1px solid rgba(255,0,127,0.5)",
                color: "#ffffff",
                boxShadow: "0 0 30px rgba(255,0,127,0.5), 0 8px 24px rgba(0,0,0,0.4)",
              }}
            >
              <span style={{ fontSize: "1.2rem" }}>⬡</span>
              {">"} CREATE YOUR ID CARD
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>

            <div className="flex items-center gap-3 font-mono text-sm" style={{ color: "#f4c430" }}>
              <span style={{ textShadow: "0 0 8px rgba(244,196,48,0.5)" }}>#FrameInGoa</span>
              <span style={{ color: "rgba(232,232,255,0.2)" }}>•</span>
              <span style={{ color: "rgba(232,232,255,0.4)" }}>Instant PNG Export</span>
              <span style={{ color: "rgba(232,232,255,0.2)" }}>•</span>
              <span style={{ color: "rgba(232,232,255,0.4)" }}>Free</span>
            </div>
          </motion.div>

          {/* Format Cards */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.75 }}
            className="mt-14 grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2"
          >
            {[
              {
                href: "/builder?format=pfp",
                tag: "FORMAT A",
                tagColor: "#ff007f",
                size: "1080 × 1080",
                title: "PFP Frame",
                desc: "Optimized frame for your X profile picture. Keep your face front and center.",
                cta: "Try PFP Mode",
                icon: "◈",
              },
              {
                href: "/builder?format=id-card",
                tag: "FORMAT B",
                tagColor: "#39ff14",
                size: "1080 × 1350",
                title: "Builder ID Card",
                desc: "Official event identity card with name, role, title badge, QR code & barcode.",
                cta: "Try Builder ID",
                icon: "▣",
              },
            ].map(({ href, tag, tagColor, size, title, desc, cta, icon }) => (
              <Link
                key={href}
                href={href}
                className="group relative overflow-hidden rounded-xl p-5 text-left transition-all duration-200 hud-corner"
                style={{
                  background: "rgba(7,1,14,0.85)",
                  border: "1px solid rgba(255,0,127,0.15)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.border = "1px solid rgba(255,0,127,0.4)";
                  e.currentTarget.style.boxShadow = "0 0 20px rgba(255,0,127,0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.border = "1px solid rgba(255,0,127,0.15)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="rounded px-2 py-0.5 font-mono text-[10px] font-black tracking-widest"
                    style={{ background: `${tagColor}15`, color: tagColor, border: `1px solid ${tagColor}40` }}
                  >
                    {tag}
                  </span>
                  <span className="font-mono text-[10px]" style={{ color: "rgba(232,232,255,0.3)" }}>{size}</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-black" style={{ color: "#ffffff" }}>
                  {icon} {title}
                </h3>
                <p className="mt-1 font-mono text-xs leading-relaxed" style={{ color: "rgba(232,232,255,0.5)" }}>
                  {desc}
                </p>
                <div
                  className="mt-4 flex items-center gap-1.5 font-mono text-xs font-bold transition-transform group-hover:translate-x-1"
                  style={{ color: tagColor }}
                >
                  <span>{cta}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            ))}
          </motion.div>
        </div>

        {/* ── FOOTER ── */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.9 }}
          className="flex flex-col gap-3 pt-6 sm:flex-row sm:items-center sm:justify-between font-mono text-[11px]"
          style={{ borderTop: "1px solid rgba(255,0,127,0.1)", color: "rgba(232,232,255,0.35)" }}
        >
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4" style={{ color: "#39ff14" }} />
            <span>NO SIGNUP · NO LOGIN · 100% PRIVATE</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Zap className="h-3.5 w-3.5" style={{ color: "#f4c430" }} />
              FAST CANVAS ENGINE
            </span>
            <span style={{ color: "rgba(0,240,255,0.4)" }}>BUILD / SHIP / HACK / REPEAT_</span>
          </div>
        </motion.footer>
      </div>
    </section>
  );
}
