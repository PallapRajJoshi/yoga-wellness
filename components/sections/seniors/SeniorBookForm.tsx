"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check, Loader2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { seniors } from "@/data/seniors";
import { isPhone, submitForm } from "@/lib/forms";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ChipGroup } from "@/components/ui/ChipGroup";
import { Container } from "@/components/ui/Container";
import { Field } from "@/components/ui/Field";

/** Large, simple booking form: name, phone, who it's for, best time to call. */
export function SeniorBookForm() {
  const { book } = seniors;
  const reduced = useReducedMotion();
  const [f, setF] = useState({ name: "", phone: "", who: "", time: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [submitError, setSubmitError] = useState("");

  const set = (k: keyof typeof f, v: string) => {
    setF((d) => ({ ...d, [k]: v }));
    setErrors((e) => ({ ...e, [k]: "" }));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (f.name.trim().length < 2) errs.name = "Please tell us your name.";
    if (!isPhone(f.phone)) errs.phone = "Please enter a phone number we can call.";
    if (!f.who) errs.who = "Please choose who the session is for.";
    setErrors(errs);
    if (Object.values(errs).some(Boolean)) return;
    setStatus("sending");
    setSubmitError("");
    try {
      await submitForm("senior-intro", f);
      setStatus("done");
    } catch (err) {
      setSubmitError((err as Error).message);
      setStatus("idle");
    }
  };

  return (
    <section id="book" aria-labelledby="book-title" className="scroll-mt-24 py-20 md:py-28">
      <Container size="md">
        <div className="rounded-5xl bg-forest p-6 text-cream sm:p-10 md:p-14">
          <span className="eyebrow text-[0.8rem] text-sage-200 before:bg-gold-300">{book.eyebrow}</span>
          <h2 id="book-title" className="mt-5 text-display-md text-cream">
            {book.title.split("*").map((part, i) => (i % 2 ? <em key={i} className="text-gold-300">{part}</em> : part))}
          </h2>
          <p className="mt-5 text-xl text-sage-100">{book.text}</p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-lg text-sage-100">
            {book.reassurance.map((r) => (
              <li key={r} className="inline-flex items-center gap-2">
                <Check className="size-5 text-gold-300" aria-hidden="true" />
                {r}
              </li>
            ))}
          </ul>

          <div className="mt-10 rounded-4xl bg-cream p-6 text-forest sm:p-8 md:p-10">
            <AnimatePresence mode="wait" initial={false}>
              {status === "done" ? (
                <motion.div
                  key="done"
                  role="status"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: reduced ? 0 : 1 }}
                  className="flex flex-col items-center gap-5 py-6 text-center"
                >
                  <span className="grid size-16 place-items-center rounded-full bg-sage-500 text-cream">
                    <Check className="size-8" aria-hidden="true" />
                  </span>
                  <p className="font-serif text-3xl">{book.success}</p>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={onSubmit} noValidate exit={{ opacity: 0 }} className="space-y-7 text-lg [&_.field]:min-h-14 [&_.field]:text-lg [&_.label]:text-lg">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <Field id="sr-name" label="Your name" autoComplete="name" value={f.name} onChange={(v) => set("name", v)} error={errors.name} required />
                    <Field id="sr-phone" label="Phone number" type="tel" inputMode="tel" autoComplete="tel" value={f.phone} onChange={(v) => set("phone", v)} error={errors.phone} required />
                  </div>
                  <ChipGroup legend="Who is the session for?" options={book.whoOptions} value={f.who} onChange={(v) => set("who", v as string)} error={errors.who} size="lg" legendClassName="text-lg" />
                  <ChipGroup legend="Best time to call (optional)" options={book.timeOptions} value={f.time} onChange={(v) => set("time", v as string)} size="lg" legendClassName="text-lg" />
                  {submitError && <p role="alert" className="rounded-2xl bg-terra-100 px-4 py-3 text-terra-700">{submitError}</p>}
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="inline-flex min-h-16 w-full items-center justify-center gap-3 rounded-full bg-forest px-8 text-xl font-medium text-cream transition-colors hover:bg-forest-700 disabled:opacity-70"
                  >
                    {status === "sending" && <Loader2 className="size-5 animate-spin" aria-hidden="true" />}
                    {book.submit}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}
