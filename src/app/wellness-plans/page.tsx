import { Info } from "lucide-react";
import { wellnessPlans, wellnessPlansPage as copy } from "@/data/wellnessPlans";
import { nutritionPage } from "@/data/nutrition";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, wellnessPlanSchema } from "@/lib/schema";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProcessSteps } from "@/components/motion/ProcessSteps";
import { Reveal } from "@/components/motion/Reveal";
import { CTABand } from "@/components/shared/CTABand";
import { HealthNote } from "@/components/shared/HealthNote";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/shared/PageHero";
import { WellnessPlanCard } from "@/components/wellness/WellnessPlanCard";
import { ProgramPlans } from "@/components/jayanti/ProgramPlans";
import { jayantiHome } from "@/data/jayanti";

export const metadata = pageMetadata({ ...copy.meta, path: "/wellness-plans" });

export default function WellnessPlansPage() {
  const crumbs = [{ name: "Wellness Plans", path: "/wellness-plans" }];
  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), ...wellnessPlans.map(wellnessPlanSchema)]} />
      <PageHero
        eyebrow={copy.eyebrow}
        title={copy.title}
        intro={copy.intro}
        image={copy.image}
        crumbs={crumbs}
      />

      <Section tone="sand-50" labelledBy="how-heading">
        <SectionHeading
          id="how-heading"
          eyebrow="How it works"
          title="Four simple steps"
          align="center"
        />
        <ProcessSteps steps={copy.howItWorks} />
      </Section>

      <Section id="programs" tone="sage" labelledBy="programs-heading" className="scroll-mt-20">
        <SectionHeading
          id="programs-heading"
          eyebrow={jayantiHome.programs.eyebrow}
          title={jayantiHome.programs.title}
          text={jayantiHome.programs.text}
          align="center"
        />
        <ProgramPlans />
      </Section>

      <Section id="plans" tone="sand" labelledBy="plans-heading" className="scroll-mt-20">
        <SectionHeading
          id="plans-heading"
          eyebrow="Combined programs"
          title="Choose your wellness plan"
          text="Every plan includes live classes with our teachers and friendly nutrition guidance. Sample prices in USD."
        />
        <ul className="flex flex-col gap-8">
          {wellnessPlans.map((plan, i) => (
            <li key={plan.slug}>
              <Reveal>
                <WellnessPlanCard plan={plan} reverse={i % 2 === 1} />
              </Reveal>
            </li>
          ))}
        </ul>
        <div className="mx-auto mt-14 flex max-w-3xl flex-col gap-4">
          <p className="flex items-start gap-3 rounded-2xl bg-white p-5 text-base">
            <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-sage-deep" />
            {nutritionPage.disclaimer}
          </p>
          <HealthNote />
        </div>
      </Section>

      <CTABand
        title="Not sure which plan fits?"
        text="Try the nutrition plan finder, or book a free 15-minute call and we will suggest the right mix of yoga and food for you."
        primary={{ label: "Book a free call", href: "/contact?topic=plans" }}
        secondary={{ label: "Try the plan finder", href: "/nutrition#plan-finder" }}
      />
    </>
  );
}
