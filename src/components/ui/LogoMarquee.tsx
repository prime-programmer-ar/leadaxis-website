"use client";

import { cn } from "@/lib/utils";

const PLACEHOLDER_BRANDS = [
  "Northpeak Group",
  "Harborline",
  "Summit Crest",
  "BlueCedar",
  "Atlas Ridge",
  "Pine & Copper",
  "VoltPath",
  "Clearhaven",
];

export function LogoMarquee({ className }: { className?: string }) {
  const items = [...PLACEHOLDER_BRANDS, ...PLACEHOLDER_BRANDS];

  return (
    <div className={cn("relative overflow-hidden", className)}>
      <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.22em] text-lx-slate-500">
        Trusted by Leading Brands
        <span className="mt-1 block text-[0.65rem] font-normal normal-case tracking-normal text-lx-slate-500/80">
          Placeholder wordmarks — swap for real, permissioned client logos
        </span>
      </p>
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-lx-navy-900 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-lx-navy-900 to-transparent" />
      <div className="lx-marquee-track flex w-max gap-4">
        {items.map((name, i) => (
          <div
            key={`${name}-${i}`}
            className="flex h-12 min-w-[140px] items-center justify-center rounded-xl border border-white/10 bg-white/5 px-5 text-sm font-medium text-lx-slate-300"
          >
            {name}
          </div>
        ))}
      </div>
    </div>
  );
}
