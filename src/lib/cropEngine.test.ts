import { describe, it, expect } from "vitest";
import { calculateCropStage } from "./cropEngine";

describe("calculateCropStage", () => {
  const refDate = new Date(2026, 11, 5); // Dec 5, 2026

  it("identifies Wheat CRI stage at 22 DAS", () => {
    const result = calculateCropStage("wheat", "2026-11-13", refDate);
    expect(result.status).toBe("active");
    expect(result.das).toBe(22);
    expect(result.currentStage.id).toBe("wheat-cri");
    expect(result.nextStage?.id).toBe("wheat-tillering");
    expect(result.daysRemainingInCycle).toBe(103);
    expect(result.progressPercent).toBeGreaterThan(0);
    expect(result.progressPercent).toBeLessThanOrEqual(100);
  });

  it("handles pre-sowing dates cleanly", () => {
    const result = calculateCropStage("maize", "2026-12-15", refDate);
    expect(result.status).toBe("pre-sowing");
    expect(result.das).toBe(-10);
    expect(result.progressPercent).toBe(0);
    expect(result.currentStage.id).toBe("maize-germination");
    expect(result.daysRemainingInCycle).toBe(115);
  });

  it("handles post-harvest dates past crop duration", () => {
    const result = calculateCropStage("paddy", "2026-07-01", refDate);
    expect(result.status).toBe("post-harvest");
    expect(result.progressPercent).toBe(100);
    expect(result.currentStage.id).toBe("paddy-ripening");
    expect(result.nextStage).toBeNull();
    expect(result.daysRemainingInCycle).toBe(0);
  });

  it("falls back safely to pre-sowing on malformed date input", () => {
    const result = calculateCropStage("wheat", "not-a-date", refDate);
    expect(result.status).toBe("pre-sowing");
    expect(result.das).toBe(0);
    expect(result.currentStage.id).toBe("wheat-germination");
  });

  it("maps Maize tasseling/silking stage accurately", () => {
    const result = calculateCropStage("maize", "2026-10-06", refDate); // 60 DAS
    expect(result.status).toBe("active");
    expect(result.das).toBe(60);
    expect(result.currentStage.id).toBe("maize-tasseling");
  });
});