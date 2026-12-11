import { homeCopy } from "@/data/site";
import { retreats } from "@/data/retreats";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MountainLayers } from "@/components/motion/MountainLayers";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { RetreatCard } from "@/components/retreats/RetreatCard";

export function RetreatHighlights() {
  const { eyebrow, title, text } = homeCopy.retreats;
  return (
    <section
      aria-labelledby="retreats-heading"
      className="relative overflow-hidden bg-sage-100 pb-40 pt-16 md:pb-56 md:pt-28"
    >
      <Container className="relative z-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            id="retreats-heading"
            eyebrow={eyebrow}
            title={title}
            text={text}
            className="mb-0"
          />
          <Button href="/retreats" variant="secondary" className="shrink-0">
            All retreats
          </Button>
        </div>
        <Stagger as="ul" className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {retreats.map((r) => (
            <StaggerItem as="li" key={r.slug}>
              <RetreatCard retreat={r} />
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
      <MountainLayers tone="white" />
    </section>
  );
}
