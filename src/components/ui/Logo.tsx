import React from "react";
import Image from "next/image";
import { COMPANY } from "@/lib/site";
import { imageSize } from "@/lib/images";

interface LogoProps {
  className?: string;
  showSubtitle?: boolean; // Maintained for API compatibility
  /** Render the wrapper as the page's <h1> (homepage selection screen). Same box and styles either way. */
  as?: "div" | "h1";
}

export default function Logo({ className = "h-10 sm:h-12", as: Tag = "div" }: LogoProps) {
  return (
    <Tag className={`relative flex items-center select-none ${className}`}>
      <Image
        src={COMPANY.logo}
        {...imageSize(COMPANY.logo)}
        alt={COMPANY.name}
        sizes="420px"
        loading="eager"
        className="h-full w-auto object-contain object-left filter brightness-95 contrast-105"
      />
    </Tag>
  );
}
