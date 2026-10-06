import { experiences } from "@/data/experiences";
import { footer } from "@/data/site";
import { BreathingCircle } from "@/components/animations/BreathingCircle";
import { Reveal } from "@/components/animations/Reveal";
import { Stagger, StaggerItem } from "@/components/animations/Stagger";
import { NewsletterForm } from "@/components/layout/NewsletterForm";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function CategoryGrid() {
  const { categories } = experiences;
  return (
    <section aria-labelledby="categories-title" className="py-20 md:py-28">
      <Container>
        <SectionHeading id="categories-title" eyebrow={categories.eyebrow} title={categories.title} />
        <Stagger as="ul" className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.07}>
          {categories.items.map((c) => (
            <StaggerItem as="li" key={c.name} className="h-full">
              <div className="group h-full rounded-3xl bg-cream-50 p-6 shadow-soft ring-1 ring-forest/5 transition-transform duration-500 ease-calm hover:-translate-y-2">
                <span className="grid size-12 place-items-center rounded-2xl bg-terra-100 text-terra-600 transition-transform duration-500 ease-calm group-hover:scale-110 group-hover:-rotate-6">
                  <Icon name={c.icon} />
                </span>
                <h3 className="mt-5 text-2xl">{c.name}</h3>
                <p className="mt-2 text-[0.95rem] text-forest-600">{c.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}

export function NewsletterCta() {
  const { newsletter } = experiences;
  return (
    <section aria-labelledby="newsletter-title" className="py-20 md:py-28">
      <Container>
        <div className="bg-gradient-move bg-gradient-move-dark relative overflow-hidden rounded-5xl px-6 py-16 text-center md:px-16 md:py-24">
          <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 z-[-1] w-[min(120vw,700px)] -translate-x-1/2 -translate-y-1/2">
            <BreathingCircle tone="light" speed="slow" />
          </div>
          <SectionHeading id="newsletter-title" align="center" tone="light" eyebrow={newsletter.eyebrow} title={newsletter.title} description={newsletter.text} />
          <Reveal delay={0.2} className="mx-auto mt-10 max-w-md">
            <NewsletterForm placeholder={footer.newsletter.placeholder} button={footer.newsletter.button} success={footer.newsletter.success} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
