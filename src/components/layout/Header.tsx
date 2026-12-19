"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  Apple,
  ArrowRight,
  BookOpen,
  CalendarDays,
  ChevronDown,
  CircleHelp,
  ClipboardList,
  Droplets,
  Flower2,
  HandHeart,
  LayoutGrid,
  Menu,
  MessageSquareQuote,
  Mountain,
  Salad,
  Sparkles,
  Stethoscope,
  Sunset,
  Tag,
  UserRound,
  Users,
  Utensils,
  Video,
} from "lucide-react";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { bookNowLink, loginLink, mainNav, type NavItem } from "@/data/navigation";
import { useScrollDirection } from "@/hooks/useScrollDirection";
import { cn, EASE } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

const childIcons: Record<string, typeof CalendarDays> = {
  "/classes#schedule": CalendarDays,
  "/classes#styles": LayoutGrid,
  "/private-sessions": UserRound,
  "/workshops": Sparkles,
  "/online-studio": Video,
  "/retreats": Mountain,
  "/nutrition#programs": Apple,
  "/nutrition#plan-finder": ClipboardList,
  "/nutrition#daily-guide": Droplets,
  "/nutrition#recipes": Utensils,
  "/wellness-plans": Salad,
  "/wellness": Flower2,
  "/pricing": Tag,
  "/about": HandHeart,
  "/teachers": Users,
  "/testimonials": MessageSquareQuote,
  "/journal": BookOpen,
  "/faq": CircleHelp,
  "/services#specialized": Stethoscope,
  "/wellness-plans#programs": CalendarDays,
  "/wellness-plans#plans": Salad,
  "/health-programs/healthy-ageing": Sunset,
  "/services": LayoutGrid,
  "/#meet-jayanti": HandHeart,
  "/resources": BookOpen,
};

const basePath = (href: string) => href.split("#")[0];

const panel: Variants = {
  hidden: { opacity: 0, y: 10, scale: 0.97, filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.35, ease: EASE, staggerChildren: 0.05, delayChildren: 0.06 },
  },
  exit: {
    opacity: 0,
    y: 8,
    scale: 0.98,
    filter: "blur(4px)",
    transition: { duration: 0.2, ease: EASE },
  },
};

const panelItem: Variants = {
  hidden: { opacity: 0, x: -8 },
  show: { opacity: 1, x: 0, transition: { duration: 0.4, ease: EASE } },
};

export function Header() {
  const pathname = usePathname();
  const { direction, scrolled } = useScrollDirection();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const [menuOpen, setMenuOpen] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const menuRef = useRef<HTMLLIElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMenuOpen(null);
  }

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(null);
        menuRef.current?.querySelector<HTMLButtonElement>("button[aria-expanded]")?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [menuOpen]);

  // Small delay before closing so the pointer can travel from the link into the panel.
  const openMenu = (href: string) => {
    window.clearTimeout(closeTimer.current);
    setMenuOpen(href);
  };
  const scheduleClose = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setMenuOpen(null), 140);
  };

  const overHero = pathname === "/" && !scrolled;
  const hidden = direction === "down" && scrolled && !open;
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
  const activeHref =
    mainNav.find(
      (l) =>
        isActive(l.href) ||
        (l.href !== "/" &&
          l.children?.some((c) => basePath(c.href) !== "/" && isActive(basePath(c.href)))),
    )?.href ?? null;
  const pillTarget = hovered ?? menuOpen ?? activeHref;

  const linkClasses = cn(
    "relative z-10 inline-flex min-h-11 items-center whitespace-nowrap rounded-full px-2 text-sm font-medium transition-colors duration-300 min-[1400px]:text-[0.9rem]",
    overHero ? "text-white" : "text-charcoal",
  );

  const renderPill = (href: string) =>
    pillTarget === href && (
      <motion.span
        layoutId="nav-pill"
        aria-hidden
        className={cn(
          "absolute inset-0 rounded-full",
          overHero
            ? "bg-white/15 ring-1 ring-white/25 backdrop-blur-md"
            : "bg-white shadow-[0_6px_20px_-12px_rgb(46_46_46/0.35)]",
        )}
        transition={{ type: "spring", stiffness: 380, damping: 32 }}
      />
    );

  const renderActiveDot = (href: string) =>
    activeHref === href && (
      <motion.span
        layoutId="nav-active-dot"
        aria-hidden
        className={cn(
          "absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full",
          overHero ? "bg-white" : "bg-leaf",
        )}
        transition={{ type: "spring", stiffness: 380, damping: 30 }}
      />
    );

  const renderDropdown = (link: NavItem) => {
    const expanded = menuOpen === link.href;
    const panelId = `menu-${link.href.replace(/\W+/g, "") || "home"}`;
    const feature = link.feature;
    return (
      <li
        key={link.href}
        ref={expanded ? menuRef : undefined}
        className="relative flex items-center"
        onMouseEnter={() => {
          openMenu(link.href);
          setHovered(link.href);
        }}
        onMouseLeave={scheduleClose}
      >
        <span className="relative flex items-center rounded-full">
          {renderPill(link.href)}
          <Link
            href={link.href}
            aria-current={activeHref === link.href ? "page" : undefined}
            className={cn(linkClasses, "pr-1")}
          >
            {link.label}
          </Link>
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={panelId}
            onClick={() => (expanded ? setMenuOpen(null) : openMenu(link.href))}
            className={cn(
              "relative z-10 grid size-7 place-items-center rounded-full transition-colors",
              overHero ? "text-white" : "text-charcoal",
            )}
          >
            <ChevronDown
              aria-hidden
              className={cn(
                "size-4 transition-transform duration-500 ease-[var(--ease-calm)]",
                expanded && "rotate-180",
              )}
            />
            <span className="sr-only">{link.label} menu</span>
          </button>
          {renderActiveDot(link.href)}
        </span>
        <AnimatePresence>
          {expanded && link.children && (
            <motion.div
              key={`${panelId}-wrap`}
              className="absolute left-1/2 top-full z-20 flex w-0 justify-center"
            >
              <motion.div
                id={panelId}
                className="relative shrink-0 pt-4"
                variants={panel}
                initial="hidden"
                animate="show"
                exit="exit"
                style={{ transformOrigin: "top center" }}
              >
                <span
                  aria-hidden
                  className="absolute left-1/2 top-2.5 size-3.5 -translate-x-1/2 rotate-45 rounded-[3px] bg-white"
                />
                <div
                  className={cn(
                    "relative grid gap-2 rounded-[var(--radius-card)] bg-white p-2.5 text-charcoal shadow-[0_30px_70px_-25px_rgb(46_46_46/0.45)]",
                    feature ? "w-[min(640px,90vw)] grid-cols-[1.15fr_1fr]" : "w-[min(340px,90vw)]",
                  )}
                >
                  <ul className="flex flex-col">
                    {link.children.map((child) => {
                      const Icon = childIcons[child.href] ?? Sparkles;
                      return (
                        <motion.li key={child.href} variants={panelItem}>
                          <Link
                            href={child.href}
                            onClick={() => setMenuOpen(null)}
                            className="group/item flex items-center gap-4 rounded-2xl px-3 py-3 transition-colors duration-300 hover:bg-sand-50 focus-visible:bg-sand-50"
                          >
                            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-sage-100 text-sage-deep transition-[transform,background-color,color] duration-500 ease-[var(--ease-calm)] group-hover/item:scale-110 group-hover/item:bg-sage-deep group-hover/item:text-white">
                              <Icon aria-hidden className="size-5" />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block font-medium">{child.label}</span>
                              {child.description && (
                                <span className="block text-sm text-charcoal/70">
                                  {child.description}
                                </span>
                              )}
                            </span>
                            <ArrowRight
                              aria-hidden
                              className="size-4 -translate-x-2 text-sage-deep opacity-0 transition-[transform,opacity] duration-300 group-hover/item:translate-x-0 group-hover/item:opacity-100"
                            />
                          </Link>
                        </motion.li>
                      );
                    })}
                  </ul>
                  {feature && (
                    <motion.div variants={panelItem}>
                      <Link
                        href={feature.href}
                        onClick={() => setMenuOpen(null)}
                        className="group/feature relative flex h-full min-h-64 flex-col justify-end overflow-hidden rounded-[calc(var(--radius-card)-6px)] p-5 text-white"
                      >
                        <Image
                          src={feature.image.src}
                          alt=""
                          fill
                          sizes="300px"
                          className="object-cover transition-transform duration-700 ease-[var(--ease-calm)] group-hover/feature:scale-105"
                        />
                        <span
                          aria-hidden
                          className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-transparent"
                        />
                        <span className="relative">
                          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/85">
                            {feature.eyebrow}
                          </span>
                          <span className="mt-1 block font-display text-2xl leading-tight">
                            {feature.title}
                          </span>
                          <span className="mt-1 block text-sm text-white/85">{feature.text}</span>
                          <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold">
                            {feature.cta}
                            <ArrowRight
                              aria-hidden
                              className="size-4 transition-transform duration-300 group-hover/feature:translate-x-1"
                            />
                          </span>
                        </span>
                      </Link>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </li>
    );
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[transform,background-color,box-shadow] duration-500 ease-[var(--ease-calm)]",
          hidden ? "-translate-y-full" : "translate-y-0",
          overHero
            ? "bg-transparent"
            : "bg-sand/80 shadow-[0_8px_30px_-20px_rgb(46_46_46/0.35)] backdrop-blur-xl backdrop-saturate-150",
        )}
      >
        <div className="mx-auto flex h-20 max-w-[1320px] items-center justify-between gap-4 px-5 sm:px-8 xl:gap-3 xl:px-5 min-[1400px]:px-8">
          <Logo light={overHero} className="xl:[&>span]:text-[1.4rem]" />
          <nav aria-label="Main" className="hidden xl:block">
            <ul
              className={cn(
                "flex items-center gap-0.5 rounded-full p-1 transition-colors duration-500",
                overHero ? "bg-white/5" : "bg-sand-50/60",
              )}
              onMouseLeave={() => setHovered(null)}
            >
              {mainNav.map((link) =>
                link.children ? (
                  renderDropdown(link)
                ) : (
                  <li
                    key={link.href}
                    className="relative"
                    onMouseEnter={() => setHovered(link.href)}
                  >
                    {renderPill(link.href)}
                    <Link
                      href={link.href}
                      aria-current={isActive(link.href) ? "page" : undefined}
                      className={linkClasses}
                    >
                      {link.label}
                    </Link>
                    {renderActiveDot(link.href)}
                  </li>
                ),
              )}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            {/* No prefetch: visitors never need the admin page in advance. */}
            <Link
              href={loginLink.href}
              prefetch={false}
              className={cn(
                "hidden min-h-12 items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 text-[0.95rem] font-medium transition-colors duration-300 sm:inline-flex",
                overHero
                  ? "border-white/60 text-white hover:bg-white hover:text-charcoal"
                  : "border-charcoal/30 text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-white",
              )}
            >
              <UserRound aria-hidden className="size-4" />
              {loginLink.label}
            </Link>
            <Button
              href={bookNowLink.href}
              className="hidden whitespace-nowrap px-5 sm:inline-flex xl:px-4 xl:text-[0.95rem]"
            >
              {bookNowLink.label}
            </Button>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className={cn(
                "grid size-12 place-items-center rounded-full xl:hidden",
                overHero ? "text-white hover:bg-white/15" : "text-charcoal hover:bg-sage-100",
              )}
            >
              <Menu aria-hidden className="size-6" />
              <span className="sr-only">Open menu</span>
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={open} onClose={close} />
    </>
  );
}
