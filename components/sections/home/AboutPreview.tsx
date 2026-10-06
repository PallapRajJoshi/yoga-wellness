import { home } from "@/data/home";
import { FloatingElement } from "@/components/animations/FloatingElement";
import { Reveal } from "@/components/animations/Reveal";
import { ScaleInImage } from "@/components/animations/ScaleInImage";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LeafShape } from "@/components/ui/Botanicals";

export function AboutPreview() {
  const { about } = home;
  return (
    <section aria-labelledby="about-title" className="relative overflow-hidden py-24 md:py-32">
      <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="relative">
          <ScaleInImage
            src={about.image.src}
            alt={about.image.alt}
            className="aspect-[4/5] rounded-[2.5rem] md:rounded-[3rem]"
            sizes="(min-width: 1024px) 45vw, 100vw"
          />
          <Reveal
            delay={0.3}
            direction="left"
            className="absolute -bottom-8 right-4 max-w-[17rem] rounded-3xl bg-cream-50 p-6 shadow-lift sm:-right-6 md:max-w-xs"
          >
            <p className="font-serif text-xl italic leading-snug text-forest">&ldquo;{about.quote}&rdquo;</p>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-sage-700">{about.quoteBy}</p>
          </Reveal>
          <FloatingElement variant="slow" className="absolute -left-6 -top-8 w-16 md:w-20">
            <LeafShape className="w-full -rotate-[20deg]" tone="#C9A45C" />
          </FloatingElement>
        </div>

        <div className="pt-8 lg:pt-0">
          <SectionHeading id="about-title" eyebrow={about.eyebrow} title={about.title} />
          <div className="mt-8 space-y-5 text-lg text-forest-600">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.1 + i * 0.1}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.3}>
            <ul className="mt-10 space-y-4">
              {about.highlights.map((h) => (
                <li key={h.label} className="flex items-center gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-sage-100 text-sage-700">
                    <Icon name={h.icon} />
                  </span>
                  <span className="font-medium">{h.label}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.4} className="mt-10">
            <Button href={about.cta.href} variant="secondary" arrow>
              {about.cta.label}
            </Button>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
