"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import { homeCopy } from "@/data/site";
import { cn, EASE } from "@/lib/utils";

type Panel = (typeof homeCopy.snap)[number];

/**
 * Full-screen "snap" story inspired by fullPage.js layouts: each panel fills the
 * screen and the page snaps gently between them. A pinned background crossfades,
 * big words slide up from a mask, and dots on the side show progress.
 * Snapping uses CSS (scroll-snap-type: y proximity, set in globals.css only while
 * this section is on the page) so native scrolling, keyboard and touch still work.
 */
export function SnapStory() {
  const panels = homeCopy.snap;
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();

  return (
    <section
      aria-label="Breathe, move, rest, belong"
      data-snap-story
      className="relative bg-charcoal text-white"
    >
      {/* Pinned background layer */}
      <div className="sticky top-0 -mb-[100svh] h-svh overflow-hidden" aria-hidden>
        <AnimatePresence initial={false}>
          <motion.div
            key={panels[active].id}
            className="absolute inset-0"
            initial={reduce ? false : { opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: EASE }}
          >
            <Image
              src={panels[active].image.src}
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/55 to-charcoal/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />

        {/* Counter */}
        <div className="absolute bottom-8 left-5 flex items-baseline gap-2 font-display sm:left-8 lg:left-[max(2rem,calc((100vw-1200px)/2+2rem))]">
          <span className="relative inline-block h-10 w-8 overflow-hidden text-4xl">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={active}
                className="absolute inset-0"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "-100%" }}
                transition={{ duration: 0.6, ease: EASE }}
              >
                {String(active + 1).padStart(2, "0")}
              </motion.span>
            </AnimatePresence>
          </span>
          <span className="text-xl text-white/60">/ {String(panels.length).padStart(2, "0")}</span>
        </div>
      </div>

      {/* Side dots */}
      <nav
        aria-label="Story sections"
        className="pointer-events-none sticky top-0 z-20 -mb-[100svh] hidden h-svh md:block"
      >
        <ol className="pointer-events-auto absolute right-6 top-1/2 flex -translate-y-1/2 flex-col gap-4 lg:right-10">
          {panels.map((p, i) => (
            <li key={p.id}>
              <a
                href={`#snap-${p.id}`}
                aria-current={i === active ? "step" : undefined}
                className="group flex min-h-6 items-center justify-end gap-3"
              >
                <span
                  className={cn(
                    "text-xs font-semibold uppercase tracking-[0.2em] transition-[opacity,transform] duration-500",
                    i === active
                      ? "translate-x-0 opacity-100"
                      : "translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-80",
                  )}
                >
                  {p.word}
                </span>
                <span
                  className={cn(
                    "block rounded-full bg-white transition-all duration-500 ease-[var(--ease-calm)]",
                    i === active ? "h-8 w-1.5" : "size-1.5 opacity-50 group-hover:opacity-100",
                  )}
                />
              </a>
            </li>
          ))}
        </ol>
      </nav>

      {panels.map((p, i) => (
        <SnapPanel key={p.id} panel={p} index={i} total={panels.length} onActive={setActive} />
      ))}
    </section>
  );
}

function SnapPanel({
  panel,
  index,
  total,
  onActive,
}: {
  panel: Panel;
  index: number;
  total: number;
  onActive: (i: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.55 });
  const seen = useInView(ref, { amount: 0.4, once: true });

  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);

  const show = inView || seen;
  const letters = panel.word.split("");

  return (
    <div
      ref={ref}
      id={`snap-${panel.id}`}
      className="relative z-10 flex h-svh snap-start snap-always items-center"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <p className="overflow-hidden text-xs font-semibold uppercase tracking-[0.3em] text-white/80">
          <motion.span
            className="block"
            initial={{ y: "110%" }}
            animate={show ? { y: 0 } : { y: "110%" }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            {String(index + 1).padStart(2, "0")} — {panel.id}
          </motion.span>
        </p>
        <h2 className="mt-4 flex overflow-hidden pb-[0.12em] font-display text-[clamp(4.5rem,16vw,13rem)] leading-[0.9] tracking-[-0.03em]">
          <span className="sr-only">{panel.word}</span>
          {letters.map((ch, i) => (
            <motion.span
              key={i}
              aria-hidden
              className="inline-block"
              initial={{ y: "105%", opacity: 0 }}
              animate={inView ? { y: 0, opacity: 1 } : { y: "105%", opacity: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: inView ? 0.05 + i * 0.05 : 0 }}
            >
              {ch}
            </motion.span>
          ))}
        </h2>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.8, ease: EASE, delay: inView ? 0.35 : 0 }}
        >
          <p className="mt-6 max-w-lg text-lg text-white/90 md:text-xl">{panel.line}</p>
          <Link
            href={panel.cta.href}
            className="group mt-8 inline-flex min-h-12 items-center gap-3 rounded-full border border-white/70 px-6 text-base font-medium transition-colors hover:bg-white hover:text-charcoal"
          >
            {panel.cta.label}
            <ArrowRight
              aria-hidden
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>
      </div>
      {index < total - 1 && (
        <a
          href={`#snap-${homeCopy.snap[index + 1].id}`}
          className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-xs font-semibold uppercase tracking-[0.25em] text-white/80 hover:text-white"
        >
          Scroll down
          <ArrowDown aria-hidden className="size-4 animate-bounce motion-reduce:animate-none" />
        </a>
      )}
    </div>
  );
}
