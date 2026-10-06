"use client";

import { useEffect, useRef, useState } from "react";

type Options = {
  /** Fraction of the element visible before it counts as in view. */
  threshold?: number;
  rootMargin?: string;
  /** Stop observing after the first time it enters. */
  once?: boolean;
};

/** IntersectionObserver-based visibility hook used by every scroll reveal. */
export function useInView<T extends Element = HTMLDivElement>({
  threshold = 0.15,
  rootMargin = "0px 0px -8% 0px",
  once = true,
}: Options = {}) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold, rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, rootMargin, once]);

  return { ref, inView };
}
