"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "motion/react";
import { useRef } from "react";
import type { ImageAsset } from "@/types";
import { cn } from "@/lib/utils";

export interface Plate {
  title: string;
  text: string;
  tags: string[];
  image: ImageAsset;
}

const tagList: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.35 } },
};

const tag: Variants = {
  hidden: { opacity: 0, scale: 0.6, y: 10 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 260, damping: 18 },
  },
};

/**
 * One photo card. It starts tilted and eases upright while scrolling, drifts at its own speed
 * for depth, settles from a slight zoom, and its ingredient chips pop in one by one.
 * Not an <article>: the site-wide scroll animation in globals.css would fight these transforms.
 */
function PlateCard({ plate, index }: { plate: Plate; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const flip = index % 2 === 0 ? 1 : -1;

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], flip === 1 ? [50, -50] : [90, -10]);
  const rotate = useTransform(scrollYProgress, [0, 0.5], [-4 * flip, -1.2 * flip]);
  const imageScale = useTransform(scrollYProgress, [0, 0.6], [1.18, 1]);

  return (
    <motion.figure
      ref={ref}
      style={reduce ? undefined : { y, rotate }}
      whileHover={reduce ? undefined : { scale: 1.03 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className={cn("group relative", index % 2 === 1 && "md:mt-20")}
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-[var(--radius-image)] bg-sage-100 shadow-[0_40px_70px_-40px_rgb(0_0_0/0.55)]">
        <motion.div className="absolute inset-0" style={reduce ? undefined : { scale: imageScale }}>
          <Image
            src={plate.image.src}
            alt={plate.image.alt}
            fill
            sizes="(min-width: 768px) 45vw, 92vw"
            className="object-cover transition-transform duration-700 ease-[var(--ease-calm)] group-hover:scale-105"
          />
        </motion.div>
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/10 to-transparent"
        />
        <motion.ul
          aria-label={`On the plate: ${plate.tags.join(", ")}`}
          variants={tagList}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -15% 0px" }}
          className="absolute inset-x-4 top-4 flex flex-wrap gap-2"
        >
          {plate.tags.map((t) => (
            <motion.li
              key={t}
              data-reveal
              variants={tag}
              className="rounded-full bg-white/90 px-3.5 py-1.5 text-sm font-medium text-charcoal shadow-sm backdrop-blur"
            >
              {t}
            </motion.li>
          ))}
        </motion.ul>
      </div>
      <figcaption className="absolute inset-x-0 bottom-0 p-6 text-white md:p-7">
        <h3 className="text-3xl md:text-4xl">{plate.title}</h3>
        <p className="mt-2 text-base text-white/90">{plate.text}</p>
      </figcaption>
    </motion.figure>
  );
}

/** Two tilted food photos with drifting colour behind them. */
export function MealShowcase({ plates }: { plates: Plate[] }) {
  const reduce = useReducedMotion();
  return (
    <div className="relative isolate">
      <motion.span
        aria-hidden
        className="absolute -left-20 top-10 -z-10 size-72 rounded-full bg-sage/25 blur-3xl"
        animate={reduce ? undefined : { x: [0, 24, 0], y: [0, 32, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.span
        aria-hidden
        className="absolute -right-16 bottom-0 -z-10 size-80 rounded-full bg-leaf/15 blur-3xl"
        animate={reduce ? undefined : { x: [0, -28, 0], y: [0, -26, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="grid gap-10 md:grid-cols-2 md:gap-14 lg:gap-20">
        {plates.map((p, i) => (
          <PlateCard key={p.title} plate={p} index={i} />
        ))}
      </div>
    </div>
  );
}
