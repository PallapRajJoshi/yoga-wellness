"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { nutrition } from "@/data/nutrition";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tabs } from "@/components/ui/Tabs";
import { Button } from "@/components/ui/Button";
import { EASE_CALM } from "@/lib/utils";

/** Animated switcher between the two nutrition tracks. */
export function TrackSwitcher() {
  const { tracks, disclaimer } = nutrition;
  const [active, setActive] = useState(tracks.tabs[0].id);
  const reduced = useReducedMotion();
  const tab = tracks.tabs.find((t) => t.id === active)!;

  return (
    <section id="tracks" aria-labelledby="tracks-title" className="py-20 md:py-28">
      <Container>
        <SectionHeading id="tracks-title" align="center" eyebrow={tracks.eyebrow} title={tracks.title} />
        <div className="mt-10 flex justify-center">
          <Tabs
            label="Nutrition tracks"
            layoutId="nutrition-track-pill"
            idPrefix="track"
            size="lg"
            className="flex w-full max-w-2xl flex-col sm:flex-row sm:rounded-full rounded-3xl"
            tabs={tracks.tabs.map((t) => ({ id: t.id, label: t.label }))}
            active={active}
            onChange={setActive}
          />
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={tab.id}
            role="tabpanel"
            id={`track-panel-${tab.id}`}
            aria-labelledby={`track-tab-${tab.id}`}
            tabIndex={0}
            initial="hidden"
            animate="show"
            exit="exit"
            variants={{
              hidden: { opacity: 0 },
              show: { opacity: 1, transition: reduced ? { duration: 0 } : { staggerChildren: 0.05, duration: 0.3 } },
              exit: { opacity: 0, transition: { duration: reduced ? 0 : 0.2 } },
            }}
            className="mt-12 outline-none"
          >
            <p className="mx-auto max-w-2xl text-center text-lg text-forest-600">{tab.intro}</p>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {tab.items.map((item) => (
                <motion.li
                  key={item.title}
                  variants={{
                    hidden: { opacity: 0, y: 24 },
                    show: { opacity: 1, y: 0, transition: reduced ? { duration: 0 } : { duration: 0.55, ease: EASE_CALM } },
                  }}
                  className="group relative rounded-3xl bg-cream-50 p-6 shadow-soft ring-1 ring-forest/5 transition-transform duration-500 ease-calm hover:-translate-y-1.5 md:p-7"
                >
                  <span className="grid size-12 place-items-center rounded-2xl bg-sage-100 text-sage-700 transition-transform duration-500 ease-calm group-hover:rotate-[-6deg] group-hover:scale-105">
                    <Icon name={item.icon} />
                  </span>
                  <h3 className="mt-5 text-2xl">{item.title}</h3>
                  <p className="mt-2 text-forest-600">{item.text}</p>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>

        <div className="mt-12 flex flex-col items-center gap-4 text-center">
          <Button href="#get-your-plan" arrow size="lg">Get Your Personalized Wellness Plan</Button>
          <p className="text-sm text-forest-600">{disclaimer}</p>
        </div>
      </Container>
    </section>
  );
}
