"use client";

import { useCountUp } from "@/components/motion/useCountUp";
import { cn } from "@/lib/utils";

type AnimatedCounterProps = {
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  className?: string;
  label?: string;
};

export function AnimatedCounter({
  value,
  suffix = "",
  prefix = "",
  decimals = 0,
  className,
  label,
}: AnimatedCounterProps) {
  const { ref, value: current } = useCountUp(value, { decimals });

  return (
    <div className={cn("text-center", className)}>
      <p
        ref={ref}
        className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
      >
        <span className="lx-gradient-text">
          {prefix}
          {decimals > 0 ? current.toFixed(decimals) : Math.round(current)}
          {suffix}
        </span>
      </p>
      {label ? <p className="mt-2 text-sm text-lx-slate-300">{label}</p> : null}
    </div>
  );
}
