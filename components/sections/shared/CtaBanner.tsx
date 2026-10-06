import type { Cta } from "@/data/types";
import { BreathingCircle } from "@/components/animations/BreathingCircle";
import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

type CtaBannerProps = {
  eyebrow?: string;
  title: string;
  text?: string;
  primary: Cta;
  secondary?: Cta;
  id?: string;
  /** Larger buttons and type (seniors page). */
  large?: boolean;
  className?: string;
};

/** Gradient CTA panel with a breathing circle — closes every page. */
export function CtaBanner({ eyebrow, title, text, primary, secondary, id = "cta", large, className }: CtaBannerProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("py-20 md:py-28", className)}>
      <Container>
        <div className="bg-gradient-move bg-gradient-move-dark relative overflow-hidden rounded-5xl px-6 py-20 text-center md:px-16 md:py-28">
          <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 z-[-1] w-[min(130vw,780px)] -translate-x-1/2 -translate-y-1/2">
            <BreathingCircle tone="light" speed="slow" />
          </div>
          <SectionHeading
            id={`${id}-title`}
            align="center"
            tone="light"
            eyebrow={eyebrow}
            title={title}
            description={text}
            size={large ? "xl" : "lg"}
          />
          <Reveal delay={0.25} className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button href={primary.href} variant="light" size="xl" arrow className={large ? "text-xl" : undefined}>
              {primary.label}
            </Button>
            {secondary && (
              <Button
                href={secondary.href}
                variant="ghost"
                arrow
                className={cn("text-cream hover:text-gold-200", large ? "text-xl" : "text-base")}
              >
                {secondary.label}
              </Button>
            )}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
