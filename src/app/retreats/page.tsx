import { retreatsPage as copy } from "@/data/pages";
import { retreats } from "@/data/retreats";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, eventSchema } from "@/lib/schema";
import { Section } from "@/components/ui/Section";
import { RetreatFilters } from "@/components/retreats/RetreatFilters";
import { CTABand } from "@/components/shared/CTABand";
import { HealthNote } from "@/components/shared/HealthNote";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/shared/PageHero";

export const metadata = pageMetadata({ ...copy.meta, path: "/retreats" });

export default async function RetreatsPage({
  searchParams,
}: {
  searchParams: Promise<{ month?: string }>;
}) {
  const { month } = await searchParams;
  const crumbs = [{ name: "Retreats", path: "/retreats" }];
  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), ...retreats.map(eventSchema)]} />
      <PageHero
        eyebrow={copy.eyebrow}
        title={copy.title}
        intro={copy.intro}
        image={copy.image}
        crumbs={crumbs}
      />
      <Section tone="sand-50" labelledBy="retreat-list-heading">
        <h2 id="retreat-list-heading" className="sr-only">
          Upcoming retreats
        </h2>
        <RetreatFilters initialMonth={month} />
        <HealthNote className="mt-12 max-w-3xl" />
      </Section>
      <CTABand
        title={copy.cta.title}
        text={copy.cta.text}
        primary={{ label: copy.cta.label, href: "/contact?topic=retreats&call=1" }}
        secondary={{ label: "Ask on WhatsApp", href: "whatsapp" }}
      />
    </>
  );
}
