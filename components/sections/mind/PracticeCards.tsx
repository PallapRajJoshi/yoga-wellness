"use client";

import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { Plus } from "lucide-react";
import { useState } from "react";
import { mind } from "@/data/mind";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const SLOW = [0.25, 0.8, 0.25, 1] as const;

/** Practice cards that expand in place (Motion layout animation) to reveal details. */
export function PracticeCards() {
  const { practices } = mind;
  const [open, setOpen] = useState<string | null>(null);
  const reduced = useReducedMotion();
  const layoutT = reduced ? { duration: 0 } : { duration: 0.8, ease: SLOW };

  return (
    <section id="practices" aria-labelledby="practices-title" className="py-20 md:py-28">
      <Container>
        <SectionHeading id="practices-title" eyebrow={practices.eyebrow} title={practices.title} description={practices.description} />
        <Reveal duration={1.3} className="mt-14">
          <LayoutGroup>
            <ul className="grid grid-flow-dense gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {practices.items.map((p) => {
                const isOpen = open === p.id;
                return (
                  <motion.li
                    key={p.id}
                    layout
                    transition={{ layout: layoutT }}
                    className={cn(
                      "overflow-hidden rounded-4xl ring-1 transition-colors duration-700",
                      isOpen ? "bg-forest text-cream ring-forest sm:col-span-2 lg:row-span-2" : "bg-cream-50 ring-forest/5 shadow-soft hover:bg-sand-100",
                    )}
                    style={{ borderRadius: 32 }}
                  >
                    <motion.button
                      layout="position"
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`practice-${p.id}`}
                      onClick={() => setOpen(isOpen ? null : p.id)}
                      className="flex w-full items-start gap-5 p-6 text-left md:p-7"
                    >
                      <span
                        className={cn(
                          "grid size-12 shrink-0 place-items-center rounded-2xl transition-colors duration-700",
                          isOpen ? "bg-cream/10 text-gold-300" : "bg-sage-100 text-sage-700",
                        )}
                      >
                        <Icon name={p.icon} />
                      </span>
                      <span className="flex-1">
                        <span className={cn("block font-serif text-2xl font-medium md:text-[1.7rem]", isOpen ? "text-cream" : "text-forest")}>{p.name}</span>
                        <span className={cn("mt-1.5 block", isOpen ? "text-sage-100" : "text-forest-600")}>{p.summary}</span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          "grid size-9 shrink-0 place-items-center rounded-full border transition-transform duration-700 ease-calm",
                          isOpen ? "rotate-45 border-cream/30" : "border-forest/15",
                        )}
                      >
                        <Plus className="size-4" />
                      </span>
                    </motion.button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`practice-${p.id}`}
                          key="details"
                          initial={{ opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0, transition: reduced ? { duration: 0 } : { duration: 0.8, delay: 0.25, ease: SLOW } }}
                          exit={{ opacity: 0, transition: { duration: reduced ? 0 : 0.2 } }}
                          className="px-6 pb-7 md:px-7 md:pb-8"
                        >
                          <p className="text-sage-100">{p.how}</p>
                          <div className="mt-6 grid gap-6 sm:grid-cols-[1fr_auto]">
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">{practices.benefitsLabel}</p>
                              <ul className="mt-3 space-y-2">
                                {p.benefits.map((b) => (
                                  <li key={b} className="flex items-center gap-3">
                                    <span aria-hidden="true" className="size-1.5 rounded-full bg-gold-300" />
                                    {b}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <dl className="flex gap-6 sm:flex-col sm:gap-4">
                              <div>
                                <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">{practices.durationLabel}</dt>
                                <dd className="mt-1 font-serif text-2xl">{p.duration}</dd>
                              </div>
                              <div>
                                <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">{practices.levelLabel}</dt>
                                <dd className="mt-1 font-serif text-2xl">{p.level}</dd>
                              </div>
                            </dl>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.li>
                );
              })}
            </ul>
          </LayoutGroup>
        </Reveal>
      </Container>
    </section>
  );
}
