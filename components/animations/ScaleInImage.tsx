"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn, EASE_CALM } from "@/lib/utils";

type ScaleInImageProps = {
  src: string;
  alt: string;
  /** Container classes — give it an aspect ratio or explicit height to avoid layout shift. */
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
  delay?: number;
};

/** Image that settles from a gentle zoom as it scrolls into view, behind a soft fade. */
export function ScaleInImage({
  src,
  alt,
  className,
  imgClassName,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority,
  delay = 0,
}: ScaleInImageProps) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.2 });
  const reduced = useReducedMotion();
  const show = inView || reduced || priority;

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.18, opacity: 0 }}
        animate={show ? { scale: 1, opacity: 1 } : { scale: 1.18, opacity: 0 }}
        transition={reduced ? { duration: 0 } : { duration: 1.6, delay, ease: EASE_CALM }}
      >
        <Image src={src} alt={alt} fill sizes={sizes} preload={priority} className={cn("object-cover", imgClassName)} />
      </motion.div>
    </div>
  );
}
