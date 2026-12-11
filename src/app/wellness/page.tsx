import { Info } from "lucide-react";
import { wellnessPage as copy } from "@/data/pages";
import { wellnessServices } from "@/data/wellness";
import { getTeacher } from "@/data/teachers";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";
import { Section } from "@/components/ui/Section";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { CTABand } from "@/components/shared/CTABand";
import { HealthNote } from "@/components/shared/HealthNote";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/shared/PageHero";
import { ServiceCard } from "@/components/wellness/ServiceCard";

export const metadata = pageMetadata({ ...copy.meta, path: "/wellness" });

export default function WellnessPage() {
  const crumbs = [{ name: "Wellness", path: "/wellness" }];
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(crumbs),
          ...wellnessServices.map((s) => serviceSchema(s, getTeacher(s.practitionerSlug))),
        ]}
      />
      <PageHero eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} crumbs={crumbs} />
      <Section tone="sand-50" labelledBy="services-heading">
        <h2 id="services-heading" className="sr-only">
          Wellness services
        </h2>
        <Stagger as="ul" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {wellnessServices.map((s) => (
            <StaggerItem as="li" key={s.slug}>
              <ServiceCard service={s} />
            </StaggerItem>
          ))}
        </Stagger>
        <div className="mx-auto mt-12 flex max-w-3xl flex-col gap-4">
          <p className="flex items-start gap-3 rounded-2xl bg-white p-5 text-base">
            <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-sage-deep" />
            {copy.note}
          </p>
          <HealthNote />
        </div>
      </Section>
      <CTABand
        title="Not sure where to start?"
        text="Tell us a little about what you would like more of, rest, routine or calm, and we will suggest a session."
        primary={{ label: "Contact us", href: "/contact?topic=wellness" }}
        secondary={{ label: "Chat on WhatsApp", href: "whatsapp" }}
      />
    </>
  );
}
