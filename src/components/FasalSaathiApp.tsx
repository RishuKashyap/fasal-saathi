"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { BIHAR_DISTRICTS } from "@/data/districts";
import { CROP_GUIDES, CropGuide } from "@/data/crops";
import { calculateCropStage } from "@/lib/cropEngine";

interface WeeklyAiResponse {
  engine: string;
  top3Actions: string[];
  irrigationPriority: string;
  riskWatch: string;
  safeguardReminder: string;
  citations: string[];
}

interface MandiData {
  sourceStatus: string;
  isCached: boolean;
  note: string;
  records: {
    market: string;
    district: string;
    commodity: string;
    modalPrice: string;
    minPrice: string;
    maxPrice: string;
    arrivalDate: string;
  }[];
}

function getDefaultSowingDate(): string {
  const d = new Date();
  d.setDate(d.getDate() - 22); // Defaults to CRI stage (~22 DAS) for instant meaningful demo
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export default function FasalSaathiApp() {
  const searchParams = useSearchParams();
  const urlCrop = searchParams.get("crop");
  const urlDistrict = searchParams.get("district");

  const [district, setDistrict] = useState<string>(() =>
    urlDistrict && BIHAR_DISTRICTS.some((d) => d.name === urlDistrict)
      ? urlDistrict
      : "Patna"
  );
  const [crop, setCrop] = useState<CropGuide["slug"]>(() =>
    urlCrop && urlCrop in CROP_GUIDES
      ? (urlCrop as CropGuide["slug"])
      : "wheat"
  );
  const [sowingDate, setSowingDate] = useState<string>(getDefaultSowingDate);
  const [irrigationAccess, setIrrigationAccess] = useState<
    "Assured Irrigation" | "Limited / 1-2 Irrigations" | "Rainfed"
  >("Assured Irrigation");
  const [soilTestDone, setSoilTestDone] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<"guidance" | "mandi">("guidance");

  const [aiPlan, setAiPlan] = useState<WeeklyAiResponse | null>(null);
  const [loadedKey, setLoadedKey] = useState<string>("");

  const [question, setQuestion] = useState<string>("");
  const [qaResult, setQaResult] = useState<{
    engine: string;
    answer: string;
    citations: string[];
  } | null>(null);
  const [qaLoading, setQaLoading] = useState<boolean>(false);

  const [mandi, setMandi] = useState<MandiData | null>(null);

  const requestKey = `${crop}|${district}|${sowingDate}|${irrigationAccess}|${soilTestDone}`;
  const aiLoading = loadedKey !== requestKey;

  const calc = useMemo(
    () => calculateCropStage(crop, sowingDate),
    [crop, sowingDate]
  );

  const districtInfo = useMemo(
    () => BIHAR_DISTRICTS.find((d) => d.name === district) ?? BIHAR_DISTRICTS[0],
    [district]
  );

  async function handleAskQuestion(e: React.FormEvent) {
    e.preventDefault();
    if (!question.trim()) return;
    setQaLoading(true);
    try {
      const res = await fetch("/api/ai-advisory", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "stage_qa",
          crop,
          district,
          sowingDate,
          irrigationAccess,
          soilTestDone,
          question,
        }),
      });
      const data = await res.json();
      setQaResult(data);
    } finally {
      setQaLoading(false);
    }
  }

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/ai-advisory", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        mode: "weekly_plan",
        crop,
        district,
        sowingDate,
        irrigationAccess,
        soilTestDone,
      }),
    })
      .then((res) => res.json())
      .then((data: WeeklyAiResponse) => {
        setAiPlan(data);
        setLoadedKey(requestKey);
      })
      .catch((err: unknown) => {
        if (err instanceof Error && err.name === "AbortError") return;
        setLoadedKey(requestKey);
      });

    return () => controller.abort();
  }, [requestKey, crop, district, sowingDate, irrigationAccess, soilTestDone]);

  useEffect(() => {
    if (activeTab !== "mandi") return;
    const controller = new AbortController();
    fetch(`/api/mandi?crop=${crop}`, { signal: controller.signal })
      .then((r) => r.json())
      .then(setMandi)
      .catch(() => null);
    return () => controller.abort();
  }, [activeTab, crop]);

  const actions = Array.isArray(aiPlan?.top3Actions) ? aiPlan.top3Actions : [];

  return (
    <div className="space-y-6">
      {/* Input Controls */}
      <section
        aria-label="Crop and Location Configuration"
        className="rounded-2xl border border-emerald-200 bg-white p-5 shadow-sm"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label
              htmlFor="district"
              className="block text-xs font-semibold uppercase tracking-wide text-slate-600"
            >
              Bihar District
            </label>
            <select
              id="district"
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-emerald-600 focus:outline-none"
            >
              {BIHAR_DISTRICTS.map((d) => (
                <option key={d.name} value={d.name}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="crop"
              className="block text-xs font-semibold uppercase tracking-wide text-slate-600"
            >
              Crop
            </label>
            <select
              id="crop"
              value={crop}
              onChange={(e) => setCrop(e.target.value as CropGuide["slug"])}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-emerald-600 focus:outline-none"
            >
              {Object.values(CROP_GUIDES).map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name} ({c.season})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="sowing-date"
              className="block text-xs font-semibold uppercase tracking-wide text-slate-600"
            >
              Sowing / Transplanting Date
            </label>
            <input
              id="sowing-date"
              type="date"
              value={sowingDate}
              onChange={(e) => setSowingDate(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-emerald-600 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="irrigation-access"
              className="block text-xs font-semibold uppercase tracking-wide text-slate-600"
            >
              Irrigation Condition
            </label>
            <select
              id="irrigation-access"
              value={irrigationAccess}
              onChange={(e) =>
                setIrrigationAccess(e.target.value as typeof irrigationAccess)
              }
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-emerald-600 focus:outline-none"
            >
              <option value="Assured Irrigation">Assured Irrigation</option>
              <option value="Limited / 1-2 Irrigations">
                Limited / 1&ndash;2 Irrigations
              </option>
              <option value="Rainfed">Rainfed</option>
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 text-xs text-slate-600">
          <p>
            <strong>Agro-Climatic Zone:</strong> {districtInfo.zone} &middot;{" "}
            <span>{districtInfo.soilNote}</span>
          </p>
          <label className="inline-flex cursor-pointer items-center gap-2 font-medium text-slate-800">
            <input
              type="checkbox"
              checked={soilTestDone}
              onChange={(e) => setSoilTestDone(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-emerald-700"
            />
            I have a Soil Health Card
          </label>
        </div>
      </section>

      {/* Stage Banner + Progress Bar */}
      <section
        aria-label="Current Crop Stage"
        className="rounded-2xl bg-emerald-900 p-6 text-white shadow-sm"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-block rounded-full bg-emerald-700/80 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-100">
              {calc.status === "pre-sowing"
                ? "Pre-Sowing Window"
                : calc.status === "post-harvest"
                  ? "Cycle Completed"
                  : `Day ${calc.das} After Sowing (DAS)`}
            </span>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
              {calc.crop.name}: {calc.currentStage.stage}
            </h2>
            <p className="mt-1 text-sm text-emerald-100">
              {calc.currentStage.summary} (Stage Window: Day{" "}
              {calc.currentStage.startDay}&ndash;{calc.currentStage.endDay})
            </p>
          </div>
          <div className="text-right">
            <div className="text-xs uppercase tracking-wide text-emerald-200">
              Cycle Progress
            </div>
            <div className="text-2xl font-bold">{calc.progressPercent}%</div>
            <div className="text-xs text-emerald-200">
              {calc.daysRemainingInCycle} days remaining
            </div>
          </div>
        </div>

        <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-emerald-950">
          <div
            className="h-full rounded-full bg-amber-400 transition-all duration-300"
            style={{ width: `${calc.progressPercent}%` }}
          />
        </div>
      </section>

      {/* Primary vs Secondary View Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200">
        <button
          type="button"
          onClick={() => setActiveTab("guidance")}
          className={`border-b-2 px-4 py-2.5 text-sm font-semibold transition ${
            activeTab === "guidance"
              ? "border-emerald-700 text-emerald-800"
              : "border-transparent text-slate-600 hover:text-slate-900"
          }`}
        >
          This Week&apos;s Verified Guidance &amp; AI Assistant
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("mandi")}
          className={`border-b-2 px-4 py-2.5 text-sm font-semibold transition ${
            activeTab === "mandi"
              ? "border-emerald-700 text-emerald-800"
              : "border-transparent text-slate-600 hover:text-slate-900"
          }`}
        >
          Bihar Mandi Prices (Secondary)
        </button>
      </div>

      {activeTab === "guidance" ? (
        <div className="space-y-6">
          {/* Grounded AI Weekly Top-3 Card */}
          <article className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-lg font-bold text-slate-900">
                Top 3 Trustworthy Actions for This Week
              </h3>
              <span className="rounded-full bg-amber-200/80 px-2.5 py-0.5 text-xs font-semibold text-amber-950">
                {aiLoading
                  ? "Synthesizing..."
                  : (aiPlan?.engine ?? "Grounded AI")}
              </span>
            </div>

            {aiPlan && (
              <div className="mt-3 space-y-3">
                <ol className="space-y-2">
                  {actions.map((act, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 rounded-xl bg-white p-3 text-sm text-slate-800 shadow-xs"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-700 text-xs font-bold text-white">
                        {idx + 1}
                      </span>
                      <span>{act}</span>
                    </li>
                  ))}
                </ol>
                <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
                  <div className="rounded-lg bg-white p-3 text-slate-700">
                    <strong className="text-slate-900">
                      Irrigation Priority:
                    </strong>{" "}
                    {aiPlan.irrigationPriority}
                  </div>
                  <div className="rounded-lg bg-white p-3 text-slate-700">
                    <strong className="text-red-800">Risk Watch:</strong>{" "}
                    {aiPlan.riskWatch}
                  </div>
                </div>
                <p className="text-xs font-medium text-amber-950">
                  Safeguard: {aiPlan.safeguardReminder}
                </p>

                <details className="rounded-lg border border-amber-200/80 bg-white/80 px-3 py-2 text-xs text-slate-700">
                  <summary className="cursor-pointer font-semibold text-slate-800">
                    Grounding &amp; Guardrails Audit Trail
                  </summary>
                  <div className="mt-2 space-y-1 text-slate-600">
                    <div>
                      <strong>Deterministic Stage ID:</strong>{" "}
                      <code>{calc.currentStage.id}</code> (Day {calc.das} DAS /{" "}
                      {calc.status})
                    </div>
                    <div>
                      <strong>Agro-Climatic Context:</strong>{" "}
                      {districtInfo.name} &mdash; {districtInfo.zone} (
                      {districtInfo.kvkReference})
                    </div>
                    <div>
                      <strong>AI Guardrail:</strong> Strict JSON grounding; zero
                      invented chemical dosages; citations locked to verified
                      ICAR/BAU/RPCAU records.
                    </div>
                  </div>
                </details>
              </div>
            )}
          </article>

          {/* Verified Agronomic Grid */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <article className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="text-base font-bold text-slate-900">
                Verified Fertilizer &amp; Irrigation Rules
              </h3>
              <p className="mt-2 text-sm text-slate-700">
                <strong>Irrigation:</strong> {calc.currentStage.irrigation}
              </p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-700">
                {calc.currentStage.fertilizer.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
              <p className="mt-3 rounded-lg bg-slate-50 p-2.5 text-xs text-slate-600">
                <strong>Safeguard:</strong> {calc.crop.safeguardNote}
              </p>
            </article>

            <article className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="text-base font-bold text-slate-900">
                Stage Do&apos;s, Don&apos;ts &amp; Warnings
              </h3>
              <div className="mt-2 space-y-3 text-sm">
                <div>
                  <div className="font-semibold text-emerald-800">
                    Do&apos;s
                  </div>
                  <ul className="mt-1 list-disc space-y-1 pl-5 text-slate-700">
                    {calc.currentStage.dos.map((d, i) => (
                      <li key={i}>{d}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <div className="font-semibold text-rose-700">Don&apos;ts</div>
                  <ul className="mt-1 list-disc space-y-1 pl-5 text-slate-700">
                    {calc.currentStage.donts.map((d, i) => (
                      <li key={i}>{d}</li>
                    ))}
                  </ul>
                </div>
                {calc.currentStage.warnings.length > 0 && (
                  <div className="rounded-lg border border-rose-200 bg-rose-50 p-2.5 text-xs text-rose-900">
                    <strong>Warning:</strong>{" "}
                    {calc.currentStage.warnings.join(" ")}
                  </div>
                )}
              </div>
            </article>
          </div>

          {/* Citation-Locked AI Q&A */}
          <article className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="text-base font-bold text-slate-900">
              Ask Fasal Saathi About This Stage (Citation-Locked AI)
            </h3>
            <p className="mt-1 text-xs text-slate-600">
              Answers are strictly bounded to verified {calc.crop.name}{" "}
              guidelines for {districtInfo.name} ({districtInfo.zone}).
            </p>
            <form
              onSubmit={handleAskQuestion}
              className="mt-3 flex flex-col gap-2 sm:flex-row"
            >
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder={`e.g., What happens if I miss irrigation during ${calc.currentStage.stage}?`}
                className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
              />
              <button
                type="submit"
                disabled={qaLoading}
                className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800 disabled:opacity-60"
              >
                {qaLoading ? "Checking..." : "Ask Grounded AI"}
              </button>
            </form>

            {qaResult && (
              <div className="mt-4 rounded-xl bg-slate-50 p-4 text-sm text-slate-800">
                <div className="mb-1 text-xs font-semibold text-emerald-800">
                  {qaResult.engine}
                </div>
                <p>{qaResult.answer}</p>
                {qaResult.citations?.length > 0 && (
                  <div className="mt-2 text-xs text-slate-600">
                    <strong>Sources:</strong> {qaResult.citations.join(" | ")}
                  </div>
                )}
              </div>
            )}
          </article>

          {/* Traceable Source References */}
          <article className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-bold text-slate-900">
                Traceable Source Documents
              </h3>
              <Link
                href={`/crops/${calc.crop.slug}`}
                className="text-xs font-semibold text-emerald-700 hover:underline"
              >
                View Full {calc.crop.name} Calendar &rarr;
              </Link>
            </div>
            <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
              {calc.currentStage.sources.map((src, idx) => (
                <li key={idx}>
                  <strong>{src.institution}</strong> &mdash;{" "}
                  <em>{src.title}</em> ({src.year}), Section: {src.section}
                </li>
              ))}
              <li className="text-xs text-slate-500">
                Local Extension Support: {districtInfo.kvkReference} &middot;
                Recommended Bihar Varieties:{" "}
                {calc.crop.recommendedVarietiesBihar.join(", ")}
              </li>
            </ul>
          </article>
        </div>
      ) : (
        /* Resilient Mandi Price Tab */
        <section
          aria-label="Bihar Mandi Prices"
          className="rounded-2xl border border-slate-200 bg-white p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-lg font-bold text-slate-900">
              Bihar Market Prices: {calc.crop.name}
            </h3>
            {mandi && (
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  mandi.isCached
                    ? "bg-amber-100 text-amber-900"
                    : "bg-emerald-100 text-emerald-900"
                }`}
              >
                {mandi.sourceStatus}
              </span>
            )}
          </div>
          {mandi ? (
            <>
              <p className="mt-2 text-xs text-slate-600">{mandi.note}</p>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-200 text-xs uppercase text-slate-500">
                    <tr>
                      <th className="py-2 pr-4">Market</th>
                      <th className="py-2 pr-4">District</th>
                      <th className="py-2 pr-4">Modal (INR/Qtl)</th>
                      <th className="py-2 pr-4">Range</th>
                      <th className="py-2">Reported Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-800">
                    {mandi.records.map((r, i) => (
                      <tr key={i}>
                        <td className="py-2.5 pr-4 font-medium">{r.market}</td>
                        <td className="py-2.5 pr-4">{r.district}</td>
                        <td className="py-2.5 pr-4 font-semibold text-emerald-800">
                          ₹{r.modalPrice}
                        </td>
                        <td className="py-2.5 pr-4">
                          ₹{r.minPrice} &ndash; ₹{r.maxPrice}
                        </td>
                        <td className="py-2.5 text-xs text-slate-600">
                          {r.arrivalDate}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <p className="mt-3 text-sm text-slate-600">
              Loading market price snapshot...
            </p>
          )}
        </section>
      )}
    </div>
  );
}