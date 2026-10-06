import { mind } from "@/data/mind";
import { FloatingElement } from "@/components/animations/FloatingElement";
import { Reveal } from "@/components/animations/Reveal";
import { WordReveal } from "@/components/animations/WordReveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { LotusShape } from "@/components/ui/Botanicals";

/**
 * Calm, slow hero: a large breathing circle (10s CSS keyframe cycle) guides the
 * "Breathe in… / Breathe out…" text, which crossfades on the same 10s timeline.
 */
export function MindHero() {
  const { hero } = mind;
  return (
    <section
      aria-labelledby="page-title"
      className="bg-gradient-move bg-gradient-move-dark relative flex min-h-[100svh] items-center overflow-hidden pb-20 pt-32 text-cream"
    >
      <Container className="grid items-center gap-16 lg:grid-cols-2">
        <div className="order-2 lg:order-1">
          <Reveal immediate distance={12} duration={1.4}>
            <span className="eyebrow text-sage-200 before:bg-gold-300">{hero.eyebrow}</span>
          </Reveal>
          <WordReveal
            as="h1"
            id="page-title"
            immediate
            delay={0.2}
            stagger={0.11}
            duration={1.4}
            text={hero.title}
            className="mt-6 text-display-lg text-cream"
            emphasisClassName="italic text-gold-300"
          />
          <Reveal immediate delay={1} duration={1.4} className="mt-8 max-w-xl">
            <p className="lead text-sage-100">{hero.text}</p>
          </Reveal>
          <Reveal immediate delay={1.3} duration={1.4} className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <Button href={hero.primary.href} variant="light" size="xl" arrow mobileFull className="text-base">
              {hero.primary.label}
            </Button>
            <Button href={hero.secondary.href} variant="ghost" arrow className="justify-center text-base text-cream hover:text-gold-200 sm:justify-start">
              {hero.secondary.label}
            </Button>
          </Reveal>
        </div>

        {/* Breathing guide */}
        <div className="order-1 flex justify-center lg:order-2">
          <div className="relative grid aspect-square w-[min(82vw,30rem)] place-items-center" role="img" aria-label="A slowly breathing circle guiding you to breathe in and out">
            <div aria-hidden="true" className="absolute inset-0 animate-breathe-slow rounded-full bg-[radial-gradient(circle,rgba(201,164,92,0.35),rgba(143,168,138,0.18)_45%,transparent_70%)]" />
            <div aria-hidden="true" className="absolute inset-[14%] animate-breathe-slow rounded-full border border-cream/25 bg-cream/5 backdrop-blur-[2px]" />
            <div aria-hidden="true" className="absolute inset-[30%] animate-breathe-slow rounded-full bg-gradient-to-br from-sage-300/50 to-gold-300/40" />
            <div aria-hidden="true" className="absolute inset-[-8%] animate-pulseSoft rounded-full border border-dashed border-cream/10" />
            <p aria-hidden="true" className="relative grid font-serif text-3xl italic text-cream md:text-4xl">
              <span className="col-start-1 row-start-1 animate-breatheIn text-center">{hero.breatheIn}</span>
              <span className="col-start-1 row-start-1 animate-breatheOut text-center">{hero.breatheOut}</span>
            </p>
          </div>
        </div>
      </Container>

      <FloatingElement variant="slow" duration={16} className="absolute bottom-10 left-[6%] hidden w-24 opacity-60 md:block">
        <LotusShape className="w-full" />
      </FloatingElement>
    </section>
  );
}
