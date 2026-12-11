import { homeCopy } from "@/data/site";
import { upcomingWorkshops } from "@/data/workshops";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { WorkshopCard } from "@/components/workshops/WorkshopCard";

/** The next three workshops. */
export function WorkshopStrip() {
  const { eyebrow, title } = homeCopy.workshops;
  const next = upcomingWorkshops().slice(0, 3);
  return (
    <Section tone="sand-50" labelledBy="workshops-heading">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading id="workshops-heading" eyebrow={eyebrow} title={title} className="mb-0" />
        <Button href="/workshops" variant="secondary" className="shrink-0">
          All workshops
        </Button>
      </div>
      <Stagger as="ul" className="mt-12 grid gap-6 md:grid-cols-3">
        {next.map((w) => (
          <StaggerItem as="li" key={w.slug}>
            <WorkshopCard workshop={w} compact />
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
