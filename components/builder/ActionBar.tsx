"use client";

import { useState } from "react";
import { Download, Share2, Copy, Check, Loader2, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface ActionBarProps {
  onDownload: () => Promise<void>;
  onShare: () => Promise<string | null>;
  onCopyImage?: () => Promise<void>;
  disabled?: boolean;
  className?: string;
}

export function ActionBar({ onDownload, onShare, onCopyImage, disabled, className }: ActionBarProps) {
  const [downloading, setDownloading] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [copying, setCopying] = useState(false);
  const [copied, setCopied] = useState(false);
  const [shareSuccess, setShareSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDownload = async () => {
    setError(null);
    setDownloading(true);
    try { await onDownload(); }
    catch (err) { setError(err instanceof Error ? err.message : "Download failed."); }
    finally { setDownloading(false); }
  };

  const handleCopy = async () => {
    if (!onCopyImage) return;
    setError(null);
    setCopying(true);
    setCopied(false);
    try {
      await onCopyImage();
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Copy failed.");
    } finally {
      setCopying(false);
    }
  };

  const handleShare = async () => {
    setError(null);
    setSharing(true);
    setShareSuccess(false);
    try {
      const url = await onShare();
      if (url) {
        setShareSuccess(true);
        window.open(url, "_blank", "noopener,noreferrer");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Share failed.");
    } finally {
      setSharing(false);
    }
  };

  return (
    <div className={cn("space-y-3", className)}>
      <div className="flex flex-col gap-2 sm:flex-row">
        {/* Download — Primary CTA */}
        <button
          type="button"
          disabled={disabled || downloading}
          onClick={handleDownload}
          aria-label="Download image"
          className="flex flex-1 items-center justify-center gap-2.5 rounded-xl py-3.5 font-mono text-xs font-black tracking-widest transition-all shimmer-effect"
          style={{
            background: disabled
              ? "rgba(255,0,127,0.05)"
              : "linear-gradient(135deg, #ff007f 0%, #cc0066 100%)",
            border: "1px solid rgba(255,0,127,0.5)",
            color: disabled ? "rgba(255,0,127,0.3)" : "#ffffff",
            boxShadow: disabled ? "none" : "0 0 20px rgba(255,0,127,0.4), 0 4px 15px rgba(0,0,0,0.4)",
            cursor: disabled ? "not-allowed" : "pointer",
          }}
        >
          {downloading
            ? <Loader2 className="h-4 w-4 animate-spin" />
            : <Download className="h-4 w-4" />}
          DOWNLOAD PNG
        </button>

        {/* Copy Image */}
        {onCopyImage && (
          <button
            type="button"
            disabled={disabled || copying}
            onClick={handleCopy}
            aria-label="Copy image to clipboard"
            className="flex flex-1 items-center justify-center gap-2 rounded-xl py-3.5 font-mono text-xs font-bold tracking-widest transition-all"
            style={{
              background: "rgba(0,240,255,0.08)",
              border: `1px solid ${copied ? "rgba(57,255,20,0.6)" : "rgba(0,240,255,0.3)"}`,
              color: copied ? "#39ff14" : "rgba(0,240,255,0.8)",
              boxShadow: copied ? "0 0 12px rgba(57,255,20,0.2)" : "0 0 8px rgba(0,240,255,0.1)",
              cursor: disabled ? "not-allowed" : "pointer",
            }}
          >
            {copying
              ? <Loader2 className="h-4 w-4 animate-spin" />
              : copied
              ? <Check className="h-4 w-4" />
              : <Copy className="h-4 w-4" />}
            {copied ? "COPIED!" : "COPY IMG"}
          </button>
        )}

        {/* Share to X */}
        <button
          type="button"
          disabled={disabled || sharing}
          onClick={handleShare}
          aria-label="Share to X"
          className="flex flex-1 items-center justify-center gap-2 rounded-xl py-3.5 font-mono text-xs font-bold tracking-widest transition-all"
          style={{
            background: "rgba(0,0,0,0.6)",
            border: `1px solid ${shareSuccess ? "rgba(57,255,20,0.5)" : "rgba(255,255,255,0.12)"}`,
            color: shareSuccess ? "#39ff14" : "rgba(232,232,255,0.6)",
            cursor: disabled ? "not-allowed" : "pointer",
          }}
        >
          {sharing
            ? <Loader2 className="h-4 w-4 animate-spin" />
            : shareSuccess
            ? <CheckCircle2 className="h-4 w-4" />
            : <Share2 className="h-4 w-4" style={{ color: "#ff007f" }} />}
          SHARE · X
        </button>
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-lg px-3 py-2 font-mono text-xs"
          style={{
            border: "1px solid rgba(255,0,127,0.3)",
            background: "rgba(255,0,127,0.06)",
            color: "#ff8080",
          }}
        >
          {"⚠ "}{error}
        </p>
      )}
    </div>
  );
}
