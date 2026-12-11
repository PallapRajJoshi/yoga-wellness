import type { DayKey, Level, Mode, ScheduleItem } from "@/types";

export const days: { key: DayKey; label: string; short: string }[] = [
  { key: "mon", label: "Monday", short: "Mon" },
  { key: "tue", label: "Tuesday", short: "Tue" },
  { key: "wed", label: "Wednesday", short: "Wed" },
  { key: "thu", label: "Thursday", short: "Thu" },
  { key: "fri", label: "Friday", short: "Fri" },
  { key: "sat", label: "Saturday", short: "Sat" },
  { key: "sun", label: "Sunday", short: "Sun" },
];

type Row = [
  time: string,
  classSlug: string,
  teacherSlug: string,
  level: Level,
  mode: Mode,
  spacesLeft: number,
  durationMinutes: number,
  title?: string,
];

/** All times are Nepal time (UTC+5:45). Edit a row to change the week. */
const week: Record<DayKey, Row[]> = {
  mon: [
    ["06:30", "hatha", "anjali-sharma", "All levels", "Both", 6, 60],
    ["12:30", "back-care", "priya-menon", "Beginner", "Online", 14, 45],
    ["18:00", "vinyasa", "rohan-thapa", "Level 1–2", "In person", 4, 60],
    ["19:30", "yin", "maya-gurung", "All levels", "Online", 11, 75],
  ],
  tue: [
    ["06:30", "himalayan-morning-flow", "rohan-thapa", "Level 1", "Online", 16, 30],
    ["09:00", "prenatal", "priya-menon", "All levels", "In person", 5, 60],
    ["12:30", "meditation", "tenzin-lama", "All levels", "Online", 22, 30],
    ["18:00", "gentle-beginners", "sita-rai", "Beginner", "In person", 8, 45],
    ["19:30", "vinyasa", "sam-carter", "Level 1–2", "Online", 13, 60],
  ],
  wed: [
    ["06:30", "pranayama", "anjali-sharma", "All levels", "Online", 18, 30],
    ["07:15", "meditation", "anjali-sharma", "All levels", "Online", 18, 30],
    ["12:30", "gentle-beginners", "priya-menon", "Beginner", "Both", 7, 45],
    ["18:00", "yoga-nidra", "maya-gurung", "All levels", "Online", 20, 45],
  ],
  thu: [
    ["06:30", "hatha", "sita-rai", "All levels", "In person", 9, 60],
    ["12:30", "himalayan-morning-flow", "rohan-thapa", "Level 1", "Online", 15, 30],
    ["18:00", "prenatal", "priya-menon", "All levels", "Online", 6, 60],
    ["19:30", "yin", "maya-gurung", "All levels", "Both", 3, 75],
  ],
  fri: [
    ["06:30", "vinyasa", "rohan-thapa", "Level 1–2", "Both", 5, 60],
    ["12:30", "back-care", "priya-menon", "Beginner", "Online", 12, 45],
    ["18:00", "meditation", "tenzin-lama", "All levels", "In person", 10, 30],
    ["19:30", "vinyasa", "sam-carter", "Level 1–2", "Online", 9, 60],
  ],
  sat: [
    ["07:00", "hatha", "anjali-sharma", "All levels", "Both", 4, 60],
    ["09:30", "gentle-beginners", "sita-rai", "Beginner", "In person", 10, 45],
    ["18:00", "yoga-nidra", "maya-gurung", "All levels", "Online", 24, 45],
  ],
  sun: [
    ["07:30", "hatha", "sita-rai", "All levels", "Both", 12, 90, "Community Hatha and Meditation"],
    ["12:30", "pranayama", "tenzin-lama", "All levels", "Online", 19, 30],
    ["18:00", "yin", "maya-gurung", "All levels", "Online", 14, 75],
  ],
};

export const schedule: ScheduleItem[] = days.flatMap(({ key }) =>
  week[key].map(
    ([time, classSlug, teacherSlug, level, mode, spacesLeft, durationMinutes, title], i) => ({
      id: `${key}-${i + 1}`,
      day: key,
      time,
      classSlug,
      teacherSlug,
      level,
      mode,
      spacesLeft,
      durationMinutes,
      title,
    }),
  ),
);

const dayOrder = days.map((d) => d.key);
export const sortSchedule = (items: ScheduleItem[]) =>
  [...items].sort(
    (a, b) => dayOrder.indexOf(a.day) - dayOrder.indexOf(b.day) || a.time.localeCompare(b.time),
  );
export const dayLabel = (key: DayKey) => days.find((d) => d.key === key)?.label ?? key;
