"use client";

import type { CSSProperties, ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

type MarqueeProps = {
  items: ReactNode[];
  className?: string;
  itemClassName?: string;
  /** Seconds for one full loop. */
  duration?: number;
  reverse?: boolean;
  /** Accessible label summarising the scrolling list. */
  label: string;
};

/**
 * Infinite CSS marquee (transform only). Content is duplicated once for a seamless loop;
 * the duplicate is hidden from assistive tech. Pauses on hover/focus; static for reduced motion.
 */
export function Marquee({ items, className, itemClassName, duration = 40, reverse, label }: MarqueeProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <ul aria-label={label} className={cn("flex flex-wrap justify-center gap-x-10 gap-y-4 px-6", className)}>
        {items.map((item, i) => (
          <li key={i} className={itemClassName}>{item}</li>
        ))}
      </ul>
    );
  }

  const track = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} aria-label={hidden ? undefined : label} className="flex shrink-0 items-center">
      {items.map((item, i) => (
        <li key={i} className={itemClassName}>{item}</li>
      ))}
    </ul>
  );

  return (
    <div className={cn("group relative flex overflow-hidden mask-fade-x", className)}>
      <div
        className="flex w-max animate-marquee group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]"
        style={{ "--marquee-duration": `${duration}s`, animationDirection: reverse ? "reverse" : "normal" } as CSSProperties}
      >
        {track(false)}
        {track(true)}
      </div>
    </div>
  );
}
