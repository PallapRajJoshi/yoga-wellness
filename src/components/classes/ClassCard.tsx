import Link from "next/link";
import { Monitor, MapPin, Shuffle } from "lucide-react";
import type { ScheduleItem } from "@/types";
import { getClass } from "@/data/classes";
import { getTeacher } from "@/data/teachers";
import { formatTime } from "@/lib/format";
import { Badge } from "@/components/ui/Badge";
import { buttonClasses } from "@/components/ui/Button";
import { LocalTime } from "./LocalTime";

const modeIcon = { Online: Monitor, "In person": MapPin, Both: Shuffle } as const;
const modeLabel = {
  Online: "Online",
  "In person": "In person",
  Both: "Online and in person",
} as const;

/** One scheduled class: time (India and local), style, level, teacher, mode, spaces, Book. */
export function ClassCard({ item }: { item: ScheduleItem }) {
  const cls = getClass(item.classSlug);
  const teacher = getTeacher(item.teacherSlug);
  if (!cls || !teacher) return null;
  const low = item.spacesLeft <= 4;
  const ModeIcon = modeIcon[item.mode];
  const name = item.title ?? cls.name;

  return (
    <article className="flex flex-col gap-4 rounded-[var(--radius-card)] bg-white p-5 transition-[transform,box-shadow] duration-500 ease-[var(--ease-calm)] hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_rgb(46_46_46/0.3)] sm:flex-row sm:items-center sm:gap-6 md:p-6">
      <div className="sm:w-36 sm:shrink-0">
        <p className="font-display text-3xl text-charcoal">
          <time>{formatTime(item.time)}</time>
        </p>
        <p className="text-sm text-charcoal/75">India time</p>
        {item.mode !== "In person" && (
          <LocalTime
            day={item.day}
            time={item.time}
            className="mt-0.5 block text-sm font-medium text-sage-deep"
          />
        )}
      </div>
      <div className="flex-1">
        <h3 className="text-2xl">
          <Link href={`/classes/${cls.slug}`} className="hover:text-sage-deep hover:underline">
            {name}
          </Link>{" "}
          <span className="font-sans text-base text-charcoal/75">· {item.durationMinutes} min</span>
        </h3>
        <p className="mt-1 text-base text-charcoal/85">
          with{" "}
          <Link
            href={`/teachers/${teacher.slug}`}
            className="text-sage-deep underline underline-offset-4 hover:text-charcoal"
          >
            {teacher.name}
          </Link>
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Badge tone="outline">{item.level}</Badge>
          <Badge tone="sage">
            <ModeIcon aria-hidden className="size-3.5" />
            {modeLabel[item.mode]}
          </Badge>
          <Badge tone={low ? "terracotta" : "sand"}>
            {item.spacesLeft} {item.spacesLeft === 1 ? "space" : "spaces"} left
          </Badge>
        </div>
      </div>
      <Link
        href={`/contact?topic=classes&class=${item.id}`}
        className={buttonClasses("primary", "shrink-0 sm:px-8")}
        aria-label={`Book ${name} at ${formatTime(item.time)} with ${teacher.name}`}
      >
        Book
      </Link>
    </article>
  );
}
