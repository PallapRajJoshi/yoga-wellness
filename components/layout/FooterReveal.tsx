"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Footer reveal: the page content (z-10) scrolls away while the footer sits sticky beneath it
 * on large, tall screens, and its inner content rises into place as it's uncovered.
 * On small screens it simply rises in. Static for reduced motion.
 */
export function FooterReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-22%", "0%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7, 1], [0.2, 0.85, 1]);

  return (
    <footer
      ref={ref}
      className="relative z-0 -mt-10 overflow-hidden bg-forest pt-10 text-cream md:-mt-14 md:pt-14 lg:[@media(min-height:820px)]:sticky lg:[@media(min-height:820px)]:bottom-0"
    >
      <motion.div style={reduced ? undefined : { y, opacity }}>{children}</motion.div>
    </footer>
  );
}
