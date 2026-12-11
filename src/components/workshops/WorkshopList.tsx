"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { Workshop } from "@/types";
import { cn, EASE } from "@/lib/utils";
import { WorkshopCard } from "./WorkshopCard";

const filters = [
  { id: "all", label: "All workshops" },
  { id: "Online", label: "Online" },
  { id: "In person", label: "In person" },
] as const;

/** Workshops sorted by date, with an online / in-person filter. "Both" matches either. */
export function WorkshopList({ workshops }: { workshops: Workshop[] }) {
  const [mode, setMode] = useState<(typeof filters)[number]["id"]>("all");
  const shown = workshops.filter((w) => mode === "all" || w.mode === mode || w.mode === "Both");

  return (
    <div>
      <div role="group" aria-label="Filter workshops" className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={mode === f.id}
            onClick={() => setMode(f.id)}
            className={cn(
              "min-h-11 rounded-full px-5 text-base font-medium transition-colors duration-300",
              mode === f.id ? "bg-charcoal text-white" : "bg-white hover:bg-sage-100",
            )}
          >
            {f.label}
          </button>
        ))}
      </div>
      <p role="status" className="mt-5 text-base text-charcoal/80">
        {shown.length} upcoming {shown.length === 1 ? "workshop" : "workshops"}, sorted by date.
      </p>
      <motion.ul layout className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((w) => (
            <motion.li
              key={w.slug}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <WorkshopCard workshop={w} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
