/**
 * Site-wide configuration and company facts.
 *
 * Every absolute URL on the site is built from NEXT_PUBLIC_SITE_URL so the real
 * domain only needs to be set at deployment. Company facts below are copied
 * verbatim from the visible site (footer / About / map) so search engines and
 * AI systems see one consistent entity. Do not add facts here that are not on
 * the site.
 */

const FALLBACK_SITE_URL = "https://www.example.com";

/** Canonical origin, https, no trailing slash. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || FALLBACK_SITE_URL).replace(/\/+$/, "");

/** Indexing is allowed only when explicitly enabled (production). Staging/preview stays noindex. */
export const ALLOW_INDEXING = process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";

/** Absolute URL for a site path ("/products/standard" -> "https://…/products/standard"). */
export function absoluteUrl(path = "/"): string {
  if (/^https?:\/\//.test(path)) return path;
  const p = path.startsWith("/") ? path : `/${path}`;
  return p === "/" ? `${SITE_URL}/` : `${SITE_URL}${p}`;
}

export const COMPANY = {
  // Legal-name suffix (Private Limited / (P) Ltd) intentionally omitted until the client confirms it.
  name: "Gishnu Gears",
  tagline: "Engineering Motion with Precision",
  foundingYear: "1995",
  logo: "/gishnu-gears-logo.png",
  telephone: "+91-9943917774",
  email: "marketing@gishnugears.in",
  address: {
    // As printed in the site footer.
    streetAddress: "S.F.NO.796, Door No.3/217K, Avinashi Road, Near Hotel Le Meridian, Neelambur",
    addressLocality: "Coimbatore",
    addressRegion: "Tamil Nadu",
    postalCode: "641062",
    addressCountry: "IN",
  },
  geo: { latitude: 11.0593088, longitude: 77.079366 },
  openingHours: { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "08:30", closes: "18:00" },
  googleMapsUrl:
    "https://www.google.com/maps/place/Gishnu+Gears+(P)+Ltd/@11.0593088,77.0767911,17z/data=!4m7!3m6!1s0x3ba857dddc0e2ea1:0x346c356b8f0802d5!4b1!8m2!3d11.0593088!4d77.079366!16s%2Fg%2F11b5wnl1gq",
  sameAs: [
    "https://www.linkedin.com/company/gishnu-gears/",
    "https://www.facebook.com/gishnugears.in/",
    "https://www.youtube.com/channel/UC7lr-tXnGkyKBBSXh0EF0hg",
  ],
  certifications: ["ISO 9001:2015"],
  standards: ["DIN", "AGMA"],
  locations: ["Coimbatore", "Erode"],
  /** Parent company (confirmed by the client). Name and address as shown on the site's map card. */
  parentOrganization: {
    name: "MM Gears (P) Ltd",
    address: {
      streetAddress: "Avinashi Road, Cexus Nagar, Neelambur",
      addressLocality: "Coimbatore",
      addressRegion: "Tamil Nadu",
      postalCode: "641062",
      addressCountry: "IN",
    },
  },
} as const;

/** Default Open Graph / Twitter share image (1200×630). */
export const OG_IMAGE = { url: "/og-image.jpg", width: 1200, height: 630, alt: "Gishnu Gears – industrial gearbox manufacturer, Coimbatore" };
