import Image from "next/image";
import { notFound } from "next/navigation";
import { Backpack, Check, Clock, Gauge, Info } from "lucide-react";
import { classes, getClass } from "@/data/classes";
import { dayLabel, schedule, sortSchedule } from "@/data/schedule";
import { teachers } from "@/data/teachers";
import { postsForClass, posts } from "@/data/posts";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, courseSchema } from "@/lib/schema";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Parallax } from "@/components/motion/Parallax";
import { ProcessSteps } from "@/components/motion/ProcessSteps";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { ClassCard } from "@/components/classes/ClassCard";
import { ClassStyleCard } from "@/components/classes/ClassStyleCard";
import { PostCard } from "@/components/journal/PostCard";
import { CTABand } from "@/components/shared/CTABand";
import { HealthNote } from "@/components/shared/HealthNote";
import { IntensityLeaves } from "@/components/shared/IntensityLeaves";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { JsonLd } from "@/components/shared/JsonLd";
import { TeacherCard } from "@/components/shared/TeacherCard";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return classes.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const c = getClass(slug);
  if (!c) return {};
  const title = `${c.name} Classes Online & Pokhara | YogaWellness`;
  return pageMetadata({
    title: title.length <= 60 ? title : `${c.name} Classes | YogaWellness`,
    description:
      `${c.short} ${c.level}, ${c.durationMinutes} minutes. Live online or in our Pokhara studio.`.slice(
        0,
        155,
      ),
    path: `/classes/${c.slug}`,
    image: c.image.src,
  });
}

export default async function ClassStylePage({ params }: Params) {
  const { slug } = await params;
  const c = getClass(slug);
  if (!c) notFound();

  const times = sortSchedule(schedule.filter((s) => s.classSlug === c.slug));
  const teacherSlugs = new Set(times.map((s) => s.teacherSlug));
  const team = teachers.filter((t) => teacherSlugs.has(t.slug));
  const related = postsForClass(c.slug);
  const relatedPosts = (
    related.length ? related : posts.filter((p) => p.category === "Start here")
  ).slice(0, 3);
  const others = classes.filter((o) => o.slug !== c.slug).slice(0, 3);
  const crumbs = [
    { name: "Classes", path: "/classes" },
    { name: c.name, path: `/classes/${c.slug}` },
  ];

  return (
    <>
      <JsonLd data={[courseSchema(c), breadcrumbSchema(crumbs)]} />
      <section aria-labelledby="page-title" className="grain bg-sand pt-32 md:pt-40">
        <Container className="pb-12">
          <Breadcrumbs crumbs={crumbs} className="mb-8" />
          <Reveal>
            <p className="eyebrow mb-4">Class style</p>
            <h1
              id="page-title"
              className="max-w-4xl text-[3rem] font-medium leading-[1.02] md:text-7xl"
            >
              {c.name}
            </h1>
            <p className="measure mt-5 text-lg text-charcoal/85 md:text-xl">{c.short}</p>
            <ul className="mt-6 flex flex-wrap items-center gap-2">
              <li>
                <Badge tone="white">
                  <Gauge aria-hidden className="size-3.5" /> {c.level}
                </Badge>
              </li>
              <li>
                <Badge tone="white">
                  <Clock aria-hidden className="size-3.5" /> {c.durationMinutes} minutes
                </Badge>
              </li>
              <li>
                <Badge tone="white">
                  <IntensityLeaves level={c.intensity} showLabel />
                </Badge>
              </li>
            </ul>
          </Reveal>
        </Container>
        <Container className="pb-4">
          <div className="relative aspect-[16/9] overflow-hidden rounded-[var(--radius-image)] md:aspect-[21/9]">
            <Parallax offset={40} className="absolute -inset-y-12 inset-x-0">
              <Image
                src={c.image.src}
                alt={c.image.alt}
                fill
                priority
                sizes="(min-width: 1200px) 1136px, 92vw"
                className="object-cover"
              />
            </Parallax>
          </div>
        </Container>
      </section>

      <Section tone="sand-50" labelledBy="about-heading">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <Reveal>
            <h2 id="about-heading" className="text-4xl md:text-5xl">
              About this class
            </h2>
            <p className="measure mt-6 text-lg text-charcoal/90">{c.description}</p>
            {c.extraNote && (
              <p className="mt-6 flex items-start gap-3 rounded-2xl bg-white p-4 text-base">
                <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-terracotta-deep" />{" "}
                {c.extraNote}
              </p>
            )}
            {c.healthNote && <HealthNote className="mt-6" />}
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col gap-6">
            <div className="rounded-[var(--radius-card)] bg-white p-7">
              <h3 className="text-2xl">Good for</h3>
              <ul className="mt-3 space-y-2">
                {c.goodFor.map((g) => (
                  <li key={g} className="flex gap-3">
                    <Check aria-hidden className="mt-1 size-4 shrink-0 text-sage-deep" /> {g}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[var(--radius-card)] bg-white p-7">
              <h3 className="flex items-center gap-2 text-2xl">
                <Backpack aria-hidden className="size-5 text-sage-deep" /> What to bring
              </h3>
              <ul className="mt-3 list-disc space-y-1 pl-5">
                {c.whatToBring.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section labelledBy="flow-heading">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <SectionHeading
            id="flow-heading"
            eyebrow="Step by step"
            title="What a class looks like"
            className="lg:sticky lg:top-28 lg:self-start"
          />
          <ProcessSteps steps={c.flow} />
        </div>
      </Section>

      <Section tone="sand-50" id="times" labelledBy="times-heading">
        <SectionHeading
          id="times-heading"
          eyebrow="This week"
          title={`${c.name} times`}
          text="Times in Nepal time. Online classes also show your local time."
        />
        {times.length === 0 ? (
          <p>No {c.name} classes this week. Message us and we will let you know when it returns.</p>
        ) : (
          <ul className="flex flex-col gap-3">
            {times.map((item) => (
              <li key={item.id}>
                <p className="eyebrow mb-2">{dayLabel(item.day)}</p>
                <ClassCard item={item} />
              </li>
            ))}
          </ul>
        )}
      </Section>

      {team.length > 0 && (
        <Section tone="white" labelledBy="team-heading">
          <SectionHeading
            id="team-heading"
            eyebrow="Your teachers"
            title={`Who teaches ${c.name}`}
          />
          <Stagger as="ul" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((t) => (
              <StaggerItem as="li" key={t.slug}>
                <TeacherCard teacher={t} detailed />
              </StaggerItem>
            ))}
          </Stagger>
        </Section>
      )}

      <Section labelledBy="posts-heading">
        <SectionHeading id="posts-heading" eyebrow="From the journal" title="Read before you go" />
        <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {relatedPosts.map((p) => (
            <li key={p.slug}>
              <PostCard post={p} />
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="sand-50" labelledBy="others-heading">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            id="others-heading"
            eyebrow="Explore"
            title="Other class styles"
            className="mb-0"
          />
          <Button href="/classes#styles" variant="secondary" className="shrink-0">
            All styles
          </Button>
        </div>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((o) => (
            <li key={o.slug}>
              <ClassStyleCard cls={o} />
            </li>
          ))}
        </ul>
      </Section>

      <CTABand
        title={`Try ${c.name}`}
        text="Your first class is free. Book a time that suits you, online or in Pokhara."
        primary={{ label: "Book your free class", href: "#times" }}
        secondary={{ label: "Ask on WhatsApp", href: "whatsapp" }}
      />
    </>
  );
}
