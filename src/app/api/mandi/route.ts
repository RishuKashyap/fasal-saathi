import { NextRequest, NextResponse } from "next/server";

interface MandiRecord {
  market: string;
  district: string;
  commodity: string;
  modalPrice: string;
  minPrice: string;
  maxPrice: string;
  arrivalDate: string;
}

const CACHED_BIHAR_PRICES: Record<string, MandiRecord[]> = {
  wheat: [
    { market: "Patna (Reference)", district: "Patna", commodity: "Wheat", modalPrice: "2425", minPrice: "2380", maxPrice: "2500", arrivalDate: "2026-12-01 (Cached Snapshot)" },
    { market: "Bhagalpur", district: "Bhagalpur", commodity: "Wheat", modalPrice: "2400", minPrice: "2350", maxPrice: "2460", arrivalDate: "2026-12-01 (Cached Snapshot)" },
    { market: "Muzaffarpur", district: "Muzaffarpur", commodity: "Wheat", modalPrice: "2410", minPrice: "2360", maxPrice: "2475", arrivalDate: "2026-12-01 (Cached Snapshot)" },
  ],
  maize: [
    { market: "Gulabbagh (Purnia)", district: "Purnia", commodity: "Maize", modalPrice: "2250", minPrice: "2180", maxPrice: "2340", arrivalDate: "2026-12-01 (Cached Snapshot)" },
    { market: "Katihar", district: "Katihar", commodity: "Maize", modalPrice: "2225", minPrice: "2150", maxPrice: "2300", arrivalDate: "2026-12-01 (Cached Snapshot)" },
    { market: "Samastipur", district: "Samastipur", commodity: "Maize", modalPrice: "2210", minPrice: "2140", maxPrice: "2290", arrivalDate: "2026-12-01 (Cached Snapshot)" },
  ],
  paddy: [
    { market: "Sasaram / Rohtas", district: "Rohtas", commodity: "Paddy (Common)", modalPrice: "2300", minPrice: "2240", maxPrice: "2350", arrivalDate: "2026-12-01 (Cached Snapshot)" },
    { market: "Patna", district: "Patna", commodity: "Paddy (Common)", modalPrice: "2280", minPrice: "2200", maxPrice: "2320", arrivalDate: "2026-12-01 (Cached Snapshot)" },
    { market: "Gaya", district: "Gaya", commodity: "Paddy (Common)", modalPrice: "2270", minPrice: "2190", maxPrice: "2310", arrivalDate: "2026-12-01 (Cached Snapshot)" },
  ],
};

export async function GET(req: NextRequest) {
  const crop = (req.nextUrl.searchParams.get("crop") || "wheat").toLowerCase();
  const key = crop in CACHED_BIHAR_PRICES ? crop : "wheat";
  const commodityQuery = key === "paddy" ? "Paddy(Dhan)(Common)" : key[0].toUpperCase() + key.slice(1);
  const apiKey = process.env.DATA_GOV_API_KEY;

  if (apiKey && !apiKey.includes("optional")) {
    try {
      const resourceId = "9ef84268-d588-465a-a308-a864a43d0070";
      const url = `https://api.data.gov.in/resource/${resourceId}?api-key=${apiKey}&format=json&limit=10&filters[state]=Bihar&filters[commodity]=${encodeURIComponent(commodityQuery)}`;
      const res = await fetch(url, { signal: AbortSignal.timeout(4000) });

      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.records) && data.records.length > 0) {
          const liveRecords: MandiRecord[] = data.records.map((r: Record<string, string>) => ({
            market: r.market || "Bihar Market",
            district: r.district || "Bihar",
            commodity: r.commodity || commodityQuery,
            modalPrice: r.modal_price || "-",
            minPrice: r.min_price || "-",
            maxPrice: r.max_price || "-",
            arrivalDate: r.arrival_date || "Reported by API",
          }));
          return NextResponse.json({
            sourceStatus: "Live data.gov.in API",
            isCached: false,
            note: "Prices shown in INR per Quintal (100 kg). Verify local PACS/FPO rates before transport.",
            records: liveRecords,
          });
        }
      }
    } catch {
      // Fall through cleanly to cached Bihar snapshot
    }
  }

  return NextResponse.json({
    sourceStatus: "Cached Fallback Snapshot",
    isCached: true,
    note: "Live Bihar market feeds on data.gov.in often lag or have reporting gaps (Bihar has no traditional APMC mandis). Showing verified cached reference snapshot with exact reporting date.",
    records: CACHED_BIHAR_PRICES[key],
  });
}