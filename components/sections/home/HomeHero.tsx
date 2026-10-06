import Image from "next/image";
import { Check } from "lucide-react";
import { home } from "@/data/home";
import { BreathingCircle } from "@/components/animations/BreathingCircle";
import { FloatingElement } from "@/components/animations/FloatingElement";
import { LottiePlayer } from "@/components/animations/LottiePlayer";
import { Parallax } from "@/components/animations/Parallax";
import { Reveal } from "@/components/animations/Reveal";
import { WordReveal } from "@/components/animations/WordReveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { LeafShape, LotusShape, SprigShape } from "@/components/ui/Botanicals";
import { ScrollIndicator } from "@/components/ui/ScrollIndicator";

export function HomeHero() {
  const { hero } = home;
  return (
    <section aria-labelledby="hero-title" className="bg-gradient-move relative flex min-h-[100svh] items-center overflow-hidden pb-24 pt-32 md:pb-36 md:pt-36">
      {/* Slow parallax photo, softened into the gradient */}
      <Parallax className="absolute inset-0 z-[-1]" speed={22} scale={1.18}>
        <Image src={hero.image.src} alt="" fill preload sizes="100vw" className="object-cover opacity-30 mix-blend-multiply" />
      </Parallax>
      <div aria-hidden="true" className="absolute inset-0 z-[-1] bg-gradient-to-b from-cream/40 via-transparent to-cream" />

      {/* Breathing circle behind the headline */}
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 z-[-1] w-[min(120vw,860px)] -translate-x-1/2 -translate-y-1/2">
        <BreathingCircle tone="gold" />
      </div>

      {/* Floating botanicals */}
      <FloatingElement variant="slow" className="absolute left-[4%] top-[18%] hidden w-16 md:block lg:w-20">
        <LeafShape className="w-full -rotate-12" />
      </FloatingElement>
      <FloatingElement delay={2} className="absolute bottom-[16%] left-[6%] hidden w-20 md:block md:w-28">
        <LotusShape className="w-full" />
      </FloatingElement>
      <FloatingElement variant="slow" delay={5} className="absolute right-[6%] top-[22%] w-10 md:w-14">
        <SprigShape className="w-full rotate-12" />
      </FloatingElement>
      <FloatingElement delay={3.5} className="absolute bottom-[22%] right-[8%] hidden w-14 sm:block lg:w-16">
        <LeafShape className="w-full rotate-[24deg]" tone="#DCA284" />
      </FloatingElement>

      <Container className="relative text-center">
        <Reveal immediate distance={16} className="mb-6 flex flex-col items-center gap-4">
          <LottiePlayer src={hero.lottie} className="size-16 md:size-20" />
          <span className="eyebrow">{hero.eyebrow}</span>
        </Reveal>

        <WordReveal
          as="h1"
          id="hero-title"
          immediate
          delay={0.15}
          stagger={0.07}
          text={hero.title}
          className="mx-auto max-w-5xl text-display-xl"
        />

        <Reveal immediate delay={0.75} className="mx-auto mt-8 max-w-2xl">
          <p className="lead">{hero.subtitle}</p>
        </Reveal>

        <Reveal immediate delay={0.95} className="mx-auto mt-10 flex max-w-sm flex-col items-center justify-center gap-3 sm:max-w-none sm:flex-row sm:gap-4">
          <Button href={hero.primary.href} size="xl" arrow mobileFull className="px-6 text-base md:text-lg">
            {hero.primary.label}
          </Button>
          <Button href={hero.secondary.href} variant="secondary" size="xl" mobileFull className="text-base md:text-lg">
            {hero.secondary.label}
          </Button>
        </Reveal>

        <Reveal immediate delay={1.15}>
          <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-forest-600">
            {hero.trust.map((t) => (
              <li key={t} className="inline-flex items-center gap-2">
                <Check className="size-4 text-sage-600" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>

      <ScrollIndicator label={hero.scrollLabel} target="#benefits" />
    </section>
  );
}
