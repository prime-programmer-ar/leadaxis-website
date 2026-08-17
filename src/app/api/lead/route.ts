import { NextResponse } from "next/server";
import { sendLeadNotification, type LeadPayload } from "@/lib/mail";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as LeadPayload;
    if (!body || typeof body !== "object" || !body.type) {
      return NextResponse.json({ ok: false, error: "Invalid payload" }, { status: 400 });
    }

    const result = await sendLeadNotification(body);

    if (!result.ok && result.code === "USE_CLIENT_FALLBACK") {
      return NextResponse.json(
        {
          ok: false,
          code: "USE_CLIENT_FALLBACK",
          to: result.to,
          subject: result.subject,
        },
        { status: 501 },
      );
    }

    if (!result.ok) {
      return NextResponse.json({ ok: false, error: "Email provider unavailable" }, { status: 502 });
    }

    return NextResponse.json({
      ok: true,
      to: result.to,
      provider: result.provider,
      subject: result.subject,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to send message";
    console.error("[LeadAxis lead email error]", message);
    return NextResponse.json({ ok: false, error: message }, { status: 502 });
  }
}
