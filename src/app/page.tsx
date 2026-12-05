import { Suspense } from "react";
import Link from "next/link";
import FasalSaathiApp from "@/components/FasalSaathiApp";
import { CROP_GUIDES } from "@/data/crops";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "Fasal Saathi",
        applicationCategory: "AgricultureApplication",
        operatingSystem: "Web",
        areaServed: "Bihar, India",
        description:
          "Verified crop-cycle companion combining deterministic agricultural university calendars with grounded AI guidance for Bihar farmers.",
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "When should I apply the first irrigation to Rabi wheat in Bihar?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Apply the critical first irrigation at the Crown Root Initiation (CRI) stage, 20 to 25 days after sowing (DAS).",
            },
          },
          {
            "@type": "Question",
            name: "Why does Fasal Saathi use verified data instead of pure AI generation?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Fertilizer and pesticide doses depend on soil test results, variety, and local agro-climatic conditions. Fasal Saathi anchors advice to ICAR, BAU Sabour, and RPCAU Pusa guidelines and uses AI strictly for grounded synthesis and Q&A.",
            },
          },
        ],
      },
    ],
  };

  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="mb-6">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Fasal Saathi &mdash; Know What Your Crop Needs, When It Needs It
        </h1>
        <p className="mt-2 max-w-3xl text-base text-slate-600">
          Select your Bihar district, crop, and sowing date to calculate your
          exact growth stage and receive three trustworthy, source-cited actions
          for this week&mdash;powered by ICAR, BAU Sabour, and RPCAU Pusa
          guidelines plus grounded Gemini AI.
        </p>
      </section>

      <Suspense
        fallback={
          <div className="h-80 animate-pulse rounded-2xl border border-emerald-100 bg-white p-5" />
        }
      >
        <FasalSaathiApp />
      </Suspense>

      {/* Crawl-friendly SSR Crop Directory for SEO */}
      <section aria-label="Bihar Crop Calendars" className="mt-10">
        <h2 className="text-xl font-bold text-slate-900">
          Explore Full Verified Bihar Crop Calendars
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {Object.values(CROP_GUIDES).map((c) => (
            <article
              key={c.slug}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
            >
              <h3 className="text-base font-bold text-slate-900">
                {c.name} ({c.season})
              </h3>
              <p className="mt-1 text-xs text-slate-600">
                Duration: ~{c.durationDays} days &middot; {c.stages.length}{" "}
                verified stages &middot; Varieties:{" "}
                {c.recommendedVarietiesBihar.slice(0, 3).join(", ")}
              </p>
              <Link
                href={`/crops/${c.slug}`}
                className="mt-3 inline-block text-xs font-semibold text-emerald-700 hover:underline"
              >
                Open {c.name} Stage Schedule &rarr;
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}