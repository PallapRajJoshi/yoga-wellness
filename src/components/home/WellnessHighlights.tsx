import { homeCopy } from "@/data/site";
import { featuredWellness, getWellnessService } from "@/data/wellness";
import type { WellnessService } from "@/types";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { ServiceCard } from "@/components/wellness/ServiceCard";

/** "Wellness beyond the mat": three featured services. */
export function WellnessHighlights() {
  const { eyebrow, title, text } = homeCopy.wellness;
  const items = featuredWellness
    .map(getWellnessService)
    .filter((s): s is WellnessService => Boolean(s));
  return (
    <Section labelledBy="wellness-heading">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          id="wellness-heading"
          eyebrow={eyebrow}
          title={title}
          text={text}
          className="mb-0"
        />
        <Button href="/wellness" variant="secondary" className="shrink-0">
          All wellness services
        </Button>
      </div>
      <Stagger as="ul" className="mt-12 grid gap-6 md:grid-cols-3">
        {items.map((s) => (
          <StaggerItem as="li" key={s.slug}>
            <ServiceCard service={s} />
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
