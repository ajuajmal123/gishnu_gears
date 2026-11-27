import { categories, categoryPath, seriesPath } from "@/data/products";
import { categorySeo } from "@/data/seo";
import { COMPANY, absoluteUrl } from "@/lib/site";

/**
 * /llms.txt — plain-language summary for AI systems (https://llmstxt.org).
 * Served as a route (not a static file in /public) so every URL uses NEXT_PUBLIC_SITE_URL.
 * Only facts shown on the site are used.
 */
export const dynamic = "force-static";

export function GET() {
  const a = COMPANY.address;
  const lines: string[] = [
    `# ${COMPANY.name}`,
    "",
    `> ${COMPANY.name} is an ISO 9001:2015 certified manufacturer of standard industrial gearboxes, customized high-torque gear drives, and precision gears & components, based in Coimbatore, Tamil Nadu, India, delivering precision gearbox solutions since ${COMPANY.foundingYear}.`,
    "",
    "## Key facts",
    "",
    `- Parent company: ${COMPANY.parentOrganization.name} (Coimbatore)`,
    `- Founded: ${COMPANY.foundingYear} (30+ years of industry experience)`,
    "- Certification: ISO 9001:2015 Quality Management System; gearboxes built to DIN and AGMA standards",
    "- Facilities: 1,00,000 sq ft of manufacturing plants in Coimbatore and Erode, Tamil Nadu, with 40+ CNC and precision machines",
    "- Export reach: 20+ countries, serving the USA, Europe and Southeast Asia",
    "- Sectors served: B2B industrial, aquaculture and commercial manufacturing; railway, defence and aerospace applications (R Series)",
    "",
    "## Product divisions and series",
    "",
  ];
  for (const c of categories) {
    lines.push(`### [${c.title}](${absoluteUrl(categoryPath(c.id))})`, "", categorySeo[c.id]?.description ?? c.description, "");
    for (const s of c.series) lines.push(`- [${s.name}](${absoluteUrl(seriesPath(c.id, s.slug))}): ${s.description}`);
    lines.push("");
  }
  lines.push(
    "## Pages",
    "",
    `- [Home](${absoluteUrl("/")}): company overview, product divisions and enquiry form`,
    `- [Infrastructure](${absoluteUrl("/infrastructure")}): manufacturing facility, CNC machines, ISO 9001:2015 quality process`,
    "",
    "## Contact",
    "",
    `- Company: ${COMPANY.name}`,
    `- Parent company: ${COMPANY.parentOrganization.name}, ${COMPANY.parentOrganization.address.streetAddress}, ${COMPANY.parentOrganization.address.addressLocality} ${COMPANY.parentOrganization.address.postalCode}, ${COMPANY.parentOrganization.address.addressRegion}, India`,
    `- Address: ${a.streetAddress}, ${a.addressLocality} ${a.postalCode}, ${a.addressRegion}, India`,
    `- Phone: ${COMPANY.telephone}`,
    `- Email: ${COMPANY.email}`,
    "- Hours: Monday to Saturday, 8:30 AM to 6:00 PM IST",
    `- LinkedIn: ${COMPANY.sameAs[0]}`,
    `- Facebook: ${COMPANY.sameAs[1]}`,
    `- YouTube: ${COMPANY.sameAs[2]}`,
    ""
  );
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
