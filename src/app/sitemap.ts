import type { MetadataRoute } from "next";
import { categories, categoryPath, seriesPath } from "@/data/products";
import { absoluteUrl } from "@/lib/site";

/**
 * Update when page content changes materially. A fixed date (rather than the
 * build time) keeps lastModified honest across redeploys.
 */
const LAST_MODIFIED = new Date("2026-11-27");

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: absoluteUrl(path),
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority,
  });
  return [
    page("/", 1),
    page("/infrastructure", 0.7),
    ...categories.flatMap((c) => [page(categoryPath(c.id), 0.9), ...c.series.map((s) => page(seriesPath(c.id, s.slug), 0.8))]),
  ];
}
