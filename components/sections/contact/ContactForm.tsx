"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check, Loader2 } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { contact } from "@/data/contact";
import { isEmail, submitForm } from "@/lib/forms";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Field, Select, TextArea } from "@/components/ui/Field";

/** General contact form. Pre-selects a topic from ?topic=… links across the site. */
export function ContactForm() {
  const { form } = contact;
  const params = useSearchParams();
  const initialTopic = form.topics.find((t) => t.id === params.get("topic"))?.label ?? "";
  const eventId = params.get("event") ?? "";
  const reduced = useReducedMotion();
  const [f, setF] = useState({ name: "", email: "", phone: "", topic: initialTopic, message: "" });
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
    if (!isEmail(f.email)) errs.email = "Please enter a valid email address.";
    if (f.message.trim().length < 5) errs.message = "Please add a short message.";
    setErrors(errs);
    if (Object.values(errs).some(Boolean)) return;
    setStatus("sending");
    setSubmitError("");
    try {
      await submitForm("contact", { ...f, event: eventId });
      setStatus("done");
    } catch (err) {
      setSubmitError((err as Error).message);
      setStatus("idle");
    }
  };

  return (
    <div className="rounded-4xl bg-cream-50 p-6 shadow-soft ring-1 ring-forest/5 sm:p-8 md:p-10">
      <h2 className="text-display-sm">{form.title}</h2>
      <AnimatePresence mode="wait" initial={false}>
        {status === "done" ? (
          <motion.div key="done" role="status" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : 0.5 }} className="mt-8 flex items-center gap-4 rounded-3xl bg-sage-100 p-6">
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-sage-500 text-cream">
              <Check className="size-6" aria-hidden="true" />
            </span>
            <p className="text-lg">{form.success}</p>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={onSubmit} noValidate exit={{ opacity: 0 }} className="mt-8 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="ct-name" label="Name" autoComplete="name" value={f.name} onChange={(v) => set("name", v)} error={errors.name} required />
              <Field id="ct-email" label="Email" type="email" autoComplete="email" value={f.email} onChange={(v) => set("email", v)} error={errors.email} required />
              <Field id="ct-phone" label="Phone (optional)" type="tel" autoComplete="tel" value={f.phone} onChange={(v) => set("phone", v)} />
              <Select id="ct-topic" label="Topic" value={f.topic} onChange={(v) => set("topic", v)} options={form.topics.map((t) => t.label)} />
            </div>
            <TextArea id="ct-message" label="Message" value={f.message} onChange={(v) => set("message", v)} error={errors.message} rows={5} required />
            {submitError && <p role="alert" className="rounded-2xl bg-terra-100 px-4 py-3 text-terra-700">{submitError}</p>}
            <button type="submit" disabled={status === "sending"} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-forest px-8 font-medium text-cream transition-colors hover:bg-forest-700 disabled:opacity-70">
              {status === "sending" && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
              {form.submit}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
