"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EASE_CALM } from "@/lib/utils";

export type RevealDirection = "up" | "down" | "left" | "right" | "none";

const TAGS = {
  div: motion.div,
  section: motion.section,
  li: motion.li,
  p: motion.p,
  span: motion.span,
  article: motion.article,
  header: motion.header,
} as const;

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Seconds before the reveal starts once in view. */
  delay?: number;
  direction?: RevealDirection;
  /** Travel distance in px. */
  distance?: number;
  duration?: number;
  as?: keyof typeof TAGS;
  /** Animate immediately on mount instead of on scroll (used for heroes). */
  immediate?: boolean;
  id?: string;
};

function offset(direction: RevealDirection, distance: number) {
  switch (direction) {
    case "up": return { x: 0, y: distance };
    case "down": return { x: 0, y: -distance };
    case "left": return { x: distance, y: 0 };
    case "right": return { x: -distance, y: 0 };
    default: return { x: 0, y: 0 };
  }
}

/** Fade + directional reveal triggered by IntersectionObserver. */
export function Reveal({
  children,
  className,
  delay = 0,
  direction = "up",
  distance = 32,
  duration = 0.9,
  as = "div",
  immediate = false,
  id,
}: RevealProps) {
  const { ref, inView } = useInView<HTMLElement>();
  const reduced = useReducedMotion();
  const Tag = TAGS[as];
  const from = offset(direction, distance);
  const show = immediate || inView || reduced;

  return (
    <Tag
      id={id}
      ref={ref as never}
      data-reveal=""
      className={className}
      initial={{ opacity: 0, ...from }}
      animate={show ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, ...from }}
      transition={reduced ? { duration: 0 } : { duration, delay, ease: EASE_CALM }}
    >
      {children}
    </Tag>
  );
}
