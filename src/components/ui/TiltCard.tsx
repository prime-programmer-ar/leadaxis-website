"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import { useIsTouchDevice, usePrefersReducedMotion } from "@/components/motion/useMotionPrefs";

type TiltCardProps = {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
  maxTilt?: number;
};

export function TiltCard({ children, className, glow = true, maxTilt = 6 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const touch = useIsTouchDevice();
  const [hovered, setHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 20 });
  const springY = useSpring(y, { stiffness: 220, damping: 20 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [maxTilt, -maxTilt]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-maxTilt, maxTilt]);

  const onMove = (e: React.MouseEvent) => {
    if (reduced || touch || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const onLeave = () => {
    setHovered(false);
    x.set(0);
    y.set(0);
  };

  if (reduced || touch) {
    return (
      <div
        className={cn(
          "relative rounded-2xl border border-white/10 bg-lx-navy-800/60 p-6 transition-transform duration-300 hover:-translate-y-1",
          className,
        )}
      >
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={cn(
        "relative rounded-2xl border border-white/10 bg-lx-navy-800/60 p-6 will-change-transform",
        className,
      )}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        transformPerspective: 900,
      }}
      onMouseMove={onMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={onLeave}
    >
      {glow && (
        <div
          className={cn(
            "pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300",
            hovered && "opacity-100",
          )}
          style={{
            background:
              "radial-gradient(600px circle at var(--mx,50%) var(--my,50%), color-mix(in srgb, #35D6E0 22%, transparent), transparent 40%)",
            zIndex: -1,
          }}
        />
      )}
      <div style={{ transform: "translateZ(20px)" }}>{children}</div>
    </motion.div>
  );
}
