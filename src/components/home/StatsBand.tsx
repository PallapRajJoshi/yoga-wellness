import { stats } from "@/data/stats";
import { Container } from "@/components/ui/Container";
import { Counter } from "@/components/motion/Counter";

export function StatsBand() {
  return (
    <section aria-labelledby="stats-heading" className="bg-white py-16 md:py-24">
      <Container>
        <h2 id="stats-heading" className="sr-only">
          Wellness with Jayanti in numbers
        </h2>
        <dl className="grid grid-cols-2 gap-y-10 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col items-center text-center">
              <dt className="order-2 mt-2 text-base text-charcoal/85">{s.label}</dt>
              <dd className="order-1 font-display text-6xl text-leaf md:text-7xl">
                <Counter value={s.value} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
