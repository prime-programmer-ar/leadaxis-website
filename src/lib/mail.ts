import { Resend } from "resend";
import nodemailer from "nodemailer";
import { SITE } from "@/lib/constants";
import { fieldEntries, leadSubject, type LeadPayload } from "@/lib/lead";

const INBOX = process.env.LEAD_INBOX || SITE.email;

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatLabel(key: string) {
  return key
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (c) => c.toUpperCase())
    .replace(/\bId\b/g, "ID");
}

export function buildLeadEmail(payload: LeadPayload) {
  const subject = leadSubject(payload);
  const label = subject.replace("[LeadAxis] ", "");
  const replyTo =
    typeof payload.email === "string" && payload.email.includes("@")
      ? payload.email
      : undefined;

  const entries = fieldEntries(payload);
  const textLines = [
    label,
    `Received: ${new Date().toISOString()}`,
    "",
    ...entries.map(([key, value]) => {
      const rendered = Array.isArray(value) ? value.join(", ") : String(value);
      return `${formatLabel(key)}: ${rendered}`;
    }),
  ];

  const rows = entries
    .map(([key, value]) => {
      const rendered = Array.isArray(value) ? value.join(", ") : String(value);
      return `<tr>
        <td style="padding:10px 12px;border-bottom:1px solid #e5e7eb;color:#6b7690;font-size:13px;width:34%;vertical-align:top;">${escapeHtml(formatLabel(key))}</td>
        <td style="padding:10px 12px;border-bottom:1px solid #e5e7eb;color:#0a0f1f;font-size:14px;white-space:pre-wrap;">${escapeHtml(rendered)}</td>
      </tr>`;
    })
    .join("");

  const html = `<!DOCTYPE html>
<html>
  <body style="margin:0;padding:24px;background:#f4f6fb;font-family:Arial,sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e5e7eb;">
      <tr>
        <td style="padding:20px 24px;background:#0a0f1f;color:#ffffff;">
          <div style="font-size:12px;letter-spacing:0.16em;text-transform:uppercase;color:#35d6e0;">LeadAxis Media</div>
          <div style="margin-top:8px;font-size:20px;font-weight:600;">${escapeHtml(label)}</div>
        </td>
      </tr>
      <tr>
        <td style="padding:8px 12px 20px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0">${rows}</table>
          <p style="margin:16px 12px 0;font-size:12px;color:#6b7690;">Sent from the LeadAxis Media website form system.</p>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject, text: textLines.join("\n"), html, replyTo, to: INBOX, label };
}

export function hasServerEmailProvider() {
  return Boolean(
    process.env.RESEND_API_KEY ||
      (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS),
  );
}

async function sendWithResend(email: ReturnType<typeof buildLeadEmail>) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;

  const resend = new Resend(apiKey);
  const from = process.env.RESEND_FROM || "LeadAxis Media <onboarding@resend.dev>";
  const result = await resend.emails.send({
    from,
    to: [email.to],
    subject: email.subject,
    html: email.html,
    text: email.text,
    replyTo: email.replyTo,
  });

  if (result.error) {
    throw new Error(result.error.message || "Resend failed");
  }

  return { provider: "resend" as const, id: result.data?.id };
}

async function sendWithSmtp(email: ReturnType<typeof buildLeadEmail>) {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!host || !user || !pass) return null;

  const port = Number(process.env.SMTP_PORT || 587);
  const secure =
    process.env.SMTP_SECURE === "true" ||
    process.env.SMTP_SECURE === "1" ||
    port === 465;
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
    tls: { rejectUnauthorized: false },
  });

  const info = await transporter.sendMail({
    from: process.env.SMTP_FROM || `"LeadAxis Media" <${user}>`,
    to: email.to,
    subject: email.subject,
    text: email.text,
    html: email.html,
    replyTo: email.replyTo,
  });

  return { provider: "smtp" as const, id: info.messageId };
}

export async function sendLeadNotification(payload: LeadPayload) {
  const email = buildLeadEmail(payload);

  if (!hasServerEmailProvider()) {
    return {
      ok: false as const,
      code: "USE_CLIENT_FALLBACK" as const,
      to: email.to,
      subject: email.subject,
    };
  }

  const viaResend = await sendWithResend(email);
  if (viaResend) return { ok: true as const, ...viaResend, to: email.to, subject: email.subject };

  const viaSmtp = await sendWithSmtp(email);
  if (viaSmtp) return { ok: true as const, ...viaSmtp, to: email.to, subject: email.subject };

  return {
    ok: false as const,
    code: "USE_CLIENT_FALLBACK" as const,
    to: email.to,
    subject: email.subject,
  };
}

export type { LeadPayload };
