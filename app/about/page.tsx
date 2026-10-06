import { about } from "@/data/about";
import { createMetadata } from "@/lib/seo";
import { Stagger, StaggerItem } from "@/components/animations/Stagger";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHero } from "@/components/sections/shared/PageHero";
import { CtaBanner } from "@/components/sections/shared/CtaBanner";
import { StatsBand } from "@/components/sections/home/StatsBand";

export const metadata = createMetadata({ ...about.seo, path: "/about" });

export default function AboutPage() {
  const { hero, values, team, cta } = about;
  return (
    <>
      <PageHero eyebrow={hero.eyebrow} title={hero.title} text={hero.text} image={hero.image} primary={hero.primary} secondary={hero.secondary} />

      <section aria-labelledby="values-title" className="py-20 md:py-28">
        <Container>
          <SectionHeading id="values-title" eyebrow={values.eyebrow} title={values.title} />
          <Stagger as="ul" className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.items.map((v) => (
              <StaggerItem as="li" key={v.title} className="h-full">
                <div className="h-full rounded-3xl bg-cream-50 p-7 shadow-soft ring-1 ring-forest/5 transition-transform duration-500 ease-calm hover:-translate-y-2">
                  <span className="grid size-12 place-items-center rounded-2xl bg-sage-100 text-sage-700">
                    <Icon name={v.icon} />
                  </span>
                  <h3 className="mt-5 text-2xl">{v.title}</h3>
                  <p className="mt-2 text-forest-600">{v.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <StatsBand />

      <section aria-labelledby="team-title" className="bg-sand-100 py-20 md:py-28">
        <Container>
          <SectionHeading id="team-title" eyebrow={team.eyebrow} title={team.title} />
          <Stagger as="ul" className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {team.items.map((m) => (
              <StaggerItem as="li" key={m.name} className="h-full">
                <article className="h-full rounded-3xl bg-cream-50 p-7 ring-1 ring-forest/5">
                  <span aria-hidden="true" className="blob grid size-20 place-items-center bg-gradient-to-br from-sage-200 to-gold-200 font-serif text-2xl text-forest">
                    {m.name.replace("Dr. ", "").split(" ").map((n) => n[0]).join("")}
                  </span>
                  <h3 className="mt-6 text-2xl">{m.name}</h3>
                  <p className="mt-1 text-sm font-semibold uppercase tracking-[0.14em] text-sage-700">{m.role}</p>
                  <p className="mt-3 text-forest-600">{m.bio}</p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <CtaBanner eyebrow={cta.eyebrow} title={cta.title} text={cta.text} primary={cta.primary} secondary={cta.secondary} />
    </>
  );
}
