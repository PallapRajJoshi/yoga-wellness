"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Thin rings that swell and fade like a slow breath, drawn around whatever it sits behind.
 * Give it position and radius through className, for example "-inset-4 rounded-[2.75rem]".
 * Decorative only. Reduced motion: the rings stay still.
 */
export function BreathingHalo({ className, rings = 2 }: { className?: string; rings?: number }) {
  const reduce = useReducedMotion();
  return (
    <span aria-hidden className={cn("pointer-events-none absolute", className)}>
      {Array.from({ length: rings }, (_, i) => (
        <motion.span
          key={i}
          className="absolute inset-0 rounded-[inherit] border border-sage opacity-60"
          animate={
            reduce ? undefined : { scale: [1, 1.07 + i * 0.05, 1], opacity: [0.75, 0.12, 0.75] }
          }
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: i * 1.4 }}
        />
      ))}
    </span>
  );
}
