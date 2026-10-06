import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BaseField = {
  id: string;
  label: ReactNode;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  className?: string;
  hint?: string;
  required?: boolean;
};

/** Labelled input with inline error wiring (aria-invalid + aria-describedby). */
export function Field({
  id, label, value, onChange, error, className, hint, required,
  type = "text", autoComplete, inputMode,
}: BaseField & { type?: string; autoComplete?: string; inputMode?: "text" | "email" | "tel" | "numeric" }) {
  const describedBy = [error && `${id}-err`, hint && `${id}-hint`].filter(Boolean).join(" ") || undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className="label">
        {label}
        {required && <span aria-hidden="true" className="text-terra-600"> *</span>}
      </label>
      <input
        id={id}
        type={type}
        autoComplete={autoComplete}
        inputMode={inputMode}
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        aria-describedby={describedBy}
        className="field"
      />
      {hint && <p id={`${id}-hint`} className="mt-1.5 text-sm text-forest-600">{hint}</p>}
      {error && <p id={`${id}-err`} className="field-error">{error}</p>}
    </div>
  );
}

export function TextArea({ id, label, value, onChange, error, className, rows = 4, required }: BaseField & { rows?: number }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="label">
        {label}
        {required && <span aria-hidden="true" className="text-terra-600"> *</span>}
      </label>
      <textarea
        id={id}
        rows={rows}
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        className="field resize-none"
      />
      {error && <p id={`${id}-err`} className="field-error">{error}</p>}
    </div>
  );
}

export function Select({ id, label, value, onChange, error, className, options, required, placeholder = "Select…" }: BaseField & { options: string[]; placeholder?: string }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="label">
        {label}
        {required && <span aria-hidden="true" className="text-terra-600"> *</span>}
      </label>
      <select
        id={id}
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        className={cn("field appearance-none bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat pr-10", "bg-[url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%231F3A2E' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")]")}
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
      {error && <p id={`${id}-err`} className="field-error">{error}</p>}
    </div>
  );
}
