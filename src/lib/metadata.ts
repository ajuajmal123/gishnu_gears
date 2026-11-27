import type { Metadata } from "next";
import { OG_IMAGE } from "./site";
import { TITLE_SUFFIX, type PageSeo } from "@/data/seo";

/**
 * Per-page metadata: unique title + description, a single canonical URL
 * (relative paths resolve against metadataBase = NEXT_PUBLIC_SITE_URL),
 * and matching Open Graph / Twitter tags.
 */
export function pageMetadata(seo: PageSeo, path: string): Metadata {
  const fullTitle = seo.title + TITLE_SUFFIX;
  return {
    title: { absolute: fullTitle },
    description: seo.description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      title: fullTitle,
      description: seo.description,
      siteName: "Gishnu Gears",
      locale: "en_IN",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: seo.description,
      images: [OG_IMAGE.url],
    },
  };
}
