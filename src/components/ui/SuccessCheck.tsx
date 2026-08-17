"use client";

import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "@/components/motion/useMotionPrefs";
import { cn } from "@/lib/utils";

export function SuccessCheck({ className }: { className?: string }) {
  const reduced = usePrefersReducedMotion();

  return (
    <div className={cn("mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-lx-success/15", className)}>
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <motion.path
          d="M8 19 L15 26 L28 11"
          stroke="#34D399"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={reduced ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: reduced ? 0 : 0.55, ease: "easeOut" }}
        />
      </svg>
    </div>
  );
}
