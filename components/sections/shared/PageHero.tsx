import Image from "next/image";
import type { ReactNode } from "react";
import type { Cta, ImageRef } from "@/data/types";
import { Parallax } from "@/components/animations/Parallax";
import { Reveal } from "@/components/animations/Reveal";
import { ScaleInImage } from "@/components/animations/ScaleInImage";
import { WordReveal } from "@/components/animations/WordReveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  text: string;
  image: ImageRef;
  primary?: Cta;
  secondary?: Cta;
  /** "split": text beside a parallax image card. "scale": image scales in + parallax. */
  layout?: "split" | "scale";
  children?: ReactNode;
  aside?: ReactNode;
  className?: string;
};

/** Inner-page hero: word-reveal title, fade-up copy, and a parallax / scale-in image. */
export function PageHero({ eyebrow, title, text, image, primary, secondary, layout = "split", children, aside, className }: PageHeroProps) {
  return (
    <section aria-labelledby="page-title" className={cn("bg-gradient-move relative overflow-hidden pb-16 pt-32 md:pb-24 md:pt-40", className)}>
      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <Reveal immediate distance={12}>
            <span className="eyebrow">{eyebrow}</span>
          </Reveal>
          <WordReveal as="h1" id="page-title" immediate delay={0.1} text={title} className="mt-6 text-display-lg" />
          <Reveal immediate delay={0.5} className="mt-7 max-w-xl">
            <p className="lead">{text}</p>
          </Reveal>
          {(primary || secondary) && (
            <Reveal immediate delay={0.7} className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              {primary && (
                <Button href={primary.href} size="xl" arrow mobileFull className="px-7 text-base">
                  {primary.label}
                </Button>
              )}
              {secondary && (
                <Button href={secondary.href} variant="secondary" size="xl" mobileFull className="text-base">
                  {secondary.label}
                </Button>
              )}
            </Reveal>
          )}
          {children}
        </div>

        <div className="relative lg:col-span-6">
          {layout === "scale" ? (
            <Reveal immediate delay={0.2} distance={0}>
              <Parallax className="aspect-[4/5] rounded-[2.5rem] sm:aspect-[5/4] md:rounded-[3rem] lg:aspect-[4/5]" speed={14} scale={1.12}>
                <ScaleInImage src={image.src} alt={image.alt} priority className="h-full w-full" sizes="(min-width: 1024px) 50vw, 100vw" />
              </Parallax>
            </Reveal>
          ) : (
            <Reveal immediate delay={0.25} distance={40}>
              <Parallax className="aspect-[4/5] rounded-[2.5rem] sm:aspect-[5/4] md:rounded-[3rem] lg:aspect-[4/5]" speed={18} scale={1.16}>
                <Image src={image.src} alt={image.alt} fill preload sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </Parallax>
            </Reveal>
          )}
          {aside}
        </div>
      </Container>
    </section>
  );
}
