import { CROP_GUIDES, CropGuide, CropStage } from "@/data/crops";

export interface StageCalculationResult {
  crop: CropGuide;
  das: number;
  status: "pre-sowing" | "active" | "post-harvest";
  progressPercent: number;
  currentStage: CropStage;
  nextStage: CropStage | null;
  daysRemainingInCycle: number;
}

export function calculateCropStage(
  cropSlug: CropGuide["slug"],
  sowingDateStr: string,
  referenceDate = new Date()
): StageCalculationResult {
  const crop = CROP_GUIDES[cropSlug];
  const sowing = new Date(`${sowingDateStr}T00:00:00`);
  const ref = new Date(
    referenceDate.getFullYear(),
    referenceDate.getMonth(),
    referenceDate.getDate()
  );

  const msPerDay = 1000 * 60 * 60 * 24;
  const das = Math.floor((ref.getTime() - sowing.getTime()) / msPerDay);

  if (Number.isNaN(das) || das < 0) {
    return {
      crop,
      das: Number.isNaN(das) ? 0 : das,
      status: "pre-sowing",
      progressPercent: 0,
      currentStage: crop.stages[0],
      nextStage: crop.stages[1] ?? null,
      daysRemainingInCycle: crop.durationDays,
    };
  }

  if (das > crop.durationDays) {
    const lastIdx = crop.stages.length - 1;
    return {
      crop,
      das,
      status: "post-harvest",
      progressPercent: 100,
      currentStage: crop.stages[lastIdx],
      nextStage: null,
      daysRemainingInCycle: 0,
    };
  }

  const stageIdx = crop.stages.findIndex(
    (s) => das >= s.startDay && das <= s.endDay
  );
  const resolvedIdx = stageIdx >= 0 ? stageIdx : crop.stages.length - 1;

  return {
    crop,
    das,
    status: "active",
    progressPercent: Math.min(100, Math.max(2, Math.round((das / crop.durationDays) * 100))),
    currentStage: crop.stages[resolvedIdx],
    nextStage: crop.stages[resolvedIdx + 1] ?? null,
    daysRemainingInCycle: Math.max(0, crop.durationDays - das),
  };
}