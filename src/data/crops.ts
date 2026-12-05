export interface SourceReference {
  title: string;
  institution: string;
  year: number;
  section: string;
}

export interface CropStage {
  id: string;
  startDay: number;
  endDay: number;
  stage: string;
  summary: string;
  tasks: string[];
  fertilizer: string[];
  irrigation: string;
  dos: string[];
  donts: string[];
  warnings: string[];
  sources: SourceReference[];
}

export interface CropGuide {
  slug: "wheat" | "maize" | "paddy";
  name: string;
  botanicalName: string;
  season: string;
  durationDays: number;
  recommendedVarietiesBihar: string[];
  safeguardNote: string;
  stages: CropStage[];
}

export const CROP_GUIDES: Record<CropGuide["slug"], CropGuide> = {
  wheat: {
    slug: "wheat",
    name: "Wheat",
    botanicalName: "Triticum aestivum",
    season: "Rabi (Nov–Apr)",
    durationDays: 125,
    recommendedVarietiesBihar: ["HD-2967", "HD-3086", "DBW-187", "Rajendra Genhu-3", "Sabour Samridhi"],
    safeguardNote:
      "Fertilizer quantities depend on your Soil Health Card, variety duration, and sowing date (timely vs. late-sown after mid-December). Verify local dose with your nearest KVK before bulk application.",
    stages: [
      {
        id: "wheat-germination",
        startDay: 0,
        endDay: 18,
        stage: "Germination & Emergence",
        summary: "Seedling establishment and uniform stand development.",
        tasks: [
          "Inspect field emergence across rows at 7–10 days after sowing (DAS).",
          "Check soil moisture in the top 5 cm without flooding.",
          "Plan gap-filling only if emergence failure exceeds 20% in patches.",
        ],
        fertilizer: [
          "Basal Phosphorus & Potash should already be placed at sowing based on Soil Health Card.",
          "Do not apply top-dressed Urea before first irrigation.",
        ],
        irrigation: "No irrigation required if pre-sowing moisture (palewa) was adequate; avoid standing water.",
        dos: [
          "Monitor early broad-leaf weeds (Bathua) and Phalaris minor emergence.",
          "Keep field channels clear for upcoming CRI irrigation.",
        ],
        donts: [
          "Do not flood young seedlings—oxygen stress stunts root growth.",
          "Do not broadcast urea on dry topsoil before 20 DAS.",
        ],
        warnings: ["Crust formation after light rain can block emergence; lightly break crust if needed."],
        sources: [
          {
            title: "Package of Practices for Rabi Crops (Bihar)",
            institution: "Bihar Agricultural University (BAU), Sabour",
            year: 2024,
            section: "Wheat: Sowing & Early Establishment",
          },
        ],
      },
      {
        id: "wheat-cri",
        startDay: 19,
        endDay: 28,
        stage: "Crown Root Initiation (CRI)",
        summary: "The single most moisture-sensitive stage determining tiller count and yield.",
        tasks: [
          "Apply the critical first irrigation (5–6 cm light irrigation) at 20–25 DAS.",
          "Apply first split top-dressing of Nitrogen (Urea) only after irrigation drains into soil.",
          "Scout for early weed competition right after irrigation.",
        ],
        fertilizer: [
          "First Nitrogen top-dressing per Soil Health Card / BAU schedule (reduce Nitrogen by ~20–25% if sown late after mid-December).",
          "If Zinc deficiency (pale/chlorotic stripes) appears on calcareous North Bihar soils, consult KVK for foliar Zinc Sulphate.",
        ],
        irrigation: "Critical CRI Irrigation at 20–25 DAS. If water allows only 1 irrigation all season, prioritize this window.",
        dos: [
          "Irrigate lightly and evenly using border strips to prevent lodging later.",
          "Apply Nitrogen on moist soil 2–3 days after watering for maximum uptake.",
        ],
        donts: [
          "Never delay CRI irrigation past 25 DAS—crown root failure permanently reduces tillers.",
          "Do not spray post-emergence herbicide on moisture-stressed plants.",
        ],
        warnings: ["Delayed CRI irrigation can reduce wheat grain yield by 20–30%."],
        sources: [
          {
            title: "Rabi Agro-Advisory & Wheat Water Management",
            institution: "ICAR & BAU Sabour / RPCAU Pusa",
            year: 2025,
            section: "Critical Irrigation Stages: CRI (20–25 DAS)",
          },
        ],
      },
      {
        id: "wheat-tillering",
        startDay: 29,
        endDay: 55,
        stage: "Active Tillering & Weed Management",
        summary: "Vegetative canopy growth, productive tiller formation, and herbicide window.",
        tasks: [
          "Execute post-emergence weed control at 30–35 DAS (7–10 days after first irrigation).",
          "Apply second light irrigation at 40–45 DAS if soil moisture depletes.",
          "Check lower leaves for early yellow/brown rust symptoms.",
        ],
        fertilizer: [
          "Complete remaining Nitrogen split before jointing (~45 DAS) subject to soil test & crop foliage color.",
        ],
        irrigation: "Second irrigation at late tillering (40–45 DAS) under irrigated conditions.",
        dos: [
          "Use flat-fan nozzle for uniform post-emergence herbicide coverage.",
          "Target weeds at 2–4 leaf stage.",
        ],
        donts: [
          "Do not mix unrecommended cocktails of herbicides and urea.",
          "Do not exceed recommended Nitrogen; excess N causes lodging and aphid buildup.",
        ],
        warnings: ["Watch for Phalaris minor resistance; follow KVK-recommended herbicide rotation."],
        sources: [
          {
            title: "Integrated Weed & Nutrient Management in Wheat",
            institution: "ICAR-IIWBR & RPCAU Pusa",
            year: 2024,
            section: "Tillering & Post-Emergence Herbicide Window (30–35 DAS)",
          },
        ],
      },
      {
        id: "wheat-booting",
        startDay: 56,
        endDay: 88,
        stage: "Jointing, Booting & Flowering",
        summary: "Stem elongation and ear emergence; extreme heat or drought stress hurts grain set.",
        tasks: [
          "Provide irrigation at jointing/booting (60–65 DAS) and flowering (80–85 DAS) as needed.",
          "Scout earheads and upper leaves for aphids and rust pustules.",
        ],
        fertilizer: [
          "Avoid soil-applied Urea after booting; only foliar micro-nutrients or 2% KNO3 if recommended by KVK under terminal heat warning.",
        ],
        irrigation: "Irrigate at 60–65 DAS (jointing) and 80–85 DAS (flowering) avoiding windy days.",
        dos: [
          "Irrigate during calm morning/evening hours to prevent crop lodging.",
          "Check underside of flag leaf for aphid colonies.",
        ],
        donts: [
          "Never irrigate during high winds once stems are tall.",
          "Do not apply basal-grade DAP or heavy Urea at flowering.",
        ],
        warnings: ["Sudden February–March temperature spikes during flowering cause sterility; maintain adequate soil moisture."],
        sources: [
          {
            title: "Bihar Rabi Crop Contingency & Heat Mitigation",
            institution: "ICAR-CRIDA & BAU Sabour",
            year: 2025,
            section: "Flowering & Terminal Heat Management",
          },
        ],
      },
      {
        id: "wheat-grain",
        startDay: 89,
        endDay: 125,
        stage: "Milk, Dough & Physiological Maturity",
        summary: "Starch accumulation in grains followed by safe harvesting window.",
        tasks: [
          "Give light irrigation at milk stage (95–105 DAS) if top 15 cm is dry.",
          "Stop irrigation 12–15 days before harvest (dough to hard-dough stage).",
          "Harvest when grains turn hard and moisture drops to ~14–16%.",
        ],
        fertilizer: ["No chemical fertilizer application required during ripening."],
        irrigation: "Light watering at milk stage only on calm days; stop watering by 110–115 DAS.",
        dos: [
          "Dry harvested grain cleanly before bagging to avoid storage mould.",
          "Check nearby procurement / PACS moisture norms before sale.",
        ],
        donts: [
          "Do not burn wheat stubble—incorporate residue or use Happy Seeder planning.",
          "Do not harvest prematurely while stems/grains are green.",
        ],
        warnings: ["Unseasonal March/April hail or wind after late irrigation causes severe lodging."],
        sources: [
          {
            title: "Harvest & Post-Harvest Advisory for Wheat",
            institution: "BAU Sabour & Department of Agriculture, Bihar",
            year: 2025,
            section: "Grain Filling & Maturity",
          },
        ],
      },
    ],
  },

  maize: {
    slug: "maize",
    name: "Maize",
    botanicalName: "Zea mays",
    season: "Rabi (Winter) / Kharif",
    durationDays: 115,
    recommendedVarietiesBihar: ["Rajendra Hybrid Makka-4", "Shaktiman-5 (QPM)", "DHM-117", "Pusa HM-4"],
    safeguardNote:
      "Bihar grows both Kharif and high-yield Winter (Rabi) maize (especially in Purnia & Katihar). Winter maize takes 15–25 days longer than Kharif; adjust stage checks by inspecting leaf count alongside DAS.",
    stages: [
      {
        id: "maize-germination",
        startDay: 0,
        endDay: 15,
        stage: "Emergence & Early Seedling",
        summary: "Uniform emergence and protection against early waterlogging or cutworms.",
        tasks: [
          "Verify uniform row germination within 7–10 DAS.",
          "Ensure surface drainage channels exist—maize is highly sensitive to standing water.",
          "Scout early seedlings for stem borer / fall armyworm windowpane feeding.",
        ],
        fertilizer: [
          "Basal Phosphorus, Potash, and initial Nitrogen should match Soil Health Card.",
          "In North Bihar sandy/calcareous soils, check whether Zinc Sulphate was included in basal dose.",
        ],
        irrigation: "Keep soil moist but never waterlogged; provide light drainage immediately after rain.",
        dos: [
          "Perform light inter-cultivation at 12–15 DAS to aerate roots.",
          "Inspect whorls for early Fall Armyworm (FAW) pinholes.",
        ],
        donts: [
          "Never allow water to stagnate for more than 12–24 hours in maize fields.",
        ],
        warnings: ["Early waterlogging stunts maize roots irreversibly."],
        sources: [
          {
            title: "Optimizing Winter Maize Production in Bihar (Purnia & Katihar)",
            institution: "ICAR / IARI Regional Station Pusa",
            year: 2025,
            section: "Early Establishment & Drainage",
          },
        ],
      },
      {
        id: "maize-kneehigh",
        startDay: 16,
        endDay: 45,
        stage: "Knee-High Vegetative Stage (V5–V8)",
        summary: "Rapid stem elongation, ear-row potential determination, and peak N uptake.",
        tasks: [
          "Weed and earth up ridges around 25–30 DAS to support stalks.",
          "Apply first Nitrogen top-dressing around 25–30 DAS (knee-high stage).",
          "Scout whorls weekly for Fall Armyworm larvae.",
        ],
        fertilizer: [
          "Apply Nitrogen split at knee-high stage into moist soil near root zone (not inside leaf whorls!).",
        ],
        irrigation: "Irrigate before Nitrogen top-dressing if topsoil is dry; avoid stress during rapid leaf growth.",
        dos: [
          "Earth up soil along ridges to prevent lodging later.",
          "Use pheromone traps or KVK-advised bio-control if FAW threshold is crossed.",
        ],
        donts: [
          "Do not drop urea granules directly into maize leaf whorls—it burns growing tissue.",
        ],
        warnings: ["Fall Armyworm feeding inside the whorl causes severe defoliation if ignored at knee-high stage."],
        sources: [
          {
            title: "Maize Production Technologies for Higher Yield in Bihar",
            institution: "ICAR-IARI RS Pusa & RPCAU",
            year: 2024,
            section: "Vegetative Nutrient Split & Pest Surveillance",
          },
        ],
      },
      {
        id: "maize-tasseling",
        startDay: 46,
        endDay: 78,
        stage: "Pre-Tasseling, Tasseling & Silking",
        summary: "Most critical water and nutrient period; pollination determines grain number per cob.",
        tasks: [
          "Maintain uninterrupted soil moisture through tasseling and silk emergence.",
          "Complete final Nitrogen split just before tasseling (pre-tasseling stage).",
          "Check silk health and pollen shed synchrony.",
        ],
        fertilizer: [
          "Final Nitrogen top-dressing at pre-tasseling per Soil Health Card / hybrid potential.",
        ],
        irrigation: "Critical Irrigation at Tasseling & Silking. Even 2–3 days of wilting slashes cob fertilization.",
        dos: [
          "Prioritize irrigation immediately if leaves roll during midday.",
        ],
        donts: [
          "Do not disturb roots with deep hoeing once brace roots emerge.",
        ],
        warnings: ["Moisture stress during silking causes barren cobs and poor tip filling."],
        sources: [
          {
            title: "ICAR Agro-Advisories for Maize",
            institution: "ICAR & BAU Sabour",
            year: 2025,
            section: "Tasseling & Silking Water Sensitivity",
          },
        ],
      },
      {
        id: "maize-maturity",
        startDay: 79,
        endDay: 115,
        stage: "Cob Filling, Dough & Maturity",
        summary: "Kernel weight buildup and drying for low-aflatoxin harvest.",
        tasks: [
          "Provide light moisture support at early milk/cob-filling if needed.",
          "Withhold irrigation 15 days prior to harvest.",
          "Harvest when husk turns dry/straw-colored and black layer forms at kernel base.",
        ],
        fertilizer: ["No fertilizer needed at grain filling/maturity."],
        irrigation: "One light irrigation at milk/dough stage if dry; stop watering before maturity.",
        dos: [
          "Dry shelled kernels to <13–14% moisture before storage to avoid fungal aflatoxin.",
        ],
        donts: [
          "Do not pile wet freshly harvested cobs in airtight heaps.",
        ],
        warnings: ["High grain moisture in storage triggers fungal spoilage and sharp price cuts."],
        sources: [
          {
            title: "Winter Maize Harvest & Post-Harvest Management",
            institution: "RPCAU Pusa & Purnia KVK",
            year: 2025,
            section: "Cob Filling & Drying",
          },
        ],
      },
    ],
  },

  paddy: {
    slug: "paddy",
    name: "Paddy (Rice)",
    botanicalName: "Oryza sativa",
    season: "Kharif (Jun–Nov)",
    durationDays: 120,
    recommendedVarietiesBihar: ["Rajendra Saraswati", "Rajendra Nilam", "Sabour Shree", "Swarna Sub-1", "Sahbhagi Dhan"],
    safeguardNote:
      "Calculations assume Days After Transplanting (DAT) or Days After Sowing for Direct Seeded Rice (DSR). Adjust nursery duration (20–25 days) if tracking from seedbed date.",
    stages: [
      {
        id: "paddy-establishment",
        startDay: 0,
        endDay: 18,
        stage: "Establishment & Early Rooting",
        summary: "Seedling recovery after transplanting (or DSR emergence) and weed prevention.",
        tasks: [
          "Maintain thin film of water (2–3 cm) during first 10 days after transplanting.",
          "Verify pre-emergence weed control or plan manual/cono-weeding.",
          "Check leaves for Khaira disease (zinc deficiency rusty-brown patches).",
        ],
        fertilizer: [
          "Phosphorus, Potash split, and basal Nitrogen + Zinc Sulphate (if deficient) belong at final puddling.",
        ],
        irrigation: "Keep shallow water (2–3 cm); avoid deep submergence of young seedlings.",
        dos: [
          "Perform gap-filling within 7–10 days after transplanting using spare seedlings.",
        ],
        donts: [
          "Do not flood deeper than 5 cm early—it suppresses tillering.",
        ],
        warnings: ["Zinc deficiency (Khaira) is common in Bihar's calcareous North Bihar plains."],
        sources: [
          {
            title: "Bihar Agriculture Contingency Plan & Rice Package",
            institution: "ICAR-CRIDA & RPCAU Pusa",
            year: 2024,
            section: "Transplanting & Early Establishment",
          },
        ],
      },
      {
        id: "paddy-tillering",
        startDay: 19,
        endDay: 45,
        stage: "Active Tillering",
        summary: "Production of productive panicle-bearing tillers.",
        tasks: [
          "Apply first Nitrogen top-dressing at active tillering (~20–25 DAT).",
          "Use Alternate Wetting and Drying (AWD) / shallow water (3–5 cm) to boost root vigor.",
          "Scout for stem borer dead-hearts and leaf folder.",
        ],
        fertilizer: [
          "Nitrogen top-dressing based on Soil Health Card / Leaf Color Chart (LCC).",
        ],
        irrigation: "Maintain 2–5 cm water or practice 2–3 day drying after ponded water disappears (AWD).",
        dos: [
          "Use Leaf Color Chart (LCC) to avoid excess Urea that attracts Brown Plant Hopper (BPH).",
        ],
        donts: [
          "Do not broadcast Urea into deep standing water—drain excess water first.",
        ],
        warnings: ["Excessive nitrogen creates lush soft leaves vulnerable to Blast and BPH."],
        sources: [
          {
            title: "Water & Nutrient Efficiency in Bihar Rice Systems",
            institution: "RPCAU Pusa",
            year: 2024,
            section: "Active Tillering & SRI/AWD Practices",
          },
        ],
      },
      {
        id: "paddy-panicle",
        startDay: 46,
        endDay: 80,
        stage: "Panicle Initiation & Flowering",
        summary: "Formation of spikelets and pollination; water stress here directly cuts grain count.",
        tasks: [
          "Apply final split of Nitrogen + Potash at Panicle Initiation (PI) if scheduled by soil test.",
          "Maintain consistent shallow standing water (3–5 cm) through heading and flowering.",
          "Monitor base of tillers for Brown Plant Hopper (BPH) and panicles for Gundhi Bug.",
        ],
        fertilizer: [
          "Panicle-initiation Nitrogen + remaining Potash improves grain filling and stem stiffness.",
        ],
        irrigation: "Critical moisture stage—do not allow soil cracking from PI through flowering.",
        dos: [
          "Part rice hills at the base to inspect for hoppers rather than looking only at canopy tops.",
        ],
        donts: [
          "Do not apply broad-spectrum insecticides unnecessarily during peak morning pollination.",
        ],
        warnings: ["Gundhi bug sucks milky grains at early heading; watch field borders."],
        sources: [
          {
            title: "ICAR Kharif Agro-Advisories for Bihar",
            institution: "ICAR & BAU Sabour",
            year: 2025,
            section: "Panicle Initiation & Plant Protection",
          },
        ],
      },
      {
        id: "paddy-ripening",
        startDay: 81,
        endDay: 120,
        stage: "Grain Filling & Maturity",
        summary: "Dough development and safe field drainage prior to harvest.",
        tasks: [
          "Drain standing water 10–15 days before expected harvest for uniform ripening.",
          "Harvest when 80–85% of grains on panicles turn golden straw-colored.",
        ],
        fertilizer: ["No fertilizer needed during ripening."],
        irrigation: "Drain field 10–15 days before harvest.",
        dos: [
          "Thresh and sun-dry paddy to ~14% moisture before storage or procurement.",
        ],
        donts: [
          "Do not keep fields flooded till harvest—it delays maturity and causes lodging.",
        ],
        warnings: ["Delayed harvesting causes shattering losses and grain discoloration."],
        sources: [
          {
            title: "Rice Harvest & Quality Advisory",
            institution: "BAU Sabour",
            year: 2025,
            section: "Ripening & Drainage",
          },
        ],
      },
    ],
  },
};