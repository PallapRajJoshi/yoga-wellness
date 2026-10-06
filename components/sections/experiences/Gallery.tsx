"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { experiences } from "@/data/experiences";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useSmoothScroll } from "@/components/animations/SmoothScrollProvider";
import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EASE_CALM } from "@/lib/utils";

/** CSS-columns masonry with hover zoom and an accessible lightbox (Esc, ←/→, focus return). */
export function Gallery() {
  const { gallery } = experiences;
  const items = gallery.items;
  const [index, setIndex] = useState<number | null>(null);
  const reduced = useReducedMotion();
  const { lock, unlock } = useSmoothScroll();
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const lastIndex = useRef(0);

  const close = useCallback(() => setIndex(null), []);
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    if (index === null) return;
    lastIndex.current = index;
  }, [index]);

  const isOpen = index !== null;
  useEffect(() => {
    if (!isOpen) return;
    lock();
    const triggerEls = triggers.current;
    const t = window.setTimeout(() => closeBtn.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "Tab") {
        // keep focus inside the dialog
        const dialog = document.getElementById("gallery-lightbox");
        const els = Array.from(dialog?.querySelectorAll<HTMLElement>("button") ?? []);
        if (!els.length) return;
        const first = els[0], last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      unlock();
      triggerEls[lastIndex.current]?.focus();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const current = index !== null ? items[index] : null;
  // True only after hydration — the portal target (<body>) doesn't exist on the server.
  const isClient = useSyncExternalStore(() => () => {}, () => true, () => false);

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="py-20 md:py-28">
      <Container>
        <SectionHeading id="gallery-title" eyebrow={gallery.eyebrow} title={gallery.title} />
        <ul className="mt-12 columns-2 gap-4 md:columns-3 md:gap-5">
          {items.map((img, i) => (
            <li key={img.src} className="mb-4 break-inside-avoid md:mb-5">
              <Reveal delay={(i % 3) * 0.08}>
                <button
                  ref={(el) => {
                    triggers.current[i] = el;
                  }}
                  type="button"
                  onClick={() => setIndex(i)}
                  className="group relative block w-full overflow-hidden rounded-3xl"
                  aria-label={`Open image: ${img.alt}`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={img.w}
                    height={img.h}
                    sizes="(min-width: 768px) 33vw, 50vw"
                    className="h-auto w-full transition-transform duration-[1.2s] ease-calm group-hover:scale-[1.07]"
                  />
                  <span aria-hidden="true" className="absolute inset-0 bg-forest/0 transition-colors duration-500 group-hover:bg-forest/20" />
                  <span aria-hidden="true" className="absolute bottom-3 right-3 grid size-10 translate-y-2 place-items-center rounded-full bg-cream/90 text-forest opacity-0 transition-[opacity,transform] duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                    <Expand className="size-4" />
                  </span>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>

      {/* Portalled to <body> so it sits above the navbar and page stacking contexts */}
      {isClient &&
        createPortal(
      <AnimatePresence>
        {current && (
          <motion.div
            id="gallery-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={current.alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.35 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-forest-950/90 p-4 backdrop-blur-sm md:p-10"
            onClick={close}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={current.src}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={reduced ? { duration: 0 } : { duration: 0.45, ease: EASE_CALM }}
                className="relative max-h-full w-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <Image
                  src={current.src}
                  alt={current.alt}
                  width={current.w}
                  height={current.h}
                  sizes="90vw"
                  className="max-h-[80vh] w-auto rounded-3xl object-contain"
                />
                <p className="mt-3 text-center text-sage-100">{current.alt}</p>
              </motion.div>
            </AnimatePresence>
            <button ref={closeBtn} type="button" onClick={close} aria-label={gallery.close} className="absolute right-4 top-4 grid size-12 place-items-center rounded-full bg-cream/10 text-cream ring-1 ring-cream/20 hover:bg-cream/20">
              <X className="size-5" aria-hidden="true" />
            </button>
            <button type="button" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label={gallery.prev} className="absolute left-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-cream/10 text-cream ring-1 ring-cream/20 hover:bg-cream/20 md:left-6">
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <button type="button" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label={gallery.next} className="absolute right-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-cream/10 text-cream ring-1 ring-cream/20 hover:bg-cream/20 md:right-6">
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}
