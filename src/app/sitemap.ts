import type { MetadataRoute } from "next";
import { CROP_GUIDES } from "@/data/crops";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "https://fasal-saathi.vercel.app"
  ).replace(/\/$/, "");

  const lastModified = "2026-12-05";

  const cropEntries: MetadataRoute.Sitemap = Object.values(CROP_GUIDES).map(
    (crop) => ({
      url: `${siteUrl}/crops/${crop.slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    })
  );

  return [
    {
      url: siteUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...cropEntries,
  ];
}