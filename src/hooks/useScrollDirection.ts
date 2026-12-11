"use client";

import { useEffect, useState } from "react";

/** Track scroll direction and whether the page has scrolled past a threshold. */
export function useScrollDirection(threshold = 24) {
  const [direction, setDirection] = useState<"up" | "down">("up");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      setScrolled(y > threshold);
      if (Math.abs(y - last) > 6) {
        setDirection(y > last && y > 120 ? "down" : "up");
        last = y;
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return { direction, scrolled };
}
