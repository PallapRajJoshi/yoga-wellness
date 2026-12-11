import type { ComponentPropsWithoutRef } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { FieldWrapper, fieldClasses } from "./Input";

type SelectProps = Omit<ComponentPropsWithoutRef<"select">, "id"> & {
  id: string;
  label: string;
  error?: string;
  options: { value: string; label: string }[];
  wrapperClassName?: string;
};

export function Select({
  id,
  label,
  error,
  options,
  className,
  wrapperClassName,
  ...rest
}: SelectProps) {
  return (
    <FieldWrapper id={id} label={label} error={error} className={wrapperClassName}>
      <div className="relative">
        <select
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn(fieldClasses, "appearance-none pr-11", className)}
          {...rest}
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden
          className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 text-charcoal/70"
        />
      </div>
    </FieldWrapper>
  );
}
