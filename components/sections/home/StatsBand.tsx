import { home } from "@/data/home";
import { CountUp } from "@/components/animations/CountUp";
import { Reveal } from "@/components/animations/Reveal";
import { Stagger, StaggerItem } from "@/components/animations/Stagger";
import { Container } from "@/components/ui/Container";

export function StatsBand() {
  const { stats } = home;
  return (
    <section aria-label="Studio in numbers" className="pb-24 md:pb-32">
      <Container>
        <div className="relative overflow-hidden rounded-5xl bg-forest px-6 py-14 text-cream md:px-14 md:py-20">
          <div aria-hidden="true" className="blob absolute -right-20 -top-24 size-80 bg-sage-500/25 blur-2xl" />
          <div aria-hidden="true" className="blob-2 absolute -bottom-28 left-10 size-72 bg-terra-500/15 blur-2xl" />
          <Reveal className="relative mb-12 text-center">
            <span className="eyebrow text-sage-200 before:bg-gold-300">{stats.eyebrow}</span>
          </Reveal>
          <Stagger as="ul" className="relative grid grid-cols-2 gap-y-12 lg:grid-cols-4">
            {stats.items.map((s, i) => (
              <StaggerItem as="li" key={s.label} className={i > 0 ? "lg:border-l lg:border-cream/10" : undefined}>
                <div className="text-center">
                  <CountUp
                    to={s.value}
                    decimals={s.decimals}
                    suffix={s.suffix}
                    className="block font-serif text-5xl font-medium leading-none text-cream md:text-7xl"
                  />
                  <p className="mt-3 text-sm uppercase tracking-[0.18em] text-sage-200">{s.label}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Container>
    </section>
  );
}
