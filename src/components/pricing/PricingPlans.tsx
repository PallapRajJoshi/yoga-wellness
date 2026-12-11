"use client";

import { useState } from "react";
import { pricingPlans } from "@/data/pricing";
import { PricingCard } from "./PricingCard";
import { PricingToggle, type Billing } from "./PricingToggle";

export function PricingPlans() {
  const [billing, setBilling] = useState<Billing>("monthly");
  return (
    <div>
      <div className="mb-10 flex justify-center">
        <PricingToggle value={billing} onChange={setBilling} />
      </div>
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {pricingPlans.map((plan) => (
          <li key={plan.id}>
            <PricingCard plan={plan} billing={billing} />
          </li>
        ))}
      </ul>
    </div>
  );
}
