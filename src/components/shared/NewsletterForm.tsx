"use client";

import { useState, type FormEvent } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface NewsletterFormProps {
  /** Ask for first name too (used by the free plan). */
  withName?: boolean;
  submitLabel?: string;
  successMessage?: string;
  idPrefix: string;
  tone?: "light" | "dark";
}

/** Client-side validated signup. No data is sent anywhere yet: plug in your email tool in onSubmit. */
export function NewsletterForm({
  withName = false,
  submitLabel = "Subscribe",
  successMessage = "Thank you. Please check your inbox to confirm.",
  idPrefix,
  tone = "light",
}: NewsletterFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [done, setDone] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (withName && !name.trim()) next.name = "Please tell us your first name.";
    if (!EMAIL_RE.test(email.trim())) next.email = "Please enter a valid email address.";
    setErrors(next);
    if (Object.keys(next).length === 0) setDone(true);
  };

  const dark = tone === "dark";
  const inputCls = cn(
    "min-h-12 w-full rounded-full border px-5 text-base transition-colors",
    dark
      ? "border-white/40 bg-white/10 text-white placeholder:text-white/75 focus:border-white"
      : "border-charcoal/20 bg-white text-charcoal placeholder:text-charcoal/55 focus:border-sage-deep",
  );
  const errCls = cn(
    "mt-1.5 px-2 text-sm font-medium",
    dark ? "text-white" : "text-terracotta-deep",
  );

  if (done) {
    return (
      <p
        role="status"
        className={cn(
          "flex items-center gap-3 rounded-2xl p-4 text-base",
          dark ? "bg-white/10 text-white" : "bg-sage-100 text-charcoal",
        )}
      >
        <Check aria-hidden className="size-5 shrink-0" />
        {successMessage}
      </p>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="flex flex-col gap-3">
      {withName && (
        <div>
          <label
            htmlFor={`${idPrefix}-name`}
            className={cn("mb-1.5 block text-base font-medium", dark && "text-white")}
          >
            First name
          </label>
          <input
            id={`${idPrefix}-name`}
            name="firstName"
            autoComplete="given-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? `${idPrefix}-name-error` : undefined}
            className={inputCls}
          />
          {errors.name && (
            <p id={`${idPrefix}-name-error`} role="alert" className={errCls}>
              {errors.name}
            </p>
          )}
        </div>
      )}
      <div>
        <label
          htmlFor={`${idPrefix}-email`}
          className={cn("mb-1.5 block text-base font-medium", dark && "text-white")}
        >
          Email address
        </label>
        <input
          id={`${idPrefix}-email`}
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? `${idPrefix}-email-error` : undefined}
          className={inputCls}
        />
        {errors.email && (
          <p id={`${idPrefix}-email-error`} role="alert" className={errCls}>
            {errors.email}
          </p>
        )}
      </div>
      <button
        type="submit"
        className={cn(
          "mt-1 min-h-12 rounded-full px-7 text-base font-medium transition-colors duration-300",
          dark
            ? "bg-white text-charcoal hover:bg-sand"
            : "bg-terracotta-deep text-white hover:bg-charcoal",
        )}
      >
        {submitLabel}
      </button>
    </form>
  );
}
