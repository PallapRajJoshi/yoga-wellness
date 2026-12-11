import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import type { YogaClass } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { IntensityLeaves } from "@/components/shared/IntensityLeaves";

/** Card for the class-style grid, linking to /classes/[slug]. */
export function ClassStyleCard({ cls }: { cls: YogaClass }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] bg-white transition-[transform,box-shadow] duration-500 ease-[var(--ease-calm)] focus-within:-translate-y-1 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgb(46_46_46/0.3)]">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={cls.image.src}
          alt={cls.image.alt}
          fill
          sizes="(min-width: 1024px) 370px, (min-width: 640px) 45vw, 92vw"
          className="object-cover transition-transform duration-700 ease-[var(--ease-calm)] group-hover:scale-[1.05]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-[1.75rem] leading-tight">
            <Link
              href={`/classes/${cls.slug}`}
              className="after:absolute after:inset-0 group-hover:text-sage-deep"
            >
              {cls.name}
            </Link>
          </h3>
          <ArrowUpRight
            aria-hidden
            className="mt-1.5 size-5 shrink-0 text-sage-deep transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </div>
        <p className="mt-2 flex-1 text-base text-charcoal/85">{cls.short}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Badge tone="sage">{cls.level}</Badge>
          <Badge tone="outline">
            <Clock aria-hidden className="size-3.5" /> {cls.durationMinutes} min
          </Badge>
          <IntensityLeaves level={cls.intensity} className="ml-auto" />
        </div>
      </div>
    </article>
  );
}
