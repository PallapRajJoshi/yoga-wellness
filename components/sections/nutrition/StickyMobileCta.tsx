"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import type { Cta } from "@/data/types";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EASE_CALM } from "@/lib/utils";

/**
 * Floating CTA for phones. Appears once the hero has scrolled away and
 * steps aside while the form itself (or the footer) is on screen.
 */
export function StickyMobileCta({ cta, targetId }: { cta: Cta; targetId: string }) {
  const [show, setShow] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const target = document.getElementById(targetId);
    const footer = document.querySelector("footer");
    let pastHero = false;
    let targetVisible = false;
    let footerVisible = false;
    const update = () => setShow(pastHero && !targetVisible && !footerVisible);

    const onScroll = () => {
      pastHero = window.scrollY > window.innerHeight * 0.8;
      update();
    };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.target === target) targetVisible = e.isIntersecting;
        if (e.target === footer) footerVisible = e.isIntersecting;
      });
      update();
    });
    if (target) io.observe(target);
    if (footer) io.observe(footer);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [targetId]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={reduced ? { duration: 0 } : { duration: 0.5, ease: EASE_CALM }}
          className="fixed inset-x-4 bottom-4 z-40 md:hidden"
          style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        >
          <Link
            href={cta.href}
            className="flex min-h-14 items-center justify-between gap-3 rounded-full bg-forest pl-6 pr-2 text-cream shadow-lift"
          >
            <span className="font-medium">{cta.label}</span>
            <span className="grid size-10 place-items-center rounded-full bg-gold-300 text-forest">
              <ArrowRight className="size-4" aria-hidden="true" />
            </span>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
