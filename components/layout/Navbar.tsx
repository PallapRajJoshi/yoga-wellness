"use client";

import { AnimatePresence } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { navigation, site } from "@/data/site";
import { useScrollDirection } from "@/hooks/useScrollDirection";
import { useSmoothScroll } from "@/components/animations/SmoothScrollProvider";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MegaMenu } from "./MegaMenu";
import { MobileMenu } from "./MobileMenu";
import { cn } from "@/lib/utils";

const DARK_HERO_ROUTES = ["/mind"];

/**
 * Fixed to the top at all times. Transparent at the top; on scroll a blurred pill fades in.
 * Mega menus for Yoga and Nutrition.
 */
export function Navbar() {
  const pathname = usePathname();
  const { scrolled } = useScrollDirection();
  const { lock, unlock } = useSmoothScroll();
  const [mega, setMega] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  // Pages whose hero is dark get light nav text until the blurred pill appears.
  const onDark = DARK_HERO_ROUTES.includes(pathname) && !scrolled && !mega;

  // Close everything on navigation (state adjusted during render, no effect needed).
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setMega(null);
    setMobileOpen(false);
  }

  useEffect(() => {
    if (mobileOpen) lock();
    else unlock();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mobileOpen]);

  // Escape / outside click closes the mega menu.
  useEffect(() => {
    if (!mega) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        const trigger = document.getElementById(`nav-trigger-${mega}`);
        setMega(null);
        trigger?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setMega(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [mega]);

  const openMega = (label: string) => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setMega(label);
  };
  const scheduleClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setMega(null), 160);
  };
  const closeMobile = useCallback(() => setMobileOpen(false), []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const activeMega = navigation.find((n) => n.label === mega);

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[80] -translate-y-24 rounded-full bg-forest px-5 py-3 text-sm text-cream transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <header className="fixed inset-x-0 top-0 z-50">
        <Container size="xl" className="px-3 sm:px-5 lg:px-6">
          <div ref={navRef} className="relative" onMouseLeave={scheduleClose}>
            {/* Blur pill — fades/scales in once scrolled (opacity + transform only) */}
            <div
              aria-hidden="true"
              className={cn(
                "absolute inset-x-0 bottom-2 top-4 rounded-full bg-cream/80 shadow-soft ring-1 ring-forest/5 backdrop-blur-xl transition-[opacity,transform] duration-500 ease-calm",
                scrolled || mega ? "scale-100 opacity-100" : "scale-[0.97] opacity-0",
              )}
            />
            <div className="relative flex h-[5.5rem] items-center justify-between gap-4 pl-3 pr-2 pt-2 sm:pl-5">
              <div className={cn("origin-left transition-transform duration-500 ease-calm", scrolled && "scale-[0.92]")}>
                <Logo tone={onDark ? "light" : "dark"} />
              </div>

              <nav aria-label="Main" className={cn("hidden transition-colors duration-500 xl:block", onDark && "text-cream")}>
                <ul className="flex items-center gap-1">
                  {navigation.map((nav) => (
                    <li key={nav.label} onMouseEnter={() => (nav.mega ? openMega(nav.label) : scheduleClose())}>
                      {nav.mega ? (
                        <div className="flex items-center">
                          <Link
                            href={nav.href}
                            className={cn(
                              "relative rounded-full py-2 pl-3 pr-1 text-[0.9rem] font-medium transition-colors",
                              onDark ? "hover:text-gold-200" : "hover:text-sage-700",
                              isActive(nav.href) && (onDark ? "text-gold-200" : "text-sage-700"),
                            )}
                            aria-current={isActive(nav.href) ? "page" : undefined}
                          >
                            {nav.label}
                          </Link>
                          <button
                            id={`nav-trigger-${nav.label}`}
                            type="button"
                            aria-expanded={mega === nav.label}
                            aria-controls={`mega-${nav.label}`}
                            aria-label={`${nav.label} menu`}
                            // Mouse clicks just open (hover may already have opened it); keyboard Enter/Space toggles.
                            onClick={(e) =>
                              e.detail === 0 ? setMega((m) => (m === nav.label ? null : nav.label)) : openMega(nav.label)
                            }
                            className={cn("grid size-7 place-items-center rounded-full transition-colors", onDark ? "hover:bg-cream/10" : "hover:bg-sand-200")}
                          >
                            <ChevronDown
                              aria-hidden="true"
                              className={cn("size-3.5 transition-transform duration-300", mega === nav.label && "rotate-180")}
                            />
                          </button>
                        </div>
                      ) : (
                        <Link
                          href={nav.href}
                          aria-current={isActive(nav.href) ? "page" : undefined}
                          className={cn(
                            "relative block rounded-full px-3 py-2 text-[0.9rem] font-medium transition-colors",
                            onDark ? "hover:text-gold-200" : "hover:text-sage-700",
                            isActive(nav.href) && (onDark ? "text-gold-200" : "text-sage-700"),
                          )}
                        >
                          {nav.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="flex items-center gap-2">
                <div className="hidden sm:block">
                  <Button href={site.primaryCta.href} size="md" variant={onDark ? "light" : "primary"} magnetic className="px-5">
                    <span className="hidden 2xl:inline">{site.primaryCta.label}</span>
                    <span className="2xl:hidden">Get Your Wellness Plan</span>
                  </Button>
                </div>
                <button
                  type="button"
                  className={cn(
                    "grid size-12 place-items-center rounded-full ring-1 backdrop-blur transition-colors xl:hidden",
                    onDark ? "bg-cream/10 text-cream ring-cream/20" : "bg-cream/70 ring-forest/10",
                  )}
                  aria-label="Open menu"
                  aria-expanded={mobileOpen}
                  aria-controls="mobile-menu"
                  onClick={() => setMobileOpen(true)}
                >
                  <Menu className="size-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <AnimatePresence>
              {activeMega?.mega && (
                <div key={activeMega.label} className="hidden xl:block" onMouseEnter={() => openMega(activeMega.label)}>
                  <MegaMenu id={`mega-${activeMega.label}`} item={activeMega} onNavigate={() => setMega(null)} />
                </div>
              )}
            </AnimatePresence>
          </div>
        </Container>
      </header>
      <MobileMenu id="mobile-menu" open={mobileOpen} onClose={closeMobile} />
    </>
  );
}
