import { Clock } from "lucide-react";
import { yoga } from "@/data/yoga";
import { Stagger, StaggerItem } from "@/components/animations/Stagger";
import { Badge } from "@/components/ui/Badge";
import { Card, CardBody, CardImage } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

function Intensity({ value }: { value: 1 | 2 | 3 }) {
  const label = ["Gentle", "Moderate", "Dynamic"][value - 1];
  return (
    <span className="inline-flex items-center gap-2 text-sm text-forest-600" aria-label={`Intensity: ${label}`}>
      <span className="flex gap-1" aria-hidden="true">
        {[1, 2, 3].map((n) => (
          <span key={n} className={cn("h-1.5 w-4 rounded-full", n <= value ? "bg-terra-400" : "bg-sand-300")} />
        ))}
      </span>
      {label}
    </span>
  );
}

export function ClassGrid() {
  const { classes } = yoga;
  return (
    <section id="classes" aria-labelledby="classes-title" className="py-20 md:py-28">
      <Container>
        <SectionHeading id="classes-title" eyebrow={classes.eyebrow} title={classes.title} description={classes.description} />
        <Stagger as="ul" className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
          {classes.items.map((c) => (
            <StaggerItem as="li" key={c.slug} className="h-full">
              <Card className="h-full">
                <CardImage src={c.image.src} alt={c.image.alt} className="aspect-[4/3]" sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw">
                  <Badge tone="light" className="absolute left-4 top-4">{c.level}</Badge>
                </CardImage>
                <CardBody>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sage-700">{c.tagline}</p>
                  <h3 className="mt-2 text-2xl md:text-[1.75rem]">{c.name}</h3>
                  <p className="mt-3 flex-1 text-[0.95rem] text-forest-600">{c.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Focus areas">
                    {c.tags.map((t) => (
                      <li key={t} className="rounded-full bg-sand-100 px-2.5 py-1 text-xs text-forest-700">{t}</li>
                    ))}
                  </ul>
                  <div className="mt-5 flex items-center justify-between border-t border-forest/10 pt-4">
                    <span className="inline-flex items-center gap-1.5 text-sm text-forest-600">
                      <Clock className="size-4" aria-hidden="true" />
                      {c.duration}
                    </span>
                    <Intensity value={c.intensity} />
                  </div>
                </CardBody>
              </Card>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
