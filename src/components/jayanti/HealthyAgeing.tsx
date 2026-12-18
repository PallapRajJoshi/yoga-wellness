import { Activity, Apple, Brain, Footprints, Sun } from "lucide-react";
import { jayantiHome } from "@/data/jayanti";
import { getHealthProgram } from "@/data/healthPrograms";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealImage } from "@/components/motion/RevealImage";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

const icons = [Footprints, Brain, Activity, Apple, Sun];

/** 04. Healthy ageing: elderly wellness, activity, brain health, memory and nutrition. */
export function HealthyAgeing() {
  const copy = jayantiHome.ageing;
  const program = getHealthProgram("healthy-ageing");
  return (
    <Section id="healthy-ageing" tone="sage" labelledBy="ageing-heading" className="scroll-mt-20">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-stretch lg:gap-16">
        <div>
          <SectionHeading
            id="ageing-heading"
            eyebrow={copy.eyebrow}
            title={copy.title}
            text={copy.text}
          />
          <Stagger as="ul" className="grid gap-3 sm:grid-cols-2">
            {copy.points.map((p, i) => {
              const Icon = icons[i % icons.length];
              return (
                <StaggerItem
                  as="li"
                  key={p.title}
                  className={i === copy.points.length - 1 ? "sm:col-span-2" : undefined}
                >
                  <div className="flex h-full items-start gap-4 rounded-2xl bg-white p-5">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-sage-100 text-sage-deep">
                      <Icon aria-hidden className="size-5" />
                    </span>
                    <span>
                      <span className="block font-medium">{p.title}</span>
                      <span className="mt-1 block text-sm text-charcoal/80">{p.text}</span>
                    </span>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={copy.cta.href}>{copy.cta.label}</Button>
            <Button href={copy.more.href} variant="secondary">
              {copy.more.label}
            </Button>
          </div>
        </div>
        {program && (
          <div className="relative lg:min-h-[34rem]">
            {/* Stacked on small screens; on desktop the photo fills the height of the text column. */}
            <RevealImage
              image={program.image}
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="aspect-[4/5] rounded-[var(--radius-image)] lg:absolute lg:inset-0 lg:aspect-auto"
            />
            <div className="mt-4 rounded-2xl bg-white p-5 shadow-[0_20px_40px_-24px_rgb(46_46_46/0.45)] sm:absolute sm:-bottom-6 sm:-right-4 sm:mt-0 sm:max-w-xs">
              <p className="eyebrow">Program</p>
              <p className="mt-1 font-display text-2xl leading-tight">{program.title}</p>
              <p className="mt-1 text-sm text-charcoal/80">{program.summary}</p>
            </div>
          </div>
        )}
      </div>
    </Section>
  );
}
