import type { NextConfig } from "next";

/**
 * Security headers for every response. These control how OUR pages may be framed
 * and what they may use; they do not restrict the Google Maps iframe we embed.
 */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Block other sites from framing ours (clickjacking). Both forms for old + new browsers.
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
  // Features the site never uses. Geolocation is left alone so the embedded map's own controls keep working.
  { key: "Permissions-Policy", value: "camera=(), microphone=(), payment=(), usb=(), browsing-topics=()" },
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
