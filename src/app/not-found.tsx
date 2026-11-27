import type { Metadata } from "next";
import Link from "next/link";
import SiteChrome from "@/components/layout/SiteChrome";
import { categories, categoryPath } from "@/data/products";
import { notFoundSeo } from "@/data/seo";

export const metadata: Metadata = {
  title: notFoundSeo.title,
  description: notFoundSeo.description,
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <SiteChrome>
      <section className="flex-grow bg-slate-50 px-5 py-16 min-[761px]:px-6 min-[761px]:py-24 text-center">
        <span className="inline-flex items-center gap-4 font-mono font-bold text-[13px] tracking-[3px] uppercase text-brand-gold">
          <span aria-hidden className="w-10 h-0.5 bg-brand-gold" />
          Error 404
          <span aria-hidden className="w-10 h-0.5 bg-brand-gold" />
        </span>
        <h1 className="mt-5 font-sora font-extrabold tracking-tight text-brand-navy text-[clamp(32px,4.2vw,56px)] leading-[1.12]">
          Page <span className="text-brand-gold">Not Found</span>
        </h1>
        <p className="max-w-xl mx-auto mt-5 text-brand-navy/65 text-sm sm:text-base leading-relaxed font-medium">
          The page you are looking for has moved or does not exist. Explore our product divisions below or get in touch with our team.
        </p>

        <ul className="max-w-5xl mx-auto mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {categories.map((c) => (
            <li key={c.id}>
              <Link
                href={categoryPath(c.id)}
                className="glass-card group block h-full rounded-2xl bg-white p-6 hover:shadow-xl transition-all duration-300"
              >
                <h2 className="text-lg font-sora font-extrabold text-brand-navy group-hover:text-brand-gold transition-colors">{c.title}</h2>
                <p className="mt-2 text-xs sm:text-sm text-brand-navy/60 leading-relaxed font-medium">{c.description}</p>
                <span className="mt-4 block pt-3 border-t border-slate-100 text-xs font-sora font-bold text-brand-gold">Explore Series &amp; Models →</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center justify-center h-12 px-7 border border-brand-navy text-brand-navy text-[13px] font-bold tracking-[1.5px] uppercase transition-colors hover:bg-brand-navy hover:text-white"
          >
            Back to Home
          </Link>
          <Link
            href="/#contact"
            className="inline-flex items-center justify-center h-12 px-7 bg-brand-gold text-white text-[13px] font-bold tracking-[1.5px] uppercase transition-colors hover:bg-[#B0852F]"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </SiteChrome>
  );
}
