"use client";

import { useEffect, useRef } from "react";
import { useInView } from "@/hooks/useInView";
import { prefersReducedMotion } from "@/hooks/useReducedMotion";

type CountUpProps = {
  to: number;
  from?: number;
  /** Seconds. */
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
};

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * Counts from `from` to `to` once visible. The final value is server-rendered,
 * so the real number is always in the HTML for SEO and no-JS visitors.
 */
export function CountUp({ to, from = 0, duration = 2.2, decimals = 0, prefix = "", suffix = "", className }: CountUpProps) {
  const { ref, inView } = useInView<HTMLSpanElement>({ threshold: 0.5 });
  const numRef = useRef<HTMLSpanElement>(null);
  const started = useRef(false);
  const format = (n: number) =>
    n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

  // Before it's in view, show the starting number (client only).
  useEffect(() => {
    if (!prefersReducedMotion() && numRef.current && !started.current) numRef.current.textContent = format(from);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!inView || started.current || !numRef.current) return;
    started.current = true;
    if (prefersReducedMotion()) {
      numRef.current.textContent = format(to);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / (duration * 1000));
      if (numRef.current) numRef.current.textContent = format(from + (to - from) * easeOutCubic(t));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      <span ref={numRef} className="tabular-nums">{format(to)}</span>
      {suffix}
    </span>
  );
}
