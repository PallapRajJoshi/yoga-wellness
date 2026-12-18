"use client";

import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { Leaf } from "lucide-react";
import { useId, useRef, type PointerEvent } from "react";
import type { ImageAsset } from "@/types";

interface JayantiPhotoStackProps {
  main: ImageAsset;
  accent: ImageAsset;
  /** Text that circles the badge. Keep it short; it is decorative. */
  badge?: string;
}

/**
 * Two overlapping photographs with layered motion:
 * - both drift at different speeds as the page scrolls (parallax)
 * - with a mouse, the layers shift slightly against each other for depth
 * - the small photo floats gently, and a round badge turns slowly
 * Reduced motion: everything stays still.
 */
export function JayantiPhotoStack({
  main,
  accent,
  badge = "Yoga • Nutrition • Calm • ",
}: JayantiPhotoStackProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const pathId = `badge-${useId().replace(/:/g, "")}`;

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const mainShift = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);
  const accentShift = useTransform(scrollYProgress, [0, 1], [36, -36]);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 90, damping: 18, mass: 0.6 });
  const sy = useSpring(py, { stiffness: 90, damping: 18, mass: 0.6 });
  const mainX = useTransform(sx, (v) => v * -12);
  const mainY = useTransform(sy, (v) => v * -12);
  const accentX = useTransform(sx, (v) => v * 26);
  const accentY = useTransform(sy, (v) => v * 26);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  const inView = { once: true, margin: "0px 0px -10% 0px" } as const;

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative mx-auto w-full max-w-xl pb-12 lg:max-w-none"
    >
      {/* Decoration sits first in the DOM so the photos paint over it. */}
      <motion.span
        aria-hidden
        className="pointer-events-none absolute -left-5 -top-5 size-44 rounded-full border border-dashed border-sage sm:-left-8 sm:-top-8 sm:size-56"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 70, repeat: Infinity, ease: "linear" }}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-2 -left-6 size-40 rounded-full bg-sage/30 blur-3xl"
      />

      {/* Main photograph */}
      <div className="relative aspect-square overflow-hidden rounded-[var(--radius-image)] bg-sage-100 shadow-[0_40px_80px_-45px_rgb(0_0_0/0.5)]">
        <motion.div className="absolute -inset-[6%]" style={reduce ? undefined : { y: mainShift }}>
          <motion.div
            className="relative size-full"
            style={reduce ? undefined : { x: mainX, y: mainY }}
          >
            <Image
              src={main.src}
              alt={main.alt}
              fill
              sizes="(min-width: 1024px) 40vw, 92vw"
              className="object-cover object-[58%_50%]"
            />
          </motion.div>
        </motion.div>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-sage-deep/25 via-transparent to-transparent"
        />
      </div>

      {/* Smaller photograph that floats over the corner */}
      <motion.div
        className="absolute bottom-0 right-1 w-[42%] sm:-right-4 lg:-right-6"
        style={reduce ? undefined : { y: accentShift }}
      >
        <motion.div style={reduce ? undefined : { x: accentX, y: accentY }}>
          <motion.div
            data-reveal
            initial={{ opacity: 0, y: 40, scale: 0.85 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={inView}
            transition={{ type: "spring", stiffness: 90, damping: 16, delay: 0.35 }}
          >
            <motion.div
              animate={reduce ? undefined : { y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <motion.div
                whileHover={reduce ? undefined : { scale: 1.06 }}
                transition={{ type: "spring", stiffness: 220, damping: 18 }}
                className="relative aspect-[3/4] rotate-3 overflow-hidden rounded-[1.5rem] border-[5px] border-white bg-white shadow-[0_30px_60px_-25px_rgb(0_0_0/0.5)]"
              >
                <Image
                  src={accent.src}
                  alt={accent.alt}
                  fill
                  sizes="(min-width: 1024px) 18vw, 40vw"
                  className="object-cover"
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Round badge with text that circles slowly */}
      <motion.div
        data-reveal
        aria-hidden
        className="absolute -right-2 -top-3 size-28 sm:-right-5 sm:-top-5 sm:size-32"
        initial={{ opacity: 0, scale: 0.6, rotate: -40 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        viewport={inView}
        transition={{ type: "spring", stiffness: 120, damping: 14, delay: 0.5 }}
      >
        <div className="relative grid size-full place-items-center rounded-full bg-white shadow-[0_18px_40px_-18px_rgb(0_0_0/0.45)]">
          <motion.svg
            viewBox="0 0 120 120"
            className="absolute inset-0"
            animate={reduce ? undefined : { rotate: 360 }}
            transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          >
            <defs>
              <path id={pathId} d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
            </defs>
            <text
              className="fill-sage-deep"
              fontSize="11.5"
              fontWeight="600"
              letterSpacing="2.4"
              textLength="268"
              lengthAdjust="spacing"
            >
              <textPath href={`#${pathId}`}>{badge}</textPath>
            </text>
          </motion.svg>
          <Leaf className="size-7 text-leaf" />
        </div>
      </motion.div>
    </div>
  );
}
