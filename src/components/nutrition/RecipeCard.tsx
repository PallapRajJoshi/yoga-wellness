import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, Users } from "lucide-react";
import type { Recipe } from "@/types";
import { Badge } from "@/components/ui/Badge";

export const totalMinutes = (r: Recipe) => r.prepMinutes + r.cookMinutes;

/** Recipe card: photo, category, time, servings, diet and headline nutrition. Links to the full recipe. */
export function RecipeCard({ recipe }: { recipe: Recipe }) {
  const { nutrition } = recipe;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] bg-white transition-[transform,box-shadow] duration-500 ease-[var(--ease-calm)] focus-within:-translate-y-1 hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgb(46_46_46/0.3)]">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={recipe.image.src}
          alt={recipe.image.alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-[var(--ease-calm)] group-hover:scale-105"
        />
        <div className="absolute left-4 top-4 flex gap-2">
          <Badge tone="white">{recipe.category}</Badge>
          <Badge tone="sage">{recipe.diet}</Badge>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-[1.5rem] leading-tight">
            <Link
              href={`/nutrition/recipes/${recipe.slug}`}
              className="after:absolute after:inset-0 after:rounded-[var(--radius-card)] group-hover:text-sage-deep"
            >
              {recipe.title}
            </Link>
          </h3>
          <ArrowUpRight
            aria-hidden
            className="mt-1 size-5 shrink-0 text-sage-deep transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </div>
        <p className="mt-2 flex-1 text-base text-charcoal/85">{recipe.summary}</p>
        <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm text-charcoal/80">
          <span className="inline-flex items-center gap-1.5">
            <Clock aria-hidden className="size-4 text-sage-deep" /> {totalMinutes(recipe)} min
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Users aria-hidden className="size-4 text-sage-deep" /> Serves {recipe.serves}
          </span>
        </p>
        <dl className="mt-4 grid grid-cols-4 gap-2 border-t border-charcoal/10 pt-4 text-center">
          {[
            ["kcal", nutrition.calories],
            ["Protein", `${nutrition.protein}g`],
            ["Carbs", `${nutrition.carbs}g`],
            ["Fat", `${nutrition.fat}g`],
          ].map(([label, value]) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="text-xs uppercase tracking-wider text-charcoal/65">{label}</dt>
              <dd className="font-display text-xl text-charcoal">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}
