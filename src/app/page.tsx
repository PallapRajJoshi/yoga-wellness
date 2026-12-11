import { jayantiHome } from "@/data/jayanti";
import { pageMetadata } from "@/lib/seo";
import { localBusinessSchema, organizationSchema } from "@/lib/schema";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/shared/JsonLd";
import { ConsultationForm } from "@/components/health/ConsultationForm";
import { ClientStories } from "@/components/jayanti/ClientStories";
import { HealthyAgeing } from "@/components/jayanti/HealthyAgeing";
import { JayantiHero } from "@/components/jayanti/JayantiHero";
import { MeetJayanti } from "@/components/jayanti/MeetJayanti";
import { ProgramPlans } from "@/components/jayanti/ProgramPlans";
import { ResourceGrid } from "@/components/jayanti/ResourceGrid";
import { ServiceCategories } from "@/components/jayanti/ServiceCategories";

export const metadata = pageMetadata({
  title: "Yoga, Nutrition & Wellness with Jayanti",
  description:
    "Personal yoga and nutrition guidance with Jayanti: yoga and meditation, diet plans, healthy ageing and specialized nutrition support. Book a free consultation.",
  path: "/",
});

/**
 * Home: the eight-section layout.
 * 01 Hero · 02 Meet Jayanti · 03 Services · 04 Healthy ageing · 05 Client stories
 * 06 Programs · 07 Free consultation · 08 Educational resources
 */
export default function HomePage() {
  const { services, programs, consultation, resources } = jayantiHome;
  return (
    <>
      <JsonLd data={[organizationSchema(), localBusinessSchema()]} />
      <JayantiHero />
      <MeetJayanti />

      <Section id="services" tone="sand-50" labelledBy="services-heading" className="scroll-mt-20">
        <SectionHeading id="services-heading" {...services} align="center" />
        <ServiceCategories />
      </Section>

      <HealthyAgeing />
      <ClientStories />

      <Section id="programs" tone="sand" labelledBy="programs-heading" className="scroll-mt-20">
        <SectionHeading
          id="programs-heading"
          eyebrow={programs.eyebrow}
          title={programs.title}
          text={programs.text}
          align="center"
        />
        <ProgramPlans />
      </Section>

      <Section
        id="consultation"
        tone="sage"
        labelledBy="consultation-heading"
        className="scroll-mt-20"
      >
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading
            id="consultation-heading"
            eyebrow={consultation.eyebrow}
            title={consultation.title}
            text={consultation.text}
          />
          <ConsultationForm />
        </div>
      </Section>

      <Section
        id="resources"
        tone="sand-50"
        labelledBy="resources-heading"
        className="scroll-mt-20"
      >
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            id="resources-heading"
            eyebrow={resources.eyebrow}
            title={resources.title}
            text={resources.text}
            className="mb-0"
          />
          <Button href="/resources" variant="secondary" className="shrink-0">
            All resources
          </Button>
        </div>
        <div className="mt-10">
          <ResourceGrid />
        </div>
      </Section>
    </>
  );
}
