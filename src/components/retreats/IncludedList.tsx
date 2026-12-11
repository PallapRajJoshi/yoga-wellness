import { Check, Minus } from "lucide-react";

export function IncludedList({
  included,
  notIncluded,
}: {
  included: string[];
  notIncluded: string[];
}) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="rounded-[var(--radius-card)] bg-white p-7">
        <h3 className="text-3xl">Included</h3>
        <ul className="mt-4 space-y-3">
          {included.map((item) => (
            <li key={item} className="flex gap-3">
              <Check aria-hidden className="mt-1 size-5 shrink-0 text-sage-deep" />
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-[var(--radius-card)] bg-sand-50 p-7">
        <h3 className="text-3xl">Not included</h3>
        <ul className="mt-4 space-y-3">
          {notIncluded.map((item) => (
            <li key={item} className="flex gap-3">
              <Minus aria-hidden className="mt-1 size-5 shrink-0 text-charcoal/70" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
