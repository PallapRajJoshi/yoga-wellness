"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { useRef, useState } from "react";
import { yoga } from "@/data/yoga";
import { recommendClass } from "@/lib/classFinder";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn, EASE_CALM } from "@/lib/utils";

/** "Which class is right for me?" — three questions, one animated recommendation. */
export function ClassFinder() {
  const { finder, classes } = yoga;
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const reduced = useReducedMotion();
  const liveRef = useRef<HTMLDivElement>(null);
  const total = finder.questions.length;
  const done = step >= total;
  const result = done ? classes.items.find((c) => c.slug === recommendClass(answers)) : undefined;

  const choose = (qid: string, oid: string) => {
    setAnswers((a) => ({ ...a, [qid]: oid }));
    setStep((s) => s + 1);
    requestAnimationFrame(() => liveRef.current?.focus());
  };
  const reset = () => {
    setAnswers({});
    setStep(0);
  };

  const t = reduced ? { duration: 0 } : { duration: 0.5, ease: EASE_CALM };

  return (
    <section id="class-finder" aria-labelledby="finder-title" className="py-20 md:py-28">
      <Container size="md">
        <SectionHeading id="finder-title" align="center" eyebrow={finder.eyebrow} title={finder.title} />

        <div className="relative mt-12 overflow-hidden rounded-4xl bg-cream-50 p-6 shadow-soft ring-1 ring-forest/5 md:p-12">
          {/* Progress */}
          <div className="mb-8 flex items-center gap-4">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-sand-200" aria-hidden="true">
              <motion.div
                className="h-full origin-left rounded-full bg-sage-500"
                animate={{ scaleX: Math.min(step, total) / total }}
                transition={t}
              />
            </div>
            <span className="text-sm tabular-nums text-forest-600">
              {done ? "Your match" : `Question ${step + 1} of ${total}`}
            </span>
          </div>

          <div ref={liveRef} tabIndex={-1} aria-live="polite" className="outline-none">
            <AnimatePresence mode="wait" initial={false}>
              {!done ? (
                <motion.fieldset
                  key={finder.questions[step].id}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={t}
                >
                  <legend className="font-serif text-3xl font-medium text-forest md:text-4xl">{finder.questions[step].question}</legend>
                  <div className="mt-8 grid gap-3 sm:grid-cols-2">
                    {finder.questions[step].options.map((o) => {
                      const picked = answers[finder.questions[step].id] === o.id;
                      return (
                        <button
                          key={o.id}
                          type="button"
                          onClick={() => choose(finder.questions[step].id, o.id)}
                          className={cn(
                            "min-h-16 rounded-2xl border px-5 py-4 text-left text-lg transition-[background-color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-sage-400 hover:bg-sage-50",
                            picked ? "border-sage-500 bg-sage-50" : "border-sand-300 bg-cream",
                          )}
                        >
                          {o.label}
                        </button>
                      );
                    })}
                  </div>
                  {step > 0 && (
                    <button type="button" onClick={() => setStep((s) => s - 1)} className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-forest-600 hover:text-forest">
                      <ArrowLeft className="size-4" aria-hidden="true" /> Back
                    </button>
                  )}
                </motion.fieldset>
              ) : (
                result && (
                  <motion.div
                    key="result"
                    initial={{ opacity: 0, scale: 0.96, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={reduced ? { duration: 0 } : { duration: 0.7, ease: EASE_CALM }}
                    className="grid items-center gap-8 md:grid-cols-5"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden rounded-3xl md:col-span-2">
                      <motion.div
                        className="absolute inset-0"
                        initial={{ scale: 1.2, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={reduced ? { duration: 0 } : { duration: 1.1, delay: 0.15, ease: EASE_CALM }}
                      >
                        <Image src={result.image.src} alt={result.image.alt} fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover" />
                      </motion.div>
                    </div>
                    <div className="md:col-span-3">
                      <p className="eyebrow">{finder.resultTitle}</p>
                      <h3 className="mt-3 text-display-sm">{result.name}</h3>
                      <p className="mt-3 text-lg text-forest-600">{finder.reasons[result.slug]}</p>
                      <p className="mt-2 text-sm text-forest-600">{result.duration} · {result.level}</p>
                      <div className="mt-7 flex flex-wrap items-center gap-4">
                        <Button href={finder.resultCta.href} arrow>{finder.resultCta.label}</Button>
                        <button type="button" onClick={reset} className="inline-flex min-h-11 items-center gap-2 px-2 text-sm font-medium text-forest-600 hover:text-forest">
                          <RotateCcw className="size-4" aria-hidden="true" /> {finder.resetLabel}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )
              )}
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}
