import Image from "next/image";
import { Check, Quote } from "lucide-react";
import { seniors } from "@/data/seniors";
import { Reveal } from "@/components/animations/Reveal";
import { Stagger, StaggerItem } from "@/components/animations/Stagger";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";

/** Plain, high-contrast section title (no word-split motion on this page). */
function Heading({ id, eyebrow, title, text, center }: { id: string; eyebrow: string; title: string; text?: string; center?: boolean }) {
  return (
    <Reveal duration={1.3} className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <span className="eyebrow text-[0.8rem] text-sage-700">{eyebrow}</span>
      <h2 id={id} className="mt-5 text-display-md">
        {title.split("*").map((part, i) => (i % 2 ? <em key={i} className="text-terra-600">{part}</em> : part))}
      </h2>
      {text && <p className="mt-5 text-xl leading-relaxed text-forest">{text}</p>}
    </Reveal>
  );
}

export function SeniorPrograms() {
  const { programs } = seniors;
  return (
    <section id="programs" aria-labelledby="programs-title" className="py-20 md:py-28">
      <Container>
        <Heading id="programs-title" eyebrow={programs.eyebrow} title={programs.title} text={programs.description} />
        <Stagger as="ul" className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.14}>
          {programs.items.map((p) => (
            <StaggerItem as="li" key={p.title} distance={20}>
              <article className="h-full rounded-4xl bg-cream-50 p-7 shadow-soft ring-1 ring-forest/10 md:p-8">
                <span className="grid size-16 place-items-center rounded-2xl bg-sage-100 text-sage-700">
                  <Icon name={p.icon} className="size-8" />
                </span>
                <h3 className="mt-6 text-3xl">{p.title}</h3>
                <p className="mt-3 text-lg text-forest">{p.text}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}

export function ForFamilies() {
  const { families } = seniors;
  return (
    <section id="families" aria-labelledby="families-title" className="bg-sand-100 py-20 md:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Heading id="families-title" eyebrow={families.eyebrow} title={families.title} text={families.text} />
          <Reveal duration={1.5} distance={20}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2.5rem]">
              <Image src={families.image.src} alt={families.image.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
          </Reveal>
        </div>
        <Stagger as="ul" className="mt-14 grid gap-5 lg:grid-cols-3" stagger={0.16}>
          {families.blocks.map((b) => (
            <StaggerItem as="li" key={b.title} distance={20}>
              <div className="h-full rounded-4xl bg-cream-50 p-7 ring-1 ring-forest/10 md:p-8">
                <div className="flex items-center gap-4">
                  <span className="grid size-14 place-items-center rounded-2xl bg-forest text-cream">
                    <Icon name={b.icon} className="size-7" />
                  </span>
                  <h3 className="text-3xl">{b.title}</h3>
                </div>
                <ul className="mt-6 space-y-4">
                  {b.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-3 text-lg text-forest">
                      <Check className="mt-1 size-6 shrink-0 text-sage-600" aria-hidden="true" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}

export function DayTimeline() {
  const { day } = seniors;
  return (
    <section id="day" aria-labelledby="day-title" className="py-20 md:py-28">
      <Container size="md">
        <Heading id="day-title" eyebrow={day.eyebrow} title={day.title} center />
        <ol className="relative mt-14 space-y-4 before:absolute before:bottom-6 before:left-[2.6rem] before:top-6 before:w-0.5 before:bg-sage-200 md:before:left-[3.6rem]">
          {day.items.map((it, i) => (
            <Reveal as="li" key={it.time} delay={i * 0.08} duration={1.2} distance={16} className="relative flex gap-5 md:gap-8">
              <span className="relative z-[1] grid h-12 w-[5.25rem] shrink-0 place-items-center rounded-full bg-forest font-medium tabular-nums text-cream md:h-14 md:w-[7.25rem] md:text-xl">
                {it.time}
              </span>
              <div className="flex-1 rounded-3xl bg-cream-50 p-5 ring-1 ring-forest/10 md:p-6">
                <h3 className="text-2xl md:text-3xl">{it.title}</h3>
                <p className="mt-1 text-lg text-forest">{it.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/** Static testimonial grid — no pinned scrolling on the accessibility-first page. */
export function FamilyTestimonials() {
  const { testimonials } = seniors;
  return (
    <section id="family-stories" aria-labelledby="family-stories-title" className="bg-sand-100 py-20 md:py-28">
      <Container>
        <Heading id="family-stories-title" eyebrow={testimonials.eyebrow} title={testimonials.title} />
        <Stagger as="ul" className="mt-12 grid gap-5 lg:grid-cols-3" stagger={0.16}>
          {testimonials.items.map((t) => (
            <StaggerItem as="li" key={t.name} distance={20}>
              <figure className="flex h-full flex-col justify-between gap-8 rounded-4xl bg-cream-50 p-8 ring-1 ring-forest/10">
                <div>
                  <Quote className="size-9 text-gold-500" aria-hidden="true" />
                  <blockquote className="mt-5 font-serif text-[1.75rem] leading-snug text-forest">
                    <p>{t.quote}</p>
                  </blockquote>
                </div>
                <figcaption>
                  <span className="block text-lg font-semibold">{t.name}</span>
                  <span className="block text-lg text-forest-600">{t.detail}</span>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
