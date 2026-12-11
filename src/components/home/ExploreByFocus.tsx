import Link from "next/link";
import {
  Baby,
  Dumbbell,
  Moon,
  PersonStanding,
  Sprout,
  Sunrise,
  Waves,
  Wind,
  StretchHorizontal,
} from "lucide-react";
import type { FocusArea } from "@/types";
import { focusAreas } from "@/data/focusAreas";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

const icons: Record<FocusArea["icon"], typeof Wind> = {
  wind: Wind,
  moon: Moon,
  spine: PersonStanding,
  stretch: StretchHorizontal,
  dumbbell: Dumbbell,
  sprout: Sprout,
  baby: Baby,
  waves: Waves,
  sunrise: Sunrise,
};

/** Grid of focus areas, each linking to a suggested class style. */
export function ExploreByFocus() {
  return (
    <Stagger as="ul" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {focusAreas.map((f) => {
        const Icon = icons[f.icon];
        return (
          <StaggerItem as="li" key={f.slug}>
            <Link
              href={`/classes?focus=${f.slug}#schedule`}
              className="group flex h-full items-start gap-5 rounded-[var(--radius-card)] bg-white p-6 transition-[transform,box-shadow] duration-500 ease-[var(--ease-calm)] hover:-translate-y-1 hover:shadow-[0_20px_40px_-28px_rgb(46_46_46/0.35)]"
            >
              <span className="grid size-14 shrink-0 place-items-center rounded-full bg-sage-100 text-sage-deep transition-[transform,background-color,color] duration-500 ease-[var(--ease-calm)] group-hover:scale-110 group-hover:bg-sage group-hover:text-white">
                <Icon aria-hidden className="size-6" />
              </span>
              <span>
                <span className="block font-display text-2xl">{f.title}</span>
                <span className="mt-1 block text-base text-charcoal/80">{f.description}</span>
              </span>
            </Link>
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}
