import { encodeXShareText } from "@/lib/utils";
import { X_SHARE_TEXT } from "@/lib/constants";

export function buildShareUrl(shareId: string, baseUrl?: string): string {
  const origin =
    baseUrl ||
    (typeof window !== "undefined" ? window.location.origin : "https://hh-goa-2026.vercel.app");
  return `${origin}/share/${shareId}`;
}

export function buildXShareUrl(shareId: string, baseUrl?: string): string {
  const shareUrl = buildShareUrl(shareId, baseUrl);
  return encodeXShareText(X_SHARE_TEXT, shareUrl);
}

export function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.style.display = "none";
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
