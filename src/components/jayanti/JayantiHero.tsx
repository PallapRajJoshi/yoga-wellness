"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Leaf } from "lucide-react";
import { jayanti, jayantiHome } from "@/data/jayanti";
import { EASE } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

/** 01. Hero: Jayanti's photograph, headline, intro and two CTAs on a deep sage canvas. */
export function JayantiHero() {
  const copy = jayantiHome.hero;
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "12%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-10%"]);

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: EASE, delay },
  });

  return (
    <section
      ref={ref}
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-sage-deep pt-28 text-white md:pt-32"
    >
      <div
        aria-hidden
        className="absolute -right-40 -top-40 -z-10 size-[36rem] rounded-full bg-white/5 blur-3xl"
      />
      <Container className="grid items-center gap-10 pb-16 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pb-24">
        <motion.div style={{ y: textY }}>
          <motion.p
            {...rise(0.1)}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/90"
          >
            <Leaf aria-hidden className="size-4" />
            {copy.eyebrow}
          </motion.p>
          <motion.h1
            id="hero-heading"
            {...rise(0.2)}
            className="mt-6 text-[3rem] font-medium leading-[1.02] tracking-[-0.02em] md:text-7xl lg:text-[5rem]"
          >
            {copy.title}
          </motion.h1>
          <motion.p {...rise(0.35)} className="mt-6 max-w-xl text-lg text-white/90 md:text-xl">
            {copy.intro}
          </motion.p>
          <motion.div {...rise(0.5)} className="mt-9 flex flex-wrap gap-4">
            <Button
              href={copy.primary.href}
              className="bg-white text-charcoal shadow-none hover:bg-sand-50 hover:text-charcoal"
            >
              {copy.primary.label}
            </Button>
            <Button href={copy.secondary.href} variant="light">
              {copy.secondary.label}
            </Button>
          </motion.div>
          <motion.ul
            {...rise(0.65)}
            className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/80"
          >
            {copy.badges.map((b) => (
              <li key={b} className="flex items-center gap-2">
                <span aria-hidden className="size-1.5 rounded-full bg-leaf-light" />
                {b}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.94, filter: "blur(8px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.1, ease: EASE, delay: 0.15 }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] rounded-tl-[8rem] shadow-[0_40px_80px_-40px_rgb(0_0_0/0.6)]">
            <motion.div style={{ y: photoY }} className="absolute -inset-y-[8%] inset-x-0">
              <Image
                src={jayanti.photo.src}
                alt={jayanti.photo.alt}
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-cover object-top"
              />
            </motion.div>
          </div>
          <motion.div
            initial={reduce ? false : { opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.8 }}
            className="absolute -bottom-5 left-4 rounded-2xl bg-white px-5 py-4 text-charcoal shadow-[0_20px_40px_-20px_rgb(0_0_0/0.4)] sm:-left-6"
          >
            <p className="font-display text-2xl leading-none">{jayanti.name}</p>
            <p className="mt-1 text-sm text-charcoal/75">{jayanti.role}</p>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
