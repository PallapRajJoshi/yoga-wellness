import { notFound } from "next/navigation";
import { Check, Clock, MapPin } from "lucide-react";
import { getWellnessService, wellnessServices } from "@/data/wellness";
import { firstName, getTeacher } from "@/data/teachers";
import { formatPrice } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { whatsappLink } from "@/lib/whatsapp";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProcessSteps } from "@/components/motion/ProcessSteps";
import { Reveal } from "@/components/motion/Reveal";
import { CTABand } from "@/components/shared/CTABand";
import { HealthNote } from "@/components/shared/HealthNote";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/shared/PageHero";
import { TeacherCard } from "@/components/shared/TeacherCard";
import { ServiceCard } from "@/components/wellness/ServiceCard";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return wellnessServices.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const s = getWellnessService(slug);
  if (!s) return {};
  const title = `${s.title} | YogaWellness`;
  return pageMetadata({
    title: title.length <= 60 ? title : s.title,
    description: `${s.summary} ${s.duration}, ${formatPrice(s.price)}. ${s.mode}.`.slice(0, 155),
    path: `/wellness/${s.slug}`,
    image: s.image.src,
  });
}

export default async function WellnessServicePage({ params }: Params) {
  const { slug } = await params;
  const s = getWellnessService(slug);
  if (!s) notFound();
  const practitioner = getTeacher(s.practitionerSlug);
  const others = wellnessServices.filter((o) => o.slug !== s.slug).slice(0, 3);
  const crumbs = [
    { name: "Wellness", path: "/wellness" },
    { name: s.title, path: `/wellness/${s.slug}` },
  ];
  const bookHref = `/contact?topic=wellness&service=${s.slug}`;

  return (
    <>
      <JsonLd
        data={[serviceSchema(s, practitioner), faqSchema(s.faqs), breadcrumbSchema(crumbs)]}
      />
      <PageHero
        eyebrow="Wellness"
        title={s.title}
        intro={s.summary}
        image={s.image}
        crumbs={crumbs}
      />

      <Section tone="sand-50" labelledBy="what-heading">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <div className="flex min-w-0 flex-col gap-16">
            <Reveal>
              <h2 id="what-heading" className="text-4xl md:text-5xl">
                What it is
              </h2>
              <p className="measure mt-6 text-lg text-charcoal/90">{s.whatItIs}</p>
            </Reveal>

            <section aria-labelledby="steps-heading">
              <h2 id="steps-heading" className="mb-8 text-4xl md:text-5xl">
                What a session looks like
              </h2>
              <ProcessSteps steps={s.steps} />
            </section>

            <Reveal as="section">
              <h2 id="suits-heading" className="text-4xl md:text-5xl">
                May suit you if
              </h2>
              <ul className="mt-6 space-y-3" aria-labelledby="suits-heading">
                {s.maySuitYouIf.map((m) => (
                  <li key={m} className="flex gap-3 text-lg">
                    <Check aria-hidden className="mt-1.5 size-5 shrink-0 text-sage-deep" /> {m}
                  </li>
                ))}
              </ul>
            </Reveal>

            {practitioner && (
              <section aria-labelledby="practitioner-heading">
                <h2 id="practitioner-heading" className="mb-6 text-4xl md:text-5xl">
                  Your practitioner
                </h2>
                <div className="grid items-start gap-6 sm:grid-cols-[240px_1fr]">
                  <TeacherCard teacher={practitioner} />
                  <div>
                    <p className="text-lg text-charcoal/90">{practitioner.bio}</p>
                    <blockquote className="mt-5 border-l-2 border-terracotta pl-5 font-display text-2xl italic">
                      <p>&ldquo;{practitioner.quote}&rdquo;</p>
                    </blockquote>
                  </div>
                </div>
              </section>
            )}

            <section aria-labelledby="faq-heading">
              <h2 id="faq-heading" className="mb-6 text-4xl md:text-5xl">
                Questions
              </h2>
              <Accordion items={s.faqs} />
            </section>
            <HealthNote />
          </div>

          <aside aria-label="Price and booking" className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[var(--radius-card)] bg-white p-7 shadow-[0_24px_48px_-32px_rgb(46_46_46/0.3)]">
              <p className="eyebrow">Price</p>
              <p className="mt-2 font-display text-6xl text-terracotta-deep">
                {formatPrice(s.price)}
              </p>
              <p className="text-base text-charcoal/75">{s.priceUnit}</p>
              <ul className="mt-6 space-y-2 border-t border-charcoal/10 pt-5 text-base">
                <li className="flex items-center gap-3">
                  <Clock aria-hidden className="size-4 text-sage-deep" /> {s.duration}
                </li>
                <li className="flex items-center gap-3">
                  <MapPin aria-hidden className="size-4 text-sage-deep" /> {s.mode}
                </li>
              </ul>
              <Button href={bookHref} className="mt-7 w-full">
                Book a session
              </Button>
              <Button
                href={whatsappLink(`Namaste! I would like to ask about the ${s.title}.`)}
                variant="whatsapp"
                className="mt-3 w-full"
              >
                Ask on WhatsApp
              </Button>
              {practitioner && (
                <p className="mt-4 text-center text-sm text-charcoal/75">
                  With {firstName(practitioner)}, a real person who replies.
                </p>
              )}
            </div>
          </aside>
        </div>
      </Section>

      <Section labelledBy="more-heading">
        <SectionHeading id="more-heading" eyebrow="Explore" title="More wellness sessions" />
        <ul className="grid gap-6 md:grid-cols-3">
          {others.map((o) => (
            <li key={o.slug}>
              <ServiceCard service={o} />
            </li>
          ))}
        </ul>
      </Section>

      <CTABand
        title={`Book your ${s.title.toLowerCase().replace(/ \(1:1\)$/, "")}`}
        text="Choose a time that suits you. We reply within one working day, Nepal time."
        primary={{ label: "Book a session", href: bookHref }}
        secondary={{ label: "Chat on WhatsApp", href: "whatsapp" }}
      />
    </>
  );
}
