/**
 * JSON-LD builders. Only facts that are visible on the site are used
 * (no prices, ratings or reviews).
 */
import { COMPANY, SITE_URL, absoluteUrl } from "./site";
import { categoryPath, seriesPath, type Category, type Series } from "@/data/products";

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

type Json = Record<string, unknown>;

/** Renders a JSON-LD <script>. "<" is escaped so the payload can never close the script tag. */
export function JsonLd({ data }: { data: Json | Json[] }) {
  const json = JSON.stringify(Array.isArray(data) ? { "@context": "https://schema.org", "@graph": data } : { "@context": "https://schema.org", ...data });
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json.replace(/</g, "\\u003c") }} />;
}

export function organizationSchema(): Json {
  return {
    "@type": ["Organization", "LocalBusiness"],
    "@id": ORG_ID,
    name: COMPANY.name,
    url: absoluteUrl("/"),
    logo: { "@type": "ImageObject", url: absoluteUrl(COMPANY.logo), width: 1600, height: 441 },
    image: absoluteUrl(COMPANY.logo),
    description:
      "Gishnu Gears is an ISO 9001:2015 certified manufacturer of standard industrial gearboxes, customized high-torque gear drives, and precision gears & components, based in Coimbatore, India.",
    foundingDate: COMPANY.foundingYear,
    telephone: COMPANY.telephone,
    email: COMPANY.email,
    address: { "@type": "PostalAddress", ...COMPANY.address },
    geo: { "@type": "GeoCoordinates", ...COMPANY.geo },
    hasMap: COMPANY.googleMapsUrl,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: COMPANY.openingHours.days,
      opens: COMPANY.openingHours.opens,
      closes: COMPANY.openingHours.closes,
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: COMPANY.telephone,
      email: COMPANY.email,
      areaServed: "Worldwide",
      availableLanguage: ["en"],
    },
    parentOrganization: {
      "@type": "Organization",
      name: COMPANY.parentOrganization.name,
      address: { "@type": "PostalAddress", ...COMPANY.parentOrganization.address },
    },
    sameAs: COMPANY.sameAs,
  };
}

export function websiteSchema(): Json {
  return { "@type": "WebSite", "@id": WEBSITE_ID, url: absoluteUrl("/"), name: COMPANY.name, publisher: { "@id": ORG_ID }, inLanguage: "en" };
}

export function breadcrumbSchema(items: { name: string; path: string }[]): Json {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** Category page: a collection listing its series. */
export function categorySchema(category: Category, description: string): Json {
  return {
    "@type": "CollectionPage",
    "@id": `${absoluteUrl(categoryPath(category.id))}#webpage`,
    url: absoluteUrl(categoryPath(category.id)),
    name: category.title,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: category.series.map((s, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: s.name,
        url: absoluteUrl(seriesPath(category.id, s.slug)),
      })),
    },
  };
}

/** Series page: the series as a Product, with its models listed as related products. */
export function seriesProductSchema(category: Category, series: Series): Json {
  const url = absoluteUrl(seriesPath(category.id, series.slug));
  const images = Array.from(new Set([series.image, ...series.products.map((p) => p.image)].filter(Boolean) as string[])).map((src) => absoluteUrl(src));
  return {
    "@type": "Product",
    "@id": `${url}#product`,
    name: `${series.name} – ${category.title}`,
    description: series.description,
    url,
    image: images,
    category: category.title,
    brand: { "@type": "Brand", name: COMPANY.name },
    manufacturer: { "@id": ORG_ID },
    additionalProperty: series.specs.map((spec) => ({ "@type": "PropertyValue", name: "Specification", value: spec })),
    isRelatedTo: series.products.map((p) => ({
      "@type": "Product",
      name: p.name,
      description: p.description,
      ...(p.image ? { image: absoluteUrl(p.image) } : {}),
      brand: { "@type": "Brand", name: COMPANY.name },
      category: category.title,
      ...(p.models?.length ? { model: p.models.join(", ") } : {}),
    })),
  };
}
