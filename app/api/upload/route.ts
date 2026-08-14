import { NextRequest, NextResponse } from "next/server";
import { generateShareId } from "@/lib/utils";
import { saveShareMetadata, uploadShareImage } from "@/lib/storage/share";
import type { FormatMode, ShareMetadata } from "@/lib/constants";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const image = formData.get("image") as Blob | null;
    const name = (formData.get("name") as string) || "Builder";
    const role = (formData.get("role") as string) || "";
    const builderTitle = (formData.get("builderTitle") as string) || "";
    const format = (formData.get("format") as FormatMode) || "pfp";

    if (!image || image.size === 0) {
      return NextResponse.json({ error: "No image provided." }, { status: 400 });
    }

    const id = generateShareId();
    const imageUrl = await uploadShareImage(id, image);

    const metadata: ShareMetadata = {
      id,
      name,
      role,
      builderTitle,
      format,
      imageUrl,
      createdAt: new Date().toISOString(),
    };

    await saveShareMetadata(id, metadata);

    const origin = request.nextUrl.origin;

    return NextResponse.json({
      id,
      imageUrl,
      shareUrl: `${origin}/share/${id}`,
    });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: "Failed to upload image. Please try again." },
      { status: 500 }
    );
  }
}

