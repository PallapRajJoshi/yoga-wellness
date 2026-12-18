import { site } from "@/data/site";

/** Format a price in the site currency (set in data/site.ts). */
export function formatPrice(amount: number, currency = site.currency.code) {
  return new Intl.NumberFormat(site.currency.locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

const toDate = (iso: string) => new Date(`${iso}T00:00:00Z`);

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(toDate(iso));
}

export function formatDateRange(startIso: string, endIso: string) {
  const start = toDate(startIso);
  const end = toDate(endIso);
  const sameMonth = start.getUTCMonth() === end.getUTCMonth();
  const dayMonth = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
  const day = new Intl.DateTimeFormat("en-GB", { day: "numeric", timeZone: "UTC" });
  const year = end.getUTCFullYear();
  return sameMonth
    ? `${day.format(start)}–${dayMonth.format(end)} ${year}`
    : `${dayMonth.format(start)} – ${dayMonth.format(end)} ${year}`;
}

export function monthKey(iso: string) {
  return iso.slice(0, 7);
}

export function formatMonth(key: string) {
  return new Intl.DateTimeFormat("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(toDate(`${key}-01`));
}

/** "06:30" -> "6:30 am" */
export function formatTime(time: string) {
  const [h, m] = time.split(":").map(Number);
  const suffix = h >= 12 ? "pm" : "am";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, "0")} ${suffix}`;
}

export function timeOfDay(time: string): "Morning" | "Afternoon" | "Evening" {
  const h = Number(time.split(":")[0]);
  if (h < 12) return "Morning";
  if (h < 17) return "Afternoon";
  return "Evening";
}

/** Rough reading time at 220 words per minute. */
export function readingTime(text: string) {
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}

/** India Standard Time is UTC+5:30 all year (no daylight saving). */
const INDIA_OFFSET_MIN = 5 * 60 + 30;

/** The IANA names browsers report for India time (older engines still say Asia/Calcutta). */
export const isIndiaZone = (zone: string) => zone === "Asia/Kolkata" || zone === "Asia/Calcutta";
const DAY_INDEX = { mon: 0, tue: 1, wed: 2, thu: 3, fri: 4, sat: 5, sun: 6 } as const;
const DAY_NAMES = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/**
 * Convert a weekly India-time slot into the visitor's local time.
 * Uses a reference Monday so the weekday can shift across midnight.
 * Returns e.g. { time: "8:45 pm", dayShift: "Sun" } when the local day differs.
 */
export function toLocalSlot(day: keyof typeof DAY_INDEX, time: string, timeZone?: string) {
  const [h, m] = time.split(":").map(Number);
  // 2027-01-04 is a Monday.
  const utcMs = Date.UTC(2027, 0, 4 + DAY_INDEX[day], h, m) - INDIA_OFFSET_MIN * 60_000;
  const date = new Date(utcMs);
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    weekday: "short",
    hour: "numeric",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const hh = get("hour").padStart(2, "0").replace("24", "00");
  const local = formatTime(`${hh}:${get("minute")}`);
  const weekday = get("weekday");
  return { time: local, dayShift: weekday !== DAY_NAMES[DAY_INDEX[day]] ? weekday : undefined };
}

/** Short day/month badge parts for a date, e.g. { day: "16", month: "Jan" }. */
export function dateBadge(iso: string) {
  const d = toDate(iso);
  return {
    day: new Intl.DateTimeFormat("en-GB", { day: "numeric", timeZone: "UTC" }).format(d),
    month: new Intl.DateTimeFormat("en-GB", { month: "short", timeZone: "UTC" }).format(d),
    weekday: new Intl.DateTimeFormat("en-GB", { weekday: "long", timeZone: "UTC" }).format(d),
  };
}
