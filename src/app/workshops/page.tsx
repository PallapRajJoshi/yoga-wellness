import { workshopsPage as copy } from "@/data/pages";
import { upcomingWorkshops } from "@/data/workshops";
import { getTeacher } from "@/data/teachers";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, workshopEventSchema } from "@/lib/schema";
import { Section } from "@/components/ui/Section";
import { CTABand } from "@/components/shared/CTABand";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/shared/PageHero";
import { WorkshopList } from "@/components/workshops/WorkshopList";

export const metadata = pageMetadata({ ...copy.meta, path: "/workshops" });

export default function WorkshopsPage() {
  const crumbs = [
    { name: "Classes", path: "/classes" },
    { name: "Workshops", path: "/workshops" },
  ];
  const list = upcomingWorkshops();
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(crumbs),
          ...list.map((w) => workshopEventSchema(w, getTeacher(w.teacherSlug))),
        ]}
      />
      <PageHero eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} crumbs={crumbs} />
      <Section tone="sand-50" labelledBy="list-heading">
        <h2 id="list-heading" className="sr-only">
          Upcoming workshops
        </h2>
        <WorkshopList workshops={list} />
      </Section>
      <CTABand
        title="Members join a workshop every month"
        text="One live workshop each month is included in the Online Membership."
        primary={{ label: "Explore the Online Studio", href: "/online-studio" }}
        secondary={{ label: "Ask a question", href: "whatsapp" }}
      />
    </>
  );
}
