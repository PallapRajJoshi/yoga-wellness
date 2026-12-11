import { glossary } from "@/data/glossary";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

/** "Yoga words": a small glossary of common terms. */
export function Glossary() {
  return (
    <div>
      <SectionHeading
        id="glossary-heading"
        eyebrow="Yoga words"
        title="A little glossary"
        text="Simple meanings for the words you will hear in class."
      />
      <Stagger as="div" className="grid gap-x-10 gap-y-2 md:grid-cols-2">
        {glossary.map((g) => (
          <StaggerItem key={g.term} className="border-b border-charcoal/10 py-4">
            <dl>
              <dt className="font-display text-2xl">
                {g.term}
                {g.pronunciation && (
                  <span className="ml-2 font-sans text-sm text-charcoal/70">
                    ({g.pronunciation})
                  </span>
                )}
              </dt>
              <dd className="mt-1 text-base text-charcoal/85">{g.definition}</dd>
            </dl>
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  );
}
