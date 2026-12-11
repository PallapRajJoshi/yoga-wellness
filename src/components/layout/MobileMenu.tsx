"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { aboutNav, bookNowLink, classesMenu, mainNav } from "@/data/navigation";
import { site } from "@/data/site";
import { EASE } from "@/lib/utils";
import { whatsappLink } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

/** Full-screen sheet with focus trap, Escape to close and staggered links. */
export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const lastPath = useRef(pathname);

  // Close when the route changes.
  useEffect(() => {
    if (lastPath.current !== pathname) {
      lastPath.current = pathname;
      onClose();
    }
  }, [pathname, onClose]);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";

    const focusables = () =>
      Array.from(
        panelRef.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? [],
      );
    requestAnimationFrame(() => focusables()[0]?.focus());

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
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
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      previous?.focus();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-sand px-6 pb-10 pt-5 xl:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-[1.65rem] font-semibold">{site.name}</span>
            <button
              type="button"
              onClick={onClose}
              className="grid size-12 place-items-center rounded-full hover:bg-sage-100"
            >
              <X aria-hidden className="size-6" />
              <span className="sr-only">Close menu</span>
            </button>
          </div>
          <nav aria-label="Mobile" className="mt-8 flex-1">
            <motion.ul
              className="flex flex-col gap-0.5"
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.05, delayChildren: 0.1 } },
              }}
            >
              {mainNav.map((link) => (
                <motion.li key={link.href} variants={item}>
                  <Link
                    href={link.href}
                    onClick={onClose}
                    aria-current={pathname === link.href ? "page" : undefined}
                    className="block py-1.5 font-display text-[2.25rem] leading-tight aria-[current=page]:text-sage-deep"
                  >
                    {link.label}
                  </Link>
                  {link.href === "/classes" && (
                    <ul className="mb-2 ml-1 flex flex-wrap gap-x-5 gap-y-0">
                      {classesMenu.map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            onClick={onClose}
                            className="inline-flex min-h-11 items-center text-base text-charcoal/85 underline-offset-4 hover:underline"
                          >
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.li>
              ))}
            </motion.ul>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="mt-8 border-t border-charcoal/15 pt-6"
            >
              <h2 className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-sage-deep">
                About
              </h2>
              <ul className="mt-2 grid grid-cols-2 gap-x-4">
                {aboutNav.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={onClose}
                      className="inline-flex min-h-11 items-center text-lg"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          </nav>
          <div className="mt-10 flex flex-col gap-3">
            <Button href={bookNowLink.href} onClick={onClose}>
              {bookNowLink.label}
            </Button>
            <Button href={whatsappLink()} variant="whatsapp">
              Chat on WhatsApp
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
