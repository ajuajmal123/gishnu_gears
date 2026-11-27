# SEO / AEO / GEO content: decisions and drafts

All copy below uses only facts already shown on the website.

**Status (27-11-2026):**
- **Part 1 (titles and descriptions): APPROVED** and live in `src/data/seo.ts`. They reach search engines once `NEXT_PUBLIC_ALLOW_INDEXING=true`.
- **Parts 2–4 (summaries, FAQ, About paragraph): NOT approved for the site.** They are kept here as drafts only, with no visible text changes. The same facts are used only in the JSON-LD structured data and `/llms.txt`.
- **Part 5** lists what is still waiting for the client.

---

## 1. Page titles and meta descriptions

Each title is followed by " | Gishnu Gears", for 51–60 characters in total. Descriptions are 147–160 characters.

| Page | Title | Meta description |
|---|---|---|
| `/` | Industrial Gearbox Manufacturer in Coimbatore | ISO 9001:2015 certified industrial gearbox manufacturer in Coimbatore since 1995, making standard and customized gearboxes, precision gears and components. |
| `/infrastructure` | CNC Gear Manufacturing Facility, Coimbatore | 1,00,000 sq ft ISO 9001:2015 gear manufacturing facility in Coimbatore and Erode with 40+ CNC and precision machines for hobbing, shaping, grinding and testing. |
| `/products/standard` | Standard Helical, Bevel & Worm Gearboxes | Standard industrial gearboxes by Gishnu Gears, Coimbatore: B1, G, GAL, H, A, T and L series helical, bevel and worm gear units built for heavy-duty industry. |
| `/products/custom` | Customized Gearboxes, Engineered to Order | Custom gearboxes made to your gear ratio, power output and mounting dimensions: B0 series, Z project gearboxes, M series bevel helical and MSO overhaul service. |
| `/products/components` | Precision Gears & Machined Components | Spur, helical and spiral bevel gear sets, worm shafts, aluminium and casting machined parts, and spare gears for domestic and export markets, from Coimbatore. |
| `…/standard/b1-series` | B1 Series (GB1 65–260) Standard Gearboxes | B1 Series GB1 standard industrial gearboxes in sizes 65 to 260, with heavy-duty housing and optimal torque transfer for manufacturing machinery. Gishnu Gears. |
| `…/standard/g-series` | G Series GU & GV Industrial Gearboxes | G Series standard gearboxes: GU 162–337, GU 400–1000 and vertical GV 400–900 models with a compact footprint, high efficiency and low-noise operation. |
| `…/standard/gal-series` | GAL Series GMRV 30–150 Standard Gearboxes | GAL Series GMRV standard gearboxes, sizes 30 to 150, with extended durability, vibration damping and enhanced thermal dissipation for continuous loads. |
| `…/standard/h-series` | H Series Inline Helical Speed Reducers | H Series GH 20–80 inline coaxial helical speed reducers, up to 400 RPM output and 12,000 Nm torque, for conveyor rollers, lifts and packaging machinery. |
| `…/standard/a-series` | A Series Epoxy-Coated Gearboxes (A3H, GBH) | A Series gearboxes (A1, A3H, A3HA, A4, GBH 200, GBH 300) with salinity epoxy coat and dual oil seals, built for harsh environments and heavy duty cycles. |
| `…/standard/t-series` | T Series Modular Gearbox Motors 1–10 HP | T Series modular gearbox motors from 1 HP to 10 HP with high-ratio capability, universal mounting options and high overload capacity. By Gishnu Gears. |
| `…/standard/l-series` | L Series Right-Angle Slew Drive Gearboxes | L Series slew drive right-angle gearboxes for precise angular torque transfer in space-constrained layouts, with compact design and high static load rating. |
| `…/custom/b0-series` | B0 Series Customized Gearboxes (B01–B08) | B0 Series customized gearboxes, models B01 to B08 including A and M variants, built with customizable ratios and high mechanical capability by Gishnu Gears. |
| `…/custom/z-series` | Z Series Project-Based Customized Gearboxes | Z Series project-based customized gearboxes from Gishnu Gears, Coimbatore, engineered to tailored specifications for individual industrial projects. |
| `…/custom/m-series` | M Series Custom Bevel Helical Gearboxes | M Series customized gearboxes in parallel helical, bevel helical and special worm types, engineered by Gishnu Gears for versatile industrial deployment. |
| `…/custom/mso-series` | Gearbox Maintenance, Service & Overhaul | MSO Series: maintenance, service and overhaul of gearboxes and transmission units, including retrofits and component overhaul, by Gishnu Gears, Coimbatore. |
| `…/components/c-series` | C Series Aluminium & Casting Machined Parts | C Series exclusive aluminium and casting machined components, including transfer housings, precision machined by Gishnu Gears in Coimbatore, Tamil Nadu. |
| `…/components/o-series` | O Series Spare Gears for Domestic Market | O Series spare gears for domestic applications with high availability, manufactured by Gishnu Gears, an ISO 9001:2015 certified gear maker in Coimbatore. |
| `…/components/o1-series` | O1 Series Export-Quality Spare Gears | O1 Series premium export-quality spare gears for the international market, manufactured by ISO 9001:2015 certified Gishnu Gears in Coimbatore, Tamil Nadu. |
| `…/components/j-series` | J Series Job-Order Gear Sets & Worm Shafts | J Series job-order gear components: spur, helical and spiral bevel gear spare sets and precision-ground worm shafts, built to your custom specifications. |
| `…/components/r-series` | R Series Railway, Defence & Aerospace Gears | R Series high-precision gears, components and gear units for railway, defence and aerospace applications, engineered by Gishnu Gears in Coimbatore. |

> The O1 description no longer says "made to DIN and AGMA standards". The site only states this for gearboxes in general, not for O1 spare gears.

---

## 2. Answer-first summaries: NOT APPROVED (draft only)

Each summary is 2–3 sentences that answer "What is it and what is it used for?". If approved, each would go directly under the page's heading.

### Divisions
- **Standard Gearboxes:** Gishnu Gears' standard gearboxes are ready-to-specify helical, bevel and worm transmission units for continuous industrial manufacturing. The range covers the B1, G, GAL, H, A, T and L series, from compact speed reducers and gearbox motors to right-angle slew drives, all built in an ISO 9001:2015 certified plant in Coimbatore.
- **Customized Gearboxes:** Customized gearboxes are high-torque, multi-stage drives engineered to a customer's exact gear ratio, power output and mounting dimensions. Gishnu Gears builds them as the B0 series, project-based Z series and M series (parallel helical, bevel helical and special worm), and also offers maintenance, service and overhaul through the MSO series.
- **Gears and Components:** This division supplies precision-machined gears and parts: aluminium and casting machined components such as transfer housings (C series), spare gears for domestic (O series) and international (O1 series) markets, job-order spur, helical and spiral bevel gear sets and worm shafts (J series), and gears and components for railway, defence and aerospace applications (R series).

### Series
- **B1 Series:** The B1 Series (GB1 65 to 260) is a standard industrial gearbox for seamless power transmission across manufacturing machinery. It has a heavy-duty housing and is designed for optimal torque transfer.
- **G Series:** The G Series is a precision-machined standard gearbox range for smooth, reliable variable-speed applications. It includes GU 162–337, GU 400–1000 and vertical-mounting GV 400–900 models with a compact footprint and low-noise operation.
- **GAL Series:** The GAL Series (GMRV 30 to 150) is a standard gearbox with superior heat management for continuous load-bearing environments. It offers extended durability, vibration damping and enhanced thermal dissipation.
- **H Series:** The H Series (GH 20 to 80) is an inline coaxial helical speed reducer for heavy industrial conveyor rollers, lifts and packaging machinery. It delivers output speeds up to 400 RPM and torque up to 12,000 Nm.
- **A Series:** The A Series (A1, A3H, A3HA, A4, GBH 200 and GBH 300) is a high-integrity gear unit built for harsh external environments and heavy duty cycles. It features a salinity epoxy coat and dual oil seals, with output options from 105 to 130 RPM.
- **T Series:** The T Series is a modular gearbox motor range from 1 HP to 10 HP, designed for complex industrial transmission routing. It offers high-ratio capability, universal mounting options and high overload capacity.
- **L Series:** The L Series slew drive is a right-angle transmission for precise angular torque transfer in space-constrained layouts. It combines a compact structural design with a high static load rating.
- **B0 Series:** The B0 Series is a customized gearbox range (models B01 to B08, including A and M variants) designed for precision requirements. Gear ratios are customizable.
- **Z Series:** The Z Series covers project-based customized gearboxes, built to tailored specifications for an individual customer project.
- **M Series:** The M Series provides customized gearboxes in parallel helical, bevel helical and special worm configurations for versatile industrial deployment.
- **MSO Series:** The MSO Series is Gishnu Gears' service division for maintenance, service and overhaul of transmission units, including retrofits and component overhauls.
- **C Series:** The C Series covers exclusive aluminium and casting machined components, such as transfer housings, precision machined to specification.
- **O Series:** The O Series supplies spare gears for domestic applications, with high availability.
- **O1 Series:** The O1 Series supplies export-quality spare gears for international applications.
- **J Series:** The J Series covers job-order gear components built to the customer's specification: spur, helical and spiral bevel gear spare sets, and precision-ground worm shafts for high gear reduction.
- **R Series:** The R Series provides high-precision gears, components and gear units for specialized railway, defence and aerospace applications.

---

## 3. FAQ: NOT APPROVED (draft only, so no FAQPage schema)

If approved, this would be a visible FAQ section. FAQPage schema would be added at the same time; Google only accepts FAQ schema when the questions are visible on the page.

1. **What products does Gishnu Gears manufacture?**
   Gishnu Gears manufactures three product divisions:
   - Standard Gearboxes: B1, G, GAL, H, A, T and L series
   - Customized Gearboxes: B0, Z and M series, plus MSO maintenance, service and overhaul
   - Gears and Components: C, O, O1, J and R series, including transfer housings, spare gears, spur, helical and spiral bevel gear sets and worm shafts

2. **Can you build a gearbox to my exact specifications?**
   Yes. Customized gearboxes are engineered to your gear ratio, power output and mounting dimensions. Every project starts with analysis of your requirements, gear-ratio calculation and finalised technical drawings, with prototype development where required.

3. **Which industries do you serve?**
   B2B industrial, aquaculture and commercial manufacturing customers, including applications such as conveyor rollers, lifts and packaging machinery. The R Series serves railway, defence and aerospace applications.

4. **What quality standards do you follow?**
   - The Quality Management System is ISO 9001:2015 certified.
   - Gearboxes follow DIN and AGMA standards.
   - Every gearbox passes a multi-stage inspection, from raw-material verification through load, noise, backlash and efficiency testing to final QA.
   - Internal and external audits are carried out regularly.

5. **What materials and finishes do you use?**
   Certified raw materials are sourced from approved vendors to meet mechanical and metallurgical specifications. The C Series uses aluminium and casting components. Special processes include heat treatment, surface hardening and protective finishes such as powder coating.
   → *NEEDS CLIENT INPUT: specific gear materials or steel grades, if the client wants to state them.*

6. **Do you export and deliver internationally?**
   Yes. Gishnu Gears serves customers in 20+ countries, including the USA, Europe and Southeast Asia, with export-standard packing and safe delivery worldwide.
   → *NEEDS CLIENT INPUT: typical lead times. Do not publish lead-time wording until supplied.*

7. **Do you repair or overhaul existing gearboxes?**
   Yes. The MSO Series provides maintenance, service and overhaul of transmission units, including retrofits and component overhauls.

8. **How do I request a quote?**
   - Use **Submit Enquiry** on any product, or the Contact form on the homepage.
   - Or call +91-9943917774 or email marketing@gishnugears.in, Monday to Saturday, 8:30 AM to 6:00 PM IST.
   - An application engineer will respond within 24 hours.

**Not drafted, because the site has no supporting content (NEEDS CLIENT INPUT):** minimum order quantity, lead times, warranty terms, pricing.

---

## 4. About / entity summary: NOT APPROVED (draft only)

The existing About paragraph doesn't say *where* the company is, and "since 1995" only appears in the gold sub-heading. For AI and search systems, one paragraph that states who, what, where and since when is the strongest signal. Draft:

> Gishnu Gears is an ISO 9001:2015 certified industrial gearbox manufacturer based in Coimbatore, Tamil Nadu, India. Since 1995, it has designed and manufactured standard gearboxes, customized high-torque gearboxes, and precision gears and components from 1,00,000 sq ft of manufacturing plants in Coimbatore and Erode. It serves industrial, aquaculture and commercial manufacturing customers in 20+ countries, including the USA, Europe and Southeast Asia.

Options:
- **(a)** Replace the current About paragraph with this one. The paragraph is about the same length, so the layout stays the same.
- **(b)** Leave the site unchanged. The same facts are already in the JSON-LD and `/llms.txt`.

---

## 5. NEEDS CLIENT INPUT

| # | Item | Where it appears |
|---|---|---|
| 1 | **Production units: two or three?** The Infrastructure page text says "three production units" but its stats panel says "2 Manufacturing Units". | `/infrastructure` |
| 2 | **"Le Meridian" or "Le Meridien"?** The footer says "Near Hotel Le Meridian"; the map card says "Near Hotel Le Meridien". The hotel brand is spelled *Le Méridien*. | Footer, map card |
| 3 | **Address order.** The footer says "S.F.NO.796, Door No.3/217K, Avinashi road…"; the map card says "Door No.3, S.F.NO.796, Avinashi Rd…". The door number also differs: "3/217K" vs "3". Schema and llms.txt currently use the footer version. | Footer, map card, JSON-LD |
| 4 | ~~MM Gears (P) Ltd relationship~~ **Resolved:** MM Gears (P) Ltd is the parent company. It is added as `parentOrganization` in the JSON-LD and mentioned in `/llms.txt`, with no visible change. | Contact map |
| 5 | **Privacy Policy / Terms of Use** links go to `#`. The new consent line under each form makes a real privacy policy more important. | Footer |
| 6 | **B06 and B08 use the same photo** (the files are byte-identical). | Custom → B0 Series |
| 7 | **"INDUSTRIAL PLANETARY GEARBOX"** appears only as text inside the About collage image (`gearbox-cad.webp`). If the client makes planetary gearboxes, this should be stated in real text and added to the catalogue. | Homepage About |
| 8 | ~~Clickable phone/email~~ **Done:** the footer phone is now a `tel:` link and the email a `mailto:` link, with the same appearance (only the pointer cursor changes). **Still open:** no WhatsApp link yet. | Footer |
| 9 | ~~AI crawlers~~ **Confirmed:** keep GPTBot, ClaudeBot, PerplexityBot and Google-Extended allowed. | `/robots.txt` |
| 10 | Material grades, lead times, MOQ, warranty: see FAQ. | — |
| 11 | **Legal name.** Is it "Gishnu Gears Private Limited" (as the footer, copyright line and About paragraph show) or "Gishnu Gears (P) Ltd" (as the map card shows)? Until confirmed, the structured data, `/llms.txt` and web manifest use just "Gishnu Gears". The visible text is unchanged. | Footer, About, map card |
