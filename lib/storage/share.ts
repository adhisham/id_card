import { head } from "@vercel/blob";
import type { ShareMetadata } from "@/lib/constants";

const META_PREFIX = "shares";

// In-memory fallback for local dev when BLOB_READ_WRITE_TOKEN is absent
const globalStore = globalThis as unknown as { __shareStore?: Map<string, ShareMetadata> };
if (!globalStore.__shareStore) {
  globalStore.__shareStore = new Map<string, ShareMetadata>();
}

export function getShareMetaPath(id: string): string {
  return `${META_PREFIX}/${id}/meta.json`;
}

export async function getShareMetadata(id: string): Promise<ShareMetadata | null> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return globalStore.__shareStore?.get(id) || null;
  }
  try {
    const pathname = getShareMetaPath(id);
    const blobInfo = await head(pathname);
    const response = await fetch(blobInfo.url, { next: { revalidate: 3600 } });

    if (!response.ok) return globalStore.__shareStore?.get(id) || null;

    const data = (await response.json()) as ShareMetadata;
    return data;
  } catch {
    return globalStore.__shareStore?.get(id) || null;
  }
}

export async function saveShareMetadata(
  id: string,
  metadata: ShareMetadata
): Promise<void> {
  globalStore.__shareStore?.set(id, metadata);

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return;
  }

  const { put } = await import("@vercel/blob");
  await put(getShareMetaPath(id), JSON.stringify(metadata), {
    access: "public",
    contentType: "application/json",
    addRandomSuffix: false,
  });
}

export async function uploadShareImage(
  id: string,
  imageBlob: Blob
): Promise<string> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    const buffer = Buffer.from(await imageBlob.arrayBuffer());
    const base64 = buffer.toString("base64");
    return `data:image/png;base64,${base64}`;
  }

  const { put } = await import("@vercel/blob");
  const pathname = `${META_PREFIX}/${id}/image.png`;

  const result = await put(pathname, imageBlob, {
    access: "public",
    contentType: "image/png",
    addRandomSuffix: false,
  });

  return result.url;
}

