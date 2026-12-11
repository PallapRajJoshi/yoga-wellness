import { faqPage as copy } from "@/data/pages";
import { allFaqs, faqGroups } from "@/data/faqs";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { Section } from "@/components/ui/Section";
import { FAQSearch } from "@/components/faq/FAQSearch";
import { CTABand } from "@/components/shared/CTABand";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/shared/PageHero";

export const metadata = pageMetadata({ ...copy.meta, path: "/faq" });

export default function FAQPage() {
  const crumbs = [{ name: "FAQ", path: "/faq" }];
  return (
    <>
      <JsonLd data={[faqSchema(allFaqs), breadcrumbSchema(crumbs)]} />
      <PageHero eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} crumbs={crumbs}>
        <nav aria-label="FAQ topics" className="mt-8">
          <ul className="flex flex-wrap gap-2">
            {faqGroups.map((g) => (
              <li key={g.id}>
                <a
                  href={`#${g.id}`}
                  className="inline-flex min-h-11 items-center rounded-full bg-white px-5 text-base font-medium hover:bg-sage-100"
                >
                  {g.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>
      <Section tone="sand-50">
        <FAQSearch groups={faqGroups} />
      </Section>
      <CTABand
        title="Still wondering?"
        text="Send us a message. A real person will reply, usually within a day."
        primary={{ label: "Contact us", href: "/contact" }}
        secondary={{ label: "Chat on WhatsApp", href: "whatsapp" }}
      />
    </>
  );
}
