/** GA4 event helper. No-op when GA is not configured (NEXT_PUBLIC_GA_ID unset) or gtag hasn't loaded. */

type GtagFn = (command: "event", name: string, params?: Record<string, unknown>) => void;

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined" || !GA_ID) return;
  const gtag = (window as unknown as { gtag?: GtagFn }).gtag;
  gtag?.("event", name, params);
}
