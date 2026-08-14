import type { Metadata } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "HH GOA 2026 — Builder ID",
    template: "%s | HH GOA 2026",
  },
  description:
    "Create your HH Goa 2026 builder identity. Upload your photo and generate a branded PFP frame or Builder ID card to share on X.",
  keywords: ["Hacker House", "Goa", "2026", "Builder ID", "FrameInGoa", "HHGoa2026"],
  openGraph: {
    title: "HH GOA 2026 — Builder ID",
    description: "Create your HH Goa 2026 builder identity. BUILD. SHIP. SHARE.",
    siteName: "HH GOA 2026",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "HH GOA 2026 — Builder ID",
    description: "Create your HH Goa 2026 builder identity. BUILD. SHIP. SHARE.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
