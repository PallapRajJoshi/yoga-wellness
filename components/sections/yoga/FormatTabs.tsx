"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { Check } from "lucide-react";
import { useState } from "react";
import { yoga } from "@/data/yoga";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tabs } from "@/components/ui/Tabs";
import { EASE_CALM } from "@/lib/utils";

export function FormatTabs() {
  const { formats } = yoga;
  const [active, setActive] = useState(formats.tabs[0].id);
  const reduced = useReducedMotion();
  const tab = formats.tabs.find((t) => t.id === active)!;

  return (
    <section id="formats" aria-labelledby="formats-title" className="bg-sand-100 py-20 md:py-28">
      <Container>
        <div className="flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading id="formats-title" eyebrow={formats.eyebrow} title={formats.title} />
          <Tabs
            label="Ways to practise"
            layoutId="yoga-format-pill"
            idPrefix="format"
            tabs={formats.tabs.map((t) => ({ id: t.id, label: t.label }))}
            active={active}
            onChange={setActive}
          />
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={tab.id}
            role="tabpanel"
            id={`format-panel-${tab.id}`}
            aria-labelledby={`format-tab-${tab.id}`}
            tabIndex={0}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={reduced ? { duration: 0 } : { duration: 0.5, ease: EASE_CALM }}
            className="mt-12 grid overflow-hidden rounded-4xl bg-cream-50 shadow-soft ring-1 ring-forest/5 lg:grid-cols-2"
          >
            <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[28rem]">
              <Image src={tab.image.src} alt={tab.image.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="flex flex-col justify-center p-8 md:p-12">
              <h3 className="text-display-sm">{tab.title}</h3>
              <p className="mt-4 text-lg text-forest-600">{tab.text}</p>
              <ul className="mt-7 space-y-3">
                {tab.points.map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-sage-100 text-sage-700">
                      <Check className="size-3.5" aria-hidden="true" />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-9 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="font-serif text-2xl text-forest">{tab.price}</p>
                <Button href={tab.cta.href} arrow>{tab.cta.label}</Button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </Container>
    </section>
  );
}
