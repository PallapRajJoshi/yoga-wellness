import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { healthPrograms } from "@/data/healthPrograms";
import { jayantiHome } from "@/data/jayanti";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { Badge } from "@/components/ui/Badge";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { CTABand } from "@/components/shared/CTABand";
import { HealthNote } from "@/components/shared/HealthNote";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/shared/PageHero";
import { ServiceCategories } from "@/components/jayanti/ServiceCategories";

export const metadata = pageMetadata({
  title: "Wellness Services | Yoga, Nutrition & Healthy Ageing",
  description:
    "Yoga and meditation, diet and nutrition, healthy ageing and specialized nutrition support with Jayanti. Explore every service and start an assessment.",
  path: "/services",
});

const groups = ["Diet & Nutrition", "Specialized Wellness", "Healthy Ageing"] as const;

export default function ServicesPage() {
  const crumbs = [{ name: "Services", path: "/services" }];
  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs)]} />
      <PageHero
        eyebrow={jayantiHome.services.eyebrow}
        title={jayantiHome.services.title}
        intro={jayantiHome.services.text}
        crumbs={crumbs}
      />
      <Section tone="sand-50" labelledBy="categories-heading">
        <h2 id="categories-heading" className="sr-only">
          Service categories
        </h2>
        <ServiceCategories />
      </Section>

      <Section id="specialized" tone="sand" labelledBy="programs-heading" className="scroll-mt-20">
        <SectionHeading
          id="programs-heading"
          eyebrow="Individual programs"
          title="Programs with a personal assessment"
          text="Each program has its own page and a short assessment, so Jayanti can prepare for your consultation."
        />
        {groups.map((group) => (
          <div key={group} className="mt-10 first:mt-0">
            <h3 className="mb-5 text-2xl">{group}</h3>
            <Stagger as="ul" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {healthPrograms
                .filter((p) => p.group === group)
                .map((p) => (
                  <StaggerItem as="li" key={p.slug}>
                    <Link
                      href={`/health-programs/${p.slug}`}
                      className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] bg-white transition-[transform,box-shadow] duration-500 ease-[var(--ease-calm)] hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgb(46_46_46/0.3)]"
                    >
                      <span className="relative block aspect-[16/9] overflow-hidden">
                        <Image
                          src={p.image.src}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        {p.medical && (
                          <Badge tone="white" className="absolute left-4 top-4">
                            Alongside your doctor
                          </Badge>
                        )}
                      </span>
                      <span className="flex flex-1 flex-col p-6">
                        <span className="font-display text-2xl leading-tight">{p.title}</span>
                        <span className="mt-2 flex-1 text-base text-charcoal/80">{p.summary}</span>
                        <span className="mt-4 inline-flex items-center gap-2 font-semibold text-terracotta-deep">
                          View program and assessment
                          <ArrowRight
                            aria-hidden
                            className="size-4 transition-transform group-hover:translate-x-1"
                          />
                        </span>
                      </span>
                    </Link>
                  </StaggerItem>
                ))}
            </Stagger>
          </div>
        ))}
        <HealthNote className="mx-auto mt-12 max-w-3xl" />
      </Section>

      <CTABand
        title="Not sure where to begin?"
        text="Book a free consultation and Jayanti will help you choose the right service."
        primary={{ label: "Book free consultation", href: "/consultation" }}
        secondary={{ label: "Chat on WhatsApp", href: "whatsapp" }}
      />
    </>
  );
}
