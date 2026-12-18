import Image from "next/image";
import { aboutPage as copy } from "@/data/pages";
import { getTeacher, teachers } from "@/data/teachers";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, organizationSchema } from "@/lib/schema";
import { cn } from "@/lib/utils";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { CTABand } from "@/components/shared/CTABand";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/shared/PageHero";
import { TeacherCard } from "@/components/shared/TeacherCard";
import { Button } from "@/components/ui/Button";
import { Parallax } from "@/components/motion/Parallax";
import { AboutJayanti } from "@/components/jayanti/AboutJayanti";
import { CertificateShowcase } from "@/components/jayanti/CertificateShowcase";

export const metadata = pageMetadata({ ...copy.meta, path: "/about" });

export default function AboutPage() {
  const crumbs = [{ name: "About", path: "/about" }];
  const founder = getTeacher(copy.founder.teacherSlug);
  return (
    <>
      <JsonLd data={[organizationSchema(), breadcrumbSchema(crumbs)]} />
      <PageHero eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} crumbs={crumbs} />

      <AboutJayanti />

      <Section tone="sand-50" labelledBy="story-heading">
        <h2 id="story-heading" className="sr-only">
          Our story
        </h2>
        <div className="flex flex-col gap-20 md:gap-28">
          {copy.story.map((block, i) => (
            <Reveal key={block.title} className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
              <div
                className={cn(
                  "group relative aspect-[4/5] overflow-hidden rounded-[var(--radius-image)]",
                  i % 2 === 1 && "md:order-2",
                )}
              >
                <Image
                  src={block.image.src}
                  alt={block.image.alt}
                  fill
                  sizes="(min-width: 768px) 560px, 92vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <div>
                <h3 className="text-4xl md:text-5xl">{block.title}</h3>
                <div className="measure mt-5 space-y-4 text-charcoal/90">
                  {block.text.map((p, j) => (
                    <p key={j}>{p}</p>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {founder && (
        <Section tone="white" labelledBy="founder-heading">
          <div className="grid items-center gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
            <Reveal className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-image)] bg-sage-100">
              <Parallax offset={30} className="absolute -inset-y-10 inset-x-0">
                <Image
                  src={founder.image.src}
                  alt={founder.image.alt}
                  fill
                  sizes="(min-width: 768px) 440px, 92vw"
                  className="object-cover"
                />
              </Parallax>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="eyebrow">{copy.founder.eyebrow}</p>
              <h2 id="founder-heading" className="mt-3 text-4xl md:text-5xl">
                {copy.founder.title}
              </h2>
              <div className="measure mt-6 space-y-4 text-lg text-charcoal/90">
                {founder.approach.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              <p className="mt-6 font-display text-2xl italic">
                {founder.name}, {founder.role}
              </p>
              <Button href={`/teachers/${founder.slug}`} variant="secondary" className="mt-6">
                Read {founder.name}&rsquo;s profile
              </Button>
            </Reveal>
          </div>
        </Section>
      )}

      <Section tone="sage" labelledBy="philosophy-heading">
        <Reveal className="mx-auto max-w-3xl text-center">
          <SectionHeading
            id="philosophy-heading"
            eyebrow={copy.philosophy.eyebrow}
            title={copy.philosophy.title}
            align="center"
            className="mb-6"
          />
          {copy.philosophy.text.map((p, i) => (
            <p
              key={i}
              className="mx-auto mt-4 max-w-2xl font-display text-2xl leading-snug md:text-3xl"
            >
              {p}
            </p>
          ))}
        </Reveal>
      </Section>

      <Section labelledBy="values-heading">
        <SectionHeading id="values-heading" eyebrow="What we value" title="Our values" />
        <Stagger as="ul" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {copy.values.map((v) => (
            <StaggerItem
              as="li"
              key={v.title}
              className="rounded-[var(--radius-card)] bg-white p-7 transition-transform duration-500 hover:-translate-y-1"
            >
              <h3 className="text-3xl">{v.title}</h3>
              <p className="mt-2 text-base text-charcoal/85">{v.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section tone="white" labelledBy="team-heading">
        <SectionHeading
          id="team-heading"
          eyebrow="Our teachers"
          title="The people you will practise with"
        />
        <Stagger as="ul" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {teachers
            .filter((t) => t.slug !== founder?.slug)
            .map((t) => (
              <StaggerItem as="li" key={t.slug}>
                <TeacherCard teacher={t} detailed />
              </StaggerItem>
            ))}
        </Stagger>
      </Section>

      <Section tone="sand-50" labelledBy="timeline-heading">
        <SectionHeading
          id="timeline-heading"
          eyebrow="The journey so far"
          title="Slowly, step by step"
        />
        <ol className="relative grid gap-8 border-l border-sage pl-8 md:grid-cols-3 md:border-l-0 md:border-t md:pl-0 md:pt-10">
          {copy.timeline.map((item) => (
            <Reveal as="li" key={item.year} className="relative">
              <span
                aria-hidden
                className="absolute -left-[calc(2rem+7px)] top-3 size-3.5 rounded-full border-2 border-sage bg-sand-50 md:-top-[calc(2.5rem+8px)] md:left-0"
              />
              <p className="font-display text-5xl text-leaf">{item.year}</p>
              <p className="mt-2 max-w-xs text-base">{item.text}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      <CertificateShowcase tone="white" />

      <CTABand
        title={copy.cta.title}
        text={copy.cta.text}
        primary={{ label: copy.cta.label, href: "/contact?call=1" }}
        secondary={{ label: "Chat on WhatsApp", href: "whatsapp" }}
      />
    </>
  );
}
