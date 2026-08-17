"use client";

import { SITE } from "@/lib/constants";
import { buildFormSubmitBody, getLeadInbox, type LeadPayload } from "@/lib/lead";

async function sendViaFormSubmit(payload: LeadPayload, inbox: string) {
  const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(inbox)}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(buildFormSubmitBody(payload)),
  });

  const data = (await response.json().catch(() => ({}))) as {
    success?: string | boolean;
    message?: string;
  };

  // FormSubmit returns success:"false" when activation is still required,
  // but it still emails the activation link to the inbox.
  if (data.message && /activat/i.test(data.message)) {
    return {
      ok: true as const,
      provider: "formsubmit" as const,
      pendingActivation: true as const,
      message: data.message,
    };
  }

  if (!response.ok || data.success === "false" || data.success === false) {
    throw new Error(data.message || "Unable to deliver this message right now.");
  }

  return {
    ok: true as const,
    provider: "formsubmit" as const,
    pendingActivation: false as const,
    message: data.message,
  };
}

async function sendViaServerApi(payload: LeadPayload) {
  const apiRes = await fetch("/api/lead", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const apiData = (await apiRes.json().catch(() => ({}))) as {
    ok?: boolean;
    code?: string;
    error?: string;
  };

  if (apiRes.ok && apiData.ok) {
    return { ok: true as const, provider: "server" as const };
  }

  return null;
}

/**
 * Delivers form data to info@axisleadmedia.com (or NEXT_PUBLIC_LEAD_INBOX).
 *
 * Primary path: FormSubmit from the browser — works on Hostinger / live domains
 * without server SMTP (same approach as typical hosted marketing sites).
 *
 * Optional path: /api/lead via Resend/SMTP when those env vars are configured.
 */
export async function submitLead(payload: LeadPayload) {
  const inbox = getLeadInbox() || SITE.email;

  // 1) Prefer FormSubmit so Hostinger deploys work without Titan SMTP
  try {
    return await sendViaFormSubmit(payload, inbox);
  } catch (formSubmitError) {
    // 2) If FormSubmit fails, try server SMTP/Resend when available
    const serverResult = await sendViaServerApi(payload);
    if (serverResult) return serverResult;

    throw formSubmitError instanceof Error
      ? formSubmitError
      : new Error("Unable to send your message. Please try again.");
  }
}
