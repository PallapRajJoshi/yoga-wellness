"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { AlertCircle, Check, FileText, Loader2, Lock, Upload, X } from "lucide-react";
import type { AssessmentField, HealthProgram } from "@/types";
import { assessmentDisclaimer, privacyNote, uploadRules } from "@/data/healthPrograms";
import { whatsappLink } from "@/lib/whatsapp";
import { cn, EASE } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { FieldWrapper, Input, Textarea } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";

type Values = Record<string, string | string[]>;
type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success"; reference: string }
  | { kind: "error"; message: string; notConfigured: boolean };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+\d][\d\s()-]{6,19}$/;
const fmtSize = (b: number) =>
  b < 1024 * 1024 ? `${Math.round(b / 1024)} KB` : `${(b / 1024 / 1024).toFixed(1)} MB`;

/**
 * Config-driven health assessment form. Validates in the browser, then posts to
 * /api/assessment, which validates again (including real file contents) before storing.
 */
export function AssessmentForm({ program }: { program: HealthProgram }) {
  const fields = program.assessment.flatMap((s) => s.fields);
  const hasUpload = fields.some((f) => f.type === "file");
  const [values, setValues] = useState<Values>({});
  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  const id = (name: string) => `as-${program.slug}-${name}`;
  const str = (name: string) => (typeof values[name] === "string" ? (values[name] as string) : "");
  const list = (name: string) => (Array.isArray(values[name]) ? (values[name] as string[]) : []);
  const set = (name: string, value: string | string[]) => {
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: "" }));
  };

  const onFiles = (e: ChangeEvent<HTMLInputElement>) => {
    const picked = Array.from(e.target.files ?? []);
    e.target.value = "";
    const next = [...files, ...picked];
    const bad = picked.find(
      (f) => !uploadRules.accept.includes(f.type) && !/\.(pdf|jpe?g|png)$/i.test(f.name),
    );
    if (bad) return setFileError(`"${bad.name}" is not a PDF, JPG or PNG file.`);
    if (next.length > uploadRules.maxFiles)
      return setFileError(`Please upload up to ${uploadRules.maxFiles} files.`);
    const total = next.reduce((s, f) => s + f.size, 0);
    if (total > uploadRules.maxTotalBytes)
      return setFileError(
        `These files add up to ${fmtSize(total)}. Please keep them under 4 MB in total.`,
      );
    setFileError("");
    setFiles(next);
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!str("fullName").trim()) e.fullName = "Please enter your full name.";
    if (!EMAIL_RE.test(str("email").trim())) e.email = "Please enter a valid email address.";
    if (!PHONE_RE.test(str("phone").trim())) e.phone = "Please enter a valid contact number.";
    for (const f of fields) {
      if (f.type === "file") continue;
      if (f.type === "chips") {
        if (f.required && list(f.name).length === 0)
          e[f.name] = "Please choose at least one option.";
        continue;
      }
      const v = str(f.name).trim();
      if (f.required && !v) e[f.name] = `Please fill in ${f.label.toLowerCase()}.`;
      else if (f.type === "number" && v) {
        const n = Number(v);
        if (
          !Number.isFinite(n) ||
          (f.min !== undefined && n < f.min) ||
          (f.max !== undefined && n > f.max)
        )
          e[f.name] =
            `Please enter a value between ${f.min} and ${f.max}${f.unit ? ` ${f.unit}` : ""}.`;
      }
    }
    if (str("consent") !== "yes") e.consent = "Please confirm to continue.";
    return e;
  };

  const onSubmit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const found = validate();
    setErrors(found);
    const first = Object.keys(found).find((k) => found[k]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus();
      return;
    }
    if (fileError) return;

    const body = new FormData();
    body.set("program", program.slug);
    body.set("website", str("website"));
    for (const [k, v] of Object.entries(values)) {
      if (Array.isArray(v)) v.forEach((x) => body.append(k, x));
      else body.set(k, v);
    }
    files.forEach((f) => body.append("reports", f, f.name));

    setStatus({ kind: "submitting" });
    try {
      const res = await fetch("/api/assessment", { method: "POST", body });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        reference?: string;
        error?: string;
        reason?: string;
      };
      if (res.ok && data.ok) setStatus({ kind: "success", reference: data.reference ?? "" });
      else
        setStatus({
          kind: "error",
          message: data.error ?? "Something went wrong. Please try again.",
          notConfigured: data.reason === "not_configured",
        });
    } catch {
      setStatus({
        kind: "error",
        message: "We could not reach the server. Please check your connection and try again.",
        notConfigured: false,
      });
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  };

  if (status.kind === "success") {
    return (
      <motion.div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: EASE }}
        className="rounded-[var(--radius-card)] bg-sage-100 p-8 focus:outline-none md:p-10"
      >
        <span className="grid size-14 place-items-center rounded-full bg-sage-deep text-white">
          <Check aria-hidden className="size-7" />
        </span>
        <h3 className="mt-5 text-3xl">Thank you, your assessment is in</h3>
        <p className="mt-3 text-lg">
          Jayanti will review your details and contact you within two working days to arrange your
          consultation.
        </p>
        {status.reference && (
          <p className="mt-4 text-sm text-charcoal/80">
            Your reference: <span className="font-semibold">{status.reference}</span>
          </p>
        )}
      </motion.div>
    );
  }

  const renderField = (f: AssessmentField) => {
    const fid = id(f.name);
    const label = `${f.label}${f.unit ? ` (${f.unit})` : ""}${f.required ? "" : f.type === "file" ? "" : " (optional)"}`;
    switch (f.type) {
      case "number":
      case "text":
        return (
          <Input
            key={f.name}
            id={fid}
            data-field={f.name}
            label={label}
            type={f.type === "number" ? "number" : "text"}
            inputMode={f.type === "number" ? "decimal" : undefined}
            min={f.min}
            max={f.max}
            placeholder={f.placeholder}
            value={str(f.name)}
            onChange={(e) => set(f.name, e.target.value)}
            error={errors[f.name]}
            autoComplete="off"
          />
        );
      case "select":
        return (
          <Select
            key={f.name}
            id={fid}
            data-field={f.name}
            label={label}
            value={str(f.name)}
            onChange={(e) => set(f.name, e.target.value)}
            error={errors[f.name]}
            options={[
              { value: "", label: "Please choose" },
              ...(f.options ?? []).map((o) => ({ value: o, label: o })),
            ]}
          />
        );
      case "textarea":
        return (
          <Textarea
            key={f.name}
            id={fid}
            data-field={f.name}
            label={label}
            rows={3}
            placeholder={f.placeholder}
            value={str(f.name)}
            onChange={(e) => set(f.name, e.target.value)}
            error={errors[f.name]}
            maxLength={2000}
          />
        );
      case "chips": {
        const selected = list(f.name);
        return (
          <fieldset
            key={f.name}
            className="sm:col-span-2"
            aria-describedby={errors[f.name] ? `${fid}-error` : undefined}
          >
            <legend className="text-base font-medium">{label}</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {f.options?.map((o, i) => {
                const on = selected.includes(o);
                return (
                  <label
                    key={o}
                    className={cn(
                      "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-base transition-colors duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-terracotta-deep",
                      on
                        ? "border-charcoal bg-charcoal text-white"
                        : "border-charcoal/20 bg-white hover:border-sage-deep hover:bg-sage-100",
                    )}
                  >
                    <input
                      type="checkbox"
                      className="sr-only"
                      checked={on}
                      data-field={i === 0 ? f.name : undefined}
                      onChange={() =>
                        set(f.name, on ? selected.filter((x) => x !== o) : [...selected, o])
                      }
                    />
                    {on && <Check aria-hidden className="size-4" />}
                    {o}
                  </label>
                );
              })}
            </div>
            {errors[f.name] && (
              <p
                id={`${fid}-error`}
                role="alert"
                className="mt-2 text-sm font-medium text-terracotta-deep"
              >
                {errors[f.name]}
              </p>
            )}
          </fieldset>
        );
      }
      case "file":
        return (
          <div key={f.name} className="sm:col-span-2">
            <FieldWrapper id={fid} label={f.label} error={fileError}>
              <label
                className={cn(
                  "flex cursor-pointer flex-col items-center gap-2 rounded-2xl border-2 border-dashed border-charcoal/20 bg-sand-50 px-6 py-8 text-center transition-colors hover:border-sage-deep hover:bg-sage-100 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-terracotta-deep",
                )}
              >
                <Upload aria-hidden className="size-6 text-sage-deep" />
                <span className="font-medium">Choose files to upload</span>
                <span className="text-sm text-charcoal/75">{uploadRules.label}</span>
                <input
                  id={fid}
                  type="file"
                  multiple
                  accept={uploadRules.extensions}
                  onChange={onFiles}
                  className="sr-only"
                  aria-describedby={`${fid}-hint`}
                />
              </label>
            </FieldWrapper>
            <p id={`${fid}-hint`} className="mt-2 text-sm text-charcoal/75">
              {f.hint}
            </p>
            {files.length > 0 && (
              <ul className="mt-3 flex flex-col gap-2">
                {files.map((file, i) => (
                  <li
                    key={`${file.name}-${i}`}
                    className="flex items-center gap-3 rounded-xl bg-white px-4 py-2 text-sm"
                  >
                    <FileText aria-hidden className="size-4 shrink-0 text-sage-deep" />
                    <span className="min-w-0 flex-1 truncate">{file.name}</span>
                    <span className="text-charcoal/65">{fmtSize(file.size)}</span>
                    <button
                      type="button"
                      onClick={() => {
                        setFiles(files.filter((_, j) => j !== i));
                        setFileError("");
                      }}
                      className="grid size-9 place-items-center rounded-full hover:bg-sand-50"
                    >
                      <X aria-hidden className="size-4" />
                      <span className="sr-only">Remove {file.name}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
    }
  };

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      aria-label={`${program.title} assessment`}
      className="relative rounded-[var(--radius-card)] bg-white p-6 shadow-[0_24px_60px_-40px_rgb(46_46_46/0.45)] md:p-10"
    >
      <fieldset>
        <legend className="font-display text-2xl">Your contact details</legend>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <Input
            id={id("fullName")}
            data-field="fullName"
            label="Full name"
            autoComplete="name"
            value={str("fullName")}
            onChange={(e) => set("fullName", e.target.value)}
            error={errors.fullName}
          />
          <Input
            id={id("phone")}
            data-field="phone"
            label="Contact number"
            type="tel"
            autoComplete="tel"
            value={str("phone")}
            onChange={(e) => set("phone", e.target.value)}
            error={errors.phone}
          />
          <Input
            id={id("email")}
            data-field="email"
            label="Email"
            type="email"
            autoComplete="email"
            value={str("email")}
            onChange={(e) => set("email", e.target.value)}
            error={errors.email}
            wrapperClassName="sm:col-span-2"
          />
        </div>
      </fieldset>

      {program.assessment.map((section) => (
        <fieldset key={section.title} className="mt-10">
          <legend className="font-display text-2xl">{section.title}</legend>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">{section.fields.map(renderField)}</div>
        </fieldset>
      ))}

      {/* Honeypot for bots. Hidden from people and assistive technology. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 overflow-hidden">
        <label>
          Website
          <input
            tabIndex={-1}
            autoComplete="off"
            value={str("website")}
            onChange={(e) => set("website", e.target.value)}
          />
        </label>
      </div>

      <div className="mt-10 flex flex-col gap-4 rounded-2xl bg-sand-50 p-5 text-sm text-charcoal/85">
        <p className="flex items-start gap-3">
          <Lock aria-hidden className="mt-0.5 size-4 shrink-0 text-sage-deep" />
          {privacyNote}
        </p>
        <p className="flex items-start gap-3">
          <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0 text-sage-deep" />
          {assessmentDisclaimer}
        </p>
      </div>

      <label className="mt-6 flex cursor-pointer items-start gap-3 text-base">
        <input
          type="checkbox"
          data-field="consent"
          checked={str("consent") === "yes"}
          onChange={(e) => set("consent", e.target.checked ? "yes" : "")}
          aria-describedby={errors.consent ? `${id("consent")}-error` : undefined}
          className="mt-1 size-5 shrink-0 accent-sage-deep"
        />
        <span>
          I agree that Jayanti and authorised team members may use this information to prepare my
          consultation. I understand this is not a medical diagnosis.
        </span>
      </label>
      {errors.consent && (
        <p
          id={`${id("consent")}-error`}
          role="alert"
          className="mt-2 text-sm font-medium text-terracotta-deep"
        >
          {errors.consent}
        </p>
      )}

      <AnimatePresence>
        {status.kind === "error" && (
          <motion.div
            ref={statusRef}
            tabIndex={-1}
            role="alert"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-6 rounded-2xl border border-terracotta/50 bg-white p-5 focus:outline-none"
          >
            <p className="flex items-start gap-3 font-medium text-terracotta-deep">
              <AlertCircle aria-hidden className="mt-0.5 size-5 shrink-0" />
              {status.message}
            </p>
            {status.notConfigured && (
              <div className="mt-4 flex flex-wrap gap-3">
                <Button href={`/consultation?service=${program.slug}`}>
                  Book free consultation
                </Button>
                <Button
                  href={whatsappLink(
                    `Namaste Jayanti, I am interested in the ${program.title} program and would like to book a consultation.`,
                  )}
                  variant="whatsapp"
                >
                  Ask on WhatsApp
                </Button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={status.kind === "submitting"}>
          {status.kind === "submitting" ? (
            <>
              <Loader2 aria-hidden className="size-4 animate-spin motion-reduce:animate-none" />
              Sending securely…
            </>
          ) : (
            <>
              <Lock aria-hidden className="size-4" />
              Submit assessment
            </>
          )}
        </Button>
        <Link
          href="/consultation"
          className="text-base font-medium text-sage-deep underline underline-offset-4"
        >
          Prefer to talk first? Book a free consultation
        </Link>
      </div>
      {hasUpload && (
        <p className="mt-4 text-sm text-charcoal/70">
          Uploads are optional. Only share what you are comfortable sharing.
        </p>
      )}
      <p className="sr-only" aria-live="polite">
        {status.kind === "submitting" ? "Sending your assessment" : ""}
      </p>
    </form>
  );
}
