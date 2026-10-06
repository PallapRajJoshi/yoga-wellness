"use client";

import { useEffect, useRef } from "react";
import { useFinePointer } from "@/hooks/useMediaQuery";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

type CursorGlowProps = {
  className?: string;
  /** Diameter in px. */
  size?: number;
  /** 0–1 smoothing; lower is lazier. */
  ease?: number;
};

/**
 * Soft light that follows the cursor (transform only, rAF-lerped).
 * Desktop with a fine pointer only; never rendered for reduced motion or touch.
 */
export function CursorGlow({ className, size = 520, ease = 0.08 }: CursorGlowProps) {
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const enabled = fine && !reduced;
  const el = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled || !el.current) return;
    const node = el.current;
    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let x = tx;
    let y = ty;
    let raf = 0;
    let visible = false;

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!visible) {
        visible = true;
        node.style.opacity = "1";
      }
    };
    const onLeave = () => {
      visible = false;
      node.style.opacity = "0";
    };
    const loop = () => {
      x += (tx - x) * ease;
      y += (ty - y) * ease;
      node.style.transform = `translate3d(${x - size / 2}px, ${y - size / 2}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled, ease, size]);

  if (!enabled) return null;

  return (
    <div
      ref={el}
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed left-0 top-0 z-[5] rounded-full opacity-0 transition-opacity duration-700 will-change-transform",
        className,
      )}
      style={{
        width: size,
        height: size,
        background: "radial-gradient(circle, rgba(201,164,92,0.22) 0%, rgba(168,187,160,0.12) 40%, transparent 70%)",
      }}
    />
  );
}
