"use client";

import React, { useState, useEffect } from "react";
import { m as motion, AnimatePresence } from "framer-motion";
import { Settings, Cpu, Layers } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";

function UrlConfigurator({ setActivePortal }: { setActivePortal: (val: "portal" | "gearboxes") => void }) {
  const searchParams = useSearchParams();

  useEffect(() => {
    if (searchParams.get("portal") === "false" || window.location.hash) {
      setActivePortal("gearboxes");
      if (window.location.hash) {
        setTimeout(() => {
          const el = document.querySelector(window.location.hash);
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }, 200);
      }
    }
  }, [searchParams, setActivePortal]);

  return null;
}
import Logo from "@/components/ui/Logo";

// Main Site Components
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import About from "@/components/sections/About";
import Products from "@/components/sections/Products";
import Contact from "@/components/sections/Contact";
import { PreviewModeProvider } from "@/components/home/PreviewMode";
import { imageSize } from "@/lib/images";

/** Portal cards are real links (same look and click behaviour as the former router.push). */
const MotionLink = motion.create(Link);

export default function HomeClient() {
  const [activePortal, setActivePortal] = useState<"portal" | "gearboxes">("portal");

  const router = useRouter();

  const handleBackToPortal = () => {
    setActivePortal("portal");
    window.scrollTo({ top: 0 });
  };

  const handleNavigateSection = (sectionId: string) => {
    setActivePortal("gearboxes");
    setTimeout(() => {
      const el = document.querySelector(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }, 150);
  };

  const portals = [
    {
      id: "standard",
      title: "Standard Gearboxes",
      description: "High-end industrial transmission units engineered for maximum power.",
      image: "/products/g-series/gu-162-337-cutout.webp",
      icon: <Settings className="w-5 h-5" />,
      href: "/products/standard",
      badge: "Enter Division",
      color: "hover:border-brand-gold",
      iconColor: "text-brand-gold"
    },
    {
      id: "custom",
      title: "Customized Gearboxes",
      description: "Bespoke multi-stage high-torque drives engineered to your exact specifications.",
      image: "/products/z-series/3-stage-parallel-helical-cutout-2.webp",
      icon: <Cpu className="w-5 h-5" />,
      href: "/products/custom",
      badge: "Enter Division",
      color: "hover:border-brand-gold",
      iconColor: "text-brand-gold"
    },
    {
      id: "components",
      title: "Gears and Components",
      description: "Exclusive machined components and customized spare gears for domestic and international applications.",
      image: "/products/o-series/spare-gears-domestic-cutout.webp",
      icon: <Layers className="w-5 h-5" />,
      href: "/products/components",
      badge: "Enter Division",
      color: "hover:border-brand-gold",
      iconColor: "text-brand-gold"
    }
  ];

  return (
    <main className="relative min-h-screen bg-white overflow-x-hidden w-full font-sans select-none">
      <Suspense fallback={null}>
        <UrlConfigurator setActivePortal={setActivePortal} />
      </Suspense>

      {/* Cinematic Portal Selection Screen - Ultra-Minimal Light Layout */}
      <AnimatePresence mode="wait">
        {activePortal === "portal" && (
          <motion.div
            key="portal-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="fixed inset-0 z-40 bg-white overflow-y-auto w-full"
          >
            {/* Main Portal Content Area */}
            <div className="flex flex-col items-center justify-between min-h-[90vh] py-6 sm:py-8 lg:py-10 px-4 sm:px-6 md:px-8 xl:px-12 2xl:px-16 max-w-[1536px] 2xl:max-w-[1640px] mx-auto w-full">
              {/* Top Logo Area */}
              <motion.div
                initial={{ y: -15, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="relative z-10 flex flex-col items-center gap-3 sm:gap-3.5 mt-1 sm:mt-2"
              >
                <Logo as="h1" className="h-16 sm:h-20 md:h-24 lg:h-28" showSubtitle={true} />

                {/* Direct Landing Page Navigation Links - Guaranteed 1 Line on Mobile */}
                <div className="flex items-center justify-center flex-nowrap gap-1.5 xs:gap-2 sm:gap-4 md:gap-6 pt-1 sm:pt-1.5 w-full max-w-md mx-auto">
                  <button
                    onClick={() => handleNavigateSection("#about")}
                    className="whitespace-nowrap text-[11px] xs:text-xs sm:text-sm font-sora font-bold text-brand-navy/80 hover:text-brand-gold tracking-tight sm:tracking-wider uppercase px-2 py-1 sm:px-3 sm:py-1.5 rounded-lg hover:bg-slate-50 transition-all cursor-pointer"
                  >
                    About Us
                  </button>
                  <span className="text-slate-300 text-[10px] sm:text-xs select-none shrink-0">•</span>
                  <button
                    onClick={() => router.push("/infrastructure")}
                    className="whitespace-nowrap text-[11px] xs:text-xs sm:text-sm font-sora font-bold text-brand-navy/80 hover:text-brand-gold tracking-tight sm:tracking-wider uppercase px-2 py-1 sm:px-3 sm:py-1.5 rounded-lg hover:bg-slate-50 transition-all cursor-pointer"
                  >
                    Infrastructure
                  </button>
                  <span className="text-slate-300 text-[10px] sm:text-xs select-none shrink-0">•</span>
                  <button
                    onClick={() => handleNavigateSection("#contact")}
                    className="whitespace-nowrap text-[11px] xs:text-xs sm:text-sm font-sora font-bold text-brand-navy/80 hover:text-brand-gold tracking-tight sm:tracking-wider uppercase px-2 py-1 sm:px-3 sm:py-1.5 rounded-lg hover:bg-slate-50 transition-all cursor-pointer"
                  >
                    Contact Us
                  </button>
                </div>
              </motion.div>

              {/* Central Portal Cards - Redesigned 3-Column Layout with Premium Images */}
              <div className="relative z-10 w-full max-w-5xl lg:max-w-6xl xl:max-w-7xl 2xl:max-w-[1500px] grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 my-auto py-8">
                {portals.map((portal, index) => (
                  <MotionLink
                    key={portal.id}
                    href={portal.href}
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.7, delay: 0.15 * (index + 1) }}
                    whileHover={{ y: -6 }}
                    className={`glass-card rounded-2xl cursor-pointer relative group border border-slate-200 ${portal.color} bg-white shadow-md hover:shadow-xl transition-all duration-300 text-left flex flex-col overflow-hidden h-[410px] sm:h-[430px] xl:h-[450px]`}
                  >
                    {/* Card Image Area with Zoom effect */}
                    <div className="relative w-full h-64 sm:h-72 xl:h-76 overflow-hidden bg-slate-50 border-b border-slate-100 flex items-center justify-center p-4">
                      <Image
                        src={portal.image}
                        {...imageSize(portal.image)}
                        alt={portal.title}
                        sizes="(min-width: 1536px) 480px, (min-width: 768px) 33vw, 100vw"
                        loading="eager"
                        fetchPriority={index === 0 ? "high" : "auto"}
                        className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                      />

                      {/* Subtle gradient vignette */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent group-hover:from-black/30 transition-all duration-300 pointer-events-none" />

                      {/* Premium floating icon badge */}
                      <div className={`absolute top-4 right-4 p-2.5 rounded-xl bg-white/95 backdrop-blur-sm border border-slate-100/50 ${portal.iconColor} shadow-md group-hover:scale-110 transition-transform duration-300`}>
                        {portal.icon}
                      </div>

                      {/* Mini overlay badge on bottom left of image */}
                      <span className="absolute bottom-3 left-4 text-[10px] font-bold text-white uppercase tracking-wider bg-brand-navy/80 backdrop-blur-sm px-2.5 py-1 rounded-md shadow-sm">
                        {portal.badge}
                      </span>
                    </div>

                    {/* Content Area */}
                    <div className="p-6 flex flex-col justify-center flex-grow">
                      <h2 className="text-lg sm:text-xl font-sora font-extrabold text-brand-navy tracking-tight group-hover:text-brand-gold transition-colors duration-200">
                        {portal.title}
                      </h2>
                      <p className="text-brand-navy/60 text-xs sm:text-sm mt-2 leading-relaxed font-sans font-medium">
                        {portal.description}
                      </p>
                    </div>
                  </MotionLink>
                ))}
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Corporate Gearboxes Redesign Site */}
      {activePortal === "gearboxes" ? (
        <motion.div
          key="main-gearbox-site"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative min-h-screen flex flex-col bg-white"
        >
          {/* Header */}
          <Navbar onBackToPortal={handleBackToPortal} />

          {/* Page Sections */}
          <About />
          <Products />
          <Contact />

          {/* Footer */}
          <Footer
            onBackToPortal={handleBackToPortal}
            activePortal={activePortal}
            onEnterGearboxes={() => setActivePortal("gearboxes")}
          />
        </motion.div>
      ) : (
        /*
         * The same sections visitors reach after choosing a division, server-rendered so the
         * content exists in the HTML. Hidden (display:none) while the selection screen is shown:
         * identical content, nothing extra. Entering the site swaps this for the live, animated copy above.
         */
        <div key="gearbox-site-preview" hidden>
          <PreviewModeProvider>
            <Navbar onBackToPortal={handleBackToPortal} />
            <About />
            <Products />
            <Contact />
            <Footer
              onBackToPortal={handleBackToPortal}
              activePortal={activePortal}
              onEnterGearboxes={() => setActivePortal("gearboxes")}
            />
          </PreviewModeProvider>
        </div>
      )}

    </main>
  );
}
