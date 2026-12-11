"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const PHASE_MS = 4000;

/** Concentric rings that grow for 4s ("Breathe in") and shrink for 4s ("Breathe out"). */
export function BreathingCircle({
  className,
  size = "lg",
}: {
  className?: string;
  size?: "sm" | "lg";
}) {
  const reduce = useReducedMotion();
  const [inhale, setInhale] = useState(true);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setInhale((v) => !v), PHASE_MS);
    return () => window.clearInterval(id);
  }, [reduce]);

  const dims = size === "lg" ? "size-64 md:size-80" : "size-36";
  const rings = [1, 0.78, 0.56];
  const label = reduce ? "Breathe slowly" : inhale ? "Breathe in" : "Breathe out";

  return (
    <div className={cn("relative grid place-items-center", dims, className)}>
      <span className="sr-only">
        A calm breathing guide: breathe in for four seconds, then out for four seconds.
      </span>
      {rings.map((scale, i) => (
        <motion.span
          key={scale}
          aria-hidden
          className="absolute rounded-full border border-sage"
          style={{
            width: `${scale * 100}%`,
            height: `${scale * 100}%`,
            backgroundColor: `color-mix(in srgb, var(--color-sage) ${12 + i * 10}%, transparent)`,
          }}
          animate={reduce ? undefined : { scale: inhale ? 1.12 : 0.86 }}
          transition={{ duration: PHASE_MS / 1000, ease: "easeInOut", delay: i * 0.12 }}
        />
      ))}
      <span
        aria-hidden
        className={cn(
          "relative font-display italic text-charcoal transition-opacity duration-700",
          size === "lg" ? "text-3xl" : "text-xl",
        )}
      >
        {label}
      </span>
    </div>
  );
}
