import { home } from "@/data/home";
import { createMetadata } from "@/lib/seo";
import { HomeHero } from "@/components/sections/home/HomeHero";
import { BenefitsMarquee } from "@/components/sections/home/BenefitsMarquee";
import { PillarsGrid } from "@/components/sections/home/PillarsGrid";
import { StatsBand } from "@/components/sections/home/StatsBand";
import { AboutPreview } from "@/components/sections/home/AboutPreview";
import { TestimonialsPinned } from "@/components/sections/shared/TestimonialsPinned";
import { CtaBanner } from "@/components/sections/shared/CtaBanner";

export const metadata = createMetadata({ ...home.seo, path: "/" });

export default function HomePage() {
  const { testimonials, finalCta } = home;
  return (
    <>
      <HomeHero />
      <BenefitsMarquee />
      <PillarsGrid />
      <StatsBand />
      <AboutPreview />
      <TestimonialsPinned eyebrow={testimonials.eyebrow} title={testimonials.title} items={testimonials.items} />
      <CtaBanner
        id="final-cta"
        eyebrow={finalCta.eyebrow}
        title={finalCta.title}
        text={finalCta.text}
        primary={finalCta.primary}
        secondary={finalCta.secondary}
      />
    </>
  );
}
