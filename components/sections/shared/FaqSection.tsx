import type { Faq } from "@/data/types";
import { faqJsonLd } from "@/lib/seo";
import { Reveal } from "@/components/animations/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/ui/JsonLd";
import { SectionHeading } from "@/components/ui/SectionHeading";

type FaqSectionProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  items: Faq[];
  id?: string;
  large?: boolean;
  note?: string;
};

/** FAQ accordion with FAQPage structured data. */
export function FaqSection({ eyebrow = "Questions", title, description, items, id = "faq", large, note }: FaqSectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="py-20 md:py-28">
      <JsonLd data={faqJsonLd(items)} />
      <Container className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading id={`${id}-title`} eyebrow={eyebrow} title={title} description={description} size="md" />
          {note && (
            <Reveal delay={0.2} className="mt-6">
              <p className="text-sm text-forest-600">{note}</p>
            </Reveal>
          )}
        </div>
        <Reveal className="lg:col-span-8">
          <Accordion
            size={large ? "lg" : "md"}
            headingLevel={3}
            items={items.map((f, i) => ({ id: `q${i}`, title: f.question, content: <p>{f.answer}</p> }))}
          />
        </Reveal>
      </Container>
    </section>
  );
}
