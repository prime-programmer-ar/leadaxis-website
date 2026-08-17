"use client";

import { cn } from "@/lib/utils";

type AxisPulseMarkProps = {
  className?: string;
  size?: number;
};

/** Abstract Axis Pulse mark — crosshair + pulse arc (works 24px → hero). */
export function AxisPulseMark({ className, size = 40 }: AxisPulseMarkProps) {
  const gradId = `lx-pulse-${size}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="8" y1="52" x2="56" y2="12" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4C5FF2" />
          <stop offset="1" stopColor="#35D6E0" />
        </linearGradient>
      </defs>
      <path d="M12 12 L52 52" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M52 12 L12 52" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M32 6 V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.75" />
      <path d="M32 52 V58" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.75" />
      <path d="M6 32 H12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.75" />
      <path d="M52 32 H58" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.75" />
      <path
        d="M14 40 C22 22, 42 18, 50 28 C46 38, 34 44, 22 42"
        stroke={`url(#${gradId})`}
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="32" cy="32" r="2.6" fill={`url(#${gradId})`} />
    </svg>
  );
}

type LogoProps = {
  variant?: "primary" | "icon";
  theme?: "dark" | "light";
  className?: string;
  markSize?: number;
};

export function Logo({
  variant = "primary",
  theme = "dark",
  className,
  markSize = 36,
}: LogoProps) {
  const wordColor = theme === "dark" ? "text-white" : "text-lx-navy-900";
  const mediaColor = theme === "dark" ? "text-lx-cyan" : "text-lx-indigo";
  const markTone = theme === "dark" ? "text-slate-200" : "text-lx-navy-700";

  if (variant === "icon") {
    return (
      <span className={cn("inline-flex", markTone, className)} aria-label="LeadAxis Media">
        <AxisPulseMark size={markSize} />
      </span>
    );
  }

  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className={markTone}>
        <AxisPulseMark size={markSize} />
      </span>
      <span className="flex flex-col leading-none">
        <span className={cn("font-display text-[1.05rem] font-medium tracking-tight sm:text-lg", wordColor)}>
          LeadAxis
        </span>
        <span className={cn("mt-0.5 text-[0.62rem] font-semibold tracking-[0.28em]", mediaColor)}>
          MEDIA
        </span>
      </span>
    </span>
  );
}
