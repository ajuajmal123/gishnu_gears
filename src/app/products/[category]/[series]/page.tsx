import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductsClientPage from "@/components/products/ProductsClientPage";
import { categories, categoryPath, getCategory, getSeries, seriesPath } from "@/data/products";
import { seriesSeo } from "@/data/seo";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd, breadcrumbSchema, seriesProductSchema } from "@/lib/structured-data";

type Params = { category: string; series: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return categories.flatMap((c) => c.series.map((s) => ({ category: c.id, series: s.slug })));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { category, series } = await params;
  const seo = seriesSeo[series];
  return seo && getSeries(category, series) ? pageMetadata(seo, seriesPath(category, series)) : {};
}

export default async function SeriesPage({ params }: { params: Promise<Params> }) {
  const { category: categoryId, series: seriesSlug } = await params;
  const category = getCategory(categoryId);
  const series = getSeries(categoryId, seriesSlug);
  if (!category || !series) notFound();

  return (
    <>
      <JsonLd
        data={[
          seriesProductSchema(category, series),
          breadcrumbSchema([
            { name: category.title, path: categoryPath(category.id) },
            { name: series.name, path: seriesPath(category.id, series.slug) },
          ]),
        ]}
      />
      <ProductsClientPage initialCategory={category.id} initialSeriesSlug={series.slug} />
    </>
  );
}
