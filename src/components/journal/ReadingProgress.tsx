"use client";

import { motion, useScroll, useSpring } from "motion/react";

/** Thin bar at the top of the page showing reading progress. Decorative. */
export function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[55] h-1 origin-left bg-terracotta"
      style={{ scaleX }}
    />
  );
}
