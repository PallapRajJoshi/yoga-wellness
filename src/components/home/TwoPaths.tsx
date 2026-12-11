import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { homeCopy } from "@/data/site";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

/**
 * "More than yoga" section: two large image cards for Yoga & Mindfulness and
 * Diet & Nutrition, plus a slim link to the combined Wellness Plans.
 */
export function TwoPaths() {
  const copy = homeCopy.twoPaths;
  return (
    <Section tone="sand-50" labelledBy="two-paths-heading">
      <SectionHeading
        id="two-paths-heading"
        eyebrow={copy.eyebrow}
        title={copy.title}
        text={copy.text}
        align="center"
      />
      <Stagger as="ul" className="grid gap-6 lg:grid-cols-2">
        {copy.paths.map((path) => (
          <StaggerItem as="li" key={path.title}>
            <article className="group relative flex min-h-[34rem] flex-col justify-end overflow-hidden rounded-[var(--radius-card)] text-white">
              <Image
                src={path.image.src}
                alt={path.image.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-calm)] group-hover:scale-105"
              />
              <span
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/45 to-charcoal/5 transition-opacity duration-700 group-hover:opacity-90"
              />
              <div className="relative p-7 md:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/85">
                  {path.eyebrow}
                </p>
                <h3 className="mt-2 text-[2.25rem] leading-tight md:text-5xl">{path.title}</h3>
                <p className="mt-3 max-w-md text-base text-white/90 md:text-lg">{path.text}</p>
                <ul className="mt-5 grid max-w-md grid-cols-2 gap-x-4 gap-y-1.5 text-sm text-white/90">
                  {path.points.map((p) => (
                    <li key={p} className="flex items-center gap-2">
                      <Check aria-hidden className="size-4 shrink-0" />
                      {p}
                    </li>
                  ))}
                </ul>
                <Link
                  href={path.cta.href}
                  className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-full bg-white px-6 font-medium text-charcoal transition-colors duration-300 after:absolute after:inset-0 hover:bg-sand-50"
                >
                  {path.cta.label}
                  <ArrowRight
                    aria-hidden
                    className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </article>
          </StaggerItem>
        ))}
      </Stagger>
      <p className="mt-10 text-center text-lg">
        {copy.combined.text}{" "}
        <Link
          href={copy.combined.href}
          className="font-semibold text-terracotta-deep underline underline-offset-4 hover:text-charcoal"
        >
          {copy.combined.label}
        </Link>
      </p>
    </Section>
  );
}
