import Link from "next/link";
import {
  Activity,
  Apple,
  ArrowUpRight,
  Brain,
  Flower2,
  Scale,
  Sparkles,
  Sunset,
  Thermometer,
  Utensils,
} from "lucide-react";
import type { Resource } from "@/types";
import { resources } from "@/data/resources";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

const icons: Record<Resource["icon"], typeof Apple> = {
  flower: Flower2,
  apple: Apple,
  utensils: Utensils,
  thermometer: Thermometer,
  activity: Activity,
  scale: Scale,
  sparkles: Sparkles,
  sunset: Sunset,
  brain: Brain,
};

/** 08. Educational resource topics. "Coming soon" topics are not links. */
export function ResourceGrid() {
  return (
    <Stagger as="ul" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {resources.map((r) => {
        const Icon = icons[r.icon];
        const inner = (
          <>
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-sage-100 text-sage-deep transition-colors duration-500 group-hover:bg-sage-deep group-hover:text-white">
              <Icon aria-hidden className="size-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex items-center gap-2 font-display text-2xl leading-tight">
                {r.title}
                {r.status === "available" && (
                  <ArrowUpRight
                    aria-hidden
                    className="size-4 text-sage-deep transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                )}
              </span>
              <span className="mt-1 block text-sm text-charcoal/80">{r.text}</span>
              {r.status === "soon" && (
                <span className="mt-3 inline-block rounded-full bg-sand px-3 py-1 text-xs font-semibold uppercase tracking-wider text-charcoal/70">
                  Coming soon
                </span>
              )}
            </span>
          </>
        );
        return (
          <StaggerItem as="li" key={r.title}>
            {r.href && r.status === "available" ? (
              <Link
                href={r.href}
                className="group flex h-full items-start gap-4 rounded-[var(--radius-card)] bg-white p-6 transition-[transform,box-shadow] duration-500 ease-[var(--ease-calm)] hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgb(46_46_46/0.3)]"
              >
                {inner}
              </Link>
            ) : (
              <div className="group flex h-full items-start gap-4 rounded-[var(--radius-card)] bg-white/60 p-6">
                {inner}
              </div>
            )}
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}
