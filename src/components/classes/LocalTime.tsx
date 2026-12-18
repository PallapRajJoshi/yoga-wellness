"use client";

import { useSyncExternalStore } from "react";
import type { DayKey } from "@/types";
import { isIndiaZone, toLocalSlot } from "@/lib/format";

const subscribe = () => () => {};
const getZone = () => Intl.DateTimeFormat().resolvedOptions().timeZone;
const getServerZone = () => null;

/** Visitor's time zone, or null during server render (so markup matches on hydration). */
export function useVisitorTimeZone() {
  return useSyncExternalStore(subscribe, getZone, getServerZone);
}

/** "Your time: 8:45 pm Sun" for visitors outside India. Renders nothing in India or on the server. */
export function LocalTime({
  day,
  time,
  className,
}: {
  day: DayKey;
  time: string;
  className?: string;
}) {
  const zone = useVisitorTimeZone();
  if (!zone || isIndiaZone(zone)) return null;
  const local = toLocalSlot(day, time, zone);
  return (
    <span className={className}>
      Your time: {local.time}
      {local.dayShift ? ` (${local.dayShift})` : ""}
    </span>
  );
}
