import { legalPages } from "@/data/pages";
import { formatDate } from "@/lib/format";
import { breadcrumbSchema } from "@/lib/schema";
import { Section } from "@/components/ui/Section";
import { CTABand } from "./CTABand";
import { JsonLd } from "./JsonLd";
import { PageHero } from "./PageHero";

export function LegalPage({ kind, path }: { kind: keyof typeof legalPages; path: string }) {
  const page = legalPages[kind];
  const crumbs = [{ name: page.title, path }];
  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero
        eyebrow="Policies"
        title={page.title}
        intro={`Last updated ${formatDate(page.updated)}.`}
        crumbs={crumbs}
      />
      <Section tone="sand-50">
        <div className="measure flex flex-col gap-10">
          {page.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="text-3xl md:text-4xl">{s.heading}</h2>
              {s.paragraphs.map((p, i) => (
                <p key={i} className="mt-3">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>
      </Section>
      <CTABand
        title="Questions about this policy?"
        text="We are happy to explain anything in plain words."
        primary={{ label: "Contact us", href: "/contact" }}
      />
    </>
  );
}
