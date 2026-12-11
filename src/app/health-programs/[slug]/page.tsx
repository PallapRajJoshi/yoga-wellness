import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, ShieldCheck, Stethoscope } from "lucide-react";
import { getHealthProgram, healthPrograms } from "@/data/healthPrograms";
import { jayanti } from "@/data/jayanti";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { whatsappLink } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { HealthNote } from "@/components/shared/HealthNote";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/shared/PageHero";
import { AssessmentForm } from "@/components/health/AssessmentForm";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return healthPrograms.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const p = getHealthProgram(slug);
  if (!p) return {};
  const title = `${p.title} | Jayanti Wellness`;
  return pageMetadata({
    title: title.length <= 60 ? title : p.title,
    description: p.summary.slice(0, 155),
    path: `/health-programs/${p.slug}`,
    image: p.image.src,
  });
}

export default async function HealthProgramPage({ params }: Params) {
  const { slug } = await params;
  const program = getHealthProgram(slug);
  if (!program) notFound();

  const crumbs = [
    { name: "Services", path: "/services" },
    { name: program.title, path: `/health-programs/${program.slug}` },
  ];
  const related = healthPrograms
    .filter((p) => p.slug !== program.slug && p.group === program.group)
    .slice(0, 3);

  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs)]} />
      <PageHero
        eyebrow={program.group}
        title={program.title}
        intro={program.summary}
        image={program.image}
        crumbs={crumbs}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="#assessment">Start your assessment</Button>
          <Button href={`/consultation?service=${program.slug}`} variant="secondary">
            Book free consultation
          </Button>
        </div>
      </PageHero>

      <Section tone="sand-50" labelledBy="about-program">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div>
            <SectionHeading
              id="about-program"
              eyebrow="About this program"
              title={`How ${jayanti.name} can help`}
            />
            <p className="text-lg text-charcoal/85 md:text-xl">{program.intro}</p>
            <h3 className="mt-10 text-2xl">What we look at together</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {program.focus.map((f) => (
                <li key={f} className="flex items-start gap-3 rounded-2xl bg-white p-4 text-base">
                  <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-sage-deep" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <Reveal className="flex flex-col gap-4 lg:pt-20">
            {program.medical && (
              <div className="rounded-[var(--radius-card)] border border-sage/60 bg-sage-100 p-6">
                <p className="flex items-center gap-3 font-semibold text-sage-deep">
                  <Stethoscope aria-hidden className="size-5" /> Working alongside your doctor
                </p>
                <p className="mt-2 text-base">
                  This program offers nutrition and lifestyle support only. We do not diagnose,
                  treat or change medication. Recommendations are reviewed by a qualified
                  professional and should be shared with your doctor.
                </p>
              </div>
            )}
            <div className="rounded-[var(--radius-card)] bg-white p-6">
              <p className="flex items-center gap-3 font-semibold">
                <ShieldCheck aria-hidden className="size-5 text-sage-deep" /> How it works
              </p>
              <ol className="mt-3 flex flex-col gap-2 text-base">
                <li>1. Complete the assessment below, or book a free consultation.</li>
                <li>2. Jayanti reviews your details before you speak.</li>
                <li>3. You receive a personal yoga and nutrition plan to start.</li>
                <li>4. Regular check-ins to adjust as you go.</li>
              </ol>
            </div>
            <HealthNote />
          </Reveal>
        </div>
      </Section>

      <Section id="assessment" tone="sage" labelledBy="assessment-heading" className="scroll-mt-20">
        <SectionHeading
          id="assessment-heading"
          eyebrow="Health assessment"
          title={`Your ${program.title.toLowerCase()} assessment`}
          text="Takes about 5 minutes. The more you share, the better we can prepare for your consultation."
        />
        <div className="mx-auto max-w-4xl">
          <AssessmentForm program={program} />
          <p className="mt-6 text-center text-base">
            Questions first?{" "}
            <a
              href={whatsappLink(
                `Namaste Jayanti, I have a question about the ${program.title} program.`,
              )}
              className="font-semibold text-sage-deep underline underline-offset-4"
            >
              Ask on WhatsApp
            </a>
          </p>
        </div>
      </Section>

      {related.length > 0 && (
        <Section tone="sand-50" labelledBy="related-heading">
          <SectionHeading id="related-heading" eyebrow={program.group} title="Related programs" />
          <ul className="grid gap-4 md:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link
                  href={`/health-programs/${r.slug}`}
                  className="group flex h-full flex-col rounded-[var(--radius-card)] bg-white p-6 transition-transform duration-500 hover:-translate-y-1"
                >
                  <span className="font-display text-2xl">{r.title}</span>
                  <span className="mt-2 flex-1 text-sm text-charcoal/80">{r.summary}</span>
                  <span className="mt-4 inline-flex items-center gap-2 font-semibold text-terracotta-deep">
                    View program
                    <ArrowRight
                      aria-hidden
                      className="size-4 transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}
    </>
  );
}
