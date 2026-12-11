import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Dumbbell,
  HeartHandshake,
  Leaf,
  PieChart,
  Scale,
  Sprout,
  TrendingUp,
} from "lucide-react";
import type { NutritionIcon, NutritionProgram } from "@/types";
import { cn } from "@/lib/utils";

export const nutritionIcons: Record<NutritionIcon, typeof Leaf> = {
  scale: Scale,
  trending: TrendingUp,
  sprout: Sprout,
  pie: PieChart,
  leaf: Leaf,
  dumbbell: Dumbbell,
  heart: HeartHandshake,
};

/** Image card for a nutrition program, with includes list and an enquiry link. */
export function NutritionProgramCard({
  program,
  highlighted = false,
}: {
  program: NutritionProgram;
  highlighted?: boolean;
}) {
  const Icon = nutritionIcons[program.icon];
  return (
    <article
      id={`program-${program.slug}`}
      className={cn(
        "group relative flex h-full scroll-mt-28 flex-col overflow-hidden rounded-[var(--radius-card)] bg-white transition-[transform,box-shadow] duration-500 ease-[var(--ease-calm)] hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgb(46_46_46/0.3)]",
        highlighted && "ring-2 ring-terracotta-deep ring-offset-4 ring-offset-sand-50",
      )}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={program.image.src}
          alt={program.image.alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-[var(--ease-calm)] group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 grid size-12 place-items-center rounded-full bg-white/90 text-sage-deep backdrop-blur transition-[transform,background-color,color] duration-500 group-hover:scale-110 group-hover:bg-sage-deep group-hover:text-white">
          <Icon aria-hidden className="size-5" />
        </span>
        <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-sm font-medium text-charcoal backdrop-blur">
          <Clock aria-hidden className="size-3.5 text-sage-deep" /> {program.duration}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-[1.65rem] leading-tight">{program.title}</h3>
        <p className="mt-2 text-base text-charcoal/85">{program.summary}</p>
        <p className="mt-3 text-sm text-charcoal/70">
          <span className="font-semibold text-sage-deep">Good for: </span>
          {program.forWho}
        </p>
        <ul className="mt-4 flex flex-1 flex-col gap-1.5 border-t border-charcoal/10 pt-4 text-sm">
          {program.includes.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <Leaf aria-hidden className="mt-0.5 size-4 shrink-0 text-sage-deep" />
              {item}
            </li>
          ))}
        </ul>
        <Link
          href={`/contact?topic=nutrition&program=${program.slug}`}
          className="mt-5 inline-flex min-h-11 items-center gap-2 self-start font-semibold text-terracotta-deep underline-offset-4 hover:underline"
        >
          Ask about this program
          <ArrowRight
            aria-hidden
            className="size-4 transition-transform duration-300 group-hover:translate-x-1"
          />
          <span className="sr-only">: {program.title}</span>
        </Link>
      </div>
    </article>
  );
}
