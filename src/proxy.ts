import { NextResponse, type NextRequest } from "next/server";

const CATEGORIES = new Set(["standard", "custom", "components"]);

/**
 * Permanent (308) redirects from the old query-string product URLs:
 *   /products                     -> /products/standard
 *   /products?category=<id>       -> /products/<id>
 * The query string is dropped so the destination is the clean canonical URL.
 * Other query params (e.g. utm_*) are kept.
 */
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const category = url.searchParams.get("category");
  url.pathname = `/products/${category && CATEGORIES.has(category) ? category : "standard"}`;
  url.searchParams.delete("category");
  return NextResponse.redirect(url, 308);
}

export const config = {
  matcher: "/products",
};
