import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://fasal-saathi.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Fasal Saathi — Verified Crop Cycle Assistant for Bihar Farmers",
    template: "%s | Fasal Saathi",
  },
  description:
    "Know what your crop needs, when it needs it. Source-cited Bihar crop stage calendar, irrigation & fertilizer guidance (ICAR, BAU Sabour, RPCAU Pusa), and grounded AI advisory for Wheat, Maize, and Paddy.",
  keywords: [
    "Fasal Saathi",
    "Bihar crop calendar",
    "Wheat CRI irrigation Bihar",
    "Purnia maize cultivation schedule",
    "BAU Sabour package of practices",
    "RPCAU Pusa crop advisory",
    "AI crop cycle assistant India",
  ],
  openGraph: {
    title: "Fasal Saathi — Your Crop Cycle Assistant for Bihar",
    description:
      "Three trustworthy, source-cited actions for this week across Bihar's Wheat, Maize, and Paddy cycles.",
    url: siteUrl,
    siteName: "Fasal Saathi",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fasal Saathi — Bihar Crop Cycle Assistant",
    description:
      "Deterministic crop-stage guidance + grounded Gemini AI for Bihar farmers.",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        <header className="border-b border-emerald-100 bg-white">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-3.5">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-700 text-sm font-bold text-white">
                FS
              </span>
              <span className="text-lg font-bold tracking-tight text-emerald-950">
                Fasal Saathi
              </span>
            </Link>
            <nav aria-label="Crop Reference Guides" className="flex gap-4 text-sm font-medium text-slate-700">
              <Link href="/crops/wheat" className="hover:text-emerald-700">Wheat Guide</Link>
              <Link href="/crops/maize" className="hover:text-emerald-700">Maize Guide</Link>
              <Link href="/crops/paddy" className="hover:text-emerald-700">Paddy Guide</Link>
            </nav>
          </div>
        </header>
        {children}
        <footer className="mt-12 border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
          Fasal Saathi · Grounded in ICAR, BAU Sabour &amp; RPCAU Pusa guidance · Always verify local nutrient doses via Soil Health Card &amp; KVK.
        </footer>
      </body>
    </html>
  );
}