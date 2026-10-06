"use client";

import { AnimatePresence, motion, type Variants } from "motion/react";
import Link from "next/link";
import { Mail, Phone, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { navigation, site } from "@/data/site";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { Button } from "@/components/ui/Button";
import { EASE_CALM } from "@/lib/utils";

type MobileMenuProps = { open: boolean; onClose: () => void; id: string };

/** Full-screen slide-in menu with staggered link reveal and a simple focus trap. */
export function MobileMenu({ open, onClose, id }: MobileMenuProps) {
  const reduced = useReducedMotion();
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const node = panel.current;
    const focusables = () =>
      Array.from(node?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []);
    const t = window.setTimeout(() => focusables()[0]?.focus(), 80);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab") return;
      const els = focusables();
      if (!els.length) return;
      const first = els[0];
      const last = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const list: Variants = {
    hidden: {},
    show: { transition: reduced ? {} : { staggerChildren: 0.06, delayChildren: 0.2 } },
  };
  const item: Variants = {
    hidden: { opacity: 0, y: 28 },
    show: { opacity: 1, y: 0, transition: reduced ? { duration: 0 } : { duration: 0.6, ease: EASE_CALM } },
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panel}
          id={id}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          data-lenis-prevent
          className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-forest text-cream"
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={reduced ? { duration: 0 } : { duration: 0.65, ease: EASE_CALM }}
        >
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-24 size-80 rounded-full bg-sage-500/20 blur-3xl" />
          <div className="flex h-20 shrink-0 items-center justify-between px-5 sm:px-8">
            <span className="font-serif text-xl">Menu</span>
            <button
              type="button"
              onClick={onClose}
              className="grid size-12 place-items-center rounded-full border border-cream/20 transition-colors hover:bg-cream/10"
              aria-label="Close menu"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile" className="relative flex-1 px-5 pb-8 sm:px-8">
            <motion.ul variants={list} initial="hidden" animate="show" className="space-y-1">
              {navigation.map((nav) => (
                <motion.li key={nav.label} variants={item} className="border-b border-cream/10 py-3">
                  <Link href={nav.href} onClick={onClose} className="block font-serif text-4xl leading-tight sm:text-5xl">
                    {nav.label}
                  </Link>
                  {nav.mega && (
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {nav.mega.groups
                        .flatMap((g) => g.items)
                        .slice(0, 5)
                        .map((sub) => (
                          <li key={sub.label}>
                            <Link
                              href={sub.href}
                              onClick={onClose}
                              className="inline-flex min-h-10 items-center rounded-full border border-cream/15 px-3.5 text-sm text-sage-100 transition-colors hover:bg-cream/10"
                            >
                              {sub.label}
                            </Link>
                          </li>
                        ))}
                    </ul>
                  )}
                </motion.li>
              ))}
            </motion.ul>

            <motion.div variants={item} initial="hidden" animate="show" className="mt-8 space-y-6">
              <Button href={site.primaryCta.href} variant="light" size="lg" arrow fullWidth onClick={onClose}>
                {site.primaryCta.label}
              </Button>
              <div className="flex flex-col gap-3 text-sage-100">
                <a href={site.contact.phoneHref} className="inline-flex items-center gap-3"><Phone className="size-4" aria-hidden="true" />{site.contact.phone}</a>
                <a href={`mailto:${site.contact.email}`} className="inline-flex items-center gap-3 break-all"><Mail className="size-4 shrink-0" aria-hidden="true" />{site.contact.email}</a>
              </div>
              <ul className="flex gap-3">
                {site.social.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="grid size-11 place-items-center rounded-full border border-cream/20 hover:bg-cream/10">
                      <SocialIcon name={s.icon} />
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
