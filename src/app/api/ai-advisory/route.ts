import { NextRequest, NextResponse } from "next/server";
import { CROP_GUIDES, CropGuide } from "@/data/crops";
import { BIHAR_DISTRICTS } from "@/data/districts";
import { calculateCropStage } from "@/lib/cropEngine";

interface AdvisoryRequest {
  mode: "weekly_plan" | "stage_qa";
  crop: CropGuide["slug"];
  district: string;
  sowingDate: string;
  irrigationAccess?: "Assured Irrigation" | "Limited / 1-2 Irrigations" | "Rainfed";
  soilTestDone?: boolean;
  question?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as AdvisoryRequest;
    const cropSlug = body.crop in CROP_GUIDES ? body.crop : "wheat";
    const districtObj =
      BIHAR_DISTRICTS.find((d) => d.name === body.district) ?? BIHAR_DISTRICTS[0];

    const calc = calculateCropStage(cropSlug, body.sowingDate);
    const stage = calc.currentStage;

    const apiKey = process.env.GEMINI_API_KEY;
    const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

    // Deterministic fallback builder (used if API key missing or upstream fails)
    const buildFallback = (reason: string) => {
      if (body.mode === "stage_qa") {
        return {
          engine: "Verified Rule Engine (Deterministic Fallback)",
          fallbackReason: reason,
          answer: `For ${calc.crop.name} in ${districtObj.name} (${districtObj.zone}) at Day ${calc.das} (${stage.stage}): ${stage.summary} Key guidance: ${stage.tasks[0]} Irrigation rule: ${stage.irrigation} Safeguard: ${calc.crop.safeguardNote}`,
          citations: stage.sources.map(
            (s) => `${s.institution} — ${s.title} (${s.year}, ${s.section})`
          ),
        };
      }
      return {
        engine: "Verified Rule Engine (Deterministic Fallback)",
        fallbackReason: reason,
        top3Actions: stage.tasks.slice(0, 3),
        irrigationPriority: stage.irrigation,
        riskWatch: stage.warnings[0] ?? "Monitor crop moisture and field drainage.",
        safeguardReminder: body.soilTestDone
          ? `Apply nutrients strictly per your Soil Health Card and ${districtObj.kvkReference} rates.`
          : `No Soil Health Card selected: avoid arbitrary urea/DAP doses; verify rates with ${districtObj.kvkReference}.`,
        citations: stage.sources.map(
          (s) => `${s.institution} — ${s.title} (${s.year})`
        ),
      };
    };

    if (!apiKey || apiKey.includes("your_google_ai_studio")) {
      return NextResponse.json(buildFallback("GEMINI_API_KEY not configured"));
    }

    const systemInstruction = `You are Fasal Saathi's Grounded Agronomist for Bihar, India.
STRICT RULES:
1. Answer ONLY in concise, practical English.
2. You MUST rely strictly on the VERIFIED STAGE DATA and DISTRICT CONTEXT provided below.
3. NEVER invent exact chemical kg/acre or pesticide brand dosages not present in the verified data.
4. Always preserve Soil Health Card, variety, and sowing-window safeguards.
5. Reference the provided institutional source(s) and local KVK (${districtObj.kvkReference}) when caveats apply.`;

    const contextBlock = JSON.stringify({
      district: districtObj,
      crop: calc.crop.name,
      season: calc.crop.season,
      daysAfterSowing: calc.das,
      cycleStatus: calc.status,
      stageName: stage.stage,
      stageWindowDays: `${stage.startDay}-${stage.endDay} DAS`,
      verifiedTasks: stage.tasks,
      verifiedFertilizerGuidance: stage.fertilizer,
      verifiedIrrigation: stage.irrigation,
      verifiedDos: stage.dos,
      verifiedDonts: stage.donts,
      verifiedWarnings: stage.warnings,
      safeguardNote: calc.crop.safeguardNote,
      farmerFieldInputs: {
        irrigationAccess: body.irrigationAccess ?? "Assured Irrigation",
        hasSoilHealthCard: Boolean(body.soilTestDone),
      },
      sources: stage.sources,
    });

    const userPrompt =
      body.mode === "stage_qa"
        ? `VERIFIED DATA:\n${contextBlock}\n\nFARMER QUESTION: "${(body.question || "").slice(0, 400)}"\n\nRespond as JSON with keys: {"answer": string (max 110 words, direct and cited), "citations": string[]}.`
        : `VERIFIED DATA:\n${contextBlock}\n\nSynthesize this week's guidance tailored to the farmer's irrigation access and soil-test status. Respond as JSON with keys: {"top3Actions": [string, string, string], "irrigationPriority": string, "riskWatch": string, "safeguardReminder": string, "citations": string[]}.`;

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

    const aiRes = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemInstruction }] },
        contents: [{ role: "user", parts: [{ text: userPrompt }] }],
        generationConfig: {
          responseMimeType: "application/json",
        },
      }),
      signal: AbortSignal.timeout(9000),
    });

    if (!aiRes.ok) {
      return NextResponse.json(buildFallback(`Gemini HTTP ${aiRes.status}`));
    }

    const aiJson = await aiRes.json();
    const rawText = aiJson?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) {
      return NextResponse.json(buildFallback("Empty AI response"));
    }

    const parsed = JSON.parse(rawText);
    return NextResponse.json({
      engine: `Grounded Gemini AI (${model})`,
      ...parsed,
    });
  } catch (err) {
    return NextResponse.json(
      {
        engine: "Verified Rule Engine (Safe Recovery)",
        top3Actions: [
          "Review the verified stage checklist below.",
          "Inspect field soil moisture before irrigation or top-dressing.",
          "Consult your district KVK for exact soil-test nutrient doses.",
        ],
        irrigationPriority: "Follow the verified critical-stage irrigation rule.",
        riskWatch: "Verify local weather before spraying or watering.",
        safeguardReminder: "Always verify fertilizer doses with a Soil Health Card.",
        citations: ["ICAR / BAU Sabour / RPCAU Pusa Verified Stage Calendar"],
        errorNote: err instanceof Error ? err.message : "Unknown error",
      },
      { status: 200 }
    );
  }
}