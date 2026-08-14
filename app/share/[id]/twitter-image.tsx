import { ImageResponse } from "next/og";
import { getShareMetadata } from "@/lib/storage/share";

export const runtime = "nodejs";

export const alt = "HH Goa 2026 Builder ID";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

interface TwitterProps {
  params: Promise<{ id: string }>;
}

export default async function Image({ params }: TwitterProps) {
  const { id } = await params;
  const metadata = await getShareMetadata(id);

  if (metadata?.imageUrl) {
    try {
      if (metadata.imageUrl.startsWith("data:image/")) {
        const base64Data = metadata.imageUrl.split(",")[1];
        if (base64Data) {
          const buffer = Buffer.from(base64Data, "base64");
          return new Response(buffer, {
            headers: { "Content-Type": "image/png" },
          });
        }
      } else {
        const imageResponse = await fetch(metadata.imageUrl);
        if (imageResponse.ok) {
          const imageBuffer = await imageResponse.arrayBuffer();
          return new Response(imageBuffer, {
            headers: { "Content-Type": "image/png" },
          });
        }
      }
    } catch (err) {
      console.error("Twitter Image generation error:", err);
    }
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#041318",
          color: "#f5e6d3",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 52, fontWeight: 800 }}>HH GOA 2026</div>
        <div style={{ fontSize: 28, color: "#ff6b4a", marginTop: 16 }}>
          {metadata ? `${metadata.name || "BUILDER"}'S IDENTITY` : "BUILDER ID"}
        </div>
        <div style={{ fontSize: 18, color: "#f4c430", marginTop: 12 }}>
          #FRAMEINGOA
        </div>
      </div>
    ),
    { ...size }
  );
}

