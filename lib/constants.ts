export const BUILDER_TITLES = [
  "THE SHIPPER",
  "THE DEBUGGER",
  "THE NIGHT BUILDER",
  "THE IDEA ENGINE",
  "THE PRODUCT ALCHEMIST",
  "THE STACK WIZARD",
  "THE LAUNCHER",
  "THE PROTOTYPE MACHINE",
  "THE SYSTEM BREAKER",
  "THE CHAOS ENGINEER",
  "THE ZERO TO ONE",
  "THE SHIP OR DIE",
] as const;

export const MAX_FILE_SIZE = 15 * 1024 * 1024; // 15MB

export const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/heic",
  "image/heif",
  "image/heic-sequence",
  "image/heif-sequence",
];

export const ACCEPTED_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".heic", ".heif"];

export const PFP_SIZE = 1080;
export const ID_CARD_WIDTH = 1080;
export const ID_CARD_HEIGHT = 1350;

export const X_SHARE_TEXT = `Just built my HH Goa 2026 Builder ID 🚀

See you in Goa.

#FrameInGoa #HHGoa2026`;

export type FormatMode = "pfp" | "id-card";

export interface ShareMetadata {
  id: string;
  name: string;
  role: string;
  builderTitle: string;
  format: FormatMode;
  imageUrl: string;
  createdAt: string;
}

export function getRandomBuilderTitle(): string {
  return BUILDER_TITLES[Math.floor(Math.random() * BUILDER_TITLES.length)];
}

export function getDownloadFilename(name: string, format: FormatMode): string {
  const slug = name
    .trim()
    .replace(/[^a-zA-Z0-9\s]/g, "")
    .replace(/\s+/g, "")
    .slice(0, 32) || "Builder";
  const suffix = format === "pfp" ? "PFP" : "BuilderID";
  return `HHGOA2026-${slug}-${suffix}.png`;
}
