import Image from "next/image";
import { mind } from "@/data/mind";
import { Parallax } from "@/components/animations/Parallax";
import { Reveal } from "@/components/animations/Reveal";
import { WordReveal } from "@/components/animations/WordReveal";
import { Container } from "@/components/ui/Container";

/** Soft gradient-shift ambient band with a slow parallax image and a quiet quote. */
export function AmbientSection() {
  const { ambient } = mind;
  return (
    <section aria-label={ambient.eyebrow} className="bg-gradient-move bg-gradient-move-dark relative overflow-hidden py-28 text-cream md:py-40">
      <Parallax className="absolute inset-0 z-[-1] opacity-30 mix-blend-soft-light" speed={24}>
        <Image src={ambient.image.src} alt="" fill sizes="100vw" className="object-cover" />
      </Parallax>
      <Container size="md" className="text-center">
        <Reveal duration={1.4}>
          <span className="eyebrow text-sage-200 before:bg-gold-300">{ambient.eyebrow}</span>
        </Reveal>
        <WordReveal
          as="p"
          text={ambient.quote}
          stagger={0.12}
          duration={1.5}
          className="mt-8 font-serif text-display-md font-medium text-cream"
          emphasisClassName="italic text-gold-300"
        />
        <ul className="mx-auto mt-16 grid max-w-3xl gap-8 sm:grid-cols-3">
          {ambient.points.map((p, i) => (
            <Reveal as="li" key={p.label} delay={0.3 + i * 0.2} duration={1.4}>
              <span className="block font-serif text-4xl text-gold-200">{p.value}</span>
              <span className="mt-2 block text-sage-100">{p.label}</span>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
