"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowRight, Check, Info, RotateCcw, Sparkles } from "lucide-react";
import type { ActivityLevel, DietPreference, FitnessGoal, Recipe } from "@/types";
import {
  activityNotes,
  activityOptions,
  allergyOptions,
  dietOptions,
  dietStyleNotes,
  getNutritionProgram,
  goalOptions,
  nutritionPage,
} from "@/data/nutrition";
import { recipes } from "@/data/recipes";
import { getWellnessPlan } from "@/data/wellnessPlans";
import { cn, EASE } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { HealthNote } from "@/components/shared/HealthNote";
import { totalMinutes } from "./RecipeCard";

type Answers = {
  age: string;
  gender: string;
  height: string;
  weight: string;
  goal: FitnessGoal | "";
  diet: DietPreference | "";
  allergies: string[];
  otherAllergy: string;
  activity: ActivityLevel | "";
};

const empty: Answers = {
  age: "",
  gender: "",
  height: "",
  weight: "",
  goal: "",
  diet: "",
  allergies: [],
  otherAllergy: "",
  activity: "",
};

type Errors = Partial<Record<keyof Answers, string>>;

function validate(a: Answers): Errors {
  const e: Errors = {};
  const age = Number(a.age);
  const height = Number(a.height);
  const weight = Number(a.weight);
  if (!a.age || !Number.isFinite(age) || age < 16 || age > 100)
    e.age = "Please enter an age between 16 and 100.";
  if (!a.height || height < 120 || height > 230)
    e.height = "Please enter your height in centimetres (120 to 230).";
  if (!a.weight || weight < 30 || weight > 250)
    e.weight = "Please enter your weight in kilograms (30 to 250).";
  if (!a.goal) e.goal = "Please choose a goal.";
  if (!a.diet) e.diet = "Please choose a dietary preference.";
  if (!a.activity) e.activity = "Please choose your activity level.";
  return e;
}

const programForGoal = (goal: FitnessGoal, diet: DietPreference) => {
  if (goal === "balance" && diet !== "Non-vegetarian") return "plant-based-nutrition";
  const map: Record<FitnessGoal, string> = {
    lose: "weight-management",
    gain: "weight-gain",
    habits: "healthy-eating-habits",
    balance: "balanced-diet",
    performance: "sports-fitness-nutrition",
    wellbeing: "general-wellness-nutrition",
  };
  return map[goal];
};

const planForGoal: Record<FitnessGoal, string> = {
  lose: "weight-management-yoga",
  gain: "complete-body-wellness",
  habits: "healthy-lifestyle",
  balance: "healthy-lifestyle",
  performance: "flexibility-nutrition",
  wellbeing: "mindful-living",
};

const recipesForDiet = (diet: DietPreference): Recipe[] => {
  const ok = (r: Recipe) =>
    diet === "Non-vegetarian" ||
    r.diet === "Vegan" ||
    (diet === "Vegetarian" && r.diet === "Vegetarian");
  const pool = recipes.filter(ok);
  // One from each meal where possible, so the sample day feels varied.
  const pick = ["Breakfast", "Lunch", "Dinner"]
    .map((c) => pool.find((r) => r.category === c))
    .filter((r): r is Recipe => Boolean(r));
  return pick.length >= 3 ? pick : pool.slice(0, 3);
};

/**
 * Personalised plan finder. Runs entirely in the browser: nothing is stored or sent
 * unless the visitor chooses to send their answers to the team via the contact form.
 * It suggests one of our existing programs; it does not calculate calories or give
 * medical advice.
 */
export function DietPlanFinder() {
  const [answers, setAnswers] = useState<Answers>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [result, setResult] = useState<Answers | null>(null);
  const resultRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const set = <K extends keyof Answers>(key: K, value: Answers[K]) => {
    setAnswers((a) => ({ ...a, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const toggleAllergy = (name: string) =>
    set(
      "allergies",
      answers.allergies.includes(name)
        ? answers.allergies.filter((x) => x !== name)
        : [...answers.allergies, name],
    );

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate(answers);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus();
      return;
    }
    setResult(answers);
    requestAnimationFrame(() => {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      resultRef.current?.focus({ preventScroll: true });
    });
  };

  const reset = () => {
    setAnswers(empty);
    setErrors({});
    setResult(null);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:items-start">
      <form
        ref={formRef}
        onSubmit={onSubmit}
        noValidate
        aria-label="Personalised nutrition plan finder"
        className="scroll-mt-28 rounded-[var(--radius-card)] bg-white p-6 shadow-[0_24px_60px_-40px_rgb(46_46_46/0.45)] md:p-8"
      >
        <fieldset>
          <legend className="font-display text-2xl">About you</legend>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <Input
              id="pf-age"
              data-field="age"
              label="Age"
              type="number"
              inputMode="numeric"
              min={16}
              max={100}
              value={answers.age}
              onChange={(e) => set("age", e.target.value)}
              error={errors.age}
              autoComplete="off"
            />
            <Select
              id="pf-gender"
              label="Gender (optional)"
              value={answers.gender}
              onChange={(e) => set("gender", e.target.value)}
              options={[
                { value: "", label: "Prefer not to say" },
                { value: "Female", label: "Female" },
                { value: "Male", label: "Male" },
                { value: "Non-binary", label: "Non-binary" },
              ]}
            />
            <Input
              id="pf-height"
              data-field="height"
              label="Height (cm)"
              type="number"
              inputMode="numeric"
              value={answers.height}
              onChange={(e) => set("height", e.target.value)}
              error={errors.height}
              autoComplete="off"
            />
            <Input
              id="pf-weight"
              data-field="weight"
              label="Current weight (kg)"
              type="number"
              inputMode="decimal"
              value={answers.weight}
              onChange={(e) => set("weight", e.target.value)}
              error={errors.weight}
              autoComplete="off"
            />
          </div>
        </fieldset>

        <ChoiceGroup legend="Your main goal" error={errors.goal} field="goal">
          {goalOptions.map((g) => (
            <Chip
              key={g.value}
              type="radio"
              name="goal"
              field="goal"
              checked={answers.goal === g.value}
              onChange={() => set("goal", g.value)}
            >
              {g.label}
            </Chip>
          ))}
        </ChoiceGroup>

        <ChoiceGroup legend="Dietary preference" error={errors.diet} field="diet">
          {dietOptions.map((d) => (
            <Chip
              key={d}
              type="radio"
              name="diet"
              field="diet"
              checked={answers.diet === d}
              onChange={() => set("diet", d)}
            >
              {d}
            </Chip>
          ))}
        </ChoiceGroup>

        <ChoiceGroup legend="Food allergies or restrictions (optional)">
          {allergyOptions.map((a) => (
            <Chip
              key={a}
              type="checkbox"
              name="allergies"
              checked={answers.allergies.includes(a)}
              onChange={() => toggleAllergy(a)}
            >
              {a}
            </Chip>
          ))}
          <Input
            id="pf-other-allergy"
            label="Anything else we should avoid?"
            placeholder="For example: mushrooms, onion and garlic"
            value={answers.otherAllergy}
            onChange={(e) => set("otherAllergy", e.target.value)}
            wrapperClassName="mt-2 w-full"
            maxLength={120}
          />
        </ChoiceGroup>

        <fieldset
          className="mt-8"
          aria-describedby={errors.activity ? "pf-activity-error" : undefined}
        >
          <legend className="font-display text-2xl">Activity level</legend>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {activityOptions.map((o, i) => {
              const checked = answers.activity === o.value;
              return (
                <label
                  key={o.value}
                  className={cn(
                    "flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-colors duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-terracotta-deep",
                    checked
                      ? "border-sage-deep bg-sage-100"
                      : "border-charcoal/15 hover:border-sage-deep/60",
                  )}
                >
                  <input
                    type="radio"
                    name="activity"
                    value={o.value}
                    checked={checked}
                    onChange={() => set("activity", o.value)}
                    data-field={i === 0 ? "activity" : undefined}
                    className="sr-only"
                  />
                  <span
                    aria-hidden
                    className={cn(
                      "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border transition-colors",
                      checked ? "border-sage-deep bg-sage-deep text-white" : "border-charcoal/40",
                    )}
                  >
                    {checked && <Check className="size-3" />}
                  </span>
                  <span>
                    <span className="block font-medium">{o.label}</span>
                    <span className="block text-sm text-charcoal/75">{o.hint}</span>
                  </span>
                </label>
              );
            })}
          </div>
          {errors.activity && (
            <p
              id="pf-activity-error"
              role="alert"
              className="mt-2 text-sm font-medium text-terracotta-deep"
            >
              {errors.activity}
            </p>
          )}
        </fieldset>

        <p className="mt-8 flex items-start gap-3 text-sm text-charcoal/75">
          <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-sage-deep" />
          Your answers stay in your browser. Nothing is saved or sent unless you choose to share
          them with our team.
        </p>
        <Button type="submit" className="mt-5 w-full sm:w-auto">
          <Sparkles aria-hidden className="size-4" />
          See my recommendation
        </Button>
      </form>

      <div className="lg:sticky lg:top-28">
        <AnimatePresence mode="wait" initial={false}>
          {result ? (
            <Result key="result" answers={result} headingRef={resultRef} onReset={reset} />
          ) : (
            <motion.aside
              key="placeholder"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="rounded-[var(--radius-card)] bg-sage-100 p-6 md:p-8"
              aria-label="How the plan finder works"
            >
              <h3 className="text-2xl">How it works</h3>
              <ol className="mt-4 flex flex-col gap-4">
                {[
                  "Answer a few quick questions about you and your goals.",
                  "See the program, eating style and recipes that suit you.",
                  "Send your answers to a nutrition guide, who shapes the plan with you.",
                ].map((step, i) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white font-display text-lg text-sage-deep">
                      {i + 1}
                    </span>
                    <span className="pt-1 text-base">{step}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-6 text-sm text-charcoal/80">{nutritionPage.disclaimer}</p>
            </motion.aside>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function ChoiceGroup({
  legend,
  error,
  field,
  children,
}: {
  legend: string;
  error?: string;
  field?: string;
  children: ReactNode;
}) {
  const errorId = field ? `pf-${field}-error` : undefined;
  return (
    <fieldset className="mt-8" aria-describedby={error ? errorId : undefined}>
      <legend className="font-display text-2xl">{legend}</legend>
      <div className="mt-4 flex flex-wrap gap-2">{children}</div>
      {error && (
        <p id={errorId} role="alert" className="mt-2 text-sm font-medium text-terracotta-deep">
          {error}
        </p>
      )}
    </fieldset>
  );
}

function Chip({
  type,
  name,
  field,
  checked,
  onChange,
  children,
}: {
  type: "radio" | "checkbox";
  name: string;
  field?: string;
  checked: boolean;
  onChange: () => void;
  children: ReactNode;
}) {
  return (
    <label
      className={cn(
        "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-base transition-[background-color,border-color,color,transform] duration-300 active:scale-95 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-terracotta-deep",
        checked
          ? "border-charcoal bg-charcoal text-white"
          : "border-charcoal/20 bg-white hover:border-sage-deep hover:bg-sage-100",
      )}
    >
      <input
        type={type}
        name={name}
        checked={checked}
        onChange={onChange}
        data-field={field}
        className="sr-only"
      />
      {checked && <Check aria-hidden className="size-4" />}
      {children}
    </label>
  );
}

function Result({
  answers,
  headingRef,
  onReset,
}: {
  answers: Answers;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  onReset: () => void;
}) {
  const goal = answers.goal as FitnessGoal;
  const diet = answers.diet as DietPreference;
  const activity = answers.activity as ActivityLevel;
  const program = getNutritionProgram(programForGoal(goal, diet));
  const plan = getWellnessPlan(planForGoal[goal]);
  const picks = recipesForDiet(diet);
  const avoid = [...answers.allergies, answers.otherAllergy.trim()].filter(Boolean);
  const age = Number(answers.age);
  const extraCare = age < 18 || age >= 65 || avoid.length > 0;
  const goalLabel = goalOptions.find((g) => g.value === goal)?.label ?? "";
  const activityLabel = activityOptions.find((o) => o.value === activity)?.label ?? "";

  const message = [
    "Hello! I used the nutrition plan finder and would like help with a plan.",
    `Age: ${answers.age}${answers.gender ? `, ${answers.gender}` : ""}`,
    `Height: ${answers.height} cm, weight: ${answers.weight} kg`,
    `Goal: ${goalLabel}`,
    `Diet: ${diet}`,
    `Activity: ${activityLabel}`,
    `Avoid: ${avoid.length ? avoid.join(", ") : "nothing noted"}`,
    program ? `Suggested program: ${program.title}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <motion.section
      initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.5, ease: EASE }}
      aria-labelledby="pf-result-heading"
      className="overflow-hidden rounded-[var(--radius-card)] bg-white shadow-[0_24px_60px_-40px_rgb(46_46_46/0.45)]"
    >
      <div className="bg-sage-deep p-6 text-white md:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
          Your suggested starting point
        </p>
        <h3
          id="pf-result-heading"
          ref={headingRef}
          tabIndex={-1}
          className="mt-2 scroll-mt-28 text-3xl focus:outline-none"
        >
          {program?.title}
        </h3>
        <p className="mt-2 text-base text-white/90">{program?.summary}</p>
      </div>
      <div className="flex flex-col gap-5 p-6 md:p-8">
        <ResultRow title="Your eating style">{dietStyleNotes[diet]}</ResultRow>
        <ResultRow title="For your activity level">{activityNotes[activity]}</ResultRow>
        {avoid.length > 0 && (
          <ResultRow title="Foods to avoid">
            We will leave out {avoid.join(", ").toLowerCase()} from your meal ideas and recipes.
            Always check labels yourself too.
          </ResultRow>
        )}
        <div>
          <h4 className="font-sans text-sm font-semibold uppercase tracking-[0.15em] text-sage-deep">
            Recipes to try first
          </h4>
          <ul className="mt-2 flex flex-col divide-y divide-charcoal/10">
            {picks.map((r) => (
              <li key={r.slug}>
                <Link
                  href={`/nutrition/recipes/${r.slug}`}
                  className="group flex min-h-11 items-center justify-between gap-3 py-2 hover:text-sage-deep"
                >
                  <span>
                    <span className="text-sm text-charcoal/65">{r.category} · </span>
                    {r.title}
                  </span>
                  <span className="shrink-0 text-sm text-charcoal/65">{totalMinutes(r)} min</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        {plan && (
          <ResultRow title="Pair it with yoga">
            The{" "}
            <Link
              href={`/wellness-plans#${plan.slug}`}
              className="font-medium underline underline-offset-4"
            >
              {plan.title}
            </Link>{" "}
            combines this with live classes: {plan.duration.toLowerCase()},{" "}
            {plan.sessions.toLowerCase()}.
          </ResultRow>
        )}
        {extraCare && <HealthNote className="text-sm" />}
        <p className="rounded-2xl bg-sand-50 p-4 text-sm text-charcoal/85">
          {nutritionPage.disclaimer}
        </p>
        <div className="flex flex-wrap gap-3">
          <Button href={`/contact?topic=nutrition&message=${encodeURIComponent(message)}`}>
            Send my answers to a nutrition guide
            <ArrowRight aria-hidden className="size-4" />
          </Button>
          <Button type="button" variant="ghost" onClick={onReset}>
            <RotateCcw aria-hidden className="size-4" />
            Start again
          </Button>
        </div>
      </div>
    </motion.section>
  );
}

function ResultRow({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h4 className="font-sans text-sm font-semibold uppercase tracking-[0.15em] text-sage-deep">
        {title}
      </h4>
      <p className="mt-1 text-base">{children}</p>
    </div>
  );
}
