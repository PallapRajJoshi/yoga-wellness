import { seniors } from "@/data/seniors";
import { createMetadata } from "@/lib/seo";
import { SeniorHero } from "@/components/sections/seniors/SeniorHero";
import { DayTimeline, FamilyTestimonials, ForFamilies, SeniorPrograms } from "@/components/sections/seniors/SeniorSections";
import { SeniorBookForm } from "@/components/sections/seniors/SeniorBookForm";
import { FaqSection } from "@/components/sections/shared/FaqSection";
import { CtaBanner } from "@/components/sections/shared/CtaBanner";

export const metadata = createMetadata({ ...seniors.seo, path: "/seniors" });

/** Accessibility-first page: larger base type, high contrast, big targets, slow gentle motion. */
export default function SeniorsPage() {
  const { faq, cta } = seniors;
  return (
    <div className="senior-scale">
      <SeniorHero />
      <SeniorPrograms />
      <ForFamilies />
      <DayTimeline />
      <FamilyTestimonials />
      <SeniorBookForm />
      <FaqSection title={faq.title} items={faq.items} large />
      <CtaBanner id="senior-cta" large eyebrow={cta.eyebrow} title={cta.title} text={cta.text} primary={cta.primary} />
    </div>
  );
}
