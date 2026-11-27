/** Shared between the enquiry API route and the two forms. */

export const ENQUIRY_CATEGORIES = [
  "Standard Gearboxes",
  "Customized Gearboxes",
  "Gears and Components",
  "Maintenance & Overhaul Services",
] as const;

export type EnquiryFormType = "contact" | "enquiry";

export interface EnquiryPayload {
  formType: EnquiryFormType;
  name: string;
  email: string;
  phone: string;
  company: string;
  category: string;
  model: string;
  message: string;
  pageUrl: string;
  /** Honeypot: must stay empty. Hidden from people, filled in by bots. */
  website: string;
}

export const ENQUIRY_ERROR_MESSAGE = "Couldn't send. Please call +91-9943917774 or email marketing@gishnugears.in.";

export const CONSENT_TEXT = "By submitting, you agree that Gishnu Gears may contact you about your enquiry.";

/** Client helper: POST to the API route. Resolves with the server-generated reference ID, or throws. */
export async function submitEnquiry(payload: Omit<EnquiryPayload, "pageUrl">): Promise<{ referenceId: string }> {
  const res = await fetch("/api/enquiry", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...payload, pageUrl: window.location.href }),
  });
  const data = (await res.json().catch(() => null)) as { ok?: boolean; referenceId?: string } | null;
  if (!res.ok || !data?.ok) throw new Error(`Enquiry failed (${res.status})`);
  return { referenceId: data.referenceId ?? "" };
}
