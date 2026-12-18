import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getRetreat, retreats } from "@/data/retreats";
import { getTeacher } from "@/data/teachers";
import { getTestimonials } from "@/data/testimonials";
import { formatDateRange, formatPrice } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, eventSchema, faqSchema } from "@/lib/schema";
import type { Teacher } from "@/types";
import { Sparkles } from "lucide-react";
import { Accordion } from "@/components/ui/Accordion";
import { Badge } from "@/components/ui/Badge";
import { HealthNote } from "@/components/shared/HealthNote";
import { Container } from "@/components/ui/Container";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { IncludedList } from "@/components/retreats/IncludedList";
import { Itinerary } from "@/components/retreats/Itinerary";
import { RetreatBookingPanel } from "@/components/retreats/RetreatBookingPanel";
import { RoomPricing } from "@/components/retreats/RoomPricing";
import { CTABand } from "@/components/shared/CTABand";
import { JsonLd } from "@/components/shared/JsonLd";
import { TeacherCard } from "@/components/shared/TeacherCard";
import { TestimonialCard } from "@/components/shared/TestimonialCard";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return retreats.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const r = getRetreat(slug);
  if (!r) return {};
  return pageMetadata({
    title:
      `${r.title} | Wellness with Jayanti`.length <= 60
        ? `${r.title} | Wellness with Jayanti`
        : r.title,
    description: r.summary.slice(0, 155),
    path: `/retreats/${r.slug}`,
    image: r.image.src,
  });
}

function Block({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className="scroll-mt-28">
      <h2 id={id} className="mb-6 text-4xl md:text-5xl">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default async function RetreatPage({ params }: Params) {
  const { slug } = await params;
  const r = getRetreat(slug);
  if (!r) notFound();

  const team = r.teacherSlugs.map(getTeacher).filter((t): t is Teacher => Boolean(t));
  const reviews = getTestimonials(r.reviewIds);
  const crumbs = [
    { name: "Retreats", path: "/retreats" },
    { name: r.title, path: `/retreats/${r.slug}` },
  ];
  const facts = [
    { label: "Dates", value: formatDateRange(r.startDate, r.endDate) },
    { label: "Location", value: r.location },
    { label: "Length", value: `${r.nights + 1} days, ${r.nights} nights` },
    { label: "From", value: `${formatPrice(r.fromPrice)} per person` },
    { label: "Spaces left", value: `${r.spacesLeft} of ${r.capacity}` },
  ];

  return (
    <>
      <JsonLd data={[eventSchema(r), breadcrumbSchema(crumbs), faqSchema(r.faqs)]} />

      <section
        aria-labelledby="page-title"
        className="relative isolate flex min-h-[78svh] items-end overflow-hidden bg-charcoal text-white"
      >
        <Parallax offset={70} className="absolute -inset-y-20 inset-x-0 -z-10">
          <Image
            src={r.image.src}
            alt={r.image.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </Parallax>
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-t from-charcoal/85 via-charcoal/30 to-charcoal/40"
        />
        <Container className="pb-14 pt-40 md:pb-20">
          <nav aria-label="Breadcrumb" className="mb-5 text-sm text-white/90">
            <Link href="/retreats" className="hover:underline">
              ← All retreats
            </Link>
          </nav>
          <p className="eyebrow text-white">{r.region}</p>
          <h1 id="page-title" className="mt-3 max-w-4xl text-[3.25rem] leading-[1.02] md:text-7xl">
            {r.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white/95 md:text-xl">{r.summary}</p>
        </Container>
      </section>

      <div className="border-b border-charcoal/10 bg-white">
        <Container>
          <dl className="grid grid-cols-2 gap-6 py-8 md:grid-cols-5">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="eyebrow">{f.label}</dt>
                <dd className="mt-1 text-base font-medium">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </div>

      <div className="grain bg-sand py-16 md:py-24">
        <Container className="grid gap-14 lg:grid-cols-[1fr_360px] lg:gap-16">
          <div className="flex min-w-0 flex-col gap-20">
            <Block id="overview" title="Overview">
              <Reveal className="measure space-y-5">
                {r.overview.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </Reveal>
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {r.gallery.map((img) => (
                  <div
                    key={img.src}
                    className="group relative aspect-[4/3] overflow-hidden rounded-[var(--radius-image)]"
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(min-width: 1024px) 380px, 46vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                ))}
              </div>
            </Block>

            <Block id="highlights" title="Highlights">
              <ul className="grid gap-3 sm:grid-cols-2">
                {r.highlights.map((h) => (
                  <li key={h} className="flex gap-3 rounded-2xl bg-white p-4">
                    <Sparkles aria-hidden className="mt-0.5 size-5 shrink-0 text-leaf" /> {h}
                  </li>
                ))}
              </ul>
              <h3 className="mt-8 text-2xl">Good for</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {r.goodFor.map((g) => (
                  <li key={g}>
                    <Badge tone="sage" className="px-4 py-1.5 text-base">
                      {g}
                    </Badge>
                  </li>
                ))}
              </ul>
              <HealthNote className="mt-8" />
            </Block>

            <Block id="itinerary" title="Day by day">
              <Itinerary days={r.itinerary} />
            </Block>

            <Block id="included" title="What is included">
              <IncludedList included={r.included} notIncluded={r.notIncluded} />
            </Block>

            <Block id="rooms" title="Rooms and prices">
              <RoomPricing rooms={r.rooms} />
            </Block>

            <Block id="teachers" title="Your teachers">
              <ul className="grid gap-8 sm:grid-cols-2">
                {team.map((t) => (
                  <li key={t.slug}>
                    <TeacherCard teacher={t} />
                  </li>
                ))}
              </ul>
            </Block>

            <Block id="travel" title="Getting there">
              <ul className="measure list-disc space-y-3 pl-5">
                {r.travel.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </Block>

            <Block id="retreat-faq" title="Questions">
              <Accordion items={r.faqs} />
            </Block>

            {reviews.length > 0 && (
              <Block id="reviews" title="From past guests">
                <ul className="grid gap-6 md:grid-cols-2">
                  {reviews.map((t) => (
                    <li key={t.id}>
                      <TestimonialCard testimonial={t} />
                    </li>
                  ))}
                </ul>
              </Block>
            )}
          </div>

          <div className="lg:row-start-1 lg:col-start-2">
            <RetreatBookingPanel retreat={r} />
          </div>
        </Container>
      </div>

      <CTABand
        title="Still deciding?"
        text="Book a free 15-minute call and ask us anything. No pressure, just a friendly chat."
        primary={{
          label: "Book a free call",
          href: `/contact?topic=retreats&retreat=${r.slug}&call=1`,
        }}
        secondary={{ label: "Ask on WhatsApp", href: "whatsapp" }}
      />
    </>
  );
}
