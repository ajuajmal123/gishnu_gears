import { after } from "next/server";
import { randomInt } from "node:crypto";
import { ENQUIRY_CATEGORIES, type EnquiryPayload } from "@/lib/enquiry";

/**
 * Enquiry endpoint used by the Contact form and the product enquiry pop-up.
 *
 * 1. Spam checks: honeypot field + per-IP rate limit.
 * 2. Server-side validation.
 * 3. Sends the enquiry to the client's Google Apps Script web app
 *    (ENQUIRY_SHEET_WEBHOOK_URL + ENQUIRY_SHEET_SECRET), which saves the row and
 *    emails the alert (docs/apps-script.gs). The submission only succeeds if the
 *    script confirms the row was saved.
 * 4. WhatsApp alert: kept but disabled by default; it only runs when WHATSAPP_*
 *    is configured, after the response, and never affects the submission.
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

const HTTP_URL_RE = /^https?:\/\/\S+$/i;
const httpUrlOrEmpty = (v: string) => (HTTP_URL_RE.test(v) ? v : "");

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
    // Only keep a genuine http(s) page URL (it is shown as a link in the alert email).
    pageUrl: httpUrlOrEmpty(str(body.pageUrl, 500)),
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

// ---------- Google Sheet (Apps Script web app, see docs/apps-script.gs) ----------
/** Exactly the fields docs/apps-script.gs expects (plus "secret", added below). */
interface SheetPayload {
  reference: string;
  form: string; // label shown in the Sheet and email: "Contact form" | "Product enquiry"
  formType: "contact" | "enquiry"; // lets the script apply the same required-field rules
  name: string;
  email: string;
  phone: string;
  company: string;
  category: string;
  model: string;
  message: string;
  pageUrl: string;
}

/**
 * POSTs to the Apps Script web app. Apps Script answers with a 302 redirect to
 * script.googleusercontent.com; fetch follows it and the JSON comes from there.
 * Success only if the final response is JSON { ok: true, reference } for this reference.
 * HTML (e.g. a Google error or sign-in page), non-JSON, ok:false or a timeout all count as failure.
 */
async function appendToSheet(row: SheetPayload): Promise<boolean> {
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
    const text = await res.text();
    let data: { ok?: boolean; reference?: string; error?: string } | null = null;
    try {
      data = JSON.parse(text);
    } catch {
      console.error("[enquiry] Sheet webhook returned non-JSON", res.status, res.headers.get("content-type"), text.slice(0, 200));
      return false;
    }
    if (!res.ok || data?.ok !== true || data.reference !== row.reference) {
      console.error("[enquiry] Sheet webhook failed", res.status, data?.error ?? "unexpected response");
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
    reference: ref,
    form: data.formType === "enquiry" ? "Product enquiry" : "Contact form",
    formType: data.formType,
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
