/**
 * Single source of truth for the product catalogue.
 * Used by the products UI, sitemap, JSON-LD, page metadata and /llms.txt.
 */

export interface Product {
  id: string;
  name: string;
  specs: string[];
  description: string;
  image?: string;
  models?: string[];
}

export interface Series {
  id: string;
  name: string;
  /** URL segment: /products/<category>/<slug> */
  slug: string;
  specs: string[];
  description: string;
  image?: string;
  products: Product[];
}

export type CategoryId = "standard" | "custom" | "components";

export interface Category {
  /** Also the URL segment: /products/<id> */
  id: CategoryId;
  title: string;
  description: string;
  series: Series[];
}

export const categories: Category[] = [
    {
      id: "standard",
      title: "Standard Gearboxes",
      description: "Helical, bevel, and worm transmission gearsets engineered for high durability.",
      series: [
        {
          id: "std-b1",
          name: "B1-SERIES",
          slug: "b1-series",
          specs: ["Heavy-duty housing", "High mechanical capability", "Optimal torque transfer"],
          description: "Industrial standard gearbox designed for seamless power transmission across manufacturing machinery.",
          image: "/products/b1-series/gb1-gearbox-cutout.webp",
          products: [
            {
              id: 'gb1-65-260',
              name: 'GB1 65 to 260',
              specs: ['Size Range: 65 to 260', 'Heavy-duty housing', 'Optimal torque transfer'],
              description: 'GB1 model standard industrial gearbox series spanning sizes 65 to 260.',
              image: '/products/b1-series/gb1-gearbox-cutout.webp',
              models: ['GB1 - 65', 'GB1 - 90', 'GB1 - 120', 'GB1 - 140', 'GB1 - 260'],
            }
          ],
        },
        {
          id: "std-g",
          name: "G-SERIES",
          slug: "g-series",
          specs: ["Compact footprint", "High efficiency design", "Low-noise operation"],
          description: "Precision-machined standard gearbox optimized for smooth and reliable variable speed applications.",
          image: "/products/g-series/gu-400-1000-cutout.webp",
          products: [
            {
              id: 'gu-162-337',
              name: 'GU - 162 - 337',
              specs: ['Size Range: 162 to 337', 'Compact footprint', 'High efficiency design'],
              description: 'GU model standard industrial gearbox series spanning sizes 162 to 337.',
              image: '/products/g-series/gu-162-337-cutout.webp',
              models: ['GU - 162', 'GU - 200', 'GU - 237', 'GU - 287', 'GU - 300', 'GU - 337'],
            },
            {
              id: 'gu-400-1000',
              name: 'GU - 400 - 1000',
              specs: ['Size Range: 400 to 1000', 'Compact footprint', 'Low-noise operation'],
              description: 'GU model standard industrial gearbox series spanning sizes 400 to 1000.',
              image: '/products/g-series/gu-400-1000-cutout.webp',
              models: ['GU - 400', 'GU - 500', 'GU - 600', 'GU - 700', 'GU - 800', 'GU - 1000'],
            },
            {
              id: 'gv-400-900',
              name: 'GV - 400 - 900',
              specs: ['Size Range: 400 to 900', 'Vertical mounting design', 'High efficiency'],
              description: 'GV model standard vertical gearbox series spanning sizes 400 to 900.',
              image: '/products/g-series/gv-400-900-cutout.webp',
              models: ['GV - 400', 'GV - 500', 'GV - 600', 'GV - 700', 'GV - 800', 'GV - 900'],
            },
          ],
        },
        {
          id: "std-gal",
          name: "GAL-SERIES",
          slug: "gal-series",
          specs: ["Extended durability", "Vibration damping", "Enhanced thermal dissipation"],
          description: "Advanced standard gearbox unit featuring superior heat management for continuous load bearing environments.",
          image: "/products/gal-series/gal-40-90-blue-powder-coated-cutout.webp",
          products: [
            { id: 'gal-gmrv', name: 'GMRV 30 - 150', specs: ['Size Range: 30 - 150', 'Extended durability', 'Enhanced thermal dissipation'], description: 'GMRV model standard gearbox series spanning sizes 30 to 150.', image: '/products/gal-series/gal-40-90-blue-powder-coated-cutout.webp', models: ['GMRV - 30', 'GMRV - 40', 'GMRV - 50', 'GMRV - 63', 'GMRV - 75', 'GMRV - 90', 'GMRV - 110', 'GMRV - 130', 'GMRV - 150'] }
          ],
        },
        {
          id: "std-h",
          name: "H-SERIES",
          slug: "h-series",
          specs: ["Inline coaxial layout", "Output speed: up to 400 RPM", "Torque: up to 12,000 Nm"],
          description: "Robust helical speed reducer engineered for heavy industrial conveyor rollers, lifts, and packaging aggregates.",
          image: "/products/h-series/gh-20-80-rear-cutout.webp",
          products: [
            { id: 'h-0', name: 'GH - 20 (ALM)', specs: ['Size: 20 (ALM)', 'Inline coaxial layout'], description: 'GH model helical speed reducer, size 20 (ALM).', image: '/products/h-series/gh-20-80-rear-cutout.webp' },
            { id: 'h-25-80', name: 'GH 25 - 80', specs: ['Size Range: 25 - 80', 'Inline coaxial layout'], description: 'GH model helical speed reducer series spanning sizes 25 to 80.', image: '/products/h-series/gh-20-80-rear-cutout.webp', models: ['GH - 25', 'GH - 30', 'GH - 35', 'GH - 40', 'GH - 50', 'GH - 60', 'GH - 80'] }
          ],
        },
        {
          id: "std-a",
          name: "A-SERIES",
          slug: "a-series",
          specs: ["Salinity epoxy coat", "Dual-oil seals", "Efficiency: 98.2%"],
          description: "High-integrity gear unit built to endure harsh external environments and heavy duty cycles.",
          image: "/products/a-series/a3-gearbox-cutout.webp",
          products: [
            {
              id: 'a3h-105-130',
              name: 'A3H 105 - 130 RPM',
              specs: ['RPM Range: 105 - 130 RPM', 'Salinity epoxy coat', 'Dual-oil seals'],
              description: 'A3H model standard gearbox series spanning 105 to 130 RPM.',
              image: '/products/a-series/a3-gearbox-cutout.webp',
              models: ['A3H - 105 RPM', 'A3H - 115 RPM', 'A3H - 130 RPM'],
            },
            {
              id: 'a3ha-105-115',
              name: 'A3HA 105 - 115 RPM',
              specs: ['RPM Range: 105 - 115 RPM', 'Salinity epoxy coat', 'Dual-oil seals'],
              description: 'A3HA model standard gearbox series spanning 105 to 115 RPM.',
              image: '/products/a-series/a3-gearbox-cutout.webp',
              models: ['A3HA - 105 RPM', 'A3HA - 115 RPM'],
            },
            {
              id: 'gbh-200-105-115',
              name: 'GBH 200 105 - 115 RPM',
              specs: ['RPM Range: 105 - 115 RPM', 'Salinity epoxy coat', 'High mechanical strength'],
              description: 'GBH 200 model standard gearbox series spanning 105 to 115 RPM.',
              image: '/products/a-series/gbh-200-300-gearbox-cutout.webp',
              models: ['GBH 200 - 105 RPM', 'GBH 200 - 115 RPM'],
            },
            {
              id: 'gbh-300-105-115',
              name: 'GBH 300 105 - 115 RPM',
              specs: ['RPM Range: 105 - 115 RPM', 'Salinity epoxy coat', 'High mechanical strength'],
              description: 'GBH 300 model standard gearbox series spanning 105 to 115 RPM.',
              image: '/products/a-series/gbh-200-300-gearbox-cutout.webp',
              models: ['GBH 300 - 105* RPM', 'GBH 300 - 115* RPM'],
            },
            {
              id: 'a-addn-0',
              name: 'A4 - 105 RPM*',
              specs: ['RPM: 105*', 'Salinity epoxy coat'],
              description: 'A4 model with 105 RPM*.',
              image: '/products/a-series/a4-105-rpm-cutout.webp',
            },
            {
              id: 'a-addn-1',
              name: 'A1 - 105 RPM',
              specs: ['RPM: 105', 'Salinity epoxy coat'],
              description: 'A1 model with 105 RPM.',
              image: '/products/a-series/a1-105-rpm-cutout.webp',
            },
          ],
        },
        {
          id: "std-t",
          name: "T-SERIES",
          slug: "t-series",
          specs: ["High-ratio capabilities", "Universal mounting options", "High overload capacity"],
          description: "Modular standard gearbox providing extreme adaptability for complex industrial transmission routing.",
          image: "/products/t-series/t-series-gearbox-motor-cutout.webp",
          products: [
            { id: 't-0', name: '1 HP Motor', specs: ['Power: 1 HP', 'High-ratio capabilities'], description: 'T-Series modular gearbox motor, 1 HP.', image: '/products/t-series/t-series-gearbox-motor-cutout.webp' },
            { id: 't-1', name: '1.5 HP Motor', specs: ['Power: 1.5 HP', 'High-ratio capabilities'], description: 'T-Series modular gearbox motor, 1.5 HP.', image: '/products/t-series/t-series-gearbox-motor-cutout.webp' },
            { id: 't-2', name: '2 HP Motor', specs: ['Power: 2 HP', 'High-ratio capabilities'], description: 'T-Series modular gearbox motor, 2 HP.', image: '/products/t-series/t-series-gearbox-motor-cutout.webp' },
            { id: 't-3', name: '3 HP Motor', specs: ['Power: 3 HP', 'High-ratio capabilities'], description: 'T-Series modular gearbox motor, 3 HP.', image: '/products/t-series/t-series-gearbox-motor-cutout.webp' },
            { id: 't-4', name: '5 HP Motor', specs: ['Power: 5 HP', 'High-ratio capabilities'], description: 'T-Series modular gearbox motor, 5 HP.', image: '/products/t-series/t-series-gearbox-motor-cutout.webp' },
            { id: 't-5', name: '7.5 HP Motor', specs: ['Power: 7.5 HP', 'High-ratio capabilities'], description: 'T-Series modular gearbox motor, 7.5 HP.', image: '/products/t-series/t-series-gearbox-motor-cutout.webp' },
            { id: 't-6', name: '10 HP Motor', specs: ['Power: 10 HP', 'High-ratio capabilities'], description: 'T-Series modular gearbox motor, 10 HP.', image: '/products/t-series/t-series-gearbox-motor-cutout.webp' }
          ],
        },
        {
          id: "std-l",
          name: "L-SERIES",
          slug: "l-series",
          specs: ["Right angle orientation", "Compact structural design", "High static load rating"],
          description: "Right-angle transmission system built for precise angular torque transfer in space-constrained layouts.",
          image: "/products/l-series/slew-drive-cutout.webp",
          products: [{ id: 'l-slew', name: 'Slew Drive Series', specs: ['Right angle orientation', 'High static load'], description: 'Slew Drive right-angle transmission system.', image: '/products/l-series/slew-drive-cutout.webp' }],
        },
      ],
    },
    {
      id: "custom",
      title: "Customized Gearboxes",
      description: "Tailored multi-stage high-torque drives engineered for custom applications.",
      series: [
        {
          id: "cst-b0",
          name: "B0-SERIES",
          slug: "b0-series",
          specs: ["Customizable ratios", "High mechanical capability"],
          description: "Customized standard gearbox designed for precision requirements.",
          image: "/products/b0-series/b01-cutout.webp",
          products: [
            { id: 'b0-0', name: 'B01', specs: ['Model: B01', 'Custom built'], description: 'B0-Series customized gearbox, model B01.', image: '/products/b0-series/b01-cutout.webp' },
            { id: 'b0-1', name: 'B02', specs: ['Model: B02', 'Custom built'], description: 'B0-Series customized gearbox, model B02.', image: '/products/b0-series/b02-cutout.webp' },
            { id: 'b0-3', name: 'B03A', specs: ['Model: B03A', 'Custom built'], description: 'B0-Series customized gearbox, model B03A.', image: '/products/b0-series/b03a-b03m-cutout.webp' },
            { id: 'b0-4', name: 'B03M', specs: ['Model: B03M', 'Custom built'], description: 'B0-Series customized gearbox, model B03M.', image: '/products/b0-series/b03a-b03m-cutout.webp' },
            { id: 'b0-6', name: 'B04A', specs: ['Model: B04A', 'Custom built'], description: 'B0-Series customized gearbox, model B04A.', image: '/products/b0-series/b04a-b04m-cutout.webp' },
            { id: 'b0-7', name: 'B04M', specs: ['Model: B04M', 'Custom built'], description: 'B0-Series customized gearbox, model B04M.', image: '/products/b0-series/b04a-b04m-cutout.webp' },
            { id: 'b0-8', name: 'B05', specs: ['Model: B05', 'Custom built'], description: 'B0-Series customized gearbox, model B05.', image: '/products/b0-series/b05-cutout.webp' },
            { id: 'b0-9', name: 'B05JS', specs: ['Model: B05JS', 'Custom built'], description: 'B0-Series customized gearbox, model B05JS.', image: '/products/b0-series/b05-cutout.webp' },
            { id: 'b0-10', name: 'B06', specs: ['Model: B06', 'Custom built'], description: 'B0-Series customized gearbox, model B06.', image: '/products/b0-series/b06-cutout.webp' },
            { id: 'b0-11', name: 'B07A', specs: ['Model: B07A', 'Custom built'], description: 'B0-Series customized gearbox, model B07A.', image: '/products/b0-series/b07-cutout.webp' },
            { id: 'b0-12', name: 'B07M', specs: ['Model: B07M', 'Custom built'], description: 'B0-Series customized gearbox, model B07M.', image: '/products/b0-series/b07-cutout.webp' },
            { id: 'b0-13', name: 'B08', specs: ['Model: B08', 'Custom built'], description: 'B0-Series customized gearbox, model B08.', image: '/products/b0-series/b08-cutout.webp' }
          ],
        },
        {
          id: "cst-z",
          name: "Z-SERIES",
          slug: "z-series",
          specs: ["Project Based", "Tailored specifications"],
          description: "Project Based Products — Customized Gear Box.",
          image: "/products/z-series/3-stage-parallel-helical-cutout-2.webp",
          products: [
            { id: 'z-3sph', name: 'Customized Project Gearbox', specs: ['Type: Project Based', 'Custom limits'], description: 'Project based customized gearbox solutions.', image: '/products/z-series/3-stage-parallel-helical-cutout-2.webp' },
            { id: 'z-drw', name: 'Customized Project Gearbox', specs: ['Type: Project Based', 'Custom limits'], description: 'Project based customized gearbox solutions.', image: '/products/z-series/double-reduction-worm-cutout.webp' },
            { id: 'z-highline', name: 'Customized Project Gearbox', specs: ['Type: Project Based', 'Custom limits'], description: 'Project based customized gearbox solutions.', image: '/products/z-series/highline-cutout.webp' },
            { id: 'z-homag', name: 'Customized Project Gearbox', specs: ['Type: Project Based', 'Custom limits'], description: 'Project based customized gearbox solutions.', image: '/products/z-series/homag-single-stage-cutout.webp' },
            { id: 'z-marray', name: 'Customized Project Gearbox', specs: ['Type: Project Based', 'Custom limits'], description: 'Project based customized gearbox solutions.', image: '/products/z-series/marray-land-cutout.webp' },
            { id: 'z-1', name: 'Customized Project Gearbox', specs: ['Type: Project Based', 'Custom limits'], description: 'Project based customized gearbox solutions.', image: '/products/z-series/project-gearbox-1-cutout.webp' },
            { id: 'z-2', name: 'Customized Project Gearbox', specs: ['Type: Project Based', 'Custom limits'], description: 'Project based customized gearbox solutions.', image: '/products/z-series/project-gearbox-2-cutout.webp' },
            { id: 'z-3', name: 'Customized Project Gearbox', specs: ['Type: Project Based', 'Custom limits'], description: 'Project based customized gearbox solutions.', image: '/products/z-series/project-gearbox-3-cutout.webp' }
          ],
        },
        {
          id: "cst-m",
          name: "M-SERIES",
          slug: "m-series",
          specs: ["Multiple Types", "Versatile deployment"],
          description: "Customized Gearbox solutions including Parallel Helical, Bevel Helical, and more.",
          image: "/products/m-series/m-series-bevel-helical-cutout.webp",
          products: [
            { id: 'm-0', name: 'Parallel Helical', specs: ['Type: Parallel Helical', 'Custom built'], description: 'M-Series customized gearbox, Parallel Helical type.', image: '/products/m-series/m-series-parallel-helical-cutout.webp' },
            { id: 'm-1', name: 'Bevel Helical', specs: ['Type: Bevel Helical', 'Custom built'], description: 'M-Series customized gearbox, Bevel Helical type.', image: '/products/m-series/m-series-bevel-helical-cutout.webp' },
            { id: 'm-2', name: 'Special Worm', specs: ['Type: Special Worm', 'Custom built'], description: 'M-Series customized gearbox, Special Worm type.', image: '/products/m-series/m-series-bevel-helical-cutout.webp' },
          ],
        },
        {
          id: "cst-mso",
          name: "MSO-SERIES",
          slug: "mso-series",
          specs: ["Service division", "Retrofits & Overhauls"],
          description: "Maintenance, Service & Overhaul of transmission units.",
          image: "/products/mso-series/maintenance-service-overhaul.jpg",
          products: [
            { id: 'mso-1', name: 'Maintenance, Service & Overhaul', specs: ['Service: Maintenance', 'Component Overhaul'], description: 'Complete maintenance, service, and overhaul solutions.', image: '/products/mso-series/maintenance-service-overhaul.jpg' }
          ],
        },
      ],
    },
    {
      id: "components",
      title: "Gears and Components",
      description: "Exclusive machined components, transfer housings, and specialized industrial gears.",
      series: [
        {
          id: "cmp-c",
          name: "C-SERIES",
          slug: "c-series",
          specs: ["Material: Aluminium / Casting", "Precision Machined"],
          description: "Exclusive Aluminium & Casting Machined Components.",
          image: "/products/c-series/transfer-housing-cutout.webp",
          products: [
            { id: 'c-1', name: 'Exclusive Aluminium / Casting Machined Components', specs: ['Material: Aluminium / Casting', 'Machined Components'], description: 'Exclusive machined components.', image: '/products/c-series/transfer-housing-cutout.webp' }
          ],
        },
        {
          id: "cmp-o",
          name: "O-SERIES",
          slug: "o-series",
          specs: ["Market: Domestic", "High Availability"],
          description: "Spare Gears for domestic applications.",
          image: "/products/o-series/spare-gears-domestic-cutout.webp",
          products: [
            { id: 'o-1', name: 'Spare Gears — Domestic', specs: ['Type: Spare Gears', 'Market: Domestic'], description: 'Spare gears catering to the domestic market.', image: '/products/o-series/spare-gears-domestic-cutout.webp' }
          ],
        },
        {
          id: "cmp-o1",
          name: "O1-SERIES",
          slug: "o1-series",
          specs: ["Market: International", "Export Quality"],
          description: "Spare Gears for international applications.",
          image: "/products/o-series/spare-gears-international-cutout.webp",
          products: [
            { id: 'o1-1', name: 'Spare Gears — International', specs: ['Type: Spare Gears', 'Market: International'], description: 'Premium quality spare gears for the international market.', image: '/products/o-series/spare-gears-international-cutout.webp' }
          ],
        },
        {
          id: "cmp-j",
          name: "J-SERIES",
          slug: "j-series",
          specs: ["Type: Job-Order", "Custom Specifications"],
          description: "Job-Order based gear components built to specification.",
          image: "/products/j-series/spur-gear-spare-set-cutout.webp",
          products: [
            { id: 'j-1', name: 'Spur Gear Spare Set', specs: ['Type: Spur Gear', 'Job-Order / Custom Spec'], description: 'High-precision spur gear sets manufactured to custom job-order specifications.', image: '/products/j-series/spur-gear-spare-set-cutout.webp' },
            { id: 'j-2', name: 'Helical Gear Spare Set', specs: ['Type: Helical Gear', 'Job-Order / Custom Spec'], description: 'Smooth, high-load helical gear sets engineered to tight backlash standards.', image: '/products/j-series/helical-gear-spare-set-cutout.webp' },
            { id: 'j-3', name: 'Spiral Bevel Spare Set', specs: ['Type: Spiral Bevel', 'Job-Order / Custom Spec'], description: 'Custom-cut spiral bevel gear sets for right-angle industrial torque transmission.', image: '/products/j-series/spiral-bevel-spare-set-cutout.webp' },
            { id: 'j-4', name: 'Worm Shaft', specs: ['Type: Worm Shaft', 'Job-Order / Custom Spec'], description: 'Precision-ground worm shafts engineered for smooth motion and high gear reduction.', image: '/products/j-series/worm-shaft-cutout.webp' }
          ],
        },
        {
          id: "cmp-r",
          name: "R-SERIES",
          slug: "r-series",
          specs: ["Applications: Multi-industry", "High Precision"],
          description: "Gears and components for specialized applications.",
          image: "/products/r-series/railway-gearbox-cutout.webp",
          products: [
            { id: 'r-1', name: 'Railway Applications', specs: ['Application: Railway', 'High Precision'], description: 'Transmission components and gear units engineered for railway applications.', image: '/products/r-series/railway-gearbox-cutout.webp' },
            { id: 'r-2', name: 'Defence Applications', specs: ['Application: Defence', 'High Precision'], description: 'Robust, battle-grade transmission units engineered for defence applications.', image: '/products/r-series/defence-gearbox-cutout.webp' },
            { id: 'r-3', name: 'Aerospace Applications', specs: ['Application: Aerospace', 'High Precision'], description: 'Ultra-precision lightweight gearboxes engineered for aerospace applications.', image: '/products/r-series/aerospace-gearbox-cutout.webp' },
          ],
        },
      ],
  },
];

export const DEFAULT_CATEGORY: CategoryId = "standard";

export function getCategory(id: string | undefined): Category | undefined {
  return categories.find((c) => c.id === id);
}

export function getSeries(categoryId: string | undefined, seriesSlug: string | undefined): Series | undefined {
  return getCategory(categoryId)?.series.find((s) => s.slug === seriesSlug);
}

export const categoryPath = (categoryId: string) => `/products/${categoryId}`;
export const seriesPath = (categoryId: string, seriesSlug: string) => `/products/${categoryId}/${seriesSlug}`;
