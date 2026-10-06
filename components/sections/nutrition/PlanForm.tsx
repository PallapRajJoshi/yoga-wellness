"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, Loader2 } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { nutrition } from "@/data/nutrition";
import { isEmail, isPhone, submitForm } from "@/lib/forms";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { BreathingCircle } from "@/components/animations/BreathingCircle";
import { Button } from "@/components/ui/Button";
import { ChipGroup } from "@/components/ui/ChipGroup";
import { Field } from "@/components/ui/Field";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn, EASE_CALM } from "@/lib/utils";

type FormState = {
  goal: string;
  activity: string;
  schedule: string;
  sleep: string;
  diet: string;
  cuisines: string[];
  notes: string;
  name: string;
  email: string;
  phone: string;
  consent: boolean;
};

const initial: FormState = {
  goal: "", activity: "", schedule: "", sleep: "", diet: "", cuisines: [], notes: "",
  name: "", email: "", phone: "", consent: false,
};

type Errors = Partial<Record<keyof FormState, string>>;

function validate(step: number, f: FormState): Errors {
  const e: Errors = {};
  if (step === 0 && !f.goal) e.goal = "Please choose the goal that fits you best.";
  if (step === 1) {
    if (!f.activity) e.activity = "Please choose your activity level.";
    if (!f.schedule) e.schedule = "Please choose what your days look like.";
    if (!f.sleep) e.sleep = "Please choose your usual sleep.";
  }
  if (step === 2 && !f.diet) e.diet = "Please choose how you eat.";
  if (step === 3) {
    if (f.name.trim().length < 2) e.name = "Please tell us your name.";
    if (!isEmail(f.email)) e.email = "Please enter a valid email address.";
    if (f.phone && !isPhone(f.phone)) e.phone = "Please enter a valid phone number, or leave it blank.";
    if (!f.consent) e.consent = "Please agree so we can contact you about your plan.";
  }
  return e;
}

/** Multi-step "Get Your Plan" form: goal → lifestyle → preferences → contact. */
export function PlanForm() {
  const { form, disclaimer } = nutrition;
  const steps = form.steps;
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [data, setData] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [submitError, setSubmitError] = useState("");
  const reduced = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) => {
    setData((d) => ({ ...d, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const focusPanel = () => requestAnimationFrame(() => panelRef.current?.querySelector<HTMLElement>("[data-step-heading]")?.focus());

  const go = (to: number) => {
    setDir(to > step ? 1 : -1);
    setStep(to);
    focusPanel();
  };

  const next = () => {
    const e = validate(step, data);
    setErrors(e);
    if (Object.keys(e).length) return;
    go(step + 1);
  };

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (step < steps.length - 1) return next();
    const e = validate(step, data);
    setErrors(e);
    if (Object.keys(e).length) return;
    setStatus("sending");
    setSubmitError("");
    try {
      await submitForm("wellness-plan", data);
      setStatus("done");
      focusPanel();
    } catch (err) {
      setSubmitError((err as Error).message);
      setStatus("idle");
    }
  };

  const s = steps[step];
  const t = reduced ? { duration: 0 } : { duration: 0.5, ease: EASE_CALM };
  const progress = status === "done" ? 1 : (step + 1) / steps.length;

  return (
    <section id="get-your-plan" aria-labelledby="plan-title" className="relative scroll-mt-24 overflow-hidden py-20 md:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-20 w-[36rem] opacity-70">
        <BreathingCircle tone="sage" speed="slow" />
      </div>
      <Container className="relative grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading id="plan-title" eyebrow={form.eyebrow} title={form.title} description={form.text} size="md" />
          {/* Step list (desktop) */}
          <ol className="mt-10 hidden space-y-3 lg:block" aria-label="Form steps">
            {steps.map((st, i) => {
              const state = status === "done" || i < step ? "done" : i === step ? "current" : "todo";
              return (
                <li key={st.id} className="flex items-center gap-4" aria-current={state === "current" ? "step" : undefined}>
                  <span
                    className={cn(
                      "grid size-9 place-items-center rounded-full text-sm font-semibold transition-colors duration-500",
                      state === "done" && "bg-sage-500 text-cream",
                      state === "current" && "bg-forest text-cream",
                      state === "todo" && "bg-sand-200 text-forest-600",
                    )}
                  >
                    {state === "done" ? <Check className="size-4" aria-hidden="true" /> : i + 1}
                  </span>
                  <span className={cn("font-medium", state === "todo" ? "text-forest-600" : "text-forest")}>{st.title}</span>
                </li>
              );
            })}
          </ol>
          <p className="mt-10 text-sm text-forest-600">{disclaimer}</p>
        </div>

        <div className="lg:col-span-8">
          <div className="rounded-4xl bg-cream-50 p-6 shadow-lift ring-1 ring-forest/5 sm:p-8 md:p-12">
            {/* Progress bar */}
            <div className="flex items-center justify-between text-sm text-forest-600">
              <span>{status === "done" ? "Complete" : `Step ${step + 1} of ${steps.length} · ${s.title}`}</span>
              <span className="tabular-nums">{Math.round(progress * 100)}%</span>
            </div>
            <div
              className="mt-3 h-2 overflow-hidden rounded-full bg-sand-200"
              role="progressbar"
              aria-label="Form progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress * 100)}
            >
              <motion.div className="h-full origin-left rounded-full bg-gradient-to-r from-sage-500 to-gold-400" animate={{ scaleX: progress }} initial={false} transition={t} />
            </div>

            <div ref={panelRef} className="relative mt-10 min-h-[22rem]">
              <AnimatePresence mode="wait" custom={dir} initial={false}>
                {status === "done" ? (
                  <motion.div
                    key="done"
                    role="status"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={reduced ? { duration: 0 } : { duration: 0.7, ease: EASE_CALM }}
                    className="flex flex-col items-center py-8 text-center"
                  >
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 200, damping: 14, delay: 0.2 }}
                      className="grid size-20 place-items-center rounded-full bg-sage-500 text-cream"
                    >
                      <Check className="size-9" aria-hidden="true" />
                    </motion.span>
                    <h3 data-step-heading tabIndex={-1} className="mt-8 text-display-sm outline-none">{form.success.title}</h3>
                    <p className="mt-4 max-w-md text-lg text-forest-600">{form.success.text}</p>
                    <div className="mt-8">
                      <Button href={form.success.cta.href} variant="secondary" arrow>{form.success.cta.label}</Button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key={s.id}
                    noValidate
                    onSubmit={onSubmit}
                    custom={dir}
                    variants={{
                      enter: (d: number) => ({ opacity: 0, x: reduced ? 0 : d * 48 }),
                      center: { opacity: 1, x: 0 },
                      exit: (d: number) => ({ opacity: 0, x: reduced ? 0 : d * -48 }),
                    }}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={t}
                  >
                    <h3 data-step-heading tabIndex={-1} className="text-display-sm outline-none">{s.question}</h3>

                    <div className="mt-8 space-y-8">
                      {s.type === "choice" && (
                        <ChipGroup
                          legend="Choose one"
                          legendClassName="sr-only"
                          options={s.options!}
                          value={data.goal}
                          onChange={(v) => set("goal", v as string)}
                          error={errors.goal}
                          size="lg"
                        />
                      )}

                      {s.type === "lifestyle" && (
                        <>
                          <ChipGroup legend="Activity level" options={s.activity!} value={data.activity} onChange={(v) => set("activity", v as string)} error={errors.activity} />
                          <ChipGroup legend="Your typical days" options={s.schedule!} value={data.schedule} onChange={(v) => set("schedule", v as string)} error={errors.schedule} />
                          <ChipGroup legend="Usual sleep" options={s.sleep!} value={data.sleep} onChange={(v) => set("sleep", v as string)} error={errors.sleep} />
                        </>
                      )}

                      {s.type === "preferences" && (
                        <>
                          <ChipGroup legend="How do you eat?" options={s.diet!} value={data.diet} onChange={(v) => set("diet", v as string)} error={errors.diet} />
                          <ChipGroup legend="Cuisines you enjoy (choose any)" multiple options={s.cuisines!} value={data.cuisines} onChange={(v) => set("cuisines", v as string[])} />
                          <div>
                            <label htmlFor="plan-notes" className="label">{s.notesLabel}</label>
                            <textarea id="plan-notes" rows={3} className="field resize-none" value={data.notes} onChange={(e) => set("notes", e.target.value)} />
                          </div>
                        </>
                      )}

                      {s.type === "contact" && (
                        <div className="grid gap-5 sm:grid-cols-2">
                          <Field id="plan-name" label="Full name" autoComplete="name" value={data.name} onChange={(v) => set("name", v)} error={errors.name} />
                          <Field id="plan-email" label="Email" type="email" autoComplete="email" value={data.email} onChange={(v) => set("email", v)} error={errors.email} />
                          <Field id="plan-phone" label="Phone / WhatsApp (optional)" type="tel" autoComplete="tel" value={data.phone} onChange={(v) => set("phone", v)} error={errors.phone} className="sm:col-span-2" />
                          <div className="sm:col-span-2">
                            <label className="flex cursor-pointer items-start gap-3 text-[0.95rem] text-forest-600">
                              <input
                                type="checkbox"
                                checked={data.consent}
                                onChange={(e) => set("consent", e.target.checked)}
                                aria-invalid={!!errors.consent}
                                aria-describedby={errors.consent ? "plan-consent-err" : undefined}
                                className="mt-1 size-5 shrink-0 rounded accent-forest"
                              />
                              {form.consent}
                            </label>
                            {errors.consent && <p id="plan-consent-err" className="field-error">{errors.consent}</p>}
                          </div>
                        </div>
                      )}
                    </div>

                    {submitError && (
                      <p role="alert" className="mt-6 rounded-2xl bg-terra-100 px-4 py-3 text-terra-700">{submitError}</p>
                    )}

                    <div className="mt-10 flex items-center justify-between gap-4">
                      {step > 0 ? (
                        <button type="button" onClick={() => go(step - 1)} className="inline-flex min-h-12 items-center gap-2 rounded-full px-4 font-medium text-forest-600 transition-colors hover:bg-sand-100 hover:text-forest">
                          <ArrowLeft className="size-4" aria-hidden="true" /> Back
                        </button>
                      ) : (
                        <span />
                      )}
                      <button
                        type="submit"
                        disabled={status === "sending"}
                        className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-forest px-7 font-medium text-cream transition-colors hover:bg-forest-700 disabled:opacity-70"
                      >
                        {status === "sending" ? (
                          <>
                            <Loader2 className="size-4 animate-spin" aria-hidden="true" /> Sending…
                          </>
                        ) : step === steps.length - 1 ? (
                          <>Send my details <Check className="size-4" aria-hidden="true" /></>
                        ) : (
                          <>Continue <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" /></>
                        )}
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
