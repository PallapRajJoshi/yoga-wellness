"use client";

import { useEffect, useRef } from "react";
import { nutrition } from "@/data/nutrition";
import { registerGsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/hooks/useReducedMotion";
import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Four-step timeline whose connecting line draws itself as you scroll (GSAP scaleY scrub). */
export function HowItWorks() {
  const { howItWorks } = nutrition;
  const list = useRef<HTMLOListElement>(null);
  const line = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!list.current || !line.current) return;
    const { gsap } = registerGsap();
    if (prefersReducedMotion()) {
      gsap.set(line.current, { scaleY: 1 });
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        line.current,
        { scaleY: 0 },
        { scaleY: 1, ease: "none", scrollTrigger: { trigger: list.current, start: "top 70%", end: "bottom 60%", scrub: 0.6 } },
      );
      list.current!.querySelectorAll<HTMLElement>("[data-dot]").forEach((dot) => {
        gsap.fromTo(
          dot,
          { scale: 0.4, opacity: 0 },
          { scale: 1, opacity: 1, ease: "none", scrollTrigger: { trigger: dot, start: "top 70%", end: "top 55%", scrub: true } },
        );
      });
    }, list);
    return () => ctx.revert();
  }, []);

  return (
    <section id="how-it-works" aria-labelledby="how-title" className="bg-sand-100 py-20 md:py-28">
      <Container className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading id="how-title" eyebrow={howItWorks.eyebrow} title={howItWorks.title} />
          </div>
        </div>
        <ol ref={list} className="relative lg:col-span-7">
          {/* Track + drawn line */}
          <div aria-hidden="true" className="absolute bottom-8 left-[1.6rem] top-8 w-px bg-forest/10" />
          <div ref={line} aria-hidden="true" className="absolute bottom-8 left-[1.6rem] top-8 w-px origin-top scale-y-0 bg-gradient-to-b from-sage-500 via-gold-400 to-terra-400" />
          {howItWorks.steps.map((s, i) => (
            <li key={s.title} className="relative flex gap-6 pb-14 last:pb-0 md:gap-8">
              <span className="relative z-[1] grid size-[3.25rem] shrink-0 place-items-center rounded-full bg-sand-200 font-serif text-xl text-forest ring-8 ring-sand-100">
                {/* Fill fades/scales in as the line reaches this step */}
                <span data-dot aria-hidden="true" className="absolute inset-0 rounded-full bg-gold-300" />
                <span className="relative">{i + 1}</span>
              </span>
              <Reveal delay={0.05} className="pt-2">
                <h3 className="text-3xl">{s.title}</h3>
                <p className="mt-3 max-w-lg text-lg text-forest-600">{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
