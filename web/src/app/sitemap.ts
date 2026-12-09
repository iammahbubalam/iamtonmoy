import type { MetadataRoute } from "next";
import { parts, site, systems } from "@/content/profile";

const lastModified = "2026-12-10";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", ...parts.map((p) => p.href), "/contact"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, lastModified, priority: p ? 0.8 : 1 })),
    ...systems.map((s) => ({ url: `${site.url}/engineer/${s.slug}`, lastModified, priority: 0.6 })),
  ];
}
