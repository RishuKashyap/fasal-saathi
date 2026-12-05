/*import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CROP_GUIDES, CropGuide } from "@/data/crops";

export function generateStaticParams() {
  return Object.keys(CROP_GUIDES).map((crop) => ({ crop }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ crop: string }>;
}): Promise<Metadata> {
  const { crop } = await params;
  const guide = CROP_GUIDES[crop as CropGuide["slug"]];
  if (!guide) return {};
  return {
    title: `${guide.name} Crop Stage Calendar & Fertilizer Guide for Bihar`,
    description: `Stage-by-stage ${guide.name} (${guide.season}) schedule for Bihar farmers: irrigation timings, nutrient safeguards, do's & don'ts, and ICAR/BAU/RPCAU sources.`,
    alternates: { canonical: `/crops/${guide.slug}` },
  };
}

export default async function CropDetailPage({
  params,
}: {
  params: Promise<{ crop: string }>;
}) {
  const { crop } = await params;
  const guide = CROP_GUIDES[crop as CropGuide["slug"]];
  if (!guide) notFound();

  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <Link href="/" className="text-sm font-semibold text-emerald-700 hover:underline">
        &larr; Back to Stage Calculator
      </Link>
      <h1 className="mt-3 text-3xl font-extrabold text-slate-900">
        {guide.name} ({guide.botanicalName}) — Bihar Stage Calendar
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        Season: <strong>{guide.season}</strong> · Typical Duration:{" "}
        <strong>{guide.durationDays} days</strong> · Recommended Bihar Varieties:{" "}
        {guide.recommendedVarietiesBihar.join(", ")}
      </p>
      <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950">
        <strong>Agronomic Safeguard:</strong> {guide.safeguardNote}
      </p>

      <div className="mt-6 space-y-4">
        {guide.stages.map((s) => (
          <article key={s.id} className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-slate-900">{s.stage}</h2>
              <span className="rounded-full bg-emerald-100 px-3 py-0.5 text-xs font-semibold text-emerald-900">
                Day {s.startDay}–{s.endDay}
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-600">{s.summary}</p>
            <p className="mt-2 text-sm text-slate-800">
              <strong>Irrigation:</strong> {s.irrigation}
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
              {s.tasks.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-slate-500">
              Sources:{" "}
              {s.sources
                .map((src) => `${src.institution} — ${src.title} (${src.year}, ${src.section})`)
                .join(" | ")}
            </p>
          </article>
        ))}
      </div>
    </main>
  );
}
  */








import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CROP_GUIDES, CropGuide } from "@/data/crops";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://fasal-saathi.vercel.app"
).replace(/\/$/, "");

export function generateStaticParams() {
  return Object.keys(CROP_GUIDES).map((crop) => ({ crop }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ crop: string }>;
}): Promise<Metadata> {
  const { crop } = await params;
  const guide = CROP_GUIDES[crop as CropGuide["slug"]];
  if (!guide) return { title: "Crop Guide Not Found" };

  const title = `${guide.name} Crop Stage Calendar & Fertilizer Guide for Bihar`;
  const description = `Stage-by-stage ${guide.name} (${guide.season}) schedule for Bihar farmers: irrigation timings, fertilizer safeguards, do's & don'ts, and ICAR/BAU Sabour/RPCAU Pusa sources.`;

  return {
    title,
    description,
    keywords: [
      `${guide.name} cultivation Bihar`,
      `${guide.name} stage calendar`,
      `${guide.name} irrigation schedule`,
      `${guide.name} fertilizer guide Bihar`,
      ...guide.recommendedVarietiesBihar,
      "BAU Sabour",
      "RPCAU Pusa",
      "ICAR Bihar",
    ],
    alternates: { canonical: `/crops/${guide.slug}` },
    openGraph: {
      title,
      description,
      url: `${siteUrl}/crops/${guide.slug}`,
      type: "article",
      locale: "en_IN",
    },
  };
}

export default async function CropDetailPage({
  params,
}: {
  params: Promise<{ crop: string }>;
}) {
  const { crop } = await params;
  const guide = CROP_GUIDES[crop as CropGuide["slug"]];
  if (!guide) notFound();

  const otherCrops = Object.values(CROP_GUIDES).filter(
    (c) => c.slug !== guide.slug
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: `${guide.name} Guide`,
            item: `${siteUrl}/crops/${guide.slug}`,
          },
        ],
      },
      {
        "@type": "TechArticle",
        headline: `${guide.name} (${guide.botanicalName}) Stage Calendar for Bihar`,
        description: `Verified ${guide.durationDays}-day crop cycle schedule for ${guide.name} in Bihar (${guide.season}).`,
        inLanguage: "en-IN",
        url: `${siteUrl}/crops/${guide.slug}`,
        about: {
          "@type": "Thing",
          name: `${guide.name} (${guide.botanicalName})`,
        },
        author: {
          "@type": "Organization",
          name: "Fasal Saathi",
        },
      },
    ],
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-2 text-xs font-medium text-slate-500"
      >
        <Link href="/" className="text-emerald-700 hover:underline">
          Stage Calculator
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-slate-700">{guide.name} Guide</span>
      </nav>

      {/* Hero Header */}
      <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            {guide.name} ({guide.botanicalName}) &mdash; Bihar Stage Calendar
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Season: <strong>{guide.season}</strong> &middot; Typical Duration:{" "}
            <strong>{guide.durationDays} days</strong> &middot; Recommended Bihar
            Varieties: {guide.recommendedVarietiesBihar.join(", ")}
          </p>
        </div>

        <Link
          href={`/?crop=${guide.slug}`}
          className="inline-flex shrink-0 items-center rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-emerald-800"
        >
          Check My {guide.name} Stage &rarr;
        </Link>
      </div>

      {/* Safeguard Note */}
      <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs leading-relaxed text-amber-950">
        <strong>Agronomic Safeguard:</strong> {guide.safeguardNote}
      </p>

      {/* Stage Quick Jump Pills */}
      <div className="mt-5 flex flex-wrap gap-2">
        {guide.stages.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 transition hover:border-emerald-400 hover:text-emerald-800"
          >
            {s.stage} (Day {s.startDay}&ndash;{s.endDay})
          </a>
        ))}
      </div>

      {/* Stage Cards */}
      <div className="mt-6 space-y-5">
        {guide.stages.map((s) => (
          <article
            key={s.id}
            id={s.id}
            className="scroll-mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-slate-900">{s.stage}</h2>
              <span className="rounded-full bg-emerald-100 px-3 py-0.5 text-xs font-semibold text-emerald-900">
                Day {s.startDay}&ndash;{s.endDay}
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-600">{s.summary}</p>

            <div className="mt-4 space-y-3 text-sm">
              <div className="rounded-lg bg-emerald-50/70 p-3 text-slate-800">
                <strong className="text-emerald-950">Irrigation:</strong>{" "}
                {s.irrigation}
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  Key Tasks
                </h3>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-slate-700">
                  {s.tasks.map((t, i) => (
                    <li key={i}>{t}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  Fertilizer &amp; Nutrient Safeguards
                </h3>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-slate-700">
                  {s.fertilizer.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
                <div className="rounded-lg border border-emerald-100 bg-emerald-50/40 p-3">
                  <div className="text-xs font-bold uppercase tracking-wide text-emerald-800">
                    Do&apos;s
                  </div>
                  <ul className="mt-1 list-disc space-y-1 pl-4 text-slate-700">
                    {s.dos.map((d, i) => (
                      <li key={i}>{d}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-lg border border-rose-100 bg-rose-50/40 p-3">
                  <div className="text-xs font-bold uppercase tracking-wide text-rose-700">
                    Don&apos;ts
                  </div>
                  <ul className="mt-1 list-disc space-y-1 pl-4 text-slate-700">
                    {s.donts.map((d, i) => (
                      <li key={i}>{d}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {s.warnings.length > 0 && (
                <div className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs text-rose-900">
                  <strong>Stage Warning:</strong> {s.warnings.join(" ")}
                </div>
              )}
            </div>

            <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
              <strong>Sources:</strong>{" "}
              {s.sources
                .map(
                  (src) =>
                    `${src.institution} — ${src.title} (${src.year}, ${src.section})`
                )
                .join(" | ")}
            </p>
          </article>
        ))}
      </div>

      {/* Cross-links for SEO & Navigation */}
      <section
        aria-label="Other Bihar Crop Schedules"
        className="mt-10 rounded-2xl border border-slate-200 bg-white p-5"
      >
        <h2 className="text-base font-bold text-slate-900">
          Explore Other Verified Bihar Crop Schedules
        </h2>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {otherCrops.map((other) => (
            <Link
              key={other.slug}
              href={`/crops/${other.slug}`}
              className="rounded-xl border border-slate-200 p-3.5 transition hover:border-emerald-400 hover:bg-emerald-50/40"
            >
              <div className="text-sm font-bold text-slate-900">
                {other.name} ({other.season})
              </div>
              <div className="mt-0.5 text-xs text-slate-600">
                ~{other.durationDays} days &middot; {other.stages.length} verified
                stages &rarr;
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}