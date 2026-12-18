import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { nutritionPage as copy, nutritionPlates, nutritionPrograms } from "@/data/nutrition";
import { recipes } from "@/data/recipes";
import { wellnessPlans } from "@/data/wellnessPlans";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, recipeSchema } from "@/lib/schema";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { CTABand } from "@/components/shared/CTABand";
import { HealthNote } from "@/components/shared/HealthNote";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/shared/PageHero";
import { DailyGuide } from "@/components/nutrition/DailyGuide";
import { DietPlanFinder } from "@/components/nutrition/DietPlanFinder";
import { MealShowcase } from "@/components/nutrition/MealShowcase";
import { NutrientGrid } from "@/components/nutrition/NutrientGrid";
import { NutritionProgramCard } from "@/components/nutrition/NutritionProgramCard";
import { RecipeBrowser } from "@/components/nutrition/RecipeBrowser";

export const metadata = pageMetadata({ ...copy.meta, path: "/nutrition" });

const jumpLinks = [
  { label: "Programs", href: "#programs" },
  { label: "Plan finder", href: "#plan-finder" },
  { label: "Daily guide", href: "#daily-guide" },
  { label: "Real plates", href: "#real-plates" },
  { label: "Recipes", href: "#recipes" },
];

export default function NutritionPage() {
  const crumbs = [{ name: "Diet & Nutrition", path: "/nutrition" }];
  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), ...recipes.slice(0, 4).map(recipeSchema)]} />
      <PageHero
        eyebrow={copy.eyebrow}
        title={copy.title}
        intro={copy.intro}
        image={copy.image}
        crumbs={crumbs}
      >
        <nav aria-label="On this page" className="mt-8">
          <ul className="flex flex-wrap gap-2">
            {jumpLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-flex min-h-11 items-center rounded-full border border-charcoal/25 bg-white/60 px-5 text-base font-medium transition-colors hover:bg-charcoal hover:text-white"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <Section id="programs" tone="sand-50" labelledBy="programs-heading" className="scroll-mt-20">
        <SectionHeading id="programs-heading" {...copy.programs} />
        <Stagger as="ul" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {nutritionPrograms.map((p) => (
            <StaggerItem as="li" key={p.slug}>
              <NutritionProgramCard program={p} />
            </StaggerItem>
          ))}
          <StaggerItem as="li">
            <Link
              href="/wellness-plans"
              className="group flex h-full min-h-72 flex-col justify-between rounded-[var(--radius-card)] bg-sage-deep p-7 text-white transition-transform duration-500 ease-[var(--ease-calm)] hover:-translate-y-1"
            >
              <span className="eyebrow text-white/80">Yoga + nutrition</span>
              <span>
                <span className="block font-display text-[2rem] leading-tight">
                  Combine a program with live yoga
                </span>
                <span className="mt-2 block text-white/85">
                  {wellnessPlans.length} wellness plans pair your plate with your practice.
                </span>
                <span className="mt-5 inline-flex items-center gap-2 font-semibold">
                  Explore wellness plans
                  <ArrowRight
                    aria-hidden
                    className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </span>
              </span>
            </Link>
          </StaggerItem>
        </Stagger>
      </Section>

      <Section id="plan-finder" tone="sage" labelledBy="finder-heading" className="scroll-mt-20">
        <SectionHeading id="finder-heading" {...copy.finder} />
        <DietPlanFinder />
      </Section>

      <Section id="daily-guide" tone="sand" labelledBy="guide-heading" className="scroll-mt-20">
        <SectionHeading id="guide-heading" {...copy.guide} />
        <DailyGuide />
        <h3 className="mb-6 mt-16 text-3xl md:text-4xl">The building blocks of a balanced plate</h3>
        <NutrientGrid />
      </Section>

      <Section
        id="real-plates"
        tone="white"
        labelledBy="plates-heading"
        className="scroll-mt-20 overflow-x-clip"
      >
        <SectionHeading
          id="plates-heading"
          eyebrow={nutritionPlates.eyebrow}
          title={nutritionPlates.title}
          text={nutritionPlates.text}
        />
        <MealShowcase plates={nutritionPlates.plates} />
      </Section>

      <Section id="recipes" tone="sand-50" labelledBy="recipes-heading" className="scroll-mt-20">
        <SectionHeading id="recipes-heading" {...copy.recipes} />
        <RecipeBrowser />
        <div className="mx-auto mt-14 flex max-w-3xl flex-col gap-4">
          <p className="flex items-start gap-3 rounded-2xl bg-white p-5 text-base">
            <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-sage-deep" />
            {copy.disclaimer}
          </p>
          <HealthNote />
        </div>
      </Section>

      <CTABand
        title="Prefer to talk it through?"
        text="Book a free 15-minute call with our nutrition team and we will help you choose a starting point."
        primary={{ label: "Book a free call", href: "/contact?topic=nutrition" }}
        secondary={{ label: "Chat on WhatsApp", href: "whatsapp" }}
      />
    </>
  );
}
