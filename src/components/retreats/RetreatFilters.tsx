"use client";

import { useState } from "react";
import { retreats } from "@/data/retreats";
import { formatMonth, monthKey } from "@/lib/format";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { cn } from "@/lib/utils";
import { RetreatCard } from "./RetreatCard";

const ALL = "all";

/** Retreat grid with a month filter. Reads an optional ?month=YYYY-MM from the booking bar. */
export function RetreatFilters({ initialMonth = ALL }: { initialMonth?: string }) {
  const months = Array.from(new Set(retreats.map((r) => monthKey(r.startDate)))).sort();
  const [month, setMonth] = useState(months.includes(initialMonth) ? initialMonth : ALL);
  const shown = month === ALL ? retreats : retreats.filter((r) => monthKey(r.startDate) === month);

  const options = [
    { key: ALL, label: "All dates" },
    ...months.map((m) => ({ key: m, label: formatMonth(m) })),
  ];

  return (
    <div>
      <fieldset>
        <legend className="eyebrow mb-4">Filter by month</legend>
        <div className="flex flex-wrap gap-2">
          {options.map((o) => (
            <button
              key={o.key}
              type="button"
              aria-pressed={month === o.key}
              onClick={() => setMonth(o.key)}
              className={cn(
                "min-h-11 rounded-full px-5 text-base font-medium transition-colors",
                month === o.key ? "bg-charcoal text-white" : "bg-white hover:bg-sage-100",
              )}
            >
              {o.label}
            </button>
          ))}
        </div>
      </fieldset>
      <p role="status" className="mt-6 text-base text-charcoal/80">
        {shown.length} {shown.length === 1 ? "retreat" : "retreats"} found
      </p>
      <Stagger key={month} as="ul" className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((r) => (
          <StaggerItem as="li" key={r.slug}>
            <RetreatCard retreat={r} headingLevel="h2" />
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  );
}
