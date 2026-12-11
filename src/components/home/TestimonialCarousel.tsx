"use client";

import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import type { Testimonial } from "@/types";
import { cn, EASE } from "@/lib/utils";

const INTERVAL = 7000;

/** Crossfading carousel: swipe, arrow keys, buttons and dots. Autoplay pauses on hover/focus. */
export function TestimonialCarousel({ items }: { items: Testimonial[] }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback(
    (dir: number) => setIndex((i) => (i + dir + items.length) % items.length),
    [items.length],
  );

  useEffect(() => {
    if (paused || reduce) return;
    const id = window.setInterval(() => go(1), INTERVAL);
    return () => window.clearInterval(id);
  }, [paused, reduce, go]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60) go(1);
    else if (info.offset.x > 60) go(-1);
  };

  const t = items[index];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Student testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      className="mx-auto max-w-4xl"
    >
      <div
        className="relative min-h-[22rem] md:min-h-[19rem]"
        aria-live={paused || reduce ? "polite" : "off"}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.figure
            key={t.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${items.length}`}
            className="cursor-grab text-center active:cursor-grabbing"
            initial={{ opacity: 0, filter: "blur(6px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, filter: "blur(6px)" }}
            transition={{ duration: 0.7, ease: EASE }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={onDragEnd}
          >
            <Quote aria-hidden className="mx-auto size-10 text-terracotta" />
            <blockquote className="mt-6 font-display text-3xl leading-snug md:text-[2.5rem]">
              <p>&ldquo;{t.quote}&rdquo;</p>
            </blockquote>
            <figcaption className="mt-8 text-base">
              <span className="font-semibold">{t.name}</span>, {t.country}
              <span className="mt-1 block text-sm text-sage-deep">{t.classType}</span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      <div className="mt-8 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => go(-1)}
          className="grid size-12 place-items-center rounded-full border border-charcoal/25 transition-colors hover:bg-charcoal hover:text-white"
        >
          <ChevronLeft aria-hidden className="size-5" />
          <span className="sr-only">Previous testimonial</span>
        </button>
        <ul className="flex items-center gap-1">
          {items.map((item, i) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-current={i === index ? "true" : undefined}
                className="grid size-8 place-items-center"
              >
                <span
                  className={cn(
                    "block h-2 rounded-full transition-all duration-500",
                    i === index ? "w-6 bg-terracotta-deep" : "w-2 bg-charcoal/30",
                  )}
                />
                <span className="sr-only">Show testimonial {i + 1}</span>
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => go(1)}
          className="grid size-12 place-items-center rounded-full border border-charcoal/25 transition-colors hover:bg-charcoal hover:text-white"
        >
          <ChevronRight aria-hidden className="size-5" />
          <span className="sr-only">Next testimonial</span>
        </button>
      </div>
    </div>
  );
}
