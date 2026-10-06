"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EASE_CALM } from "@/lib/utils";

/**
 * Fades each route in. Used from app/template.tsx, which remounts on every navigation.
 * Opacity only — never transforms the page wrapper (that would break fixed/sticky children).
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={reduced ? { duration: 0 } : { duration: 0.7, ease: EASE_CALM }}
    >
      {children}
    </motion.div>
  );
}
