"use client";

import { LazyMotion, domAnimation } from "framer-motion";

/**
 * Loads only the framer-motion features the site uses (animate, exit, hover, tap,
 * in-view) instead of the full bundle. Components import `m as motion`, so every
 * animation is unchanged; this only reduces the JavaScript shipped.
 */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <LazyMotion features={domAnimation}>{children}</LazyMotion>;
}
