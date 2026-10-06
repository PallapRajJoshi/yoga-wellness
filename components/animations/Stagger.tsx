"use client";

import { motion, type Variants } from "motion/react";
import { createContext, useContext, type ReactNode } from "react";
import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EASE_CALM } from "@/lib/utils";

const ReducedCtx = createContext(false);

type StaggerProps = {
  children: ReactNode;
  className?: string;
  /** Seconds between each child. */
  stagger?: number;
  delay?: number;
  as?: "div" | "ul" | "ol";
  id?: string;
  role?: string;
};

const containerTags = { div: motion.div, ul: motion.ul, ol: motion.ol } as const;

/** Container that reveals its <StaggerItem> children one after another when scrolled into view. */
export function Stagger({ children, className, stagger = 0.09, delay = 0, as = "div", id, role }: StaggerProps) {
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.1 });
  const reduced = useReducedMotion();
  const Tag = containerTags[as];
  const variants: Variants = {
    hidden: {},
    show: { transition: reduced ? {} : { staggerChildren: stagger, delayChildren: delay } },
  };
  return (
    <ReducedCtx.Provider value={reduced}>
      <Tag
        ref={ref as never}
        id={id}
        role={role}
        className={className}
        variants={variants}
        initial="hidden"
        animate={inView || reduced ? "show" : "hidden"}
      >
        {children}
      </Tag>
    </ReducedCtx.Provider>
  );
}

const itemTags = { div: motion.div, li: motion.li, article: motion.article } as const;

export function StaggerItem({
  children,
  className,
  as = "div",
  distance = 36,
}: {
  children: ReactNode;
  className?: string;
  as?: keyof typeof itemTags;
  distance?: number;
}) {
  const reduced = useContext(ReducedCtx);
  const Tag = itemTags[as];
  const variants: Variants = {
    hidden: { opacity: 0, y: distance },
    show: { opacity: 1, y: 0, transition: reduced ? { duration: 0 } : { duration: 0.85, ease: EASE_CALM } },
  };
  return (
    <Tag data-reveal="" className={className} variants={variants}>
      {children}
    </Tag>
  );
}
