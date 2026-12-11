import Image from "next/image";
import { notFound } from "next/navigation";
import { Clock, Flame, Users, UtensilsCrossed } from "lucide-react";
import { getRecipe, recipes } from "@/data/recipes";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, recipeSchema } from "@/lib/schema";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { HealthNote } from "@/components/shared/HealthNote";
import { JsonLd } from "@/components/shared/JsonLd";
import { RecipeCard, totalMinutes } from "@/components/nutrition/RecipeCard";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return recipes.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const r = getRecipe(slug);
  if (!r) return {};
  const title = `${r.title} | Healthy recipe`;
  return pageMetadata({
    title: title.length <= 60 ? title : r.title,
    description: `${r.summary} Ready in ${totalMinutes(r)} minutes, serves ${r.serves}.`.slice(
      0,
      155,
    ),
    path: `/nutrition/recipes/${r.slug}`,
    image: r.image.src,
  });
}

export default async function RecipePage({ params }: Params) {
  const { slug } = await params;
  const recipe = getRecipe(slug);
  if (!recipe) notFound();

  const crumbs = [
    { name: "Diet & Nutrition", path: "/nutrition" },
    { name: "Recipes", path: "/nutrition#recipes" },
    { name: recipe.title, path: `/nutrition/recipes/${recipe.slug}` },
  ];
  const more = recipes
    .filter((r) => r.slug !== recipe.slug)
    .sort((a, b) => Number(b.category === recipe.category) - Number(a.category === recipe.category))
    .slice(0, 3);
  const n = recipe.nutrition;
  const facts = [
    { label: "Calories", value: `${n.calories}`, unit: "kcal" },
    { label: "Protein", value: `${n.protein}`, unit: "g" },
    { label: "Carbs", value: `${n.carbs}`, unit: "g" },
    { label: "Fat", value: `${n.fat}`, unit: "g" },
    { label: "Fibre", value: `${n.fibre}`, unit: "g" },
  ];

  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), recipeSchema(recipe)]} />
      <Section tone="sand" className="pt-32 md:pt-40">
        <Breadcrumbs crumbs={crumbs} />
        <div className="mt-8 grid items-center gap-10 lg:grid-cols-2">
          <div>
            <div className="flex flex-wrap gap-2">
              <Badge tone="sage">{recipe.category}</Badge>
              <Badge tone="outline">{recipe.diet}</Badge>
            </div>
            <h1 className="mt-5 text-[2.75rem] font-medium leading-[1.05] md:text-6xl">
              {recipe.title}
            </h1>
            <p className="mt-5 max-w-xl text-lg text-charcoal/85 md:text-xl">{recipe.summary}</p>
            <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-base">
              <li className="flex items-center gap-2">
                <Clock aria-hidden className="size-5 text-sage-deep" />
                Prep {recipe.prepMinutes} min
              </li>
              {recipe.cookMinutes > 0 && (
                <li className="flex items-center gap-2">
                  <Flame aria-hidden className="size-5 text-sage-deep" />
                  Cook {recipe.cookMinutes} min
                </li>
              )}
              <li className="flex items-center gap-2">
                <Users aria-hidden className="size-5 text-sage-deep" />
                Serves {recipe.serves}
              </li>
            </ul>
          </div>
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-image)]">
              <Image
                src={recipe.image.src}
                alt={recipe.image.alt}
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </Section>

      <Section tone="sand-50" labelledBy="recipe-nutrition">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div className="flex flex-col gap-8">
            <div className="rounded-[var(--radius-card)] bg-white p-7">
              <h2 id="recipe-nutrition" className="text-3xl">
                Nutrition per serving
              </h2>
              <dl className="mt-5 grid grid-cols-3 gap-4 sm:grid-cols-5 lg:grid-cols-3">
                {facts.map((f) => (
                  <div
                    key={f.label}
                    className="flex flex-col-reverse rounded-2xl bg-sand-50 p-3 text-center"
                  >
                    <dt className="text-xs uppercase tracking-wider text-charcoal/70">{f.label}</dt>
                    <dd className="font-display text-2xl">
                      {f.value}
                      <span className="ml-0.5 font-sans text-sm text-charcoal/70">{f.unit}</span>
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-sm text-charcoal/70">
                Approximate values, a general guide only.
              </p>
            </div>
            <div className="rounded-[var(--radius-card)] bg-white p-7">
              <h2 className="flex items-center gap-3 text-3xl">
                <UtensilsCrossed aria-hidden className="size-6 text-sage-deep" />
                Ingredients
              </h2>
              <ul className="mt-5 flex flex-col divide-y divide-charcoal/10">
                {recipe.ingredients.map((ing) => (
                  <li key={ing} className="py-2.5 text-base">
                    {ing}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl">Method</h2>
            <ol className="mt-6 flex flex-col gap-5">
              {recipe.steps.map((step, i) => (
                <li key={step} className="flex gap-5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-sage-deep font-display text-xl text-white">
                    {i + 1}
                  </span>
                  <p className="pt-2 text-lg">{step}</p>
                </li>
              ))}
            </ol>
            {recipe.tip && (
              <p className="mt-8 rounded-2xl bg-sage-100 p-5 text-base">
                <span className="font-semibold text-sage-deep">Tip: </span>
                {recipe.tip}
              </p>
            )}
            <HealthNote className="mt-6" />
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/nutrition#plan-finder">Find my nutrition plan</Button>
              <Button href="/nutrition#recipes" variant="secondary">
                All recipes
              </Button>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="sand" labelledBy="more-recipes">
        <SectionHeading
          id="more-recipes"
          eyebrow="Keep cooking"
          title="More recipes you might like"
        />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {more.map((r) => (
            <li key={r.slug}>
              <RecipeCard recipe={r} />
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
