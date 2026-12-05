import { describe, it, expect } from "vitest";
import { CROP_GUIDES } from "./crops";
import { BIHAR_DISTRICTS } from "./districts";

describe("Agronomic Knowledge Base Integrity", () => {
  it("contains wheat, maize, and paddy guides with Bihar varieties", () => {
    expect(Object.keys(CROP_GUIDES)).toEqual(["wheat", "maize", "paddy"]);
    for (const guide of Object.values(CROP_GUIDES)) {
      expect(guide.recommendedVarietiesBihar.length).toBeGreaterThan(0);
      expect(guide.safeguardNote.length).toBeGreaterThan(20);
      expect(guide.stages.length).toBeGreaterThanOrEqual(4);
    }
  });

  it("has contiguous non-overlapping day windows covering 0 to durationDays", () => {
    for (const guide of Object.values(CROP_GUIDES)) {
      expect(guide.stages[0].startDay).toBe(0);
      for (let i = 1; i < guide.stages.length; i++) {
        expect(guide.stages[i].startDay).toBe(guide.stages[i - 1].endDay + 1);
      }
      expect(guide.stages[guide.stages.length - 1].endDay).toBe(
        guide.durationDays
      );
    }
  });

  it("attaches verified tasks, safeguards, and institutional citations to every stage", () => {
    for (const guide of Object.values(CROP_GUIDES)) {
      for (const stage of guide.stages) {
        expect(stage.tasks.length).toBeGreaterThan(0);
        expect(stage.fertilizer.length).toBeGreaterThan(0);
        expect(stage.irrigation.length).toBeGreaterThan(5);
        expect(stage.dos.length).toBeGreaterThan(0);
        expect(stage.donts.length).toBeGreaterThan(0);
        expect(stage.sources.length).toBeGreaterThan(0);
        for (const src of stage.sources) {
          expect(src.institution.trim().length).toBeGreaterThan(0);
          expect(src.title.trim().length).toBeGreaterThan(0);
          expect(src.year).toBeGreaterThanOrEqual(2020);
          expect(src.section.trim().length).toBeGreaterThan(0);
        }
      }
    }
  });

  it("maps Bihar districts to agro-climatic zones and KVK references", () => {
    expect(BIHAR_DISTRICTS.length).toBeGreaterThanOrEqual(8);
    for (const d of BIHAR_DISTRICTS) {
      expect(d.zone).toMatch(/^Zone (I|II|IIIA|IIIB)/);
      expect(d.kvkReference).toContain("KVK");
      expect(d.soilNote.length).toBeGreaterThan(10);
    }
  });
});