# Fasal Saathi — Verified Crop Cycle Assistant for Bihar

> *Know what your crop needs, when it needs it.*

**Fasal Saathi** is an English-first, SEO-ready agricultural companion built for **PromptWars x Quad AI**. Instead of relying on ungrounded LLM chatbots or brittle live market feeds, it combines a **deterministic crop-stage calendar** (anchored to ICAR, BAU Sabour, and RPCAU Pusa guidance) with **strictly grounded, citation-locked Gemini AI**.

## Key Features
- **Deterministic DAS Stage Engine (`src/lib/cropEngine.ts`):** Calculates exact Days After Sowing (DAS), lifecycle state (`pre-sowing`, `active`, `post-harvest`), and growth stage windows for **Wheat**, **Maize**, and **Paddy**.
- **Bihar Agro-Climatic Context (`src/data/districts.ts`):** Maps 8 Bihar districts across Zones I, II, IIIA, and IIIB with soil notes and local KVK references.
- **Grounded Gemini AI + Zero-Failure Fallback (`src/app/api/ai-advisory/route.ts`):** Synthesizes weekly Top-3 actions and answers stage Q&A strictly from verified stage JSON—forbidding invented chemical dosages and preserving Soil Health Card safeguards.
- **Grounding & Guardrails Audit Trail:** Inspectable in-app audit trail showing deterministic Stage ID, zone context, and citation locks.
- **Resilient Mandi Prices (`src/app/api/mandi/route.ts`):** Queries `data.gov.in` with a 4s timeout and falls back transparently to a cached Bihar snapshot with reporting dates.
- **SEO & Static Crop Guides (`src/app/crops/[crop]/page.tsx`, `sitemap.ts`, `robots.ts`):** Pre-rendered `/crops/wheat`, `/crops/maize`, and `/crops/paddy` pages with JSON-LD structured data.

## Local Development & Verification

```bash
npm install
npm run lint
npm test
npm run build