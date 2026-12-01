import type { MetadataRoute } from "next";
import { weddingData } from "@/config/weddingData";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL?.trim() || weddingData.seo.url).replace(/\/$/, "");
  return [
    {
      url: baseUrl,
      lastModified: new Date("2026-12-01T00:00:00Z"),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
