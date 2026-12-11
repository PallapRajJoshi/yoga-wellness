import { Check } from "lucide-react";
import { privateSessionsPage as copy } from "@/data/pages";
import { privateHowItWorks, privateSessions, privateWhoItSuits } from "@/data/privateSessions";
import { teachers } from "@/data/teachers";
import { formatPrice } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, privateSessionsSchema } from "@/lib/schema";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProcessSteps } from "@/components/motion/ProcessSteps";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { CTABand } from "@/components/shared/CTABand";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/shared/PageHero";
import { TeacherCarousel } from "@/components/teachers/TeacherCarousel";

export const metadata = pageMetadata({ ...copy.meta, path: "/private-sessions" });

export default function PrivateSessionsPage() {
  const crumbs = [
    { name: "Classes", path: "/classes" },
    { name: "Private sessions", path: "/private-sessions" },
  ];
  const oneToOne = teachers.filter((t) => t.offersPrivate);
  const callHref = "/contact?topic=private&call=1";

  return (
    <>
      <JsonLd data={[privateSessionsSchema(privateSessions), breadcrumbSchema(crumbs)]} />
      <PageHero eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} crumbs={crumbs} />

      <Section tone="sand-50" labelledBy="options-heading">
        <SectionHeading id="options-heading" eyebrow="Options" title="Choose your session" />
        <Stagger as="ul" className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {privateSessions.map((p) => (
            <StaggerItem as="li" key={p.id}>
              <article
                className={cn(
                  "relative flex h-full flex-col rounded-[var(--radius-card)] p-7 transition-[transform,box-shadow] duration-500 ease-[var(--ease-calm)] hover:-translate-y-1",
                  p.highlighted
                    ? "bg-charcoal text-white"
                    : "bg-white hover:shadow-[0_24px_48px_-28px_rgb(46_46_46/0.3)]",
                )}
              >
                {p.highlighted && (
                  <Badge tone="terracotta" className="absolute right-6 top-6">
                    Most booked
                  </Badge>
                )}
                <h3 className="pr-24 text-3xl">{p.title}</h3>
                <p
                  className={cn(
                    "mt-2 text-base",
                    p.highlighted ? "text-white/85" : "text-charcoal/80",
                  )}
                >
                  {p.description}
                </p>
                <p className="mt-6 flex items-baseline gap-2">
                  <span className="font-display text-5xl">
                    {p.price === null ? "On request" : formatPrice(p.price)}
                  </span>
                  {p.price !== null && (
                    <span
                      className={cn(
                        "text-sm",
                        p.highlighted ? "text-white/85" : "text-charcoal/75",
                      )}
                    >
                      {p.unit}
                    </span>
                  )}
                </p>
                {p.extra && (
                  <p
                    className={cn(
                      "mt-1 text-sm",
                      p.highlighted ? "text-white/85" : "text-charcoal/75",
                    )}
                  >
                    or {p.extra}
                  </p>
                )}
                <ul className="mt-6 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3 text-base">
                      <Check
                        aria-hidden
                        className={cn(
                          "mt-1 size-4 shrink-0",
                          p.highlighted ? "text-sage" : "text-sage-deep",
                        )}
                      />{" "}
                      {f}
                    </li>
                  ))}
                </ul>
                <Button
                  href={`${callHref}&option=${p.id}`}
                  variant={p.highlighted ? "primary" : "secondary"}
                  className="mt-8 w-full"
                >
                  {p.cta}
                </Button>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section labelledBy="how-heading">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <SectionHeading
            id="how-heading"
            eyebrow="How it works"
            title="Four simple steps"
            className="lg:sticky lg:top-28 lg:self-start"
          />
          <ProcessSteps steps={privateHowItWorks} />
        </div>
      </Section>

      <Section tone="sage" labelledBy="suits-heading">
        <SectionHeading id="suits-heading" eyebrow="Who it suits" title="Made for real lives" />
        <Stagger as="ul" className="grid gap-6 md:grid-cols-3">
          {privateWhoItSuits.map((w) => (
            <StaggerItem
              as="li"
              key={w.title}
              className="rounded-[var(--radius-card)] bg-white p-7"
            >
              <h3 className="text-3xl">{w.title}</h3>
              <p className="mt-2 text-base text-charcoal/85">{w.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section tone="white" labelledBy="pick-heading" className="overflow-hidden">
        <SectionHeading
          id="pick-heading"
          eyebrow="Choose your teacher"
          title="Teachers who offer 1:1"
          text="Every one of them is happy to start with a free call. Tap a teacher to read their story."
          className="mb-0"
        />
        <TeacherCarousel teachers={oneToOne} label="Teachers who offer private sessions" />
      </Section>

      <CTABand
        title={copy.cta.title}
        text={copy.cta.text}
        primary={{ label: copy.cta.label, href: callHref }}
        secondary={{ label: "Chat on WhatsApp", href: "whatsapp" }}
      />
    </>
  );
}
