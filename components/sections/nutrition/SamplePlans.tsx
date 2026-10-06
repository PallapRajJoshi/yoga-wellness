import { nutrition } from "@/data/nutrition";
import { Stagger, StaggerItem } from "@/components/animations/Stagger";
import { Badge } from "@/components/ui/Badge";
import { Card, CardBody, CardImage } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function SamplePlans() {
  const { samples } = nutrition;
  return (
    <section id="sample-plans" aria-labelledby="samples-title" className="py-20 md:py-28">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading id="samples-title" eyebrow={samples.eyebrow} title={samples.title} />
          <p className="max-w-xs text-sm text-forest-600 md:pb-2 md:text-right">{samples.note}</p>
        </div>
        <Stagger as="ul" className="mt-12 grid gap-6 md:grid-cols-3">
          {samples.items.map((plan) => (
            <StaggerItem as="li" key={plan.name} className="h-full">
              <Card className="h-full">
                <CardImage src={plan.image.src} alt={plan.image.alt} className="aspect-[16/10]">
                  <Badge tone="light" className="absolute left-4 top-4">{plan.goal}</Badge>
                </CardImage>
                <CardBody>
                  <h3 className="text-2xl md:text-3xl">{plan.name}</h3>
                  <p className="mt-1 text-sm text-forest-600">Sample day</p>
                  <dl className="mt-5 divide-y divide-dashed divide-forest/15">
                    {plan.meals.map((m) => (
                      <div key={m.time} className="grid grid-cols-[5.5rem_1fr] gap-3 py-3">
                        <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-sage-700">{m.time}</dt>
                        <dd className="text-[0.95rem] text-forest">{m.text}</dd>
                      </div>
                    ))}
                  </dl>
                </CardBody>
              </Card>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
