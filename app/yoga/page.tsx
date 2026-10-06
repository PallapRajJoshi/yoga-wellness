import { yoga } from "@/data/yoga";
import { createMetadata } from "@/lib/seo";
import { Stagger, StaggerItem } from "@/components/animations/Stagger";
import { PageHero } from "@/components/sections/shared/PageHero";
import { FaqSection } from "@/components/sections/shared/FaqSection";
import { CtaBanner } from "@/components/sections/shared/CtaBanner";
import { ClassGrid } from "@/components/sections/yoga/ClassGrid";
import { FormatTabs } from "@/components/sections/yoga/FormatTabs";
import { ClassFinder } from "@/components/sections/yoga/ClassFinder";
import { ScheduleSection } from "@/components/sections/yoga/ScheduleSection";

export const metadata = createMetadata({ ...yoga.seo, path: "/yoga" });

export default function YogaPage() {
  const { hero, faq, cta } = yoga;
  return (
    <>
      <PageHero eyebrow={hero.eyebrow} title={hero.title} text={hero.text} image={hero.image} primary={hero.primary} secondary={hero.secondary}>
        <Stagger as="ul" delay={0.9} className="mt-12 grid max-w-md grid-cols-3 gap-4 border-t border-forest/10 pt-8">
          {hero.facts.map((f) => (
            <StaggerItem as="li" key={f.label} distance={16}>
              <span className="block font-serif text-3xl text-forest md:text-4xl">{f.value}</span>
              <span className="mt-1 block text-sm text-forest-600">{f.label}</span>
            </StaggerItem>
          ))}
        </Stagger>
      </PageHero>
      <ClassGrid />
      <FormatTabs />
      <ClassFinder />
      <ScheduleSection />
      <FaqSection title={faq.title} items={faq.items} />
      <CtaBanner eyebrow={cta.eyebrow} title={cta.title} text={cta.text} primary={cta.primary} secondary={cta.secondary} />
    </>
  );
}
