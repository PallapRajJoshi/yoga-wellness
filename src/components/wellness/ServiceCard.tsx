import Link from "next/link";
import {
  ArrowUpRight,
  BellRing,
  Clock,
  Compass,
  Leaf,
  MapPin,
  Moon,
  Salad,
  Wind,
} from "lucide-react";
import type { WellnessIcon, WellnessService } from "@/types";
import { getTeacher } from "@/data/teachers";
import { formatPrice } from "@/lib/format";

export const wellnessIcons: Record<WellnessIcon, typeof Leaf> = {
  leaf: Leaf,
  bell: BellRing,
  salad: Salad,
  moon: Moon,
  wind: Wind,
  compass: Compass,
};

/** Wellness service card: icon, title, duration, price, mode. Whole card links to the service. */
export function ServiceCard({
  service,
  headingLevel = "h3",
}: {
  service: WellnessService;
  headingLevel?: "h2" | "h3";
}) {
  const Icon = wellnessIcons[service.icon];
  const practitioner = getTeacher(service.practitionerSlug);
  const Heading = headingLevel;
  return (
    <article className="group relative flex h-full flex-col rounded-[var(--radius-card)] bg-white p-7 transition-[transform,box-shadow] duration-500 ease-[var(--ease-calm)] focus-within:-translate-y-1 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgb(46_46_46/0.3)]">
      <div className="flex items-start justify-between">
        <span className="grid size-14 place-items-center rounded-full bg-sage-100 text-sage-deep transition-[transform,background-color,color] duration-500 ease-[var(--ease-calm)] group-hover:scale-110 group-hover:bg-sage group-hover:text-white">
          <Icon aria-hidden className="size-6" />
        </span>
        <ArrowUpRight
          aria-hidden
          className="size-5 text-sage-deep transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </div>
      <Heading className="mt-5 text-[1.75rem] leading-tight">
        <Link
          href={`/wellness/${service.slug}`}
          className="after:absolute after:inset-0 after:rounded-[var(--radius-card)] group-hover:text-sage-deep"
        >
          {service.title}
        </Link>
      </Heading>
      {practitioner && <p className="mt-1 text-sm text-charcoal/75">with {practitioner.name}</p>}
      <p className="mt-3 flex-1 text-base text-charcoal/85">{service.summary}</p>
      <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1.5 border-t border-charcoal/10 pt-4 text-sm">
        <dt className="sr-only">Duration</dt>
        <dd className="col-span-2 flex items-center gap-2">
          <Clock aria-hidden className="size-4 text-sage-deep" /> {service.duration}
        </dd>
        <dt className="sr-only">Mode</dt>
        <dd className="col-span-2 flex items-center gap-2">
          <MapPin aria-hidden className="size-4 text-sage-deep" /> {service.mode}
        </dd>
        <dt className="sr-only">Price</dt>
        <dd className="col-span-2 mt-1 font-display text-3xl text-terracotta-deep">
          {formatPrice(service.price)}{" "}
          <span className="font-sans text-sm text-charcoal/75">{service.priceUnit}</span>
        </dd>
      </dl>
    </article>
  );
}
