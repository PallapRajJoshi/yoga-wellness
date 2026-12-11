"use client";

import { motion } from "motion/react";
import { useEffect, type ReactNode } from "react";
import { EASE } from "@/lib/utils";

// Skip the fade on the very first load so the server-rendered page paints immediately.
let hasNavigated = false;

export function PageTransition({ children }: { children: ReactNode }) {
  const animateIn = hasNavigated;

  useEffect(() => {
    hasNavigated = true;
  }, []);

  return (
    <motion.div
      data-reveal
      initial={animateIn ? { opacity: 0, y: 8 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
