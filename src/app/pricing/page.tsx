import { Info } from "lucide-react";
import { pricingPage as copy } from "@/data/pages";
import { pricingFaqs, pricingPlans, retreatDepositNote } from "@/data/pricing";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, offersSchema } from "@/lib/schema";
import { Section } from "@/components/ui/Section";
import { PricingFAQ } from "@/components/pricing/PricingFAQ";
import { PricingPlans } from "@/components/pricing/PricingPlans";
import { CTABand } from "@/components/shared/CTABand";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/shared/PageHero";

export const metadata = pageMetadata({ ...copy.meta, path: "/pricing" });

export default function PricingPage() {
  const crumbs = [{ name: "Pricing", path: "/pricing" }];
  return (
    <>
      <JsonLd
        data={[offersSchema(pricingPlans), breadcrumbSchema(crumbs), faqSchema(pricingFaqs)]}
      />
      <PageHero eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} crumbs={crumbs} />
      <Section tone="sand-50" labelledBy="plans-heading">
        <h2 id="plans-heading" className="sr-only">
          Plans
        </h2>
        <PricingPlans />
        <p className="mx-auto mt-12 flex max-w-3xl items-start gap-3 rounded-2xl bg-white p-5 text-base">
          <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-sage-deep" />
          {retreatDepositNote}
        </p>
      </Section>
      <Section labelledBy="pricing-faq-heading">
        <PricingFAQ />
      </Section>
      <CTABand
        title="Try a week, on us"
        text="Start the Online Membership with seven free days. Cancel any time."
        primary={{ label: "Start 7-day free trial", href: "/online-studio" }}
        secondary={{ label: "Ask a question", href: "whatsapp" }}
      />
    </>
  );
}
