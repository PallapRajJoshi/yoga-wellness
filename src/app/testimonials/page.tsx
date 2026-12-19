import { testimonialsPage as copy } from "@/data/pages";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { Section } from "@/components/ui/Section";
import { CTABand } from "@/components/shared/CTABand";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/shared/PageHero";
import { TestimonialGrid } from "@/components/testimonials/TestimonialGrid";
import { getSiteTestimonials } from "@/models/testimonialModel";

export const metadata = pageMetadata({ ...copy.meta, path: "/testimonials" });

/** Re-check Supabase every five minutes; saving in the admin refreshes this page at once. */
export const revalidate = 300;

export default async function TestimonialsPage() {
  const items = await getSiteTestimonials();
  const crumbs = [{ name: "Testimonials", path: "/testimonials" }];
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} crumbs={crumbs} />
      <Section tone="sand-50" labelledBy="stories-heading">
        <h2 id="stories-heading" className="sr-only">
          All testimonials
        </h2>
        <TestimonialGrid testimonials={items} />
      </Section>
      <CTABand
        title="Begin your own story"
        text="Your first class is the hardest step. We will make it a gentle one."
        primary={{ label: "Book a class", href: "/classes" }}
        secondary={{ label: "Explore retreats", href: "/retreats" }}
      />
    </>
  );
}
