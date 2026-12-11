import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { homeCopy } from "@/data/site";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

export function ThreePaths() {
  const { eyebrow, title, items } = homeCopy.paths;
  return (
    <Section labelledBy="paths-heading">
      <SectionHeading id="paths-heading" eyebrow={eyebrow} title={title} />
      <Stagger as="ul" className="grid gap-6 md:grid-cols-3">
        {items.map((item) => (
          <StaggerItem as="li" key={item.href}>
            <article className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] bg-white transition-[transform,box-shadow] duration-500 ease-[var(--ease-calm)] hover:-translate-y-1 hover:shadow-[0_28px_56px_-28px_rgb(46_46_46/0.35)]">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  sizes="(min-width: 768px) 380px, 92vw"
                  className="object-cover transition-transform duration-700 ease-[var(--ease-calm)] group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex flex-1 flex-col p-7">
                <h3 className="text-3xl">{item.title}</h3>
                <p className="mt-2 flex-1 text-base text-charcoal/85">{item.text}</p>
                <Link
                  href={item.href}
                  className="mt-6 inline-flex min-h-11 items-center gap-2 font-medium text-sage-deep after:absolute after:inset-0"
                >
                  {item.cta}
                  <ArrowRight
                    aria-hidden
                    className="size-4 transition-transform duration-500 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </article>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
