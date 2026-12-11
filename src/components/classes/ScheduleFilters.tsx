"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { RotateCcw } from "lucide-react";
import type { Level, Mode, TimeOfDay } from "@/types";
import { classes } from "@/data/classes";
import { focusAreas } from "@/data/focusAreas";
import { days, schedule } from "@/data/schedule";
import { timeOfDay } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Select } from "@/components/ui/Select";
import { ScheduleDay } from "./ScheduleDay";
import { useVisitorTimeZone } from "./LocalTime";

const ALL = "all";

const styleOptions = [
  { value: ALL, label: "All styles" },
  ...classes.map((c) => ({ value: c.slug, label: c.name })),
];
const levelOptions: { value: Level | typeof ALL; label: string }[] = [
  { value: ALL, label: "All levels" },
  { value: "Beginner", label: "Beginner" },
  { value: "All levels", label: "Open to all" },
  { value: "Level 1", label: "Level 1" },
  { value: "Level 1–2", label: "Level 1 to 2" },
];
const modeOptions: { value: Mode | typeof ALL; label: string }[] = [
  { value: ALL, label: "Online and in person" },
  { value: "Online", label: "Online" },
  { value: "In person", label: "In person" },
];
const timeOptions: { value: TimeOfDay | typeof ALL; label: string }[] = [
  { value: ALL, label: "Any time" },
  { value: "Morning", label: "Morning" },
  { value: "Afternoon", label: "Afternoon" },
  { value: "Evening", label: "Evening" },
];

// Read ?focus= from the URL without an effect (null on the server).
const noop = () => () => {};
const readFocus = () => new URLSearchParams(window.location.search).get("focus");
const serverFocus = () => null;

/** Full weekly schedule with client-side filters and focus-area chips. */
export function ScheduleFilters({ initialMode = ALL }: { initialMode?: string }) {
  const [style, setStyle] = useState(ALL);
  const [level, setLevel] = useState(ALL);
  const [mode, setMode] = useState(initialMode);
  const [time, setTime] = useState(ALL);
  const urlFocus = useSyncExternalStore(noop, readFocus, serverFocus);
  const [chosenFocus, setChosenFocus] = useState<string | null>(null);
  const focus = chosenFocus ?? (focusAreas.some((f) => f.slug === urlFocus) ? urlFocus! : ALL);
  const zone = useVisitorTimeZone();

  const filtered = useMemo(() => {
    const focusSlugs = focusAreas.find((f) => f.slug === focus)?.classSlugs;
    return schedule.filter(
      (s) =>
        (style === ALL || s.classSlug === style) &&
        (level === ALL || s.level === level) &&
        (mode === ALL || s.mode === mode || s.mode === "Both") &&
        (time === ALL || timeOfDay(s.time) === time) &&
        (!focusSlugs || focusSlugs.includes(s.classSlug)),
    );
  }, [style, level, mode, time, focus]);

  const reset = () => {
    setStyle(ALL);
    setLevel(ALL);
    setMode(ALL);
    setTime(ALL);
    setChosenFocus(ALL);
  };

  return (
    <div>
      <div role="group" aria-label="Filter by focus" className="mb-5 flex flex-wrap gap-2">
        {[{ slug: ALL, title: "Any focus" }, ...focusAreas].map((f) => (
          <button
            key={f.slug}
            type="button"
            aria-pressed={focus === f.slug}
            onClick={() => setChosenFocus(f.slug)}
            className={cn(
              "min-h-11 rounded-full px-4 text-base font-medium transition-colors duration-300",
              focus === f.slug ? "bg-charcoal text-white" : "bg-white hover:bg-sage-100",
            )}
          >
            {f.title}
          </button>
        ))}
      </div>
      <form
        aria-label="Filter the schedule"
        onSubmit={(e) => e.preventDefault()}
        className="grid gap-4 rounded-[var(--radius-card)] bg-white p-5 sm:grid-cols-2 md:p-6 lg:grid-cols-[repeat(4,1fr)_auto] lg:items-end"
      >
        <Select
          id="f-style"
          label="Style"
          value={style}
          onChange={(e) => setStyle(e.target.value)}
          options={styleOptions}
        />
        <Select
          id="f-level"
          label="Level"
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          options={levelOptions}
        />
        <Select
          id="f-mode"
          label="Where"
          value={mode}
          onChange={(e) => setMode(e.target.value)}
          options={modeOptions}
        />
        <Select
          id="f-time"
          label="Time of day (Nepal)"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          options={timeOptions}
        />
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-base font-medium text-sage-deep hover:bg-sage-100"
        >
          <RotateCcw aria-hidden className="size-4" /> Reset
        </button>
      </form>
      <p role="status" className="mt-6 text-base text-charcoal/80">
        Showing {filtered.length} {filtered.length === 1 ? "class" : "classes"} this week. Times are
        in Nepal time (UTC+5:45)
        {zone && zone !== "Asia/Kathmandu" && zone !== "Asia/Katmandu"
          ? `, with online classes also shown in your time (${zone.replace(/_/g, " ")}).`
          : "."}
      </p>
      <div className="mt-8 flex flex-col gap-12">
        {days.map((d) => (
          <ScheduleDay
            key={d.key}
            label={d.label}
            headingId={`day-${d.key}`}
            items={filtered.filter((s) => s.day === d.key)}
          />
        ))}
      </div>
    </div>
  );
}
