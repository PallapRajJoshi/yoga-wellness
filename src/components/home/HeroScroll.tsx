"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import type { ReactNode } from "react";

/**
 * Scroll-linked hero motion. As the page scrolls the background slowly zooms
 * and drifts, while the content rises, softens and fades.
 * Reduced motion: everything stays still.
 */
const useHeroProgress = () => {
  const { scrollY } = useScroll();
  return useSpring(scrollY, { stiffness: 120, damping: 28, mass: 0.35 });
};

export function HeroScrollBackground({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const y = useHeroProgress();
  const scale = useTransform(y, [0, 900], [1, 1.12]);
  const translate = useTransform(y, [0, 900], [0, 140]);
  return (
    <motion.div
      className="absolute inset-0 -z-10"
      style={reduce ? undefined : { scale, y: translate }}
    >
      {children}
    </motion.div>
  );
}

export function HeroScrollContent({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const y = useHeroProgress();
  const translate = useTransform(y, [0, 700], [0, -120]);
  const opacity = useTransform(y, [0, 220, 620], [1, 1, 0]);
  const blur = useTransform(y, [200, 650], ["blur(0px)", "blur(6px)"]);
  return (
    <motion.div
      className={className}
      style={reduce ? undefined : { y: translate, opacity, filter: blur }}
    >
      {children}
    </motion.div>
  );
}

/** A small "scroll" cue that fades away once scrolling starts. */
export function ScrollCue() {
  const reduce = useReducedMotion();
  const y = useHeroProgress();
  const opacity = useTransform(y, [0, 120], [1, 0]);
  return (
    <motion.div
      aria-hidden
      style={{ opacity }}
      className="pointer-events-none absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/85 md:flex"
    >
      <span className="text-[0.65rem] font-semibold uppercase tracking-[0.3em]">Scroll</span>
      <span className="relative h-10 w-6 rounded-full border border-white/60">
        <motion.span
          className="absolute left-1/2 top-2 size-1.5 -translate-x-1/2 rounded-full bg-white"
          animate={reduce ? undefined : { y: [0, 14, 0], opacity: [1, 0.2, 1] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        />
      </span>
    </motion.div>
  );
}

/** Dark overlay that lifts as you scroll, so the photo is revealed brighter. */
export function HeroScrollOverlay({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const y = useHeroProgress();
  const opacity = useTransform(y, [0, 600], [1, 0.25]);
  return (
    <motion.div className="absolute inset-0" style={reduce ? undefined : { opacity }}>
      {children}
    </motion.div>
  );
}
