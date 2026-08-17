import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/** Axis Pulse mark as app icon (ImageResponse). Prefer this over a stale public/favicon.ico. */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#05070f",
          borderRadius: 8,
        }}
      >
        <svg width="28" height="28" viewBox="0 0 64 64" fill="none">
          <path
            d="M12 12 L52 52"
            stroke="#cbd5e1"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M52 12 L12 52"
            stroke="#cbd5e1"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path d="M32 6 V12" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
          <path d="M32 52 V58" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
          <path d="M6 32 H12" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
          <path d="M52 32 H58" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
          <defs>
            <linearGradient id="g" x1="8" y1="52" x2="56" y2="12">
              <stop stopColor="#4C5FF2" />
              <stop offset="1" stopColor="#35D6E0" />
            </linearGradient>
          </defs>
          <path
            d="M14 40 C22 22, 42 18, 50 28 C46 38, 34 44, 22 42"
            stroke="url(#g)"
            strokeWidth="2.8"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="32" cy="32" r="2.6" fill="url(#g)" />
        </svg>
      </div>
    ),
    { ...size },
  );
}
