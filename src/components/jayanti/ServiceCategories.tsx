import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import type { ServiceCategory } from "@/types";
import { serviceCategories } from "@/data/services";
import { cn } from "@/lib/utils";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

/**
 * 03. Service categories. Yoga and Nutrition share the first row at equal size;
 * Healthy Ageing and Specialized Wellness share the second.
 */
export function ServiceCategories() {
  return (
    <Stagger as="ul" className="grid gap-6 md:grid-cols-2">
      {serviceCategories.map((c) => (
        <StaggerItem as="li" key={c.id} id={c.id} className="scroll-mt-28">
          <ServiceCategoryCard category={c} large={c.id === "yoga" || c.id === "nutrition"} />
        </StaggerItem>
      ))}
    </Stagger>
  );
}

function ServiceCategoryCard({ category, large }: { category: ServiceCategory; large: boolean }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] bg-white transition-[transform,box-shadow] duration-500 ease-[var(--ease-calm)] hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgb(46_46_46/0.3)]">
      <div className={cn("relative overflow-hidden", large ? "aspect-[16/9]" : "aspect-[16/7]")}>
        <Image
          src={category.image.src}
          alt={category.image.alt}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-calm)] group-hover:scale-105"
        />
        <span
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/25 to-transparent"
        />
        <div className="absolute inset-x-0 bottom-0 flex items-end gap-4 p-6 text-white">
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white/90 font-display text-xl text-sage-deep">
            {category.eyebrow}
          </span>
          <h3 className="text-[2rem] leading-tight md:text-[2.25rem]">{category.title}</h3>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <p className="text-base text-charcoal/85">{category.text}</p>
        <ul className="mt-5 grid flex-1 content-start gap-x-4 sm:grid-cols-2">
          {category.items.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className="group/item flex min-h-11 items-center justify-between gap-2 border-b border-charcoal/10 text-base hover:text-sage-deep"
              >
                {item.label}
                <ChevronRight
                  aria-hidden
                  className="size-4 text-sage-deep transition-transform duration-300 group-hover/item:translate-x-1"
                />
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href={category.cta.href}
          className="mt-6 inline-flex min-h-11 items-center gap-2 self-start font-semibold text-terracotta-deep underline-offset-4 hover:underline"
        >
          {category.cta.label}
          <ArrowRight aria-hidden className="size-4" />
        </Link>
      </div>
    </article>
  );
}
