import { after } from "next/server";
import { randomInt } from "node:crypto";
import { ENQUIRY_CATEGORIES, type EnquiryPayload } from "@/lib/enquiry";

/**
 * Enquiry endpoint used by the Contact form and the product enquiry pop-up.
 *
 * 1. Spam checks: honeypot field + per-IP rate limit.
 * 2. Server-side validation.
 * 3. Appends a row to the client's Google Sheet via an Apps Script web app
 *    (ENQUIRY_SHEET_WEBHOOK_URL). The submission only succeeds if this works.
 * 4. Optional WhatsApp alert (WHATSAPP_*), sent after the response; failures are
 *    logged and never affect the submission.
 */

export const runtime = "nodejs";

// ---------- rate limiting (per server instance; resets on cold start) ----------
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (now - v[v.length - 1] > WINDOW_MS) hits.delete(k);
  return recent.length > MAX_PER_WINDOW;
}

function clientIp(req: Request): string {
  return req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
}

// ---------- validation ----------
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+()\d\s.-]{6,20}$/;

type Clean = Omit<EnquiryPayload, "website">;

function str(v: unknown, max: number): string {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

function validate(body: Record<string, unknown>): { data?: Clean; error?: string } {
  const formType = body.formType === "enquiry" ? "enquiry" : body.formType === "contact" ? "contact" : null;
  if (!formType) return { error: "formType" };
  const data: Clean = {
    formType,
    name: str(body.name, 120),
    email: str(body.email, 200),
    phone: str(body.phone, 30),
    company: str(body.company, 160),
    category: str(body.category, 80),
    model: str(body.model, 160),
    message: str(body.message, 5000),
    pageUrl: str(body.pageUrl, 500),
  };
  if (!data.name) return { error: "name" };
  if (!EMAIL_RE.test(data.email)) return { error: "email" };
  if (formType === "enquiry" && !data.phone) return { error: "phone" };
  if (data.phone && !PHONE_RE.test(data.phone)) return { error: "phone" };
  if (!data.message) return { error: "message" };
  if (!(ENQUIRY_CATEGORIES as readonly string[]).includes(data.category)) return { error: "category" };
  return { data };
}

const referenceId = () => `GG-RFQ-${randomInt(100000, 1000000)}`;

// ---------- Google Sheet ----------
async function appendToSheet(row: Record<string, string>): Promise<boolean> {
  const url = process.env.ENQUIRY_SHEET_WEBHOOK_URL;
  if (!url) {
    console.error("[enquiry] ENQUIRY_SHEET_WEBHOOK_URL is not set; submission rejected.");
    return false;
  }
  try {
    const res = await fetch(url, {
      method: "POST",
      // text/plain is what Apps Script handles most reliably; the body is JSON.
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ ...row, secret: process.env.ENQUIRY_SHEET_SECRET ?? "" }),
      redirect: "follow",
      signal: AbortSignal.timeout(15000),
      cache: "no-store",
    });
    const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (!res.ok || !data?.ok) {
      console.error("[enquiry] Sheet webhook failed", res.status, data?.error ?? "");
      return false;
    }
    return true;
  } catch (err) {
    console.error("[enquiry] Sheet webhook error", err);
    return false;
  }
}

// ---------- WhatsApp (optional) ----------
async function sendWhatsApp(text: string): Promise<void> {
  const provider = process.env.WHATSAPP_PROVIDER?.toLowerCase();
  const key = process.env.WHATSAPP_API_KEY;
  const to = process.env.WHATSAPP_TO;
  if (!provider || !key || !to) return; // not configured: skip silently
  try {
    let res: Response;
    if (provider === "callmebot") {
      const qs = new URLSearchParams({ phone: to, text, apikey: key });
      res = await fetch(`https://api.callmebot.com/whatsapp.php?${qs}`, { signal: AbortSignal.timeout(10000), cache: "no-store" });
    } else if (provider === "meta") {
      const phoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;
      if (!phoneId) return;
      res = await fetch(`https://graph.facebook.com/v21.0/${encodeURIComponent(phoneId)}/messages`, {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({ messaging_product: "whatsapp", to, type: "text", text: { body: text.slice(0, 4000) } }),
        signal: AbortSignal.timeout(10000),
        cache: "no-store",
      });
    } else {
      console.warn(`[enquiry] Unknown WHATSAPP_PROVIDER "${provider}"; alert skipped.`);
      return;
    }
    if (!res.ok) console.error("[enquiry] WhatsApp alert failed", res.status);
  } catch (err) {
    console.error("[enquiry] WhatsApp alert error", err);
  }
}

// ---------- handler ----------
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  // Honeypot: pretend success to bots, send nothing.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return Response.json({ ok: true, referenceId: referenceId() });
  }

  if (rateLimited(clientIp(req))) {
    return Response.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  const { data, error } = validate(body);
  if (!data) return Response.json({ ok: false, error: `invalid_${error}` }, { status: 400 });

  const ref = referenceId();
  const saved = await appendToSheet({
    timestamp: new Date().toISOString(),
    referenceId: ref,
    formType: data.formType === "enquiry" ? "Product enquiry" : "Contact form",
    name: data.name,
    email: data.email,
    phone: data.phone,
    company: data.company,
    category: data.category,
    model: data.model,
    message: data.message,
    pageUrl: data.pageUrl,
  });
  if (!saved) return Response.json({ ok: false, error: "delivery_failed" }, { status: 503 });

  after(() =>
    sendWhatsApp(
      [
        `New ${data.formType === "enquiry" ? "product enquiry" : "contact enquiry"} (${ref})`,
        `Name: ${data.name}`,
        data.company && `Company: ${data.company}`,
        `Phone: ${data.phone || "-"}`,
        `Email: ${data.email}`,
        `Category: ${data.category}`,
        data.model && `Model: ${data.model}`,
        `Message: ${data.message.slice(0, 600)}`,
      ]
        .filter(Boolean)
        .join("\n")
    )
  );

  return Response.json({ ok: true, referenceId: ref });
}
