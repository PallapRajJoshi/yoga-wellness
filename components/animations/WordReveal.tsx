"use client";

import { motion } from "motion/react";
import { createElement, Fragment, useMemo } from "react";
import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn, EASE_CALM } from "@/lib/utils";

type WordRevealProps = {
  /** Wrap words in *asterisks* to render them as italic serif emphasis. */
  text: string;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
  className?: string;
  emphasisClassName?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
  immediate?: boolean;
  id?: string;
};

type Word = { text: string; em: boolean };

function parse(text: string): Word[] {
  let em = false;
  return text.split(/\s+/).filter(Boolean).map((raw) => {
    let w = raw;
    const start = w.startsWith("*");
    if (start) { em = true; w = w.slice(1); }
    const end = w.endsWith("*") || w.endsWith("*,") || w.endsWith("*.");
    const isEm = em;
    if (end) { w = w.replace(/\*(?=[,.]?$)/, ""); em = false; }
    return { text: w, em: isEm };
  });
}

/** Word-by-word masked reveal. Screen readers get the full sentence once. */
export function WordReveal({
  text,
  as = "h2",
  className,
  emphasisClassName = "italic text-terra-600",
  delay = 0,
  stagger = 0.06,
  duration = 0.9,
  immediate = false,
  id,
}: WordRevealProps) {
  const { ref, inView } = useInView<HTMLElement>({ threshold: 0.3 });
  const reduced = useReducedMotion();
  const words = useMemo(() => parse(text), [text]);
  const plain = useMemo(() => text.replace(/\*/g, ""), [text]);
  const show = immediate || inView || reduced;

  return createElement(
    as,
    { ref, id, className: cn(className), "aria-label": plain },
    words.map((w, i) => (
      <Fragment key={i}>
        <span aria-hidden="true" className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
          <motion.span
            className={cn("inline-block", w.em && emphasisClassName)}
            initial={{ y: "105%", opacity: 0 }}
            animate={show ? { y: "0%", opacity: 1 } : { y: "105%", opacity: 0 }}
            transition={reduced ? { duration: 0 } : { duration, delay: delay + i * stagger, ease: EASE_CALM }}
          >
            {w.text}
          </motion.span>
        </span>
        {i < words.length - 1 ? " " : null}
      </Fragment>
    )),
  );
}
