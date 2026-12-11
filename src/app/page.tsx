import { homeCopy, site } from "@/data/site";
import { testimonials } from "@/data/testimonials";
import { pageMetadata } from "@/lib/seo";
import { localBusinessSchema, organizationSchema } from "@/lib/schema";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Marquee } from "@/components/motion/Marquee";
import { Hero } from "@/components/home/Hero";
import { ThreePaths } from "@/components/home/ThreePaths";
import { WeeklySchedulePreview } from "@/components/home/WeeklySchedulePreview";
import { ExploreByFocus } from "@/components/home/ExploreByFocus";
import { RetreatHighlights } from "@/components/home/RetreatHighlights";
import { StatsBand } from "@/components/home/StatsBand";
import { TeacherStrip } from "@/components/home/TeacherStrip";
import { TestimonialCarousel } from "@/components/home/TestimonialCarousel";
import { FreePlanCTA } from "@/components/home/FreePlanCTA";
import { JournalPreview } from "@/components/home/JournalPreview";
import { CTABand } from "@/components/shared/CTABand";
import { JsonLd } from "@/components/shared/JsonLd";
import { Button } from "@/components/ui/Button";
import { BenefitsGrid } from "@/components/shared/BenefitsGrid";
import { WellnessHighlights } from "@/components/home/WellnessHighlights";
import { WorkshopStrip } from "@/components/home/WorkshopStrip";
import { MountainReveal } from "@/components/home/MountainReveal";
import { SnapStory } from "@/components/home/SnapStory";

export const metadata = pageMetadata({
  title: "Yoga Classes Online & in Nepal | YogaWellness",
  description: site.description,
  path: "/",
});

const styles = ["Hatha", "Vinyasa", "Yin", "Prenatal", "Meditation", "Pranayama"];

export default function HomePage() {
  const { schedule, focus, testimonials: t, cta, benefits } = homeCopy;
  return (
    <>
      <JsonLd data={[organizationSchema(), localBusinessSchema()]} />
      <Hero />
      <SnapStory />
      <ThreePaths />
      <Marquee items={styles} />

      <Section tone="white" labelledBy="benefits-heading">
        <SectionHeading id="benefits-heading" eyebrow={benefits.eyebrow} title={benefits.title} />
        <BenefitsGrid />
      </Section>

      <Section tone="sand-50" labelledBy="schedule-heading">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            id="schedule-heading"
            eyebrow={schedule.eyebrow}
            title={schedule.title}
            text={schedule.text}
            className="mb-0"
          />
          <Button href="/classes" variant="secondary" className="shrink-0">
            Full schedule
          </Button>
        </div>
        <div className="mt-10">
          <WeeklySchedulePreview />
        </div>
      </Section>

      <Section labelledBy="focus-heading">
        <SectionHeading id="focus-heading" eyebrow={focus.eyebrow} title={focus.title} />
        <ExploreByFocus />
      </Section>

      <WorkshopStrip />
      <MountainReveal />
      <RetreatHighlights />
      <StatsBand />
      <TeacherStrip />
      <WellnessHighlights />

      <Section tone="sage" labelledBy="testimonials-heading">
        <SectionHeading
          id="testimonials-heading"
          eyebrow={t.eyebrow}
          title={t.title}
          align="center"
        />
        <TestimonialCarousel items={testimonials} />
      </Section>

      <FreePlanCTA />
      <JournalPreview />
      <CTABand title={cta.title} text={cta.text} primary={cta.primary} secondary={cta.secondary} />
    </>
  );
}
