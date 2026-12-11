import { pricingFaqs } from "@/data/pricing";
import { FAQList } from "@/components/shared/FAQList";

export function PricingFAQ() {
  return (
    <FAQList
      items={pricingFaqs}
      eyebrow="Pricing questions"
      title="Good to know"
      id="pricing-faq-heading"
    />
  );
}
