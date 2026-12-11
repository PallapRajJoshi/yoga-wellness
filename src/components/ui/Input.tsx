import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

interface FieldWrapperProps {
  id: string;
  label: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}

export function FieldWrapper({ id, label, error, className, children }: FieldWrapperProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-base font-medium text-charcoal">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm font-medium text-terracotta-deep" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export const fieldClasses =
  "min-h-12 w-full rounded-2xl border border-charcoal/20 bg-white px-4 py-3 text-base text-charcoal placeholder:text-charcoal/55 transition-colors focus:border-sage-deep focus-visible:outline-terracotta-deep aria-[invalid=true]:border-terracotta-deep";

type InputProps = Omit<ComponentPropsWithoutRef<"input">, "id"> & {
  id: string;
  label: string;
  error?: string;
  wrapperClassName?: string;
};

export function Input({ id, label, error, wrapperClassName, className, ...rest }: InputProps) {
  return (
    <FieldWrapper id={id} label={label} error={error} className={wrapperClassName}>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(fieldClasses, className)}
        {...rest}
      />
    </FieldWrapper>
  );
}

type TextareaProps = Omit<ComponentPropsWithoutRef<"textarea">, "id"> & {
  id: string;
  label: string;
  error?: string;
};

export function Textarea({ id, label, error, className, ...rest }: TextareaProps) {
  return (
    <FieldWrapper id={id} label={label} error={error}>
      <textarea
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(fieldClasses, "min-h-36 resize-y", className)}
        {...rest}
      />
    </FieldWrapper>
  );
}
