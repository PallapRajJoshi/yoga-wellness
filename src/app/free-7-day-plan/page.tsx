import { freePlanPage as copy } from "@/data/pages";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { BreathingCircle } from "@/components/motion/BreathingCircle";
import { Reveal } from "@/components/motion/Reveal";
import { CTABand } from "@/components/shared/CTABand";
import { HealthNote } from "@/components/shared/HealthNote";
import { JsonLd } from "@/components/shared/JsonLd";
import { NewsletterForm } from "@/components/shared/NewsletterForm";
import { PageHero } from "@/components/shared/PageHero";

export const metadata = pageMetadata({ ...copy.meta, path: "/free-7-day-plan" });

export default function FreePlanPage() {
  const crumbs = [{ name: "Free 7-day plan", path: "/free-7-day-plan" }];
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} crumbs={crumbs} />
      <Section tone="sand-50" labelledBy="signup-heading">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal className="flex justify-center">
            <BreathingCircle />
          </Reveal>
          <div className="max-w-md">
            <h2 id="signup-heading" className="text-4xl md:text-5xl">
              Where shall we send it?
            </h2>
            <p className="mt-3 mb-6 text-charcoal/85">
              One short email each morning for a week. Unsubscribe any time.
            </p>
            <NewsletterForm
              withName
              idPrefix="plan-page"
              submitLabel="Send me the free plan"
              successMessage={copy.success}
            />
            <HealthNote className="mt-6 text-base" />
          </div>
        </div>
      </Section>
      <Section labelledBy="week-plan-heading">
        <SectionHeading
          id="week-plan-heading"
          eyebrow="Your week"
          title="What each morning holds"
        />
        <Stagger as="ol" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {copy.days.map((d) => (
            <StaggerItem as="li" key={d.day} className="rounded-[var(--radius-card)] bg-white p-6">
              <p className="eyebrow">{d.day}</p>
              <h3 className="mt-2 text-3xl">{d.title}</h3>
              <p className="mt-1 text-base text-charcoal/85">{d.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>
      <CTABand
        title="Ready for a live class?"
        text="When the week is done, come and practise with us. Beginners always welcome."
        primary={{ label: "See classes", href: "/classes" }}
      />
    </>
  );
}
