import { Plus } from "lucide-react";
import type { FAQ } from "@/types";
import { cn } from "@/lib/utils";

/**
 * Accessible accordion built on native <details>/<summary>:
 * keyboard friendly and works without JavaScript.
 */
export function Accordion({ items, className }: { items: FAQ[]; className?: string }) {
  return (
    <div className={cn("divide-y divide-charcoal/15 border-y border-charcoal/15", className)}>
      {items.map((item) => (
        <details key={item.question} className="group py-1">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 text-left text-lg font-medium [&::-webkit-details-marker]:hidden">
            <span>{item.question}</span>
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-sage-100 text-sage-deep transition-transform duration-500 ease-[var(--ease-calm)] group-open:rotate-45">
              <Plus aria-hidden className="size-4" />
            </span>
          </summary>
          <p className="measure pb-6 pr-12 text-charcoal/85">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
