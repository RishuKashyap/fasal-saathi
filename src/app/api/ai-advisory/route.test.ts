import { describe, it, expect, vi, afterEach } from "vitest";
import { NextRequest } from "next/server";
import { POST } from "./route";

describe("POST /api/ai-advisory", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("returns deterministic weekly fallback when GEMINI_API_KEY is missing", async () => {
    vi.stubEnv("GEMINI_API_KEY", "");

    const req = new NextRequest("http://localhost:3000/api/ai-advisory", {
      method: "POST",
      body: JSON.stringify({
        mode: "weekly_plan",
        crop: "wheat",
        district: "Patna",
        sowingDate: "2026-11-13",
        irrigationAccess: "Assured Irrigation",
        soilTestDone: false,
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.engine).toContain("Verified Rule Engine");
    expect(Array.isArray(data.top3Actions)).toBe(true);
    expect(data.top3Actions.length).toBeGreaterThan(0);
    expect(data.safeguardReminder).toContain("KVK");
    expect(data.citations.length).toBeGreaterThan(0);
  });

  it("returns deterministic stage_qa fallback with citations", async () => {
    vi.stubEnv("GEMINI_API_KEY", "");

    const req = new NextRequest("http://localhost:3000/api/ai-advisory", {
      method: "POST",
      body: JSON.stringify({
        mode: "stage_qa",
        crop: "maize",
        district: "Purnia",
        sowingDate: "2026-11-10",
        question: "Should I drain standing water?",
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.answer).toContain("Purnia");
    expect(data.citations.length).toBeGreaterThan(0);
  });

  it("parses grounded Gemini AI JSON response when API key is present", async () => {
    vi.stubEnv("GEMINI_API_KEY", "test-gemini-key");
    vi.stubEnv("GEMINI_MODEL", "gemini-3.5-flash-lite");

    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        candidates: [
          {
            content: {
              parts: [
                {
                  text: JSON.stringify({
                    top3Actions: ["Action 1", "Action 2", "Action 3"],
                    irrigationPriority: "Critical CRI watering",
                    riskWatch: "Watch for rust",
                    safeguardReminder: "Verify via Soil Health Card",
                    citations: ["BAU Sabour (2024)"],
                  }),
                },
              ],
            },
          },
        ],
      }),
    });
    vi.stubGlobal("fetch", mockFetch);

    const req = new NextRequest("http://localhost:3000/api/ai-advisory", {
      method: "POST",
      body: JSON.stringify({
        mode: "weekly_plan",
        crop: "wheat",
        district: "Bhagalpur",
        sowingDate: "2026-11-13",
      }),
    });

    const res = await POST(req);
    const data = await res.json();
    expect(mockFetch).toHaveBeenCalledTimes(1);
    expect(data.engine).toBe("Grounded Gemini AI (gemini-3.5-flash-lite)");
    expect(data.top3Actions).toEqual(["Action 1", "Action 2", "Action 3"]);
  });

  it("falls back safely when upstream Gemini returns HTTP 500", async () => {
    vi.stubEnv("GEMINI_API_KEY", "test-gemini-key");
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: false, status: 500 })
    );

    const req = new NextRequest("http://localhost:3000/api/ai-advisory", {
      method: "POST",
      body: JSON.stringify({
        mode: "weekly_plan",
        crop: "paddy",
        district: "Gaya",
        sowingDate: "2026-11-15",
      }),
    });

    const res = await POST(req);
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.engine).toContain("Verified Rule Engine");
    expect(data.fallbackReason).toBe("Gemini HTTP 500");
  });
});