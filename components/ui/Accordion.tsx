"use client";

import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn, EASE_CALM } from "@/lib/utils";

export type AccordionItem = { id: string; title: ReactNode; content: ReactNode; meta?: ReactNode };

type AccordionProps = {
  items: AccordionItem[];
  allowMultiple?: boolean;
  defaultOpen?: string[];
  headingLevel?: 2 | 3 | 4;
  className?: string;
  size?: "md" | "lg";
};

/**
 * WAI-ARIA accordion with smooth height animation.
 * Keyboard: Enter/Space toggle, ↑/↓ move between headers, Home/End jump.
 */
export function Accordion({ items, allowMultiple = false, defaultOpen = [], headingLevel = 3, className, size = "md" }: AccordionProps) {
  const [open, setOpen] = useState<string[]>(defaultOpen);
  const reduced = useReducedMotion();
  const uid = useId();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const H = `h${headingLevel}` as "h2" | "h3" | "h4";

  const toggle = (id: string) =>
    setOpen((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : allowMultiple ? [...prev, id] : [id],
    );

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = items.length - 1;
    const go = (n: number) => {
      e.preventDefault();
      buttons.current[n]?.focus();
    };
    if (e.key === "ArrowDown") go(i === last ? 0 : i + 1);
    else if (e.key === "ArrowUp") go(i === 0 ? last : i - 1);
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(last);
  };

  return (
    <div className={cn("divide-y divide-forest/10 border-y border-forest/10", className)}>
      {items.map((item, i) => {
        const isOpen = open.includes(item.id);
        const btnId = `${uid}-btn-${item.id}`;
        const panelId = `${uid}-panel-${item.id}`;
        return (
          <div key={item.id}>
            <H className="m-0 font-sans">
              <button
                ref={(el) => {
                  buttons.current[i] = el;
                }}
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                onKeyDown={(e) => onKey(e, i)}
                className={cn(
                  "group flex w-full items-center justify-between gap-6 text-left text-forest transition-colors hover:text-sage-700",
                  size === "lg" ? "min-h-[4.5rem] py-6 text-xl md:text-2xl" : "min-h-16 py-5 text-lg md:text-xl",
                )}
              >
                <span className="flex flex-1 flex-col gap-1 font-serif font-medium sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <span>{item.title}</span>
                  {item.meta && <span className="font-sans text-sm font-normal text-forest-600">{item.meta}</span>}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "grid size-10 shrink-0 place-items-center rounded-full border border-forest/15 transition-transform duration-500 ease-calm",
                    isOpen && "rotate-45 bg-forest text-cream",
                  )}
                >
                  <Plus className="size-4" />
                </span>
              </button>
            </H>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  key="panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={reduced ? { duration: 0 } : { duration: 0.55, ease: EASE_CALM }}
                  className="overflow-hidden"
                >
                  <div className={cn("pb-7 pr-14 text-forest-600", size === "lg" && "text-lg")}>{item.content}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
