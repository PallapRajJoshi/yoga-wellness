"use client";

import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { Clock, MapPin } from "lucide-react";
import { useMemo, useState } from "react";
import { experiences, type EventCategory } from "@/data/experiences";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn, EASE_CALM } from "@/lib/utils";

const fmt = (iso: string, opts: Intl.DateTimeFormatOptions) => new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", opts);

/** Upcoming events with filter chips; items reorder/enter/exit with AnimatePresence + layout. */
export function EventsList() {
  const { events } = experiences;
  const [filter, setFilter] = useState<EventCategory | "all">("all");
  const reduced = useReducedMotion();

  const categories = useMemo(
    () => Array.from(new Set(events.items.map((e) => e.category))) as EventCategory[],
    [events.items],
  );
  const visible = events.items
    .filter((e) => filter === "all" || e.category === filter)
    .sort((a, b) => a.date.localeCompare(b.date));

  const t = reduced ? { duration: 0 } : { duration: 0.55, ease: EASE_CALM };

  return (
    <section id="events" aria-labelledby="events-title" className="bg-sand-100 py-20 md:py-28">
      <Container>
        <SectionHeading id="events-title" eyebrow={events.eyebrow} title={events.title} />

        <div role="group" aria-label="Filter events by category" className="no-scrollbar -mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
          {(["all", ...categories] as const).map((c) => {
            const active = filter === c;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(c)}
                className={cn(
                  "relative min-h-11 shrink-0 whitespace-nowrap rounded-full px-5 text-sm font-medium transition-colors duration-300",
                  active ? "text-cream" : "bg-cream-50 text-forest ring-1 ring-forest/10 hover:bg-sand-200",
                )}
              >
                {active && (
                  <motion.span layoutId="event-filter" className="absolute inset-0 rounded-full bg-forest" transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }} />
                )}
                <span className="relative">{c === "all" ? events.allLabel : c}</span>
              </button>
            );
          })}
        </div>

        <p aria-live="polite" className="sr-only">
          {visible.length} event{visible.length === 1 ? "" : "s"} shown
        </p>

        <LayoutGroup>
          <motion.ul layout className="mt-8 space-y-4">
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((e) => (
                <motion.li
                  key={e.id}
                  layout
                  initial={{ opacity: 0, y: 24, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={t}
                  className="group grid items-center gap-5 rounded-4xl bg-cream-50 p-5 shadow-soft ring-1 ring-forest/5 transition-shadow sm:grid-cols-[auto_1fr_auto] sm:gap-7 sm:p-6"
                >
                  <div className="flex items-center gap-4 sm:block">
                    <time
                      dateTime={e.date}
                      className="grid size-20 shrink-0 place-content-center rounded-3xl bg-forest text-center text-cream transition-transform duration-500 ease-calm group-hover:-rotate-3 md:size-24"
                    >
                      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">{fmt(e.date, { month: "short" })}</span>
                      <span className="font-serif text-4xl leading-none md:text-5xl">{fmt(e.date, { day: "numeric" })}</span>
                    </time>
                    <Badge tone="sage" className="sm:hidden">{e.category}</Badge>
                  </div>
                  <div>
                    <Badge tone="sage" className="hidden sm:inline-flex">{e.category}</Badge>
                    <h3 className="mt-2 text-2xl md:text-3xl">{e.title}</h3>
                    <p className="mt-1 text-forest-600">{e.blurb}</p>
                    <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-forest-600">
                      <li className="inline-flex items-center gap-1.5">
                        <Clock className="size-4" aria-hidden="true" />
                        {e.endDate ? `${fmt(e.date, { month: "short", day: "numeric" })} – ${fmt(e.endDate, { month: "short", day: "numeric" })} · ` : ""}
                        {e.time}
                      </li>
                      <li className="inline-flex items-center gap-1.5">
                        <MapPin className="size-4" aria-hidden="true" />
                        {e.location}
                      </li>
                    </ul>
                  </div>
                  <div className="flex items-center justify-between gap-5 border-t border-forest/10 pt-4 sm:flex-col sm:items-end sm:border-0 sm:pt-0">
                    <div className="sm:text-right">
                      <p className="font-serif text-2xl text-forest">{e.price}</p>
                      <p className="text-sm text-terra-600">{e.spots}</p>
                    </div>
                    <Button href={`/contact?topic=event&event=${e.id}`} size="md" arrow aria-label={`${events.reserveLabel}: ${e.title}`}>
                      {events.reserveLabel}
                    </Button>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </LayoutGroup>
        {visible.length === 0 && <p className="mt-8 text-center text-forest-600">{events.empty}</p>}
      </Container>
    </section>
  );
}
