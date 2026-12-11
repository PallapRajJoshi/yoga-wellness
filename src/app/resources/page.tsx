import { jayantiHome } from "@/data/jayanti";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { Section } from "@/components/ui/Section";
import { CTABand } from "@/components/shared/CTABand";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/shared/PageHero";
import { ResourceGrid } from "@/components/jayanti/ResourceGrid";

export const metadata = pageMetadata({
  title: "Wellness Resources | Yoga, Nutrition & Recipes",
  description:
    "Educational resources on yoga, nutrition, healthy recipes, weight management, healthy ageing and more, from Jayanti.",
  path: "/resources",
});

export default function ResourcesPage() {
  const copy = jayantiHome.resources;
  const crumbs = [{ name: "Resources", path: "/resources" }];
  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs)]} />
      <PageHero eyebrow={copy.eyebrow} title={copy.title} intro={copy.text} crumbs={crumbs} />
      <Section tone="sand-50">
        <ResourceGrid />
      </Section>
      <CTABand
        title="Want guidance made for you?"
        text="Book a free consultation and Jayanti will point you to the right resources and programs."
        primary={{ label: "Book free consultation", href: "/consultation" }}
        secondary={{ label: "Explore nutrition", href: "/nutrition" }}
      />
    </>
  );
}
