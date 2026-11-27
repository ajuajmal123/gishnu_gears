/**
 * Page titles and meta descriptions — DRAFT, awaiting client approval.
 * Written only from facts already shown on the site.
 *
 * Titles are given WITHOUT the " | Gishnu Gears" suffix; the root layout's
 * title template appends it (target 50–60 characters in total).
 * Descriptions target 140–160 characters.
 */

export interface PageSeo {
  title: string;
  description: string;
}

export const TITLE_SUFFIX = " | Gishnu Gears";

export const homeSeo: PageSeo = {
  title: "Industrial Gearbox Manufacturer in Coimbatore",
  description:
    "ISO 9001:2015 certified industrial gearbox manufacturer in Coimbatore since 1995, making standard and customized gearboxes, precision gears and components.",
};

export const infrastructureSeo: PageSeo = {
  title: "CNC Gear Manufacturing Facility, Coimbatore",
  description:
    "1,00,000 sq ft ISO 9001:2015 gear manufacturing facility in Coimbatore and Erode with 40+ CNC and precision machines for hobbing, shaping, grinding and testing.",
};

export const categorySeo: Record<string, PageSeo> = {
  standard: {
    title: "Standard Helical, Bevel & Worm Gearboxes",
    description:
      "Standard industrial gearboxes by Gishnu Gears, Coimbatore: B1, G, GAL, H, A, T and L series helical, bevel and worm gear units built for heavy-duty industry.",
  },
  custom: {
    title: "Customized Gearboxes, Engineered to Order",
    description:
      "Custom gearboxes made to your gear ratio, power output and mounting dimensions: B0 series, Z project gearboxes, M series bevel helical and MSO overhaul service.",
  },
  components: {
    title: "Precision Gears & Machined Components",
    description:
      "Spur, helical and spiral bevel gear sets, worm shafts, aluminium and casting machined parts, and spare gears for domestic and export markets, from Coimbatore.",
  },
};

export const seriesSeo: Record<string, PageSeo> = {
  "b1-series": {
    title: "B1 Series (GB1 65–260) Standard Gearboxes",
    description:
      "B1 Series GB1 standard industrial gearboxes in sizes 65 to 260, with heavy-duty housing and optimal torque transfer for manufacturing machinery. Gishnu Gears.",
  },
  "g-series": {
    title: "G Series GU & GV Industrial Gearboxes",
    description:
      "G Series standard gearboxes: GU 162–337, GU 400–1000 and vertical GV 400–900 models with a compact footprint, high efficiency and low-noise operation.",
  },
  "gal-series": {
    title: "GAL Series GMRV 30–150 Standard Gearboxes",
    description:
      "GAL Series GMRV standard gearboxes, sizes 30 to 150, with extended durability, vibration damping and enhanced thermal dissipation for continuous loads.",
  },
  "h-series": {
    title: "H Series Inline Helical Speed Reducers",
    description:
      "H Series GH 20–80 inline coaxial helical speed reducers, up to 400 RPM output and 12,000 Nm torque, for conveyor rollers, lifts and packaging machinery.",
  },
  "a-series": {
    title: "A Series Epoxy-Coated Gearboxes (A3H, GBH)",
    description:
      "A Series gearboxes (A1, A3H, A3HA, A4, GBH 200, GBH 300) with salinity epoxy coat and dual oil seals, built for harsh environments and heavy duty cycles.",
  },
  "t-series": {
    title: "T Series Modular Gearbox Motors 1–10 HP",
    description:
      "T Series modular gearbox motors from 1 HP to 10 HP with high-ratio capability, universal mounting options and high overload capacity. By Gishnu Gears.",
  },
  "l-series": {
    title: "L Series Right-Angle Slew Drive Gearboxes",
    description:
      "L Series slew drive right-angle gearboxes for precise angular torque transfer in space-constrained layouts, with compact design and high static load rating.",
  },
  "b0-series": {
    title: "B0 Series Customized Gearboxes (B01–B08)",
    description:
      "B0 Series customized gearboxes, models B01 to B08 including A and M variants, built with customizable ratios and high mechanical capability by Gishnu Gears.",
  },
  "z-series": {
    title: "Z Series Project-Based Customized Gearboxes",
    description:
      "Z Series project-based customized gearboxes from Gishnu Gears, Coimbatore, engineered to tailored specifications for individual industrial projects.",
  },
  "m-series": {
    title: "M Series Custom Bevel Helical Gearboxes",
    description:
      "M Series customized gearboxes in parallel helical, bevel helical and special worm types, engineered by Gishnu Gears for versatile industrial deployment.",
  },
  "mso-series": {
    title: "Gearbox Maintenance, Service & Overhaul",
    description:
      "MSO Series: maintenance, service and overhaul of gearboxes and transmission units, including retrofits and component overhaul, by Gishnu Gears, Coimbatore.",
  },
  "c-series": {
    title: "C Series Aluminium & Casting Machined Parts",
    description:
      "C Series exclusive aluminium and casting machined components, including transfer housings, precision machined by Gishnu Gears in Coimbatore, Tamil Nadu.",
  },
  "o-series": {
    title: "O Series Spare Gears for Domestic Market",
    description:
      "O Series spare gears for domestic applications with high availability, manufactured by Gishnu Gears, an ISO 9001:2015 certified gear maker in Coimbatore.",
  },
  "o1-series": {
    title: "O1 Series Export-Quality Spare Gears",
    description:
      "O1 Series premium export-quality spare gears for the international market, manufactured by ISO 9001:2015 certified Gishnu Gears in Coimbatore, Tamil Nadu.",
  },
  "j-series": {
    title: "J Series Job-Order Gear Sets & Worm Shafts",
    description:
      "J Series job-order gear components: spur, helical and spiral bevel gear spare sets and precision-ground worm shafts, built to your custom specifications.",
  },
  "r-series": {
    title: "R Series Railway, Defence & Aerospace Gears",
    description:
      "R Series high-precision gears, components and gear units for railway, defence and aerospace applications, engineered by Gishnu Gears in Coimbatore.",
  },
};

export const notFoundSeo: PageSeo = {
  title: "Page Not Found",
  description: "The page you are looking for does not exist. Browse Gishnu Gears standard gearboxes, customized gearboxes, gears and components, or contact us.",
};
