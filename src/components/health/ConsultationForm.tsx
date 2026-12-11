"use client";

import { motion } from "motion/react";
import { useRef, useState, type FormEvent } from "react";
import { Check, Info, MessageCircle } from "lucide-react";
import { healthPrograms } from "@/data/healthPrograms";
import { serviceCategories } from "@/data/services";
import { whatsappLink } from "@/lib/whatsapp";
import { EASE } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+\d][\d\s()-]{6,19}$/;

const goals = [
  "Lose weight",
  "Gain weight or strength",
  "Eat healthier",
  "Reduce stress and sleep better",
  "Improve flexibility and mobility",
  "Support a health condition",
  "Healthy ageing",
  "Something else",
];

/** Options are built from the real service categories and health programs. */
const serviceOptions = [
  ...serviceCategories.map((c) => ({ value: c.id, label: c.title })),
  ...healthPrograms.map((p) => ({ value: p.slug, label: p.title })),
  { value: "programs", label: "1, 2, 4 or 6-month program" },
];

type Fields = {
  name: string;
  age: string;
  phone: string;
  email: string;
  goal: string;
  service: string;
  date: string;
  message: string;
};

const todayISO = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};

/**
 * Free consultation booking. There is no backend, so a valid form opens WhatsApp with
 * the details prefilled. Health details are deliberately not requested here.
 */
export function ConsultationForm({ initialService = "" }: { initialService?: string }) {
  const valid = serviceOptions.some((o) => o.value === initialService);
  const [f, setF] = useState<Fields>({
    name: "",
    age: "",
    phone: "",
    email: "",
    goal: "",
    service: valid ? initialService : "",
    date: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [link, setLink] = useState<string | null>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  const set = (k: keyof Fields) => (v: string) => {
    setF((x) => ({ ...x, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!f.name.trim()) next.name = "Please enter your full name.";
    const age = Number(f.age);
    if (!f.age || age < 12 || age > 100) next.age = "Please enter an age between 12 and 100.";
    if (!PHONE_RE.test(f.phone.trim())) next.phone = "Please enter a valid contact number.";
    if (!EMAIL_RE.test(f.email.trim())) next.email = "Please enter a valid email address.";
    if (!f.goal) next.goal = "Please choose your main goal.";
    if (!f.service) next.service = "Please choose a service.";
    if (f.date && f.date < todayISO()) next.date = "Please choose today or a future date.";
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      document.getElementById(`cf-${first}`)?.focus();
      return;
    }
    const serviceLabel = serviceOptions.find((o) => o.value === f.service)?.label ?? f.service;
    const message = [
      "Namaste Jayanti, I would like to book a free wellness consultation.",
      `Name: ${f.name.trim()}`,
      `Age: ${f.age}`,
      `Phone: ${f.phone.trim()}`,
      `Email: ${f.email.trim()}`,
      `Main goal: ${f.goal}`,
      `Interested in: ${serviceLabel}`,
      f.date ? `Preferred date: ${f.date}` : "",
      f.message.trim() ? `Message: ${f.message.trim().slice(0, 600)}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    const url = whatsappLink(message);
    setLink(url);
    window.open(url, "_blank", "noopener,noreferrer");
    requestAnimationFrame(() => doneRef.current?.focus());
  };

  if (link) {
    return (
      <motion.div
        ref={doneRef}
        tabIndex={-1}
        role="status"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE }}
        className="rounded-[var(--radius-card)] bg-white p-8 focus:outline-none md:p-10"
      >
        <span className="grid size-14 place-items-center rounded-full bg-sage-deep text-white">
          <Check aria-hidden className="size-7" />
        </span>
        <h3 className="mt-5 text-3xl">Almost done: send it on WhatsApp</h3>
        <p className="mt-3 text-lg">
          We opened WhatsApp with your details filled in. Press send there and Jayanti will reply to
          arrange a time.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button href={link} variant="whatsapp">
            Open WhatsApp again
          </Button>
          <Button type="button" variant="ghost" onClick={() => setLink(null)}>
            Edit my details
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      aria-label="Free wellness consultation"
      className="rounded-[var(--radius-card)] bg-white p-6 shadow-[0_24px_60px_-40px_rgb(46_46_46/0.45)] md:p-10"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          id="cf-name"
          label="Full name"
          autoComplete="name"
          value={f.name}
          onChange={(e) => set("name")(e.target.value)}
          error={errors.name}
        />
        <Input
          id="cf-age"
          label="Age"
          type="number"
          inputMode="numeric"
          min={12}
          max={100}
          value={f.age}
          onChange={(e) => set("age")(e.target.value)}
          error={errors.age}
        />
        <Input
          id="cf-phone"
          label="Contact number"
          type="tel"
          autoComplete="tel"
          value={f.phone}
          onChange={(e) => set("phone")(e.target.value)}
          error={errors.phone}
        />
        <Input
          id="cf-email"
          label="Email"
          type="email"
          autoComplete="email"
          value={f.email}
          onChange={(e) => set("email")(e.target.value)}
          error={errors.email}
        />
        <Select
          id="cf-goal"
          label="Primary wellness goal"
          value={f.goal}
          onChange={(e) => set("goal")(e.target.value)}
          error={errors.goal}
          options={[
            { value: "", label: "Please choose" },
            ...goals.map((g) => ({ value: g, label: g })),
          ]}
        />
        <Select
          id="cf-service"
          label="Interested service"
          value={f.service}
          onChange={(e) => set("service")(e.target.value)}
          error={errors.service}
          options={[{ value: "", label: "Please choose" }, ...serviceOptions]}
        />
        <Input
          id="cf-date"
          label="Preferred consultation date (optional)"
          type="date"
          min={todayISO()}
          suppressHydrationWarning
          value={f.date}
          onChange={(e) => set("date")(e.target.value)}
          error={errors.date}
          wrapperClassName="sm:col-span-2"
        />
        <div className="sm:col-span-2">
          <Textarea
            id="cf-message"
            label="Additional message (optional)"
            rows={4}
            maxLength={600}
            placeholder="Anything you would like Jayanti to know before your call"
            value={f.message}
            onChange={(e) => set("message")(e.target.value)}
          />
        </div>
      </div>
      <p className="mt-6 flex items-start gap-3 text-sm text-charcoal/75">
        <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-sage-deep" />
        Your details open in WhatsApp so you can review them before sending. Please do not share
        medical reports here; we will collect those securely if needed.
      </p>
      <Button type="submit" variant="whatsapp" className="mt-6 w-full sm:w-auto">
        <MessageCircle aria-hidden className="size-4" />
        Book via WhatsApp
      </Button>
    </form>
  );
}
