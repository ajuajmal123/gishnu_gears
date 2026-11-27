"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { m as motion, AnimatePresence } from "framer-motion";
import { Settings, Cpu, Layers, ChevronRight, ChevronLeft, X, ChevronDown, Check, Send } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import EnquiryModal from "@/components/ui/EnquiryModal";
import {
  categories,
  categoryPath,
  seriesPath,
  getCategory,
  DEFAULT_CATEGORY,
  type CategoryId,
  type Product,
  type Series,
} from "@/data/products";
import { imageSize } from "@/lib/images";

const categoryIcons: Record<CategoryId, React.ReactNode> = {
  standard: <Settings className="w-5 h-5" />,
  custom: <Cpu className="w-5 h-5" />,
  components: <Layers className="w-5 h-5" />,
};

/** Card image column widths: 1 / 2 / 3 / 4 columns at <sm / sm / lg / xl. */
const CARD_IMAGE_SIZES = "(min-width: 1280px) 360px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw";

/** Reads /products/<category>[/<series>] from a pathname. */
function parseProductsPath(pathname: string): { categoryId: string; seriesSlug?: string } {
  const [, root, categoryId, seriesSlug] = pathname.split("/");
  if (root !== "products") return { categoryId: DEFAULT_CATEGORY };
  return { categoryId: categoryId || DEFAULT_CATEGORY, seriesSlug };
}

interface ProductsClientPageProps {
  initialCategory: CategoryId;
  initialSeriesSlug?: string;
}

/** Plain left-click without modifiers: handled in-page; anything else keeps native link behaviour (new tab etc.). */
const isPlainClick = (e: React.MouseEvent) => e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;

export default function ProductsClientPage({ initialCategory, initialSeriesSlug }: ProductsClientPageProps) {
  const router = useRouter();

  const [activeCategory, setActiveCategory] = useState<string>(initialCategory);
  const [activeSeries, setActiveSeries] = useState<Series | null>(
    () => getCategory(initialCategory)?.series.find((s) => s.slug === initialSeriesSlug) ?? null
  );
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [catDropdownOpen, setCatDropdownOpen] = useState(false);
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);
  const [enquiryModalData, setEnquiryModalData] = useState<{
    category?: string;
    product?: string;
    specs?: string[];
    models?: string[];
  }>({});
  const [selectedModel, setSelectedModel] = useState<string>("");

  // Browser back/forward between category URLs: restore the view for the URL.
  useEffect(() => {
    const onPopState = () => {
      const { categoryId, seriesSlug } = parseProductsPath(window.location.pathname);
      const cat = getCategory(categoryId);
      if (!cat) return;
      setActiveCategory(cat.id);
      setActiveSeries(cat.series.find((s) => s.slug === seriesSlug) ?? null);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const activeCatData = categories.find((cat) => cat.id === activeCategory) || categories[0];

  /** Switch category in-page (same as before) and push its URL. */
  const selectCategory = (categoryId: CategoryId) => {
    setActiveCategory(categoryId);
    setActiveSeries(null); // Reset series selection on new category
    window.history.pushState(null, "", categoryPath(categoryId));
  };

  /**
   * Open / close a series in-page. replaceState keeps the browser Back button
   * behaving exactly as before (series selection never added a history entry).
   */
  const selectSeries = (series: Series | null) => {
    setActiveSeries(series);
    window.history.replaceState(null, "", series ? seriesPath(activeCatData.id, series.slug) : categoryPath(activeCatData.id));
  };

  const handleInquiryClick = (productName?: string, specs?: string[], models?: string[]) => {
    setEnquiryModalData({
      category: activeCatData.title,
      product: productName || "",
      specs: specs || [],
      models: models || [],
    });
    setIsEnquiryModalOpen(true);
  };

  const handleBackToPortal = () => {
    router.push("/?portal=true");
  };

  return (
    <main className="relative min-h-screen bg-white overflow-x-hidden w-full font-sans select-none flex flex-col justify-between">

      {/* Translucent Navigation Header */}
      <Navbar onBackToPortal={handleBackToPortal} />

      {/* Main Page Area */}
      <div id="products" className="relative pt-20 sm:pt-24 md:pt-36 pb-12 bg-slate-50 overflow-hidden flex-grow">
        <div className="max-w-[1536px] 2xl:max-w-[1640px] mx-auto px-4 sm:px-6 md:px-8 xl:px-12 2xl:px-16 relative z-10">

          {/* Header Row & Category Filter / Dropdown */}
          <div className="flex flex-col mb-2.5 sm:mb-4 md:mb-10">

            {/* Category Name Heading */}
            <div className="flex items-center gap-2.5 text-left mb-5 sm:mb-6">
              <div className="text-brand-gold">
                {categoryIcons[activeCatData.id]}
              </div>
              <h1 className="text-xl sm:text-2xl md:text-4xl font-sora font-extrabold text-brand-navy tracking-tight leading-tight">
                {activeCatData.title.split(' ')[0]} <span className="text-brand-gold">{activeCatData.title.split(' ').slice(1).join(' ')}</span>
              </h1>
            </div>

            {/* Mobile Category Dropdown (Compact, Left-Aligned, Closer to Product Cards) */}
            <div className="relative md:hidden w-fit self-start mb-0">
              <button
                type="button"
                onClick={() => setCatDropdownOpen(!catDropdownOpen)}
                className="inline-flex items-center gap-2 px-2.5 py-1.5 bg-white border border-slate-200/90 rounded-lg shadow-xs text-[11px] font-sora font-bold text-brand-navy hover:border-brand-gold transition-all cursor-pointer text-left"
                aria-label="Select Category"
              >
                <span className="text-brand-gold flex-shrink-0 flex items-center [&>svg]:w-3.5 [&>svg]:h-3.5">
                  {categoryIcons[activeCatData.id]}
                </span>
                <span className="text-brand-navy">{activeCatData.title}</span>
                <ChevronDown className={`w-3 h-3 text-brand-gold transition-transform duration-200 ${catDropdownOpen ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence>
                {catDropdownOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-30"
                      onClick={() => setCatDropdownOpen(false)}
                    />
                    <motion.div
                      initial={{ opacity: 0, y: -4, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -4, scale: 0.98 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-0 top-full mt-1.5 w-56 bg-white border border-slate-200 rounded-xl shadow-xl z-40 overflow-hidden py-1 divide-y divide-slate-100"
                    >
                      {categories.map((cat) => (
                        <button
                          key={cat.id}
                          onClick={() => {
                            setCatDropdownOpen(false);
                            selectCategory(cat.id);
                          }}
                          className={`w-full flex items-center justify-between px-3 py-2 text-left text-xs font-sora font-bold transition-colors cursor-pointer ${activeCategory === cat.id
                            ? "bg-brand-gold/10 text-brand-gold"
                            : "text-brand-navy/80 hover:bg-slate-50 hover:text-brand-navy"
                            }`}
                        >
                          <div className="flex items-center gap-2">
                            <span className={`flex items-center [&>svg]:w-3.5 [&>svg]:h-3.5 ${activeCategory === cat.id ? "text-brand-gold" : "text-brand-navy/40"}`}>
                              {categoryIcons[cat.id]}
                            </span>
                            <span>{cat.title}</span>
                          </div>
                          {activeCategory === cat.id && (
                            <Check className="w-3.5 h-3.5 text-brand-gold flex-shrink-0" />
                          )}
                        </button>
                      ))}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Desktop Category Filter Tabs */}
            <div className="hidden md:flex overflow-x-auto flex-nowrap gap-2 sm:gap-3 pb-0.5 border-b border-slate-200">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => selectCategory(cat.id)}
                  className={`flex shrink-0 items-center justify-center gap-2 px-4 sm:px-6 py-3 transition-all duration-300 font-sora font-extrabold text-xs sm:text-sm tracking-wide border-b-2 outline-none ${activeCategory === cat.id
                    ? "border-brand-gold text-brand-gold bg-brand-gold/5 rounded-t-lg"
                    : "border-transparent text-brand-navy/60 hover:text-brand-navy hover:bg-slate-100 rounded-t-lg"
                    }`}
                >
                  <span className={activeCategory === cat.id ? "text-brand-gold" : "text-brand-navy/40"}>{categoryIcons[cat.id]}</span>
                  {cat.title}
                </button>
              ))}
            </div>
          </div>

          {/* Centered Products Grid */}
          <div className="relative w-full mb-12">
            <AnimatePresence mode="wait">
              {activeSeries ? (
                <motion.div
                  key={`series-${activeSeries.id}`}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <button
                      onClick={() => selectSeries(null)}
                      className="flex items-center gap-1.5 text-brand-navy hover:text-brand-gold text-sm font-sora font-extrabold transition-colors py-1 cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Back to {activeCatData.title}
                    </button>
                    <span className="text-slate-300">|</span>
                    <h2 className="text-lg font-sora font-extrabold text-brand-navy">{activeSeries.name} Models</h2>
                  </div>

                  {activeSeries.products.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 2xl:gap-8">
                      {activeSeries.products.map((prod) => (
                        <div
                          key={prod.id}
                          onClick={() => {
                            setSelectedProduct(prod);
                            setSelectedModel(prod.models && prod.models.length > 0 ? prod.models[0] : prod.name);
                          }}
                          className="glass-card rounded-xl p-5 bg-white border border-slate-200 shadow-sm flex flex-col justify-between cursor-pointer hover:border-brand-gold/50 hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300 group relative overflow-hidden h-[340px] text-left"
                        >
                          <div className="w-full h-52 flex items-center justify-center relative rounded-lg border border-slate-100 bg-slate-50/70 mb-3.5 shadow-inner overflow-hidden flex-shrink-0 p-3">
                            {prod.image && (
                              <Image src={prod.image} {...imageSize(prod.image)} sizes={CARD_IMAGE_SIZES} alt={prod.name} className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105" />
                            )}
                            <div className="absolute inset-0 bg-brand-navy/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[1px]">
                              <span className="text-[11px] font-sora font-extrabold text-white bg-brand-gold px-3.5 py-2 rounded-lg shadow-md transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 flex items-center gap-1">
                                View Details <ChevronRight className="w-3.5 h-3.5" />
                              </span>
                            </div>
                          </div>
                          <div className="flex-grow flex flex-col justify-center mt-1">
                            <h3 className="text-sm sm:text-base font-sora font-extrabold text-brand-navy group-hover:text-brand-gold transition-colors duration-250 line-clamp-2 leading-tight">
                              {prod.name}
                            </h3>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-12 text-center border border-dashed border-slate-300 rounded-2xl bg-slate-50/50">
                      <p className="text-brand-navy/60 font-sans">Detailed product models for {activeSeries.name} are currently being updated.</p>
                      <button onClick={() => setSelectedProduct({ id: "inq", name: `${activeSeries.name} General Inquiry`, specs: activeSeries.specs, description: activeSeries.description, image: activeSeries.image })} className="mt-4 text-brand-gold hover:text-brand-navy font-sora text-sm font-extrabold cursor-pointer transition-colors block mx-auto">
                        Submit General Series Inquiry
                      </button>
                    </div>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key={`cat-${activeCategory}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 2xl:gap-8"
                >
                  {activeCatData.series.map((s, sIdx) => (
                    <a
                      key={s.id}
                      href={seriesPath(activeCatData.id, s.slug)}
                      onClick={(e) => {
                        if (!isPlainClick(e)) return;
                        e.preventDefault();
                        selectSeries(s);
                      }}
                      className="glass-card rounded-xl p-5 bg-white border border-slate-200 shadow-sm flex flex-col justify-between cursor-pointer hover:border-brand-gold/50 hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300 group relative overflow-hidden h-[340px] text-left"
                    >
                      <div className="w-full h-52 flex items-center justify-center relative rounded-lg border border-slate-100 bg-slate-50/70 mb-3.5 shadow-inner overflow-hidden flex-shrink-0 p-3">
                        {s.image && (
                          <Image
                            src={s.image}
                            {...imageSize(s.image)}
                            sizes={CARD_IMAGE_SIZES}
                            alt={s.name}
                            loading={sIdx < 4 ? "eager" : "lazy"}
                            fetchPriority={sIdx === 0 ? "high" : "auto"}
                            className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                          />
                        )}
                        <div className="absolute inset-0 bg-brand-navy/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[1px]">
                          <span className="text-[11px] font-sora font-extrabold text-white bg-brand-navy px-3.5 py-2 rounded-lg shadow-md transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 flex items-center gap-1">
                            Browse Models <ChevronRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                      <div className="flex-grow flex items-center mt-1">
                        <h2 className="text-sm sm:text-base md:text-lg font-sora font-extrabold text-brand-navy group-hover:text-brand-gold transition-colors duration-250 line-clamp-2 leading-tight">
                          {s.name}
                        </h2>
                      </div>
                    </a>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Dynamic Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop click closer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="fixed inset-0 bg-brand-navy/40 backdrop-blur-md z-40"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 26 }}
              className="relative w-full max-w-3xl bg-white rounded-2xl overflow-hidden shadow-2xl border border-slate-100 flex flex-col md:flex-row z-50 max-h-[90vh] md:max-h-[80vh] my-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 p-2 rounded-lg bg-white/95 border border-slate-200 text-brand-navy hover:text-brand-gold hover:border-brand-gold/30 shadow-sm transition-all duration-200 z-50 cursor-pointer"
                aria-label="Close details"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Left Side: Image Showcase */}
              <div className="w-full md:w-1/2 bg-slate-50 flex items-center justify-center p-8 border-b md:border-b-0 md:border-r border-slate-100 relative min-h-[200px] md:min-h-full">
                <div className="relative w-full h-full flex items-center justify-center">
                  {selectedProduct.image && (
                    <Image
                      src={selectedProduct.image}
                      {...imageSize(selectedProduct.image)}
                      sizes="(min-width: 768px) 320px, 90vw"
                      loading="eager"
                      alt={selectedProduct.name}
                      className="max-h-[160px] md:max-h-[280px] w-full object-contain drop-shadow-md rounded-lg"
                    />
                  )}
                </div>

                {/* Floating category badge inside modal */}
                <div className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-white/95 border border-slate-200 flex items-center gap-1.5 shadow-sm">
                  <span className="text-brand-gold">
                    {categoryIcons[activeCatData.id]}
                  </span>
                  <span className="text-[10px] sm:text-xs font-sora font-extrabold text-brand-navy">
                    {activeCatData.title}
                  </span>
                </div>
              </div>

              {/* Right Side: Specifications & Description */}
              <div className="w-full md:w-1/2 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto max-h-[50vh] md:max-h-full">
                <div className="flex-grow">
                  {/* Title Indicator */}
                  <span className="text-[10px] font-mono font-bold text-brand-gold tracking-wider uppercase mb-1 block">
                    Product Specifications
                  </span>

                  {/* Product Title */}
                  <h3 className="text-lg sm:text-xl md:text-2xl font-sora font-extrabold text-brand-navy leading-tight mb-3">
                    {selectedProduct.name}
                  </h3>

                  {/* Description */}
                  <p className="text-brand-navy/70 text-xs sm:text-sm leading-relaxed font-sans font-medium mb-6">
                    {selectedProduct.description}
                  </p>

                  {/* Divider */}
                  <div className="border-t border-slate-100 my-4" />

                  {/* Model / Size Selector for Consolidated Products */}
                  {selectedProduct.models && selectedProduct.models.length > 0 && (
                    <div className="mb-5 p-3.5 bg-slate-50 border border-slate-200/90 rounded-xl">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-mono font-bold text-brand-gold uppercase tracking-wider">
                          Select Specific Model / Size:
                        </span>
                        <span className="text-xs font-sora font-extrabold text-brand-navy">
                          {selectedModel}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedProduct.models.map((m) => (
                          <button
                            key={m}
                            type="button"
                            onClick={() => setSelectedModel(m)}
                            className={`px-3 py-1.5 text-xs font-sora font-bold rounded-lg border transition-all cursor-pointer ${selectedModel === m
                              ? "bg-brand-navy text-white border-brand-navy shadow-xs scale-102"
                              : "bg-white text-brand-navy/70 border-slate-200 hover:border-brand-gold hover:text-brand-navy"
                              }`}
                          >
                            {m}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Tech Specs */}
                  <h4 className="text-xs sm:text-sm font-sora font-extrabold text-brand-navy mb-3">
                    Technical Specifications
                  </h4>
                  <div className="flex flex-col gap-2.5 mb-6">
                    {selectedProduct.specs.map((spec, sIdx) => (
                      <div key={sIdx} className="flex items-start gap-2 text-xs text-brand-navy/80 font-semibold font-sans bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                        <ChevronRight className="w-4 h-4 text-brand-gold flex-shrink-0 mt-0.5" />
                        <span className="leading-snug">{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technical Inquiry Button */}
                <div className="flex justify-center mt-4">
                  <Button
                    variant="primary"
                    size="xs"
                    onClick={() => {
                      const prodName = (selectedProduct.models && selectedProduct.models.length > 0)
                        ? (selectedModel || selectedProduct.models[0])
                        : selectedProduct.name;
                      const prodSpecs = selectedProduct.specs;
                      const prodModels = selectedProduct.models;
                      setSelectedProduct(null);
                      handleInquiryClick(prodName, prodSpecs, prodModels);
                    }}
                    className="w-auto px-6 shadow-md hover:shadow-brand-gold/15 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Submit Enquiry</span>
                    <Send className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Enquiry Form Modal */}
      <EnquiryModal
        isOpen={isEnquiryModalOpen}
        onClose={() => setIsEnquiryModalOpen(false)}
        initialCategory={enquiryModalData.category}
        initialProduct={enquiryModalData.product}
        initialSpecs={enquiryModalData.specs}
        availableModels={enquiryModalData.models}
      />

      {/* Global Footer */}
      <Footer onBackToPortal={handleBackToPortal} />

    </main>
  );
}
