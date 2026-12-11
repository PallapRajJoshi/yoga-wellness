"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import type { Step } from "@/types";
import { cn, EASE } from "@/lib/utils";

/**
 * Numbered vertical steps with a line that draws down as you scroll.
 * Reduced motion: the line is shown in full and steps simply appear.
 */
export function ProcessSteps({
  steps,
  className,
  headingLevel = "h3",
}: {
  steps: Step[];
  className?: string;
  headingLevel?: "h3" | "h4";
}) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const Heading = headingLevel;

  return (
    <ol ref={ref} className={cn("relative flex flex-col gap-10 pl-16", className)}>
      <span aria-hidden className="absolute bottom-6 left-[1.4rem] top-6 w-px bg-sage/30" />
      <motion.span
        aria-hidden
        className="absolute bottom-6 left-[1.4rem] top-6 w-px origin-top bg-sage-deep"
        style={reduce ? undefined : { scaleY }}
      />
      {steps.map((step, i) => (
        <motion.li
          key={step.title}
          data-reveal
          className="relative"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -15% 0px" }}
          transition={{ duration: 0.7, ease: EASE }}
        >
          <span
            aria-hidden
            className="absolute -left-16 top-0 grid size-11 place-items-center rounded-full border border-sage bg-sand-50 font-display text-2xl text-terracotta-deep"
          >
            {i + 1}
          </span>
          <Heading className="text-2xl md:text-3xl">
            <span className="sr-only">Step {i + 1}: </span>
            {step.title}
          </Heading>
          <p className="measure mt-2 text-base text-charcoal/85">{step.text}</p>
        </motion.li>
      ))}
    </ol>
  );
}
