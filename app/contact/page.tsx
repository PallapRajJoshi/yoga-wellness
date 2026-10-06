import { Suspense } from "react";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { contact } from "@/data/contact";
import { site } from "@/data/site";
import { createMetadata } from "@/lib/seo";
import { Reveal } from "@/components/animations/Reveal";
import { ScaleInImage } from "@/components/animations/ScaleInImage";
import { WordReveal } from "@/components/animations/WordReveal";
import { Container } from "@/components/ui/Container";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { ContactForm } from "@/components/sections/contact/ContactForm";

export const metadata = createMetadata({ ...contact.seo, path: "/contact" });

export default function ContactPage() {
  const { hero, details } = contact;
  const c = site.contact;
  const rows = [
    { icon: Phone, label: c.phone, href: c.phoneHref },
    { icon: MessageCircle, label: "Message us on WhatsApp", href: c.whatsapp },
    { icon: Mail, label: c.email, href: `mailto:${c.email}` },
    { icon: MapPin, label: `${c.address.street}, ${c.address.city}, ${c.address.region} ${c.address.postalCode}` },
  ];

  return (
    <section aria-labelledby="page-title" className="bg-gradient-move pb-20 pt-32 md:pb-28 md:pt-40">
      <Container>
        <div className="max-w-3xl">
          <Reveal immediate distance={12}>
            <span className="eyebrow">{hero.eyebrow}</span>
          </Reveal>
          <WordReveal as="h1" id="page-title" immediate delay={0.1} text={hero.title} className="mt-6 text-display-lg" />
          <Reveal immediate delay={0.4} className="mt-6">
            <p className="lead">{hero.text}</p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <Reveal immediate delay={0.5} className="lg:col-span-7">
            {/* useSearchParams needs a Suspense boundary for static rendering */}
            <Suspense fallback={<div className="h-[36rem] rounded-4xl bg-cream-50" />}>
              <ContactForm />
            </Suspense>
          </Reveal>
          <div className="space-y-6 lg:col-span-5">
            <ScaleInImage src={hero.image.src} alt={hero.image.alt} priority className="aspect-[4/3] rounded-4xl" sizes="(min-width: 1024px) 40vw, 100vw" />
            <Reveal delay={0.1} className="rounded-4xl bg-cream-50 p-7 ring-1 ring-forest/5">
              <h2 className="text-2xl">{details.title}</h2>
              <ul className="mt-5 space-y-4">
                {rows.map(({ icon: I, label, href }) => (
                  <li key={label} className="flex items-start gap-3">
                    <I className="mt-1 size-5 shrink-0 text-sage-600" aria-hidden="true" />
                    {href ? <a href={href} className="break-words hover:underline">{label}</a> : <span>{label}</span>}
                  </li>
                ))}
              </ul>
              <h3 className="mt-7 flex items-center gap-2 font-sans text-sm font-semibold uppercase tracking-[0.16em] text-sage-700">
                <Clock className="size-4" aria-hidden="true" /> {details.hoursTitle}
              </h3>
              <dl className="mt-3 space-y-1.5">
                {c.hours.map((h) => (
                  <div key={h.days} className="flex justify-between gap-4">
                    <dt>{h.days}</dt>
                    <dd className="text-forest-600">{h.time}</dd>
                  </div>
                ))}
              </dl>
              <ul className="mt-6 flex gap-3" aria-label="Social media">
                {site.social.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="grid size-11 place-items-center rounded-full ring-1 ring-forest/15 transition-colors hover:bg-sand-200">
                      <SocialIcon name={s.icon} />
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
