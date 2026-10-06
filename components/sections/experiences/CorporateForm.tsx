"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check, Loader2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { experiences } from "@/data/experiences";
import { isEmail, submitForm } from "@/lib/forms";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Reveal } from "@/components/animations/Reveal";
import { ChipGroup } from "@/components/ui/ChipGroup";
import { Container } from "@/components/ui/Container";
import { Field, TextArea } from "@/components/ui/Field";
import { SectionHeading } from "@/components/ui/SectionHeading";

const empty = { name: "", company: "", email: "", size: "", format: "", message: "" };

export function CorporateForm() {
  const { corporate } = experiences;
  const reduced = useReducedMotion();
  const [f, setF] = useState(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [submitError, setSubmitError] = useState("");
  const set = (k: keyof typeof empty, v: string) => {
    setF((d) => ({ ...d, [k]: v }));
    setErrors((e) => ({ ...e, [k]: "" }));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (f.name.trim().length < 2) errs.name = "Please tell us your name.";
    if (f.company.trim().length < 2) errs.company = "Please tell us your company.";
    if (!isEmail(f.email)) errs.email = "Please enter a valid work email.";
    if (!f.size) errs.size = "Please choose a team size.";
    setErrors(errs);
    if (Object.values(errs).some(Boolean)) return;
    setStatus("sending");
    setSubmitError("");
    try {
      await submitForm("corporate", f);
      setStatus("done");
    } catch (err) {
      setSubmitError((err as Error).message);
      setStatus("idle");
    }
  };

  return (
    <section id="corporate" aria-labelledby="corporate-title" className="scroll-mt-24 bg-sand-100 py-20 md:py-28">
      <Container className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading id="corporate-title" eyebrow={corporate.eyebrow} title={corporate.title} description={corporate.text} size="md" />
          <Reveal delay={0.2}>
            <ul className="mt-8 space-y-3">
              {corporate.points.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-sage-200 text-sage-700">
                    <Check className="size-3.5" aria-hidden="true" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Reveal className="lg:col-span-7">
          <div className="rounded-4xl bg-cream-50 p-6 shadow-soft ring-1 ring-forest/5 sm:p-8 md:p-10">
            <AnimatePresence mode="wait" initial={false}>
              {status === "done" ? (
                <motion.div key="done" role="status" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : 0.5 }} className="flex flex-col items-center gap-5 py-10 text-center">
                  <span className="grid size-16 place-items-center rounded-full bg-sage-500 text-cream">
                    <Check className="size-8" aria-hidden="true" />
                  </span>
                  <p className="max-w-md font-serif text-2xl">{corporate.success}</p>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={onSubmit} noValidate exit={{ opacity: 0 }} className="space-y-6">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field id="co-name" label="Your name" autoComplete="name" value={f.name} onChange={(v) => set("name", v)} error={errors.name} required />
                    <Field id="co-company" label="Company" autoComplete="organization" value={f.company} onChange={(v) => set("company", v)} error={errors.company} required />
                    <Field id="co-email" label="Work email" type="email" autoComplete="email" value={f.email} onChange={(v) => set("email", v)} error={errors.email} required className="sm:col-span-2" />
                  </div>
                  <ChipGroup legend="Team size" options={corporate.teamSizes} value={f.size} onChange={(v) => set("size", v as string)} error={errors.size} />
                  <ChipGroup legend="Preferred format" options={corporate.formats} value={f.format} onChange={(v) => set("format", v as string)} />
                  <TextArea id="co-message" label="What would you like to achieve?" value={f.message} onChange={(v) => set("message", v)} rows={4} />
                  {submitError && <p role="alert" className="rounded-2xl bg-terra-100 px-4 py-3 text-terra-700">{submitError}</p>}
                  <button type="submit" disabled={status === "sending"} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-forest px-8 font-medium text-cream transition-colors hover:bg-forest-700 disabled:opacity-70">
                    {status === "sending" && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
                    {corporate.submit}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
