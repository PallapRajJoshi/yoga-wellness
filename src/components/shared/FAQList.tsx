import type { FAQ } from "@/types";
import { Accordion } from "@/components/ui/Accordion";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FAQList({
  items,
  title = "Questions",
  eyebrow = "FAQ",
  id = "faq-heading",
}: {
  items: FAQ[];
  title?: string;
  eyebrow?: string;
  id?: string;
}) {
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
      <SectionHeading id={id} eyebrow={eyebrow} title={title} className="mb-0" />
      <Accordion items={items} />
    </div>
  );
}
