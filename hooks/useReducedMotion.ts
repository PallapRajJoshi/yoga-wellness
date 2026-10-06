"use client";

import { useMediaQuery } from "./useMediaQuery";

/**
 * True when the visitor prefers reduced motion.
 * SSR assumes motion is allowed (so reveal "hidden" states match after hydration);
 * CSS in globals.css independently stops keyframes for reduced-motion visitors,
 * and every effect re-checks this on the client before animating.
 */
export function useReducedMotion() {
  return useMediaQuery("(prefers-reduced-motion: reduce)", false);
}

/** Imperative check for use inside effects (GSAP, Lenis). */
export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
