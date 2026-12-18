import { jayanti, jayantiAboutBand as copy, jayantiPhotos } from "@/data/jayanti";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BreathingHalo } from "@/components/motion/BreathingHalo";
import { Reveal } from "@/components/motion/Reveal";
import { RevealImage } from "@/components/motion/RevealImage";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

/**
 * About page introduction to Jayanti: a photo that opens up as it scrolls into view inside slowly
 * breathing rings, with chips that pop in one after another.
 */
export function AboutJayanti() {
  return (
    <Section tone="sage" labelledBy="about-jayanti-heading" className="overflow-x-clip">
      <div className="grid items-center gap-14 md:grid-cols-[0.85fr_1.15fr] md:gap-16 lg:gap-24">
        <div className="relative mx-auto mb-8 w-full max-w-md md:mb-0 md:max-w-none">
          <BreathingHalo className="-inset-4 rounded-[2.75rem]" rings={2} />
          <RevealImage
            image={jayantiPhotos.meditation}
            sizes="(min-width: 768px) 40vw, 90vw"
            className="aspect-[4/5] rounded-[var(--radius-image)]"
            overlayClassName="bg-gradient-to-t from-sage-deep/30 via-transparent to-transparent"
          />
          <Reveal
            delay={0.4}
            className="absolute -bottom-6 left-4 rounded-2xl bg-white px-5 py-4 text-charcoal shadow-[0_20px_40px_-20px_rgb(0_0_0/0.4)] sm:-left-4"
          >
            <p className="font-display text-2xl leading-none">{jayanti.name}</p>
            <p className="mt-1 text-sm text-charcoal/75">{jayanti.role}</p>
          </Reveal>
        </div>

        <div>
          <SectionHeading
            id="about-jayanti-heading"
            eyebrow={copy.eyebrow}
            title={copy.title}
            className="mb-6 md:mb-8"
          />
          <Reveal>
            <p className="measure text-xl text-charcoal">{jayanti.intro}</p>
          </Reveal>

          <Stagger as="ul" className="mt-8 flex flex-wrap gap-3">
            {copy.chips.map((chip) => (
              <StaggerItem
                as="li"
                key={chip}
                className="group flex items-center gap-2.5 rounded-full bg-white px-5 py-2.5 text-base font-medium shadow-[0_6px_20px_-12px_rgb(0_0_0/0.35)] transition-[translate,background-color,color] duration-300 ease-[var(--ease-calm)] hover:-translate-y-0.5 hover:bg-sage-deep hover:text-white"
              >
                <span
                  aria-hidden
                  className="size-1.5 rounded-full bg-leaf transition-colors group-hover:bg-leaf-light"
                />
                {chip}
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal delay={0.1}>
            <blockquote className="mt-9 border-l-2 border-leaf pl-5 font-display text-2xl italic leading-snug md:text-[1.7rem]">
              “{jayanti.philosophy}”
            </blockquote>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-9 flex flex-wrap gap-4">
              <Button href={copy.primary.href}>{copy.primary.label}</Button>
              <Button href={copy.secondary.href} variant="secondary">
                {copy.secondary.label}
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
