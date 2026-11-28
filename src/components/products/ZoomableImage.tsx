"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { X, ZoomIn } from "lucide-react";
import { imageSize } from "@/lib/images";

/** How much the large view is magnified while hovering with a mouse. */
const HOVER_SCALE = 1.6;

/**
 * Product image for the detail modal.
 * Mouse: hovering opens a large view over most of the screen, magnified and panning with the cursor.
 * Touch: tapping opens the same large view; tapping it (or Escape) closes it.
 */
export default function ZoomableImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [mode, setMode] = useState<"off" | "hover" | "tap">("off");
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const lastPointer = useRef<string>("mouse");

  useEffect(() => {
    if (mode !== "tap") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setMode("off");
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [mode]);

  const track = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setOrigin({
      x: Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100)),
      y: Math.min(100, Math.max(0, ((e.clientY - r.top) / r.height) * 100)),
    });
  };

  const open = mode !== "off";

  return (
    <>
      <div
        className="relative w-full h-full flex items-center justify-center cursor-zoom-in"
        onPointerDown={(e) => { lastPointer.current = e.pointerType; }}
        onPointerEnter={(e) => { if (e.pointerType === "mouse") { track(e); setMode("hover"); } }}
        onPointerMove={(e) => { if (e.pointerType === "mouse") track(e); }}
        onPointerLeave={(e) => { if (e.pointerType === "mouse") setMode((m) => (m === "hover" ? "off" : m)); }}
        onClick={() => { if (lastPointer.current !== "mouse") setMode("tap"); }}
      >
        <Image
          src={src}
          {...imageSize(src)}
          sizes="(min-width: 768px) 320px, 90vw"
          loading="eager"
          alt={alt}
          className={className}
        />
        <span className="pointer-events-none absolute top-0 left-0 flex items-center gap-1 rounded-full bg-white/95 border border-slate-200 px-2 py-0.5 text-[10px] font-sora font-bold text-brand-navy/70 shadow-sm">
          <ZoomIn className="w-3 h-3" />
          <span className="hidden md:inline">Hover to zoom</span>
          <span className="md:hidden">Tap to zoom</span>
        </span>
      </div>

      {typeof document !== "undefined" &&
        createPortal(
          <div
            aria-hidden={!open}
            onClick={() => setMode("off")}
            className={`fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6 bg-brand-navy/30 transition-opacity duration-200 ${open ? "opacity-100 visible" : "opacity-0 invisible"} ${mode === "tap" ? "pointer-events-auto" : "pointer-events-none"}`}
          >
            <div className="relative w-[min(94vw,1200px)] h-[min(88vh,900px)] rounded-2xl bg-white shadow-2xl border border-slate-100 overflow-hidden">
              <div
                className="absolute inset-0 p-6 sm:p-10 transition-transform duration-150 ease-out"
                style={{
                  transform: mode === "hover" ? `scale(${HOVER_SCALE})` : "scale(1)",
                  transformOrigin: `${origin.x}% ${origin.y}%`,
                }}
              >
                <div className="relative w-full h-full">
                  <Image src={src} alt={alt} fill loading="eager" sizes="(min-width: 1280px) 1200px, 94vw" className="object-contain drop-shadow-md" />
                </div>
              </div>
              {mode === "tap" && (
                <button
                  type="button"
                  onClick={() => setMode("off")}
                  className="absolute top-3 right-3 p-2 rounded-lg bg-white/95 border border-slate-200 text-brand-navy shadow-sm cursor-pointer"
                  aria-label="Close zoom"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
