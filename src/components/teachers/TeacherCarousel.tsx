"use client";

import { useRef, type PointerEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Teacher } from "@/types";
import { TeacherCard } from "@/components/shared/TeacherCard";

/**
 * Horizontal, snap-scrolling row of teacher cards.
 * Swipe on touch, drag with a mouse, arrow buttons, or Tab through cards.
 */
export function TeacherCarousel({ teachers, label }: { teachers: Teacher[]; label: string }) {
  const ref = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);

  const scrollBy = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 24 : el.clientWidth * 0.8;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * step, behavior: reduce ? "auto" : "smooth" });
  };

  // Mouse drag to scroll (touch already scrolls natively).
  const onPointerDown = (e: PointerEvent<HTMLUListElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    drag.current = { x: e.clientX, left: ref.current.scrollLeft, moved: false };
  };
  const onPointerMove = (e: PointerEvent<HTMLUListElement>) => {
    const d = drag.current;
    const el = ref.current;
    if (!d || !el) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 5 && !d.moved) {
      d.moved = true;
      el.style.scrollSnapType = "none";
      el.setPointerCapture(e.pointerId);
    }
    if (d.moved) el.scrollLeft = d.left - dx;
  };
  const endDrag = (e: PointerEvent<HTMLUListElement>) => {
    const el = ref.current;
    if (el && drag.current?.moved) {
      el.style.scrollSnapType = "";
      el.releasePointerCapture?.(e.pointerId);
      // Swallow the click that follows a drag so links do not open.
      const block = (ev: MouseEvent) => {
        ev.preventDefault();
        ev.stopPropagation();
      };
      el.addEventListener("click", block, { capture: true, once: true });
      setTimeout(() => el.removeEventListener("click", block, { capture: true }), 0);
    }
    drag.current = null;
  };

  const btn =
    "grid size-12 place-items-center rounded-full border border-charcoal/30 bg-white text-charcoal transition-colors hover:bg-charcoal hover:text-white";

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <div className="mb-6 flex justify-end gap-2">
        <button type="button" className={btn} onClick={() => scrollBy(-1)}>
          <ChevronLeft aria-hidden className="size-5" />
          <span className="sr-only">Previous teachers</span>
        </button>
        <button type="button" className={btn} onClick={() => scrollBy(1)}>
          <ChevronRight aria-hidden className="size-5" />
          <span className="sr-only">Next teachers</span>
        </button>
      </div>
      <ul
        ref={ref}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className="-mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-5 px-5 pb-4 [scrollbar-width:thin] sm:-mx-8 sm:scroll-px-8 sm:px-8 md:cursor-grab md:active:cursor-grabbing"
      >
        {teachers.map((t) => (
          <li key={t.slug} className="w-[78%] shrink-0 snap-start sm:w-[45%] lg:w-[30%] xl:w-[23%]">
            <TeacherCard teacher={t} detailed sizes="(min-width: 1024px) 280px, 78vw" />
          </li>
        ))}
      </ul>
    </div>
  );
}
