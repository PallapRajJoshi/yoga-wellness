"use client";

import { useEffect, useState } from "react";

/**
 * Tracks whether the page is scrolled past `offset` and which way the user is heading.
 * Works with Lenis because Lenis drives native window scroll.
 */
export function useScrollDirection(offset = 24, tolerance = 6) {
  const [state, setState] = useState({ scrolled: false, direction: "up" as "up" | "down" });

  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      const delta = y - last;
      setState((prev) => {
        const scrolled = y > offset;
        let direction = prev.direction;
        if (Math.abs(delta) > tolerance) direction = delta > 0 && y > 120 ? "down" : "up";
        if (scrolled === prev.scrolled && direction === prev.direction) return prev;
        return { scrolled, direction };
      });
      if (Math.abs(delta) > tolerance) last = y;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [offset, tolerance]);

  return state;
}
