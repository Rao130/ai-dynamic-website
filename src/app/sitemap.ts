import type { MetadataRoute } from "next";
import { INDUSTRY_REGISTRY } from "@/data/industries/registry";
import { SITE_URL } from "@/lib/seo";

/**
 * Generates sitemap.xml at build/request time. Because it reads straight
 * from INDUSTRY_REGISTRY, adding a new industry JSON file automatically
 * adds it to the sitemap too — no manual edits required.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const industryEntries: MetadataRoute.Sitemap = INDUSTRY_REGISTRY.map((industry) => ({
    url: `${SITE_URL}/industry/${industry.id}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    ...industryEntries,
  ];
}
