"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { isEmail, submitForm } from "@/lib/forms";
import { cn } from "@/lib/utils";

type NewsletterFormProps = {
  placeholder: string;
  button: string;
  success: string;
  tone?: "light" | "dark";
  className?: string;
};

export function NewsletterForm({ placeholder, button, success, tone = "dark", className }: NewsletterFormProps) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const [error, setError] = useState("");
  const dark = tone === "dark";

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!isEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setStatus("loading");
    try {
      await submitForm("newsletter", { email });
      setStatus("done");
    } catch (err) {
      setError((err as Error).message);
      setStatus("idle");
    }
  };

  return (
    <div className={className}>
      <AnimatePresence mode="wait" initial={false}>
        {status === "done" ? (
          <motion.p
            key="done"
            role="status"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn("flex items-center gap-3 rounded-full px-5 py-4", dark ? "bg-cream/10 text-cream" : "bg-sage-100 text-forest")}
          >
            <Check className="size-5 shrink-0 text-gold-300" aria-hidden="true" />
            {success}
          </motion.p>
        ) : (
          <motion.form key="form" onSubmit={onSubmit} noValidate exit={{ opacity: 0, y: -6 }}>
            <label htmlFor={`${id}-email`} className="sr-only">Email address</label>
            <div
              className={cn(
                "flex items-center gap-2 rounded-full p-1.5 ring-1 transition-shadow focus-within:ring-2",
                dark ? "bg-cream/10 ring-cream/20 focus-within:ring-gold-300" : "bg-cream-50 ring-forest/15 focus-within:ring-sage-500",
              )}
            >
              <input
                id={`${id}-email`}
                type="email"
                inputMode="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={placeholder}
                aria-invalid={!!error}
                aria-describedby={error ? `${id}-err` : undefined}
                className={cn(
                  "min-w-0 flex-1 bg-transparent px-4 py-2.5 text-base outline-none focus-visible:outline-none",
                  dark ? "text-cream placeholder:text-sage-200/70" : "text-forest placeholder:text-forest-600/60",
                )}
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className={cn(
                  "group inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors disabled:opacity-60",
                  dark ? "bg-gold-300 text-forest hover:bg-gold-200" : "bg-forest text-cream hover:bg-forest-700",
                )}
              >
                <span className="hidden sm:inline">{status === "loading" ? "Sending…" : button}</span>
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                <span className="sr-only sm:hidden">{button}</span>
              </button>
            </div>
            {error && (
              <p id={`${id}-err`} role="alert" className={cn("mt-2 pl-4 text-sm", dark ? "text-terra-200" : "text-terra-700")}>
                {error}
              </p>
            )}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
