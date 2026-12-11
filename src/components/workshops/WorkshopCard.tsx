import Image from "next/image";
import Link from "next/link";
import { Clock, Monitor, MapPin, Shuffle } from "lucide-react";
import type { Workshop } from "@/types";
import { getTeacher } from "@/data/teachers";
import { dateBadge, formatPrice, formatTime } from "@/lib/format";
import { Badge } from "@/components/ui/Badge";
import { buttonClasses } from "@/components/ui/Button";

const modeIcon = { Online: Monitor, "In person": MapPin, Both: Shuffle } as const;
const modeLabel = {
  Online: "Online",
  "In person": "In person, Pokhara",
  Both: "Online and in person",
} as const;

/** Dated workshop card: date badge, title, teacher, mode, length, price. */
export function WorkshopCard({
  workshop: w,
  compact = false,
}: {
  workshop: Workshop;
  compact?: boolean;
}) {
  const teacher = getTeacher(w.teacherSlug);
  const d = dateBadge(w.date);
  const ModeIcon = modeIcon[w.mode];
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] bg-white transition-[transform,box-shadow] duration-500 ease-[var(--ease-calm)] hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgb(46_46_46/0.3)]">
      {!compact && (
        <div className="relative aspect-[16/9] overflow-hidden">
          <Image
            src={w.image.src}
            alt={w.image.alt}
            fill
            sizes="(min-width: 1024px) 370px, (min-width: 640px) 45vw, 92vw"
            className="object-cover transition-transform duration-700 ease-[var(--ease-calm)] group-hover:scale-[1.04]"
          />
        </div>
      )}
      <div className="flex flex-1 gap-5 p-6">
        <p className="flex size-16 shrink-0 flex-col items-center justify-center rounded-2xl bg-sage-100 text-sage-deep">
          <span className="font-display text-3xl leading-none">{d.day}</span>
          <span className="text-xs font-semibold uppercase tracking-widest">{d.month}</span>
        </p>
        <div className="flex flex-1 flex-col">
          <h3 className="text-2xl leading-tight">{w.title}</h3>
          <p className="mt-1 text-sm text-charcoal/80">
            <time dateTime={w.date}>{d.weekday}</time>, {formatTime(w.time)} Nepal time
            {teacher && (
              <>
                {" · with "}
                <Link
                  href={`/teachers/${teacher.slug}`}
                  className="text-sage-deep underline underline-offset-4 hover:text-charcoal"
                >
                  {teacher.name}
                </Link>
              </>
            )}
          </p>
          {!compact && <p className="mt-3 flex-1 text-base text-charcoal/85">{w.summary}</p>}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Badge tone="sage">
              <ModeIcon aria-hidden className="size-3.5" /> {modeLabel[w.mode]}
            </Badge>
            <Badge tone="outline">
              <Clock aria-hidden className="size-3.5" /> {w.durationHours} hours
            </Badge>
            <span className="ml-auto font-display text-2xl text-terracotta-deep">
              {formatPrice(w.price)}
            </span>
          </div>
          {!compact && (
            <Link
              href={`/contact?topic=workshops&workshop=${w.slug}`}
              className={buttonClasses("secondary", "mt-5 w-full")}
              aria-label={`Book ${w.title}`}
            >
              Book a place
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
