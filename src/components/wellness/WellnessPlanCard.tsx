import Image from "next/image";
import { Apple, CalendarRange, Check, Flower2 } from "lucide-react";
import type { WellnessPlan } from "@/types";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

/**
 * Combined Yoga + Nutrition plan. Wide layout alternates image side on large screens.
 */
export function WellnessPlanCard({
  plan,
  reverse = false,
}: {
  plan: WellnessPlan;
  reverse?: boolean;
}) {
  return (
    <article
      id={plan.slug}
      className="group grid scroll-mt-28 overflow-hidden rounded-[var(--radius-card)] bg-white lg:grid-cols-2"
    >
      <div
        className={cn("relative min-h-72 overflow-hidden lg:min-h-full", reverse && "lg:order-2")}
      >
        <Image
          src={plan.image.src}
          alt={plan.image.alt}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-[var(--ease-calm)] group-hover:scale-105"
        />
        {plan.featured && (
          <Badge tone="terracotta" className="absolute left-5 top-5">
            Most popular
          </Badge>
        )}
      </div>
      <div className="flex flex-col p-7 md:p-10">
        <p className="eyebrow">{plan.tagline}</p>
        <h3 className="mt-3 text-[2rem] leading-tight md:text-[2.5rem]">{plan.title}</h3>
        <p className="mt-3 text-base text-charcoal/85 md:text-lg">{plan.description}</p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl bg-sage-100 p-4">
            <p className="flex items-center gap-2 font-medium text-sage-deep">
              <Flower2 aria-hidden className="size-4" /> Yoga
            </p>
            <ul className="mt-2 flex flex-col gap-1 text-sm">
              {plan.yoga.map((y) => (
                <li key={y}>{y}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-sand-50 p-4">
            <p className="flex items-center gap-2 font-medium text-terracotta-deep">
              <Apple aria-hidden className="size-4" /> Nutrition
            </p>
            <ul className="mt-2 flex flex-col gap-1 text-sm">
              {plan.nutrition.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </div>
        </div>

        <h4 className="mt-6 font-sans text-sm font-semibold uppercase tracking-[0.15em] text-sage-deep">
          Benefits
        </h4>
        <ul className="mt-2 flex flex-col gap-2">
          {plan.benefits.map((b) => (
            <li key={b} className="flex items-start gap-2 text-base">
              <Check aria-hidden className="mt-1 size-4 shrink-0 text-sage-deep" />
              {b}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap items-end justify-between gap-4 border-t border-charcoal/10 pt-6">
          <div>
            <p className="flex items-center gap-2 text-sm text-charcoal/80">
              <CalendarRange aria-hidden className="size-4 text-sage-deep" />
              {plan.duration} · {plan.sessions}
            </p>
            <p className="mt-1 font-display text-3xl text-terracotta-deep">
              {formatPrice(plan.price)}{" "}
              <span className="font-sans text-sm text-charcoal/75">{plan.priceUnit}</span>
            </p>
          </div>
          <Button href={`/contact?topic=plans&plan=${plan.slug}`}>
            Start this plan<span className="sr-only">: {plan.title}</span>
          </Button>
        </div>
      </div>
    </article>
  );
}
