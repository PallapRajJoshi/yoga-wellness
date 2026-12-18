import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Languages } from "lucide-react";
import type { Teacher } from "@/types";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";

/**
 * Teacher card. The whole card links to the profile.
 * `detailed` adds style badges, languages, years and a quote that rises in on hover or focus
 * (always visible on touch screens).
 */
export function TeacherCard({
  teacher,
  detailed = false,
  highlighted = false,
  headingLevel = "h3",
  sizes = "(min-width: 1024px) 280px, (min-width: 640px) 45vw, 90vw",
}: {
  teacher: Teacher;
  detailed?: boolean;
  highlighted?: boolean;
  headingLevel?: "h2" | "h3";
  sizes?: string;
}) {
  const Heading = headingLevel;
  return (
    <article
      className={cn(
        "group relative h-full rounded-[var(--radius-image)] transition-[transform,box-shadow] duration-500 ease-[var(--ease-calm)] focus-within:-translate-y-1 hover:-translate-y-1",
        detailed && "bg-white p-3 pb-5 hover:shadow-[0_24px_48px_-24px_rgb(46_46_46/0.3)]",
        highlighted && "ring-2 ring-leaf ring-offset-4 ring-offset-sand-50",
      )}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[calc(var(--radius-image)-6px)] bg-sage-100">
        <Image
          src={teacher.image.src}
          alt={teacher.image.alt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-700 ease-[var(--ease-calm)] group-hover:scale-[1.04]"
        />
        {detailed && (
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/85 via-charcoal/50 to-transparent p-5 pt-16 text-white transition-[opacity,transform] duration-500 ease-[var(--ease-calm)] [@media(hover:hover)]:translate-y-4 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-focus-within:translate-y-0 [@media(hover:hover)]:group-focus-within:opacity-100 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100">
            <p className="font-display text-xl italic leading-snug">
              &ldquo;{teacher.quote}&rdquo;
            </p>
          </div>
        )}
        {highlighted && (
          <Badge tone="leaf" className="absolute left-3 top-3">
            Good match
          </Badge>
        )}
      </div>
      <div className={cn("mt-4 flex items-start justify-between gap-3", detailed && "px-2")}>
        <div>
          <Heading className="text-2xl md:text-[1.75rem]">
            <Link
              href={`/teachers/${teacher.slug}`}
              className="after:absolute after:inset-0 after:rounded-[var(--radius-image)] focus-visible:outline-none group-hover:text-sage-deep [&:focus-visible]:after:outline-2 [&:focus-visible]:after:outline-offset-4 [&:focus-visible]:after:outline-sage-deep"
            >
              {teacher.name}
            </Link>
          </Heading>
          <p className="text-base text-charcoal/80">{teacher.role}</p>
        </div>
        <ArrowUpRight
          aria-hidden
          className="mt-1 size-5 shrink-0 text-sage-deep transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </div>
      {detailed && (
        <div className="px-2">
          <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Styles">
            {teacher.styles.map((s) => (
              <li key={s}>
                <Badge tone="sage" className="text-xs">
                  {s}
                </Badge>
              </li>
            ))}
          </ul>
          <p className="mt-3 flex items-center gap-2 text-sm text-charcoal/80">
            <Languages aria-hidden className="size-4 text-sage-deep" />
            {teacher.languages.join(", ")}
            {teacher.yearsTeaching ? ` · ${teacher.yearsTeaching} years teaching` : ""}
          </p>
        </div>
      )}
    </article>
  );
}
