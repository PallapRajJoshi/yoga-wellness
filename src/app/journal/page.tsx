import { journalPage as copy } from "@/data/pages";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { Section } from "@/components/ui/Section";
import { JournalBrowser } from "@/components/journal/JournalBrowser";
import { Glossary } from "@/components/journal/Glossary";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TeacherCard } from "@/components/shared/TeacherCard";
import { posts } from "@/data/posts";
import { teachers } from "@/data/teachers";
import { CTABand } from "@/components/shared/CTABand";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/shared/PageHero";

export const metadata = pageMetadata({ ...copy.meta, path: "/journal" });

export default function JournalPage() {
  const crumbs = [{ name: "Journal", path: "/journal" }];
  const authors = teachers.filter((t) => posts.some((p) => p.authorSlug === t.slug));
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} crumbs={crumbs} />
      <Section tone="sand-50" labelledBy="topics-heading">
        <JournalBrowser />
      </Section>
      <Section tone="white" labelledBy="glossary-heading">
        <Glossary />
      </Section>
      <Section labelledBy="authors-heading">
        <SectionHeading
          id="authors-heading"
          eyebrow="Our writers"
          title="Written by our teachers"
        />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {authors.map((t) => (
            <li key={t.slug}>
              <TeacherCard teacher={t} />
            </li>
          ))}
        </ul>
      </Section>
      <CTABand
        title="Seven gentle mornings"
        text="Our free 7-day morning plan, straight to your inbox."
        primary={{ label: "Get the free plan", href: "/free-7-day-plan" }}
      />
    </>
  );
}
