"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";
import type { ImageAsset } from "@/types";
import { cn } from "@/lib/utils";

/**
 * An image that "opens up" as it scrolls into view: it starts as a smaller,
 * rounded window and widens to its full frame while the photo settles from a
 * slight zoom. Reduced motion: shown fully open.
 */
export function RevealImage({
  image,
  className,
  sizes = "100vw",
  priority = false,
  from = { x: 8, y: 12, radius: 40 },
  children,
  overlayClassName,
}: {
  image: ImageAsset;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Starting inset in percent and corner radius in px. */
  from?: { x: number; y: number; radius: number };
  children?: ReactNode;
  overlayClassName?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const p = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.4 });
  const clipPath = useTransform(p, (v) => {
    const k = 1 - Math.min(1, Math.max(0, v));
    return `inset(${from.y * k}% ${from.x * k}% round ${Math.max(28, from.radius * k + 28 * (1 - k))}px)`;
  });
  const scale = useTransform(p, [0, 1], [1.18, 1]);

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <motion.div
        className="absolute inset-0 overflow-hidden"
        style={reduce ? { clipPath: "inset(0 round 28px)" } : { clipPath }}
      >
        <motion.div className="absolute inset-0" style={reduce ? undefined : { scale }}>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority={priority}
            sizes={sizes}
            className="object-cover"
          />
        </motion.div>
        {overlayClassName && (
          <div aria-hidden className={cn("absolute inset-0", overlayClassName)} />
        )}
      </motion.div>
      {children && <div className="relative h-full">{children}</div>}
    </div>
  );
}
