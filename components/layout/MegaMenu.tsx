"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { NavItem } from "@/data/site";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EASE_CALM } from "@/lib/utils";

type MegaMenuProps = {
  item: NavItem;
  id: string;
  onNavigate: () => void;
};

/** Dropdown panel for nav items with a `mega` config. Opened/closed by the Navbar. */
export function MegaMenu({ item, id, onNavigate }: MegaMenuProps) {
  const reduced = useReducedMotion();
  if (!item.mega) return null;
  const { intro, groups } = item.mega;

  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={reduced ? { duration: 0 } : { duration: 0.35, ease: EASE_CALM }}
      className="absolute inset-x-0 top-full pt-2"
    >
      <div className="grid grid-cols-12 gap-8 overflow-hidden rounded-4xl bg-cream-50/95 p-8 shadow-lift ring-1 ring-forest/5 backdrop-blur-xl">
        <div className="col-span-3 flex flex-col justify-between rounded-3xl bg-sage-100 p-6">
          <div>
            <p className="font-serif text-2xl font-medium leading-tight text-forest">{intro.title}</p>
            <p className="mt-3 text-sm leading-relaxed text-forest-600">{intro.text}</p>
          </div>
          <Link
            href={intro.cta.href}
            onClick={onNavigate}
            className="group/cta mt-8 inline-flex items-center gap-2 text-sm font-semibold text-forest"
          >
            {intro.cta.label}
            <ArrowUpRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover/cta:-translate-y-0.5 group-hover/cta:translate-x-0.5" />
          </Link>
        </div>
        <div className={groups.length === 3 ? "col-span-9 grid grid-cols-3 gap-6" : "col-span-9 grid grid-cols-2 gap-6"}>
          {groups.map((group, gi) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={reduced ? { duration: 0 } : { duration: 0.4, delay: 0.05 + gi * 0.06, ease: EASE_CALM }}
            >
              <p className="eyebrow mb-4 text-[0.68rem]">{group.title}</p>
              <ul className="space-y-1">
                {group.items.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      onClick={onNavigate}
                      className="group/link block rounded-2xl px-3 py-2.5 transition-colors duration-300 hover:bg-sand-100"
                    >
                      <span className="block font-medium text-forest">{link.label}</span>
                      <span className="block text-sm text-forest-600">{link.description}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
