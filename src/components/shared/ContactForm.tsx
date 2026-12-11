"use client";

import { useState, type FormEvent } from "react";
import { Check } from "lucide-react";
import { contactPage } from "@/data/pages";
import { Input, Textarea } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";

type Fields = { name: string; email: string; topic: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Validated contact form with a success state. Hook up your email service in onSubmit. */
export function ContactForm({
  initialTopic = "",
  initialMessage = "",
}: {
  initialTopic?: string;
  initialMessage?: string;
}) {
  const [fields, setFields] = useState<Fields>({
    name: "",
    email: "",
    topic: initialTopic,
    message: initialMessage,
  });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const set = (key: keyof Fields) => (value: string) => setFields((f) => ({ ...f, [key]: value }));

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next: Errors = {};
    if (!fields.name.trim()) next.name = "Please tell us your name.";
    if (!EMAIL_RE.test(fields.email.trim())) next.email = "Please enter a valid email address.";
    if (!fields.topic) next.topic = "Please choose a topic.";
    if (fields.message.trim().length < 10)
      next.message = "Please write a little more, at least 10 characters.";
    setErrors(next);
    const firstError = Object.keys(next)[0];
    if (firstError) {
      document.getElementById(`contact-${firstError}`)?.focus();
      return;
    }
    setSent(true);
  };

  if (sent) {
    return (
      <div
        role="status"
        className="flex items-start gap-4 rounded-[var(--radius-card)] bg-sage-100 p-8"
      >
        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-sage-deep text-white">
          <Check aria-hidden className="size-6" />
        </span>
        <div>
          <p className="font-display text-3xl">Message sent</p>
          <p className="mt-2">{contactPage.success}</p>
        </div>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="grid gap-5 rounded-[var(--radius-card)] bg-white p-6 md:grid-cols-2 md:p-8"
    >
      <Input
        id="contact-name"
        label="Your name"
        autoComplete="name"
        value={fields.name}
        onChange={(e) => set("name")(e.target.value)}
        error={errors.name}
      />
      <Input
        id="contact-email"
        label="Email address"
        type="email"
        autoComplete="email"
        value={fields.email}
        onChange={(e) => set("email")(e.target.value)}
        error={errors.email}
      />
      <Select
        id="contact-topic"
        label="What is it about?"
        value={fields.topic}
        onChange={(e) => set("topic")(e.target.value)}
        error={errors.topic}
        wrapperClassName="md:col-span-2"
        options={[
          { value: "", label: "Choose a topic" },
          ...contactPage.topics.map((t) => ({ value: t, label: t })),
        ]}
      />
      <div className="md:col-span-2">
        <Textarea
          id="contact-message"
          label="Your message"
          value={fields.message}
          onChange={(e) => set("message")(e.target.value)}
          error={errors.message}
        />
      </div>
      <div className="md:col-span-2">
        <Button type="submit" className="w-full sm:w-auto">
          Send message
        </Button>
      </div>
    </form>
  );
}
