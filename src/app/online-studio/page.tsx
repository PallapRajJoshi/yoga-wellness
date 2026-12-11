import { Check } from "lucide-react";
import { onlineStudioFaqs } from "@/data/faqs";
import { onlineStudioPage as copy } from "@/data/pages";
import { getClass } from "@/data/classes";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { BenefitsGrid } from "@/components/shared/BenefitsGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BreathingCircle } from "@/components/motion/BreathingCircle";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { ExploreByFocus } from "@/components/home/ExploreByFocus";
import { CTABand } from "@/components/shared/CTABand";
import { FAQList } from "@/components/shared/FAQList";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/shared/PageHero";
import { SampleVideo } from "@/components/shared/SampleVideo";

export const metadata = pageMetadata({ ...copy.meta, path: "/online-studio" });

export default function OnlineStudioPage() {
  const crumbs = [{ name: "Online Studio", path: "/online-studio" }];
  const meditation = getClass("meditation");
  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(onlineStudioFaqs)]} />
      <PageHero
        eyebrow={copy.eyebrow}
        title={copy.title}
        intro={copy.intro}
        image={copy.image}
        crumbs={crumbs}
      >
        <div className="mt-8 flex flex-wrap gap-4">
          <Button href="/pricing">{copy.cta.label}</Button>
          <Button href="/classes" variant="secondary">
            See live schedule
          </Button>
        </div>
      </PageHero>

      <Section tone="sand-50" labelledBy="focus-heading">
        <SectionHeading
          id="focus-heading"
          eyebrow="Explore by focus"
          title="Practise for how you feel"
        />
        <ExploreByFocus />
      </Section>

      <Section tone="white" labelledBy="benefits-heading">
        <SectionHeading
          id="benefits-heading"
          eyebrow="Why people practise with us"
          title="Simple practice, real roots"
        />
        <BenefitsGrid />
      </Section>

      <Section labelledBy="sample-heading">
        <SectionHeading
          id="sample-heading"
          eyebrow={copy.sample.eyebrow}
          title={copy.sample.title}
          text={copy.sample.text}
        />
        <Reveal>
          <SampleVideo
            poster={copy.sample.poster}
            src={copy.sample.videoSrc}
            title={copy.sample.title}
          />
        </Reveal>
      </Section>

      <Section tone="white" labelledBy="how-heading">
        <SectionHeading
          id="how-heading"
          eyebrow={copy.steps.eyebrow}
          title={copy.steps.title}
          align="center"
        />
        <Stagger as="ol" className="grid gap-6 md:grid-cols-3">
          {copy.steps.items.map((step, i) => (
            <StaggerItem
              as="li"
              key={step.title}
              className="rounded-[var(--radius-card)] bg-sand-50 p-8 text-center"
            >
              <span
                aria-hidden
                className="mx-auto grid size-16 place-items-center rounded-full bg-sage-100 font-display text-4xl text-terracotta"
              >
                {i + 1}
              </span>
              <h3 className="mt-5 text-3xl">{step.title}</h3>
              <p className="mt-2 text-base text-charcoal/85">{step.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section tone="sage" labelledBy="membership-heading">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              id="membership-heading"
              eyebrow={copy.highlights.eyebrow}
              title={copy.highlights.title}
              className="mb-8"
            />
            <ul className="grid gap-3 sm:grid-cols-2">
              {copy.highlights.items.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check aria-hidden className="mt-1 size-5 shrink-0 text-sage-deep" /> {item}
                </li>
              ))}
            </ul>
            <Button href="/pricing" className="mt-9">
              {copy.cta.label}
            </Button>
          </div>
          {meditation && (
            <Reveal className="rounded-[var(--radius-card)] bg-white p-8 text-center">
              <div className="flex justify-center">
                <BreathingCircle size="sm" />
              </div>
              <h3 className="mt-6 text-3xl">Daily {meditation.name}</h3>
              <p className="mx-auto mt-2 max-w-sm text-base text-charcoal/85">{meditation.short}</p>
            </Reveal>
          )}
        </div>
      </Section>

      <Section labelledBy="studio-faq-heading">
        <FAQList
          items={onlineStudioFaqs}
          eyebrow="Online questions"
          title="Before you begin"
          id="studio-faq-heading"
        />
      </Section>

      <CTABand
        title={copy.cta.title}
        text={copy.cta.text}
        primary={{ label: copy.cta.label, href: "/pricing" }}
      />
    </>
  );
}
