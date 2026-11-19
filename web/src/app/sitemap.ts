import type { MetadataRoute } from "next";
import { cases, siteUrl, slugOf } from "@/content/site";

const lastModified = "2026-11-19";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/work", "/zendevz", "/research", "/about", "/contact"];
  return [
    ...pages.map((p) => ({
      url: `${siteUrl}${p}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: p ? 0.8 : 1,
    })),
    ...cases.map((c) => ({
      url: `${siteUrl}/work/${slugOf(c.name)}`,
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
