import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductsClientPage from "@/components/products/ProductsClientPage";
import { categories, categoryPath, getCategory } from "@/data/products";
import { categorySeo } from "@/data/seo";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd, breadcrumbSchema, categorySchema } from "@/lib/structured-data";

type Params = { category: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return categories.map((c) => ({ category: c.id }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { category } = await params;
  const seo = categorySeo[category];
  return seo ? pageMetadata(seo, categoryPath(category)) : {};
}

export default async function CategoryPage({ params }: { params: Promise<Params> }) {
  const { category: categoryId } = await params;
  const category = getCategory(categoryId);
  if (!category) notFound();

  return (
    <>
      <JsonLd
        data={[
          categorySchema(category, categorySeo[category.id].description),
          breadcrumbSchema([{ name: category.title, path: categoryPath(category.id) }]),
        ]}
      />
      <ProductsClientPage initialCategory={category.id} />
    </>
  );
}
