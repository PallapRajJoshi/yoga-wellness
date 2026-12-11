import { classes, whatToExpect } from "@/data/classes";
import { classesPage } from "@/data/pages";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { whatsappLink } from "@/lib/whatsapp";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { ScheduleFilters } from "@/components/classes/ScheduleFilters";
import { ClassStyleCard } from "@/components/classes/ClassStyleCard";
import { CTABand } from "@/components/shared/CTABand";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/shared/PageHero";

export const metadata = pageMetadata({ ...classesPage.meta, path: "/classes" });

export default function ClassesPage() {
  const crumbs = [{ name: "Classes", path: "/classes" }];
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero
        eyebrow={classesPage.eyebrow}
        title={classesPage.title}
        intro={classesPage.intro}
        crumbs={crumbs}
      />

      <Section tone="sand-50" id="schedule" labelledBy="week-heading">
        <SectionHeading
          id="week-heading"
          eyebrow="Weekly schedule"
          title="This week on the mat"
          text="Choose a focus, style or time. Online classes also show the time where you are."
        />
        <ScheduleFilters />
      </Section>

      <Section tone="sage" labelledBy="expect-heading">
        <SectionHeading
          id="expect-heading"
          eyebrow={whatToExpect.eyebrow}
          title={whatToExpect.title}
        />
        <Stagger as="ol" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whatToExpect.items.map((item, i) => (
            <StaggerItem
              as="li"
              key={item.title}
              className="rounded-[var(--radius-card)] bg-white p-6"
            >
              <span aria-hidden className="font-display text-5xl text-terracotta">
                {i + 1}
              </span>
              <h3 className="mt-3 text-2xl">{item.title}</h3>
              <p className="mt-2 text-base text-charcoal/85">{item.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section id="styles" labelledBy="styles-heading">
        <SectionHeading
          id="styles-heading"
          eyebrow={classesPage.stylesEyebrow}
          title={classesPage.stylesTitle}
        />
        <Stagger as="ul" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {classes.map((cls) => (
            <StaggerItem as="li" key={cls.slug}>
              <ClassStyleCard cls={cls} />
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <CTABand
        secondary={{ label: "Private sessions", href: "/private-sessions" }}
        title={classesPage.cta.title}
        text={classesPage.cta.text}
        primary={{
          label: classesPage.cta.label,
          href: whatsappLink("Namaste! Could you help me choose my first class?"),
        }}
      />
    </>
  );
}
