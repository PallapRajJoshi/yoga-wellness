"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { registerGsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

type ParallaxProps = {
  children: ReactNode;
  className?: string;
  /** Total travel as a percentage of the element's height. Positive moves slower than scroll. */
  speed?: number;
  /** Optional scale applied so edges never show while translating. */
  scale?: number;
};

/** Slow scroll-linked parallax using GSAP ScrollTrigger (scrubbed). Off for reduced motion. */
export function Parallax({ children, className, speed = 18, scale = 1.15 }: ParallaxProps) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!outer.current || !inner.current || prefersReducedMotion()) return;
    const { gsap } = registerGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        inner.current,
        { yPercent: -speed / 2, scale },
        {
          yPercent: speed / 2,
          scale,
          ease: "none",
          scrollTrigger: { trigger: outer.current, start: "top bottom", end: "bottom top", scrub: true },
        },
      );
    }, outer);
    return () => ctx.revert();
  }, [speed, scale]);

  return (
    <div ref={outer} className={cn("relative overflow-hidden", className)}>
      <div ref={inner} className="absolute inset-0 will-change-transform">
        {children}
      </div>
    </div>
  );
}
