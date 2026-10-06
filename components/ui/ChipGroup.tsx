"use client";

import { Check } from "lucide-react";
import { useId } from "react";
import { cn } from "@/lib/utils";

type ChipGroupProps = {
  legend: string;
  options: string[];
  value: string | string[];
  onChange: (value: string | string[]) => void;
  multiple?: boolean;
  error?: string;
  size?: "md" | "lg";
  columns?: string;
  legendClassName?: string;
};

/** Accessible radio / checkbox group rendered as selectable chips. */
export function ChipGroup({ legend, options, value, onChange, multiple, error, size = "md", columns, legendClassName }: ChipGroupProps) {
  const id = useId();
  const selected = (o: string) => (Array.isArray(value) ? value.includes(o) : value === o);
  const toggle = (o: string) => {
    if (!multiple) return onChange(o);
    const arr = Array.isArray(value) ? value : [];
    onChange(arr.includes(o) ? arr.filter((x) => x !== o) : [...arr, o]);
  };

  return (
    <fieldset aria-describedby={error ? `${id}-err` : undefined} aria-invalid={!!error || undefined}>
      <legend className={cn("label", legendClassName)}>{legend}</legend>
      <div className={cn("flex flex-wrap gap-2.5", columns)}>
        {options.map((o) => {
          const on = selected(o);
          return (
            <label
              key={o}
              className={cn(
                "group relative inline-flex cursor-pointer select-none items-center gap-2 rounded-2xl border transition-[background-color,border-color,color,transform] duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-terra-600",
                size === "lg" ? "min-h-14 px-5 py-3 text-base" : "min-h-11 px-4 py-2.5 text-[0.95rem]",
                on ? "border-forest bg-forest text-cream" : "border-sand-300 bg-cream-50 text-forest hover:-translate-y-0.5 hover:border-sage-400",
              )}
            >
              <input
                type={multiple ? "checkbox" : "radio"}
                name={`${id}-group`}
                value={o}
                checked={on}
                onChange={() => toggle(o)}
                className="sr-only"
              />
              <span
                aria-hidden="true"
                className={cn(
                  "grid size-4 shrink-0 place-items-center border transition-colors",
                  multiple ? "rounded-md" : "rounded-full",
                  on ? "border-gold-300 bg-gold-300 text-forest" : "border-forest/30",
                )}
              >
                {on && <Check className="size-3" strokeWidth={3} />}
              </span>
              {o}
            </label>
          );
        })}
      </div>
      {error && (
        <p id={`${id}-err`} className="field-error">
          {error}
        </p>
      )}
    </fieldset>
  );
}
