"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { credentials, credentialsCopy, type Credential } from "@/data/credentials";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

const certifications = credentials.filter((c) => c.kind === "certification").length;
const recognitions = credentials.filter((c) => c.kind === "recognition").length;

/** At-a-glance numbers. Each one is read straight from the certificates. */
const facts = [
  { value: "2016", label: "First yoga teacher training" },
  { value: "300 hours", label: "Yoga teacher training diploma" },
  { value: String(certifications), label: "Certifications" },
  { value: String(recognitions), label: "Recognitions" },
];

const rows = ["recent", "early"] as const;

/**
 * Certificates as framed cards, with a full-size viewer. Tap a card to open it, then use the
 * arrows (or the left and right keys) to move between certificates. Esc closes the viewer.
 */
export function CertificateShowcase({
  tone = "sand-50",
  id = "credentials",
}: {
  tone?: "sand" | "white" | "sage" | "sand-50";
  id?: string;
}) {
  const [active, setActive] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Open and close the native <dialog>. It handles focus trapping and Esc for us.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (active !== null && !dialog.open) dialog.showModal();
    if (active === null && dialog.open) dialog.close();
  }, [active]);

  // Keep the page from scrolling behind the viewer.
  useEffect(() => {
    if (active === null) return;
    const html = document.documentElement;
    const previous = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = previous;
    };
  }, [active]);

  const step = useCallback((delta: number) => {
    setActive((i) => (i === null ? i : (i + delta + credentials.length) % credentials.length));
  }, []);

  const current = active === null ? null : credentials[active];

  return (
    <Section id={id} tone={tone} labelledBy={`${id}-heading`} className="scroll-mt-20">
      <SectionHeading
        id={`${id}-heading`}
        eyebrow={credentialsCopy.eyebrow}
        title={credentialsCopy.title}
        text={credentialsCopy.text}
        className="mb-8 md:mb-10"
      />

      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {facts.map((f) => (
          <div
            key={f.label}
            className="flex flex-col rounded-2xl bg-white px-5 py-4 ring-1 ring-sage-deep/10"
          >
            <dd className="order-1 font-display text-3xl text-sage-deep md:text-4xl">{f.value}</dd>
            <dt className="order-2 mt-1 text-sm text-charcoal/80">{f.label}</dt>
          </div>
        ))}
      </dl>

      {rows.map((era) => (
        <div key={era} className="mt-14">
          <div className="mb-7 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h3 className="text-3xl md:text-4xl">{credentialsCopy.rows[era].title}</h3>
            <p className="text-base text-charcoal/75">{credentialsCopy.rows[era].text}</p>
          </div>
          <Stagger as="ul" className="grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-6 lg:grid-cols-4">
            {credentials
              .filter((c) => c.era === era)
              .map((c) => (
                <StaggerItem as="li" key={c.id}>
                  <CertificateCard
                    credential={c}
                    onOpen={() => setActive(credentials.indexOf(c))}
                  />
                </StaggerItem>
              ))}
          </Stagger>
        </div>
      ))}

      <dialog
        ref={dialogRef}
        aria-label="Certificate viewer"
        onClose={() => setActive(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
        className="m-0 h-dvh max-h-dvh w-screen max-w-none bg-transparent p-0 text-white backdrop:bg-sage-deep/95 backdrop:backdrop-blur-sm"
      >
        {current && (
          <Viewer
            credential={current}
            position={`${(active ?? 0) + 1} of ${credentials.length}`}
            onClose={() => setActive(null)}
            onStep={step}
          />
        )}
      </dialog>
    </Section>
  );
}

function CertificateCard({
  credential: c,
  onOpen,
}: {
  credential: Credential;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      aria-label={`${c.title}, ${c.issuer}, ${c.period}. Open certificate`}
      className="group block w-full text-left"
    >
      <span className="relative block aspect-[4/5] overflow-hidden rounded-2xl bg-gradient-to-b from-white to-sand-50 shadow-[0_18px_40px_-26px_rgb(31_77_43/0.6)] ring-1 ring-sage-deep/10 transition duration-500 ease-[var(--ease-calm)] group-hover:-translate-y-1.5 group-hover:shadow-[0_30px_50px_-24px_rgb(31_77_43/0.65)] motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
        <span className="flex size-full items-center justify-center p-4">
          <Image
            src={c.image.src}
            alt=""
            width={c.width}
            height={c.height}
            sizes="(min-width: 1024px) 260px, 44vw"
            className="h-auto max-h-full w-auto max-w-full rounded-[3px] shadow-[0_8px_22px_-8px_rgb(0_0_0/0.45)] transition-transform duration-700 ease-[var(--ease-calm)] group-hover:scale-[1.03] motion-reduce:transform-none"
          />
        </span>
        <span className="absolute left-3 top-3 max-w-[calc(100%-1.5rem)] rounded-full bg-sage-deep px-3 py-1 text-xs font-semibold text-white">
          {c.period}
        </span>
        <span
          aria-hidden
          className="absolute bottom-3 right-3 grid size-10 place-items-center rounded-full bg-sage-deep text-white shadow-lg transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100"
        >
          <ZoomIn className="size-5" />
        </span>
      </span>
      <span className="mt-4 block px-1">
        <span className="block text-xs font-semibold uppercase tracking-wider text-sage-deep/80">
          {c.kind === "certification" ? "Certification" : "Recognition"}
        </span>
        <span className="mt-1 block font-display text-xl leading-snug">{c.title}</span>
        <span className="mt-1 block text-sm text-charcoal/80">{c.issuer}</span>
      </span>
    </button>
  );
}

const viewerButton =
  "grid size-12 shrink-0 place-items-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/30 focus-visible:outline-white";

function Viewer({
  credential: c,
  position,
  onClose,
  onStep,
}: {
  credential: Credential;
  position: string;
  onClose: () => void;
  onStep: (delta: number) => void;
}) {
  // A click on the empty area around the certificate closes the viewer.
  const closeOnBackdrop = (e: MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };
  return (
    <div
      onClick={closeOnBackdrop}
      className="grid size-full grid-rows-[auto_minmax(0,1fr)_auto] gap-3 p-3 sm:p-6"
    >
      <div className="flex justify-end" onClick={closeOnBackdrop}>
        <button type="button" onClick={onClose} aria-label="Close" className={viewerButton}>
          <X aria-hidden className="size-6" />
        </button>
      </div>

      <div
        className="flex min-h-0 items-center justify-center gap-2 sm:gap-6"
        onClick={closeOnBackdrop}
      >
        <button
          type="button"
          onClick={() => onStep(-1)}
          aria-label="Previous certificate"
          className={viewerButton}
        >
          <ChevronLeft aria-hidden className="size-6" />
        </button>
        <Image
          key={c.id}
          src={c.image.src}
          alt={c.image.alt}
          width={c.width}
          height={c.height}
          sizes="(min-width: 1024px) 50vw, 90vw"
          className="h-auto max-h-full w-auto min-w-0 max-w-[calc(100%-7rem)] rounded-md bg-white object-contain shadow-[0_30px_80px_-20px_rgb(0_0_0/0.6)] sm:max-w-[calc(100%-10rem)]"
        />
        <button
          type="button"
          onClick={() => onStep(1)}
          aria-label="Next certificate"
          className={viewerButton}
        >
          <ChevronRight aria-hidden className="size-6" />
        </button>
      </div>

      <div className="text-center" onClick={closeOnBackdrop}>
        <p className="font-display text-2xl">{c.title}</p>
        <p className="mt-1 text-base text-white/90">
          {c.issuer} · {c.period}
        </p>
        <p className="mt-1 text-sm text-white/80" aria-live="polite">
          {position}
        </p>
      </div>
    </div>
  );
}
