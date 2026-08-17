import { ImageResponse } from "next/og";
import { SITE } from "@/lib/constants";

export const alt = `${SITE.name} — ${SITE.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          background: "linear-gradient(160deg, #05070f 0%, #0a0f1f 55%, #101830 100%)",
          color: "#ffffff",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            <svg width="36" height="36" viewBox="0 0 64 64" fill="none">
              <path d="M12 12 L52 52" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M52 12 L12 52" stroke="#cbd5e1" strokeWidth="2.4" strokeLinecap="round" />
              <defs>
                <linearGradient id="og" x1="8" y1="52" x2="56" y2="12">
                  <stop stopColor="#4C5FF2" />
                  <stop offset="1" stopColor="#35D6E0" />
                </linearGradient>
              </defs>
              <path
                d="M14 40 C22 22, 42 18, 50 28 C46 38, 34 44, 22 42"
                stroke="url(#og)"
                strokeWidth="2.8"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="32" cy="32" r="2.6" fill="url(#og)" />
            </svg>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 28, fontWeight: 600, letterSpacing: -0.5 }}>LeadAxis</span>
            <span
              style={{
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: 6,
                color: "#35D6E0",
                marginTop: 4,
              }}
            >
              MEDIA
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 920 }}>
          <div
            style={{
              display: "flex",
              fontSize: 54,
              fontWeight: 650,
              letterSpacing: -1.2,
              lineHeight: 1.1,
            }}
          >
            Performance Marketing & Programmatic Intelligence
          </div>
          <div style={{ display: "flex", fontSize: 24, color: "#a6aec4", lineHeight: 1.4 }}>
            Pay-per-call, CPL, CPA, and RTB programs for Insurance and Home Services.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 18,
            color: "#6b7690",
          }}
        >
          <span>{SITE.url.replace("https://", "")}</span>
          <span
            style={{
              padding: "8px 14px",
              borderRadius: 999,
              border: "1px solid rgba(53,214,224,0.35)",
              color: "#35D6E0",
              fontSize: 14,
            }}
          >
            USA-Based Operations
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
