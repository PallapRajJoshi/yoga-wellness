"use client";

import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Testimonial } from "@/data/types";
import { registerGsap } from "@/lib/gsap";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

type TestimonialsPinnedProps = {
  eyebrow: string;
  title: string;
  items: Testimonial[];
  tone?: "sand" | "cream";
  /** Larger type for the seniors page. */
  large?: boolean;
  id?: string;
};

/**
 * Desktop: section pins and cards glide horizontally as you scroll (GSAP ScrollTrigger).
 * Mobile / reduced motion: native swipe carousel with scroll-snap and prev/next buttons.
 */
export function TestimonialsPinned({ eyebrow, title, items, tone = "sand", large, id = "testimonials" }: TestimonialsPinnedProps) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const { gsap, ScrollTrigger } = registerGsap();
    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      setPinned(true);
      const el = track.current!;
      const distance = () => Math.max(0, el.scrollWidth - window.innerWidth + 64);
      const tween = gsap.to(el, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
      // Each card brightens and settles as it slides into view.
      el.querySelectorAll<HTMLElement>("[data-card]").forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0.35, y: 30 },
          {
            opacity: 1,
            y: 0,
            ease: "none",
            scrollTrigger: { trigger: card, containerAnimation: tween, start: "left 95%", end: "left 60%", scrub: true },
          },
        );
      });
      requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => setPinned(false);
    });
    return () => mm.revert();
  }, []);

  const scrollBy = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 320) + 20), behavior: "smooth" });
  };

  return (
    <section
      ref={section}
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn("relative overflow-hidden py-24 md:flex md:min-h-screen md:flex-col md:justify-center md:py-20", tone === "sand" ? "bg-sand-100" : "bg-cream")}
    >
      <Container className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading id={`${id}-title`} eyebrow={eyebrow} title={title} />
        <div className={cn("flex gap-3", pinned && "md:hidden")}>
          <button type="button" onClick={() => scrollBy(-1)} aria-label="Previous testimonial" className="grid size-12 place-items-center rounded-full border border-forest/15 bg-cream-50 transition-colors hover:bg-sand-200">
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <button type="button" onClick={() => scrollBy(1)} aria-label="Next testimonial" className="grid size-12 place-items-center rounded-full border border-forest/15 bg-cream-50 transition-colors hover:bg-sand-200">
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>
      </Container>

      <ul
        ref={track}
        className={cn(
          "mt-12 flex gap-5 px-5 sm:px-8 lg:px-12",
          pinned ? "w-max will-change-transform" : "no-scrollbar snap-x snap-mandatory overflow-x-auto scroll-px-5 pb-4 sm:scroll-px-8",
        )}
      >
        {items.map((t) => (
          <li
            key={t.name}
            data-card
            className={cn(
              "flex w-[85vw] shrink-0 snap-start flex-col justify-between rounded-4xl bg-cream-50 p-8 shadow-soft ring-1 ring-forest/5 sm:w-[26rem] md:p-10",
              large && "sm:w-[30rem]",
            )}
          >
            <figure className="flex h-full flex-col justify-between gap-10">
              <div>
                <Quote className="size-8 text-gold-400" aria-hidden="true" />
                <blockquote className={cn("mt-6 font-serif leading-snug text-forest", large ? "text-3xl" : "text-2xl md:text-[1.7rem]")}>
                  <p>{t.quote}</p>
                </blockquote>
              </div>
              <figcaption className="flex items-center gap-4">
                <span aria-hidden="true" className="grid size-12 place-items-center rounded-full bg-sage-200 font-serif text-lg text-forest">
                  {t.name.split(" ").map((n) => n[0]).join("")}
                </span>
                <span>
                  <span className={cn("block font-semibold", large && "text-lg")}>{t.name}</span>
                  <span className={cn("block text-forest-600", large ? "text-base" : "text-sm")}>{t.detail}</span>
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
