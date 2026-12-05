import { describe, it, expect, vi, afterEach } from "vitest";
import { NextRequest } from "next/server";
import { GET } from "./route";

describe("GET /api/mandi", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("returns cached snapshot with reporting date when DATA_GOV_API_KEY is unset", async () => {
    vi.stubEnv("DATA_GOV_API_KEY", "");

    const req = new NextRequest("http://localhost:3000/api/mandi?crop=maize");
    const res = await GET(req);
    expect(res.status).toBe(200);

    const data = await res.json();
    expect(data.isCached).toBe(true);
    expect(data.sourceStatus).toBe("Cached Fallback Snapshot");
    expect(data.records.length).toBeGreaterThan(0);
    expect(data.records[0].commodity).toBe("Maize");
    expect(data.records[0].arrivalDate).toContain("Cached Snapshot");
  });

  it("defaults invalid crop query cleanly to wheat", async () => {
    vi.stubEnv("DATA_GOV_API_KEY", "");

    const req = new NextRequest("http://localhost:3000/api/mandi?crop=unknown");
    const res = await GET(req);
    const data = await res.json();
    expect(data.records[0].commodity).toBe("Wheat");
  });

  it("maps live data.gov.in records when API responds cleanly", async () => {
    vi.stubEnv("DATA_GOV_API_KEY", "test-gov-key");
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          records: [
            {
              market: "Gulabbagh",
              district: "Purnia",
              commodity: "Maize",
              modal_price: "2310",
              min_price: "2250",
              max_price: "2380",
              arrival_date: "04/12/2026",
            },
          ],
        }),
      })
    );

    const req = new NextRequest("http://localhost:3000/api/mandi?crop=maize");
    const res = await GET(req);
    const data = await res.json();

    expect(data.isCached).toBe(false);
    expect(data.sourceStatus).toBe("Live data.gov.in API");
    expect(data.records[0].modalPrice).toBe("2310");
    expect(data.records[0].arrivalDate).toBe("04/12/2026");
  });
});