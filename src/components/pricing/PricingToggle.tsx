"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export type Billing = "monthly" | "yearly";

export function PricingToggle({
  value,
  onChange,
}: {
  value: Billing;
  onChange: (b: Billing) => void;
}) {
  const options: { id: Billing; label: string }[] = [
    { id: "monthly", label: "Monthly" },
    { id: "yearly", label: "Yearly · save 25%" },
  ];
  return (
    <div
      role="radiogroup"
      aria-label="Billing period"
      className="inline-flex rounded-full bg-white p-1.5"
    >
      {options.map((o) => {
        const active = value === o.id;
        return (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(o.id)}
            className={cn(
              "relative min-h-11 rounded-full px-5 text-base font-medium transition-colors duration-300",
              active ? "text-white" : "text-charcoal hover:text-sage-deep",
            )}
          >
            {active && (
              <motion.span
                layoutId="billing-pill"
                className="absolute inset-0 rounded-full bg-charcoal"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
            <span className="relative">{o.label}</span>
          </button>
        );
      })}
    </div>
  );
}
