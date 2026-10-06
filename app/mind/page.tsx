import { mind } from "@/data/mind";
import { createMetadata } from "@/lib/seo";
import { CursorGlow } from "@/components/animations/CursorGlow";
import { MindHero } from "@/components/sections/mind/MindHero";
import { PracticeCards } from "@/components/sections/mind/PracticeCards";
import { AmbientSection } from "@/components/sections/mind/AmbientSection";
import { BreathingWidget } from "@/components/sections/mind/BreathingWidget";
import { CtaBanner } from "@/components/sections/shared/CtaBanner";

export const metadata = createMetadata({ ...mind.seo, path: "/mind" });

export default function MindPage() {
  const { cta } = mind;
  return (
    <>
      {/* Desktop-only, reduced-motion aware cursor glow for this calmer page */}
      <CursorGlow />
      <MindHero />
      <PracticeCards />
      <AmbientSection />
      <BreathingWidget />
      <CtaBanner eyebrow={cta.eyebrow} title={cta.title} text={cta.text} primary={cta.primary} secondary={cta.secondary} />
    </>
  );
}
