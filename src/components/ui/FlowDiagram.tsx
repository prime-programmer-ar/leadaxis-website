"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/components/motion/useMotionPrefs";
import { cn } from "@/lib/utils";

type FlowDiagramProps = {
  title: string;
  steps: string[];
  complianceTags: string[];
  qualityTags: string[];
  className?: string;
  gradientId?: string;
};

export function FlowDiagram({
  title,
  steps,
  complianceTags,
  qualityTags,
  className,
  gradientId = "flow-grad",
}: FlowDiagramProps) {
  const ref = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const reduced = usePrefersReducedMotion();
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    if (reduced) {
      setDrawn(true);
      return;
    }
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduced]);

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const length = path.getTotalLength();
    path.style.strokeDasharray = `${length}`;
    path.style.strokeDashoffset = drawn || reduced ? "0" : `${length}`;
  }, [drawn, reduced]);

  const nodePositions = [
    { x: 48, y: 56 },
    { x: 176, y: 56 },
    { x: 304, y: 56 },
    { x: 432, y: 56 },
  ];

  return (
    <div
      ref={ref}
      className={cn(
        "rounded-2xl border border-white/10 bg-lx-navy-800/60 p-6 sm:p-8",
        className,
      )}
    >
      <h3 className="font-display text-xl font-semibold text-white">{title}</h3>

      <div className="mt-6 overflow-x-auto">
        <svg
          viewBox="0 0 480 120"
          className="mx-auto h-auto w-full min-w-[320px] max-w-full"
          role="img"
          aria-label={`${title} four-step campaign flow`}
        >
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#4C5FF2" />
              <stop offset="100%" stopColor="#35D6E0" />
            </linearGradient>
          </defs>
          <path
            ref={pathRef}
            d="M48 56 H432"
            fill="none"
            stroke={`url(#${gradientId})`}
            strokeWidth="2"
            strokeDasharray="6 6"
            strokeLinecap="round"
            className="transition-[stroke-dashoffset] duration-1000 ease-out"
            style={{
              transitionDuration: reduced ? "0ms" : "1200ms",
            }}
          />
          {nodePositions.map((pos, i) => (
            <g key={steps[i]}>
              <circle
                cx={pos.x}
                cy={pos.y}
                r="22"
                fill="#0a0f1f"
                stroke="#35D6E0"
                strokeWidth="2"
                className={cn(
                  "transition-opacity duration-500",
                  drawn ? "opacity-100" : "opacity-40",
                )}
                style={{ transitionDelay: reduced ? "0ms" : `${150 + i * 120}ms` }}
              />
              <text
                x={pos.x}
                y={pos.y + 5}
                textAnchor="middle"
                fill="#ffffff"
                fontSize="14"
                fontWeight="600"
                style={{ fontFamily: "var(--font-space-grotesk), system-ui, sans-serif" }}
              >
                {i + 1}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <ol className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {steps.map((step, i) => (
          <li key={step} className="text-center">
            <span className="mb-1 block text-[0.65rem] font-semibold uppercase tracking-wider text-lx-cyan">
              Step {i + 1}
            </span>
            <span className="text-sm font-medium text-lx-slate-300">{step}</span>
          </li>
        ))}
      </ol>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-lx-indigo">
            Compliance Features
          </p>
          <div className="flex flex-wrap gap-2">
            {complianceTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-lx-slate-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-lx-cyan">
            Quality Assurance
          </p>
          <div className="flex flex-wrap gap-2">
            {qualityTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-lx-slate-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
