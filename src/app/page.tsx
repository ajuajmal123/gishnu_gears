import type { Metadata } from "next";
import HomeClient from "@/components/home/HomeClient";
import { homeSeo } from "@/data/seo";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd, organizationSchema, websiteSchema } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata(homeSeo, "/");

export default function Home() {
  return (
    <>
      <JsonLd data={[organizationSchema(), websiteSchema()]} />
      <HomeClient />
    </>
  );
}
