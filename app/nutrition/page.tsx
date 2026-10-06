import { nutrition } from "@/data/nutrition";
import { createMetadata } from "@/lib/seo";
import { FloatingElement } from "@/components/animations/FloatingElement";
import { Reveal } from "@/components/animations/Reveal";
import { Icon } from "@/components/ui/Icon";
import { PageHero } from "@/components/sections/shared/PageHero";
import { FaqSection } from "@/components/sections/shared/FaqSection";
import { CtaBanner } from "@/components/sections/shared/CtaBanner";
import { TestimonialsPinned } from "@/components/sections/shared/TestimonialsPinned";
import { TrackSwitcher } from "@/components/sections/nutrition/TrackSwitcher";
import { HowItWorks } from "@/components/sections/nutrition/HowItWorks";
import { SamplePlans } from "@/components/sections/nutrition/SamplePlans";
import { PlanForm } from "@/components/sections/nutrition/PlanForm";
import { StickyMobileCta } from "@/components/sections/nutrition/StickyMobileCta";

export const metadata = createMetadata({ ...nutrition.seo, path: "/nutrition" });

export default function NutritionPage() {
  const { hero, testimonials, faq, cta, disclaimer, stickyCta } = nutrition;
  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        text={hero.text}
        image={hero.image}
        primary={hero.primary}
        secondary={hero.secondary}
        aside={
          <FloatingElement duration={7} className="absolute -bottom-6 left-4 right-4 sm:left-auto sm:right-6 sm:w-72 lg:-left-10 lg:right-auto">
            <div className="rounded-3xl bg-cream-50/95 p-5 shadow-lift ring-1 ring-forest/5 backdrop-blur">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-gold-100 text-gold-600">
                  <Icon name="sparkles" />
                </span>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sage-700">{hero.floatingNote.title}</p>
              </div>
              <p className="mt-3 font-serif text-xl leading-snug text-forest">{hero.floatingNote.text}</p>
            </div>
          </FloatingElement>
        }
      >
        <Reveal immediate delay={0.9} className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-forest/10 pt-7">
          {hero.proof.map((p) => (
            <div key={p.label}>
              <span className="block font-serif text-4xl text-forest">{p.value}</span>
              <span className="text-sm text-forest-600">{p.label}</span>
            </div>
          ))}
          <p className="basis-full text-sm text-forest-600">{disclaimer}</p>
        </Reveal>
      </PageHero>
      <TrackSwitcher />
      <HowItWorks />
      <SamplePlans />
      <PlanForm />
      <TestimonialsPinned id="nutrition-stories" tone="sand" eyebrow={testimonials.eyebrow} title={testimonials.title} items={testimonials.items} />
      <FaqSection title={faq.title} items={faq.items} note={disclaimer} />
      <CtaBanner eyebrow={cta.eyebrow} title={cta.title} text={cta.text} primary={cta.primary} secondary={cta.secondary} />
      <StickyMobileCta cta={stickyCta} targetId="get-your-plan" />
    </>
  );
}
