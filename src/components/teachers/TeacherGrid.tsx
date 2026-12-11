"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { TeacherHelperTag, TeacherStyle } from "@/types";
import { teachers } from "@/data/teachers";
import { teachersPage } from "@/data/pages";
import { cn, EASE } from "@/lib/utils";
import { TeacherCard } from "@/components/shared/TeacherCard";

const styles: ("All" | TeacherStyle)[] = [
  "All",
  "Hatha",
  "Vinyasa",
  "Yin",
  "Prenatal",
  "Meditation",
  "Pranayama",
  "Ayurveda",
  "Sound",
];

const chip = (active: boolean) =>
  cn(
    "min-h-11 rounded-full px-5 text-base font-medium transition-colors duration-300",
    active ? "bg-charcoal text-white" : "bg-white text-charcoal hover:bg-sage-100",
  );

/** Teachers grid with style filters and a "find the right teacher" helper. */
export function TeacherGrid() {
  const [style, setStyle] = useState<(typeof styles)[number]>("All");
  const [helper, setHelper] = useState<TeacherHelperTag | null>(null);
  const shown = teachers.filter((t) => style === "All" || t.filterStyles.includes(style));
  const matches = helper ? shown.filter((t) => t.helperTags.includes(helper)).length : 0;
  const { helper: copy } = teachersPage;

  return (
    <div>
      <div className="mb-10 rounded-[var(--radius-card)] bg-sage-100 p-6 md:p-8">
        <h2 id="helper-heading" className="text-3xl md:text-4xl">
          {copy.title}
        </h2>
        <p className="mt-2 text-base text-charcoal/85">{copy.text}</p>
        <div role="group" aria-labelledby="helper-heading" className="mt-5 flex flex-wrap gap-2">
          {copy.options.map((o) => (
            <button
              key={o.id}
              type="button"
              aria-pressed={helper === o.id}
              onClick={() => setHelper(helper === o.id ? null : (o.id as TeacherHelperTag))}
              className={chip(helper === o.id)}
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>

      <div role="group" aria-label="Filter teachers by style" className="flex flex-wrap gap-2">
        {styles.map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={style === s}
            onClick={() => setStyle(s)}
            className={chip(style === s)}
          >
            {s}
          </button>
        ))}
      </div>
      <p role="status" aria-live="polite" className="mt-5 text-base text-charcoal/80">
        Showing {shown.length} {shown.length === 1 ? "teacher" : "teachers"}
        {style !== "All" ? ` who teach ${style}` : ""}
        {helper ? `, ${matches} highlighted as a good match` : ""}.
      </p>

      <motion.ul layout className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((t) => (
            <motion.li
              key={t.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: helper && !t.helperTags.includes(helper) ? 0.55 : 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <TeacherCard
                teacher={t}
                detailed
                highlighted={!!helper && t.helperTags.includes(helper)}
              />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
      {shown.length === 0 && <p className="mt-8">No teachers match this style yet.</p>}
    </div>
  );
}
