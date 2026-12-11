import { teachersPage as copy } from "@/data/pages";
import { teachers } from "@/data/teachers";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, personSchema } from "@/lib/schema";
import { Section } from "@/components/ui/Section";
import { Parallax } from "@/components/motion/Parallax";
import { CTABand } from "@/components/shared/CTABand";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/shared/PageHero";
import { TeacherGrid } from "@/components/teachers/TeacherGrid";

export const metadata = pageMetadata({ ...copy.meta, path: "/teachers" });

export default function TeachersPage() {
  const crumbs = [{ name: "Teachers", path: "/teachers" }];
  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs), ...teachers.map(personSchema)]} />
      <PageHero eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} crumbs={crumbs}>
        <Parallax offset={20} className="mt-10 text-sage">
          <svg
            aria-hidden
            viewBox="0 0 1200 80"
            preserveAspectRatio="none"
            className="h-14 w-full md:h-20"
          >
            <path
              d="M0 70 L110 48 L180 58 L290 22 L370 44 L460 14 L550 40 L630 30 L750 6 L840 36 L920 28 L1020 50 L1110 24 L1200 46"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </Parallax>
      </PageHero>
      <Section tone="sand-50" labelledBy="helper-heading">
        <TeacherGrid />
      </Section>
      <CTABand
        id="teach-heading"
        title={copy.teach.title}
        text={copy.teach.text}
        primary={{ label: copy.teach.label, href: "/contact?topic=teaching" }}
        secondary={{ label: "Chat on WhatsApp", href: "whatsapp" }}
      />
    </>
  );
}
