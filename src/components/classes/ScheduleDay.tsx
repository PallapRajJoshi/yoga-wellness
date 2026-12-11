"use client";

import { AnimatePresence, motion } from "motion/react";
import type { ScheduleItem } from "@/types";
import { EASE } from "@/lib/utils";
import { ClassCard } from "./ClassCard";

export function ScheduleDay({
  label,
  items,
  headingId,
}: {
  label: string;
  items: ScheduleItem[];
  headingId: string;
}) {
  return (
    <section aria-labelledby={headingId}>
      <h3 id={headingId} className="mb-4 text-3xl">
        {label}
      </h3>
      {items.length === 0 ? (
        <p className="rounded-[var(--radius-card)] bg-white/60 p-6 text-charcoal/80">
          No classes match your filters on this day.
        </p>
      ) : (
        <ul className="flex flex-col gap-3">
          <AnimatePresence initial={false} mode="popLayout">
            {items.map((item) => (
              <motion.li
                key={item.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <ClassCard item={item} />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}
    </section>
  );
}
