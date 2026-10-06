"use client";

import { motion } from "motion/react";
import { useRef, type KeyboardEvent } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

type TabsProps = {
  tabs: { id: string; label: string }[];
  active: string;
  onChange: (id: string) => void;
  /** Unique per page — scopes the shared-layout pill animation. */
  layoutId: string;
  idPrefix: string;
  label: string;
  className?: string;
  size?: "md" | "lg";
};

/**
 * ARIA tablist with a sliding pill (Motion `layoutId`).
 * Keyboard: ←/→ move and activate, Home/End jump.
 */
export function Tabs({ tabs, active, onChange, layoutId, idPrefix, label, className, size = "md" }: TabsProps) {
  const reduced = useReducedMotion();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent, i: number) => {
    let n = -1;
    if (e.key === "ArrowRight") n = (i + 1) % tabs.length;
    if (e.key === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
    if (e.key === "Home") n = 0;
    if (e.key === "End") n = tabs.length - 1;
    if (n < 0) return;
    e.preventDefault();
    onChange(tabs[n].id);
    refs.current[n]?.focus();
  };

  return (
    <div role="tablist" aria-label={label} className={cn("inline-flex max-w-full rounded-full bg-sand-200/80 p-1.5 ring-1 ring-forest/5", className)}>
      {tabs.map((t, i) => {
        const selected = t.id === active;
        return (
          <button
            key={t.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            role="tab"
            type="button"
            id={`${idPrefix}-tab-${t.id}`}
            aria-selected={selected}
            aria-controls={`${idPrefix}-panel-${t.id}`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(t.id)}
            onKeyDown={(e) => onKey(e, i)}
            className={cn(
              "relative flex-1 whitespace-nowrap rounded-full font-medium transition-colors duration-300",
              size === "lg" ? "min-h-14 px-6 text-base md:px-8 md:text-lg" : "min-h-11 px-4 text-sm md:px-6 md:text-[0.95rem]",
              selected ? "text-cream" : "text-forest hover:text-sage-700",
            )}
          >
            {selected && (
              <motion.span
                layoutId={layoutId}
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-forest shadow-soft"
                transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <span className="relative z-[1]">{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}
