"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { Testimonial, TestimonialType } from "@/types";
import { testimonialTypes } from "@/data/testimonials";
import { cn, EASE } from "@/lib/utils";
import { TestimonialCard } from "@/components/shared/TestimonialCard";

/** Masonry grid of testimonials, filterable by type. */
export function TestimonialGrid({ testimonials }: { testimonials: Testimonial[] }) {
  const [type, setType] = useState<TestimonialType | "All">("All");
  const shown = testimonials.filter((t) => type === "All" || t.type === type);

  return (
    <div>
      <div role="group" aria-label="Filter testimonials" className="flex flex-wrap gap-2">
        {(["All", ...testimonialTypes] as const).map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={type === f}
            onClick={() => setType(f)}
            className={cn(
              "min-h-11 rounded-full px-5 text-base font-medium transition-colors duration-300",
              type === f ? "bg-charcoal text-white" : "bg-white hover:bg-sage-100",
            )}
          >
            {f === "All" ? "All stories" : f}
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">
        {shown.length} testimonials shown
      </p>
      <ul className="mt-10 columns-1 gap-6 md:columns-2 lg:columns-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((t) => (
            <motion.li
              key={t.id}
              layout
              className="mb-6 break-inside-avoid"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <TestimonialCard testimonial={t} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
