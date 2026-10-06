import Image from "next/image";
import { Phone } from "lucide-react";
import { seniors } from "@/data/seniors";
import { site } from "@/data/site";
import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

/** Seniors hero — no word-by-word motion (easier to read), gentle slow fades only. */
export function SeniorHero() {
  const { hero } = seniors;
  return (
    <section aria-labelledby="page-title" className="bg-gradient-move relative overflow-hidden pb-16 pt-32 md:pb-24 md:pt-40">
      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <Reveal immediate duration={1.4} distance={12}>
            <span className="eyebrow text-[0.8rem] text-sage-700">{hero.eyebrow}</span>
          </Reveal>
          <Reveal immediate delay={0.15} duration={1.4} distance={20}>
            <h1 id="page-title" className="mt-6 text-display-lg">
              {hero.title.split("*").map((part, i) => (i % 2 ? <em key={i} className="text-terra-600">{part}</em> : part))}
            </h1>
          </Reveal>
          <Reveal immediate delay={0.4} duration={1.4} className="mt-7 max-w-2xl">
            <p className="text-xl leading-relaxed text-forest md:text-2xl">{hero.text}</p>
          </Reveal>
          <Reveal immediate delay={0.6} duration={1.4}>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {hero.audiences.map((a) => (
                <li key={a.label} className="rounded-3xl bg-cream-50/90 p-5 ring-1 ring-forest/10">
                  <p className="font-serif text-2xl text-forest">{a.label}</p>
                  <p className="mt-1 text-lg text-forest">{a.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal immediate delay={0.8} duration={1.4} className="mt-10 flex flex-col gap-5 sm:flex-row sm:flex-wrap sm:items-center">
            <Button href={hero.primary.href} size="xl" arrow mobileFull magnetic={false} className="text-lg md:text-xl">
              {hero.primary.label}
            </Button>
            <a href={site.contact.phoneHref} className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full px-4 text-lg font-medium text-forest underline-offset-4 hover:underline">
              <span className="grid size-11 place-items-center rounded-full bg-sage-100 text-sage-700">
                <Phone className="size-5" aria-hidden="true" />
              </span>
              <span>
                {hero.phoneLabel}: <span className="whitespace-nowrap">{site.contact.phone}</span>
              </span>
            </a>
          </Reveal>
        </div>
        <Reveal immediate delay={0.3} duration={1.6} distance={24} className="lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-lift sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image src={hero.image.src} alt={hero.image.alt} fill preload sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
