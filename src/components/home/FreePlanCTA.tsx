import { Check } from "lucide-react";
import { homeCopy } from "@/data/site";
import { freePlanPage } from "@/data/pages";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BreathingCircle } from "@/components/motion/BreathingCircle";
import { Reveal } from "@/components/motion/Reveal";
import { NewsletterForm } from "@/components/shared/NewsletterForm";

export function FreePlanCTA({
  headingAs = "h2",
  idPrefix = "free-plan",
}: {
  headingAs?: "h1" | "h2";
  idPrefix?: string;
}) {
  const { eyebrow, title, text, points } = homeCopy.freePlan;
  return (
    <Section tone="sand" labelledBy={`${idPrefix}-heading`}>
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <Reveal className="order-2 flex justify-center lg:order-1">
          <BreathingCircle />
        </Reveal>
        <div className="order-1 lg:order-2">
          <SectionHeading
            id={`${idPrefix}-heading`}
            as={headingAs}
            eyebrow={eyebrow}
            title={title}
            text={text}
            className="mb-6"
          />
          <ul className="mb-8 space-y-2">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-3">
                <Check aria-hidden className="size-5 text-sage-deep" /> {p}
              </li>
            ))}
          </ul>
          <div className="max-w-md">
            <NewsletterForm
              withName
              idPrefix={idPrefix}
              submitLabel="Send me the free plan"
              successMessage={freePlanPage.success}
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
