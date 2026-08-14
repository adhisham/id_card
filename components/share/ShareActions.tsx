"use client";

import { Download, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getDownloadFilename, type FormatMode } from "@/lib/constants";
import { buildXShareUrl, triggerDownload } from "@/lib/sharing/client";

interface ShareActionsProps {
  shareId: string;
  imageUrl: string;
  name: string;
  format: FormatMode;
  className?: string;
}

export function ShareActions({
  shareId,
  imageUrl,
  name,
  format,
  className,
}: ShareActionsProps) {
  const handleDownload = async () => {
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      triggerDownload(blob, getDownloadFilename(name || "Builder", format));
    } catch {
      window.open(imageUrl, "_blank");
    }
  };

  const handleShareX = () => {
    const url = buildXShareUrl(shareId);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className={cn("flex flex-col gap-3 sm:flex-row", className)}>
      <Button type="button" size="lg" className="flex-1" onClick={handleDownload}>
        <Download className="h-4 w-4" aria-hidden="true" />
        Download Image
      </Button>
      <Button type="button" variant="secondary" size="lg" className="flex-1" onClick={handleShareX}>
        <Share2 className="h-4 w-4" aria-hidden="true" />
        Share to X
      </Button>
    </div>
  );
}
