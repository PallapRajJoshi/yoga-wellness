"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Droplets } from "lucide-react";
import type { DailyMeal } from "@/types";
import { dailyMeals, hydration } from "@/data/nutrition";
import { EASE } from "@/lib/utils";
import { TabPanel, Tabs } from "@/components/ui/Tabs";
import { Badge } from "@/components/ui/Badge";

const HYDRATION = "hydration";

/** Tabbed daily guide: breakfast, lunch, dinner, snacks and hydration. */
export function DailyGuide() {
  const [active, setActive] = useState<string>(dailyMeals[0].id);
  const tabs = [
    ...dailyMeals.map((m) => ({ id: m.id, label: m.label })),
    { id: HYDRATION, label: hydration.title },
  ];
  const meal = dailyMeals.find((m) => m.id === active);
  const image = meal ? meal.image : hydration.image;

  return (
    <div>
      <Tabs
        tabs={tabs}
        activeId={active}
        onChange={setActive}
        label="Meals of the day"
        idPrefix="daily"
        className="mb-8"
      />
      <TabPanel prefix="daily" id={active}>
        <div className="grid items-stretch gap-6 lg:grid-cols-[1fr_1.2fr]">
          <div className="relative min-h-72 overflow-hidden rounded-[var(--radius-image)]">
            <AnimatePresence initial={false}>
              <motion.div
                key={active}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: EASE }}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="rounded-[var(--radius-card)] bg-white p-6 md:p-8"
            >
              {meal ? <MealPanel meal={meal} /> : <HydrationPanel />}
            </motion.div>
          </AnimatePresence>
        </div>
      </TabPanel>
    </div>
  );
}

function MealPanel({ meal }: { meal: DailyMeal }) {
  return (
    <>
      <h3 className="text-3xl">{meal.label}</h3>
      <p className="mt-2 text-base text-charcoal/85">{meal.intro}</p>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {meal.ideas.map((idea) => (
          <li key={idea.name} className="rounded-2xl bg-sand-50 p-4">
            <p className="font-medium">{idea.name}</p>
            <p className="mt-1 text-sm text-charcoal/80">{idea.note}</p>
            <p className="mt-3 flex flex-wrap gap-1.5">
              {idea.tags.map((t) => (
                <Badge key={t} tone="sage" className="text-xs">
                  {t}
                </Badge>
              ))}
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}

function HydrationPanel() {
  return (
    <>
      <h3 className="flex items-center gap-3 text-3xl">
        <Droplets aria-hidden className="size-7 text-sage-deep" />
        {hydration.title}
      </h3>
      <p className="mt-2 text-base text-charcoal/85">{hydration.intro}</p>
      <ul className="mt-6 flex flex-col gap-3">
        {hydration.tips.map((tip) => (
          <li key={tip} className="flex items-start gap-3 rounded-2xl bg-sand-50 p-4 text-base">
            <Droplets aria-hidden className="mt-0.5 size-5 shrink-0 text-sage-deep" />
            {tip}
          </li>
        ))}
      </ul>
    </>
  );
}
