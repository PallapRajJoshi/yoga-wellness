"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";
import type { PricingPlan } from "@/types";
import { formatPrice } from "@/lib/format";
import { cn, EASE } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { Billing } from "./PricingToggle";

export function PricingCard({ plan, billing }: { plan: PricingPlan; billing: Billing }) {
  const price = billing === "yearly" && plan.yearlyPrice ? plan.yearlyPrice : plan.price;
  const unitText =
    billing === "yearly" && plan.yearlyPrice ? "per year (2 months free)" : plan.unit;
  const priceText = price === 0 ? "Free" : formatPrice(price);

  return (
    <article
      className={cn(
        "relative flex h-full flex-col rounded-[var(--radius-card)] p-7 transition-[transform,box-shadow] duration-500 ease-[var(--ease-calm)] hover:-translate-y-1",
        plan.highlighted
          ? "bg-charcoal text-white shadow-[0_30px_60px_-30px_rgb(46_46_46/0.6)]"
          : "bg-white hover:shadow-[0_24px_48px_-28px_rgb(46_46_46/0.3)]",
      )}
    >
      {plan.badge && (
        <Badge tone="terracotta" className="absolute right-6 top-6">
          {plan.badge}
        </Badge>
      )}
      <h3 className="text-3xl">{plan.name}</h3>
      <p className={cn("mt-2 text-base", plan.highlighted ? "text-white/85" : "text-charcoal/80")}>
        {plan.description}
      </p>
      <p className="mt-6 flex items-baseline gap-2" aria-live="polite">
        <span className="relative inline-block h-[3.5rem] overflow-hidden font-display text-6xl leading-none">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={price}
              className="inline-block"
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "-100%", opacity: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              {priceText}
            </motion.span>
          </AnimatePresence>
        </span>
        <span className={cn("text-base", plan.highlighted ? "text-white/85" : "text-charcoal/75")}>
          {unitText}
        </span>
      </p>
      {plan.altPrice && (
        <p className={cn("mt-1 text-sm", plan.highlighted ? "text-white/85" : "text-charcoal/75")}>
          or {plan.altPrice}
        </p>
      )}
      <ul className="mt-6 flex-1 space-y-3">
        {plan.features.map((f) => (
          <li key={f} className="flex gap-3 text-base">
            <Check
              aria-hidden
              className={cn(
                "mt-1 size-4 shrink-0",
                plan.highlighted ? "text-sage" : "text-sage-deep",
              )}
            />
            {f}
          </li>
        ))}
      </ul>
      <Button
        href={plan.href}
        variant={plan.highlighted ? "primary" : "secondary"}
        className="mt-8 w-full"
      >
        {plan.cta}
      </Button>
    </article>
  );
}
