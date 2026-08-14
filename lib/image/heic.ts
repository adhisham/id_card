import { ACCEPTED_EXTENSIONS, ACCEPTED_IMAGE_TYPES, MAX_FILE_SIZE } from "@/lib/constants";

const HEIC_EXTENSIONS = [".heic", ".heif"];

function getExtension(filename: string): string {
  const dot = filename.lastIndexOf(".");
  return dot >= 0 ? filename.slice(dot).toLowerCase() : "";
}

export function isHeicFile(file: File): boolean {
  const ext = getExtension(file.name);
  return (
    HEIC_EXTENSIONS.includes(ext) ||
    file.type === "image/heic" ||
    file.type === "image/heif" ||
    file.type === "image/heic-sequence" ||
    file.type === "image/heif-sequence"
  );
}

export function validateImageFile(file: File): string | null {
  if (!file) return "No file selected.";
  if (file.size > MAX_FILE_SIZE) {
    return "File is too large. Maximum size is 15 MB.";
  }
  if (file.size === 0) return "File appears to be empty.";

  const ext = getExtension(file.name);
  const typeOk =
    ACCEPTED_IMAGE_TYPES.includes(file.type) ||
    ACCEPTED_EXTENSIONS.includes(ext) ||
    file.type.startsWith("image/");

  if (!typeOk) {
    return "Unsupported format. Use JPG, PNG, WEBP, or HEIC.";
  }

  return null;
}

export async function convertHeicToJpeg(file: File): Promise<File> {
  try {
    const heic2anyModule = await import("heic2any");
    const heic2any = heic2anyModule.default || heic2anyModule;

    const result = await heic2any({
      blob: file,
      toType: "image/jpeg",
      quality: 0.92,
    });

    const blob = Array.isArray(result) ? result[0] : result;
    const baseName = file.name.replace(/\.(heic|heif)$/i, "") || "photo";

    return new File([blob as Blob], `${baseName}.jpg`, {
      type: "image/jpeg",
      lastModified: Date.now(),
    });
  } catch (error) {
    console.error("HEIC conversion error:", error);
    throw new Error(
      "Could not convert HEIC photo automatically. Please convert to JPG/PNG in your photos app or try another image."
    );
  }
}

export async function processUploadedFile(file: File): Promise<File> {
  const validationError = validateImageFile(file);
  if (validationError) throw new Error(validationError);

  if (isHeicFile(file)) {
    return await convertHeicToJpeg(file);
  }

  return file;
}

