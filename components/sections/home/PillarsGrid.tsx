import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { home } from "@/data/home";
import { Stagger, StaggerItem } from "@/components/animations/Stagger";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export function PillarsGrid() {
  const { pillars } = home;
  // Featured (nutrition) leads the grid visually.
  const ordered = [...pillars.items].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));

  return (
    <section aria-labelledby="pillars-title" className="py-24 md:py-32">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading id="pillars-title" eyebrow={pillars.eyebrow} title={pillars.title} />
          <p className="max-w-md text-forest-600 lg:pb-2">{pillars.description}</p>
        </div>

        <Stagger as="ul" className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6" stagger={0.1}>
          {ordered.map((p) => (
            <StaggerItem
              as="li"
              key={p.key}
              className={cn(p.featured && "sm:col-span-2 lg:row-span-1")}
            >
              <article
                className={cn(
                  "group relative isolate flex h-full flex-col justify-end overflow-hidden rounded-4xl shadow-soft transition-transform duration-500 ease-calm hover:-translate-y-2 focus-within:-translate-y-2",
                  p.featured ? "min-h-[26rem] md:min-h-[30rem]" : "min-h-[24rem] md:min-h-[26rem]",
                )}
              >
                <Image
                  src={p.image.src}
                  alt={p.image.alt}
                  fill
                  sizes={p.featured ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
                  className="-z-20 object-cover transition-transform duration-[1.4s] ease-calm group-hover:scale-[1.08]"
                />
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-950/90 via-forest-900/45 to-forest-900/5" />
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-lift opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="absolute left-6 right-6 top-6 flex items-start justify-between">
                  <span className="grid size-12 place-items-center rounded-full bg-cream/90 text-forest backdrop-blur">
                    <Icon name={p.icon} />
                  </span>
                  {p.badge && <Badge tone="gold" className="bg-gold-100/95">{p.badge}</Badge>}
                  {p.featured && <Badge tone="light">Most requested</Badge>}
                </div>

                <div className={cn("p-6 text-cream md:p-8", p.featured && "md:max-w-xl")}>
                  <h3 className={cn("text-cream", p.featured ? "text-4xl md:text-5xl" : "text-3xl")}>
                    <Link href={p.href} className="stretched-link focus-visible:outline-none">
                      {p.title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-sage-100">{p.text}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold-200">
                    {p.cta ?? "Discover"}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 transition-transform duration-500 ease-calm group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                </div>
                {/* Visible focus ring for the stretched link */}
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit] ring-0 ring-terra-300 ring-offset-0 group-has-[:focus-visible]:ring-2" />
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </section>
  );
}
