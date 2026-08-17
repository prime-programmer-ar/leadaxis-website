import { SITE } from "@/lib/constants";

export type LeadPayload = {
  type: "advertiser" | "supply" | "contact" | string;
  email?: string;
  [key: string]: unknown;
};

const TYPE_LABELS: Record<string, string> = {
  advertiser: "Advertiser Campaign Request",
  supply: "RTB Supply Partner Application",
  contact: "Website Contact Message",
};

export function getLeadInbox() {
  return process.env.NEXT_PUBLIC_LEAD_INBOX || SITE.email;
}

export function fieldEntries(payload: LeadPayload) {
  const skip = new Set(["type", "consent"]);
  return Object.entries(payload).filter(([key, value]) => {
    if (skip.has(key)) return false;
    if (value === undefined || value === null || value === "") return false;
    return true;
  });
}

export function leadSubject(payload: LeadPayload) {
  const type = String(payload.type || "contact");
  return `[LeadAxis] ${TYPE_LABELS[type] || "Website Form Submission"}`;
}

/** Shared helper for browser FormSubmit delivery (no ESP API key required). */
export function buildFormSubmitBody(payload: LeadPayload) {
  return {
    _subject: leadSubject(payload),
    _template: "table",
    _captcha: "false",
    formType: String(payload.type || "contact"),
    ...Object.fromEntries(
      fieldEntries(payload).map(([key, value]) => [
        key,
        Array.isArray(value) ? value.join(", ") : String(value),
      ]),
    ),
  };
}
