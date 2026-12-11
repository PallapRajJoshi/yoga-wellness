"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { homeCopy } from "@/data/site";
import { Button } from "@/components/ui/Button";

/**
 * Full-bleed band pinned while you scroll: the mountain photo opens from a
 * narrow window like a curtain, then the words rise in over it.
 */
export function MountainReveal() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { reveal } = homeCopy;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 100, damping: 26, mass: 0.4 });

  const clipPath = useTransform(
    p,
    [0, 0.55],
    ["inset(22% 30% 22% 30% round 999px)", "inset(0% 0% 0% 0% round 0px)"],
  );
  const imgScale = useTransform(p, [0, 0.7], [1.35, 1]);
  const textOpacity = useTransform(p, [0.4, 0.62], [0, 1]);
  const textY = useTransform(p, [0.4, 0.65], [40, 0]);
  const shade = useTransform(p, [0.3, 0.7], [0, 0.45]);
  const eyebrowOpacity = useTransform(p, [0, 0.25], [1, 0]);

  if (reduce) {
    return (
      <section
        aria-labelledby="reveal-heading"
        className="relative isolate overflow-hidden bg-charcoal py-32 text-white"
      >
        <Image
          src={reveal.image.src}
          alt={reveal.image.alt}
          fill
          sizes="100vw"
          className="-z-10 object-cover opacity-60"
        />
        <Copy />
      </section>
    );
  }

  return (
    <section ref={ref} aria-labelledby="reveal-heading" className="relative h-[220vh] bg-sand">
      <div className="sticky top-0 flex h-svh items-center justify-center overflow-hidden">
        <motion.p
          aria-hidden
          style={{ opacity: eyebrowOpacity }}
          className="absolute top-[12%] font-display text-2xl italic text-charcoal/70 md:text-3xl"
        >
          {reveal.teaser}
        </motion.p>
        <motion.div className="absolute inset-0 overflow-hidden" style={{ clipPath }}>
          <motion.div className="absolute inset-0" style={{ scale: imgScale }}>
            <Image
              src={reveal.image.src}
              alt={reveal.image.alt}
              fill
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
          <motion.div
            aria-hidden
            className="absolute inset-0 bg-charcoal"
            style={{ opacity: shade }}
          />
        </motion.div>
        <motion.div className="relative text-white" style={{ opacity: textOpacity, y: textY }}>
          <Copy />
        </motion.div>
      </div>
    </section>
  );
}

function Copy() {
  const { reveal } = homeCopy;
  return (
    <div className="mx-auto max-w-3xl px-6 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/90">
        {reveal.eyebrow}
      </p>
      <h2 id="reveal-heading" className="mt-4 text-5xl leading-[1.05] md:text-7xl">
        {reveal.title}
      </h2>
      <p className="mx-auto mt-5 max-w-xl text-lg text-white/90">{reveal.text}</p>
      <Button href={reveal.cta.href} variant="light" className="mt-8">
        {reveal.cta.label}
      </Button>
    </div>
  );
}
