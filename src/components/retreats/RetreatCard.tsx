import Image from "next/image";
import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";
import type { Retreat } from "@/types";
import { formatDateRange, formatPrice } from "@/lib/format";
import { Badge } from "@/components/ui/Badge";

export function RetreatCard({
  retreat,
  headingLevel = "h3",
}: {
  retreat: Retreat;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] bg-white transition-[transform,box-shadow] duration-500 ease-[var(--ease-calm)] hover:-translate-y-1 hover:shadow-[0_28px_56px_-28px_rgb(46_46_46/0.35)]">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={retreat.image.src}
          alt={retreat.image.alt}
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 92vw"
          className="object-cover transition-transform duration-700 ease-[var(--ease-calm)] group-hover:scale-[1.04]"
        />
        <Badge
          tone={retreat.spacesLeft <= 4 ? "terracotta" : "white"}
          className="absolute left-4 top-4"
        >
          {retreat.spacesLeft} spaces left
        </Badge>
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <Heading className="text-[1.75rem] leading-tight md:text-3xl">
          <Link
            href={`/retreats/${retreat.slug}`}
            className="after:absolute after:inset-0 focus-visible:outline-none after:rounded-[var(--radius-card)] focus-visible:after:outline-3 focus-visible:after:outline-terracotta-deep"
          >
            {retreat.title}
          </Link>
        </Heading>
        <ul className="mt-4 space-y-1.5 text-base text-charcoal/85">
          <li className="flex items-center gap-2">
            <CalendarDays aria-hidden className="size-4 text-sage-deep" />
            {formatDateRange(retreat.startDate, retreat.endDate)}
          </li>
          <li className="flex items-center gap-2">
            <MapPin aria-hidden className="size-4 text-sage-deep" />
            {retreat.location}
          </li>
        </ul>
        <p className="mt-auto pt-6 text-base">
          from{" "}
          <span className="font-display text-3xl text-charcoal">
            {formatPrice(retreat.fromPrice)}
          </span>{" "}
          <span className="text-charcoal/75">per person</span>
        </p>
      </div>
    </article>
  );
}
