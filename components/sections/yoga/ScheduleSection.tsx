import { yoga } from "@/data/yoga";
import { Reveal } from "@/components/animations/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ScheduleSection() {
  const { schedule } = yoga;
  return (
    <section id="schedule" aria-labelledby="schedule-title" className="bg-sand-100 py-20 md:py-28">
      <Container className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading id="schedule-title" eyebrow={schedule.eyebrow} title={schedule.title} size="md" />
          <Reveal delay={0.2} className="mt-6">
            <p className="text-forest-600">{schedule.note}</p>
          </Reveal>
        </div>
        <Reveal className="lg:col-span-8">
          <Accordion
            allowMultiple
            defaultOpen={[schedule.days[0].day]}
            headingLevel={3}
            items={schedule.days.map((d) => ({
              id: d.day,
              title: d.day,
              meta: `${d.sessions.length} classes`,
              content: (
                <ul className="divide-y divide-forest/10 rounded-2xl bg-cream-50 px-5 ring-1 ring-forest/5">
                  {d.sessions.map((s) => (
                    <li key={s.time + s.name} className="grid gap-1 py-4 sm:grid-cols-[7rem_1fr_auto] sm:items-center sm:gap-4">
                      <span className="font-medium tabular-nums text-forest">{s.time}</span>
                      <span>
                        <span className="block font-medium text-forest">{s.name}</span>
                        <span className="block text-sm">with {s.teacher}</span>
                      </span>
                      <Badge tone={s.format === "Studio" ? "terra" : s.format === "Online" ? "sage" : "gold"}>{s.format}</Badge>
                    </li>
                  ))}
                </ul>
              ),
            }))}
          />
        </Reveal>
      </Container>
    </section>
  );
}
