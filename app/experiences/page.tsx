import { experiences } from "@/data/experiences";
import { createMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/shared/PageHero";
import { CategoryGrid, NewsletterCta } from "@/components/sections/experiences/ExperienceSections";
import { EventsList } from "@/components/sections/experiences/EventsList";
import { Gallery } from "@/components/sections/experiences/Gallery";
import { CorporateForm } from "@/components/sections/experiences/CorporateForm";

export const metadata = createMetadata({ ...experiences.seo, path: "/experiences" });

export default function ExperiencesPage() {
  const { hero } = experiences;
  return (
    <>
      <PageHero layout="scale" eyebrow={hero.eyebrow} title={hero.title} text={hero.text} image={hero.image} primary={hero.primary} secondary={hero.secondary} />
      <CategoryGrid />
      <EventsList />
      <Gallery />
      <CorporateForm />
      <NewsletterCta />
    </>
  );
}
