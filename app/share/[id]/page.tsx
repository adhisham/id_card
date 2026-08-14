import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getShareMetadata } from "@/lib/storage/share";
import { ShareActions } from "@/components/share/ShareActions";
import { Terminal } from "lucide-react";

interface SharePageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: SharePageProps): Promise<Metadata> {
  const { id } = await params;
  const metadata = await getShareMetadata(id);

  if (!metadata) {
    return { title: "Share Not Found" };
  }

  const title = `${metadata.name}'s HH Goa 2026 Builder ID`;
  const description = `Check out ${metadata.name}'s HH Goa 2026 ${metadata.format === "pfp" ? "PFP Frame" : "Builder ID"}. See you in Goa! #FrameInGoa`;

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://hh-goa-2026.vercel.app";
  const shareUrl = `${baseUrl}/share/${id}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: shareUrl,
      siteName: "HH GOA 2026",
      type: "website",
      images: [
        {
          url: metadata.imageUrl,
          width: metadata.format === "pfp" ? 1080 : 1080,
          height: metadata.format === "pfp" ? 1080 : 1350,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [metadata.imageUrl],
    },
  };
}

export default async function SharePage({ params }: SharePageProps) {
  const { id } = await params;
  const metadata = await getShareMetadata(id);

  if (!metadata) notFound();

  const formatLabel = metadata.format === "pfp" ? "PFP Frame" : "Builder ID";

  return (
    <div className="relative min-h-dvh bg-ocean-950">
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="relative mx-auto flex min-h-dvh max-w-lg flex-col px-4 py-8">
        <header className="mb-8 flex items-center justify-between">
          <Link
            href="/"
            className="font-display text-sm font-bold text-sand-100 hover:text-coral-500"
          >
            HH GOA 2026
          </Link>
          <div className="flex items-center gap-2 font-mono text-[10px] text-terminal">
            <Terminal className="h-3 w-3" aria-hidden="true" />
            SHARED
          </div>
        </header>

        <main className="flex flex-1 flex-col items-center">
          <p className="mb-2 font-mono text-xs uppercase tracking-widest text-coral-500">
            {formatLabel}
          </p>
          <h1 className="mb-6 text-center font-display text-xl font-bold text-sand-100">
            {metadata.name || "Builder"}&apos;s Identity
          </h1>

          <div className="w-full overflow-hidden rounded-xl border border-ocean-600 shadow-2xl shadow-black/40">
            <Image
              src={metadata.imageUrl}
              alt={`${metadata.name}'s HH Goa 2026 ${formatLabel}`}
              width={metadata.format === "pfp" ? 1080 : 1080}
              height={metadata.format === "pfp" ? 1080 : 1350}
              className="h-auto w-full"
              priority
              unoptimized
            />
          </div>

          {metadata.format === "id-card" && (
            <div className="mt-4 text-center">
              <p className="font-mono text-sm text-coral-500">{metadata.role}</p>
              <p className="font-mono text-xs text-gold">{metadata.builderTitle}</p>
            </div>
          )}

          <ShareActions
            shareId={id}
            imageUrl={metadata.imageUrl}
            name={metadata.name}
            format={metadata.format}
            className="mt-8 w-full"
          />

          <Link
            href="/builder"
            className="mt-6 font-mono text-xs text-sand-100/50 underline-offset-4 hover:text-coral-500 hover:underline"
          >
            Create yours →
          </Link>
        </main>

        <footer className="mt-8 border-t border-ocean-800 pt-6 text-center font-mono text-[10px] text-sand-100/40">
          #FrameInGoa · HHGoa2026 · GOA · INDIA
        </footer>
      </div>
    </div>
  );
}
