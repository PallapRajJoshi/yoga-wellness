"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useMemo, useRef, type ReactNode } from "react";
import { registerGsap } from "@/lib/gsap";
import { prefersReducedMotion } from "@/hooks/useReducedMotion";

const NAV_OFFSET = -96;

type SmoothScrollContextValue = {
  /** Pause scrolling (e.g. while a modal or the mobile menu is open). */
  lock: () => void;
  unlock: () => void;
  scrollTo: (target: string | number | HTMLElement, offset?: number) => void;
};

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  lock: () => {},
  unlock: () => {},
  scrollTo: () => {},
});

export const useSmoothScroll = () => useContext(SmoothScrollContext);

/**
 * Lenis smooth scrolling driven by GSAP's ticker, with ScrollTrigger kept in sync.
 * Disabled entirely for reduced-motion visitors (native scrolling instead).
 * Everything is torn down on unmount.
 */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const { gsap, ScrollTrigger } = registerGsap();
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true, wheelMultiplier: 0.9 });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Smooth in-page anchor links (#section) through Lenis.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a");
      if (!a || a.target === "_blank") return;
      const url = new URL(a.href, window.location.href);
      if (url.pathname !== window.location.pathname || !url.hash) return;
      const el = document.querySelector<HTMLElement>(url.hash);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el, { offset: NAV_OFFSET });
      history.replaceState(null, "", url.hash);
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      gsap.ticker.remove(tick);
      lenis.off("scroll", ScrollTrigger.update);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // New route: start at the top (or at the hash) and let ScrollTrigger re-measure.
  useEffect(() => {
    const { ScrollTrigger } = registerGsap();
    const lenis = lenisRef.current;
    const hash = window.location.hash;
    const el = hash ? document.querySelector<HTMLElement>(hash) : null;
    if (lenis) {
      if (el) lenis.scrollTo(el, { offset: NAV_OFFSET, immediate: true });
      else lenis.scrollTo(0, { immediate: true });
    }
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 350);
    return () => window.clearTimeout(id);
  }, [pathname]);

  const value = useMemo<SmoothScrollContextValue>(
    () => ({
      lock: () => {
        lenisRef.current?.stop();
        document.documentElement.style.overflow = "hidden";
      },
      unlock: () => {
        lenisRef.current?.start();
        document.documentElement.style.overflow = "";
      },
      scrollTo: (target, offset = NAV_OFFSET) => {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(target, { offset });
          return;
        }
        if (typeof target === "number") window.scrollTo({ top: target });
        else (typeof target === "string" ? document.querySelector(target) : target)?.scrollIntoView({ block: "start" });
      },
    }),
    [],
  );

  return <SmoothScrollContext.Provider value={value}>{children}</SmoothScrollContext.Provider>;
}
