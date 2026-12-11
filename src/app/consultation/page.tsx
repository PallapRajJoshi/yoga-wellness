import { CalendarCheck, Clock, MessageCircle, ShieldCheck } from "lucide-react";
import { jayantiHome } from "@/data/jayanti";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { Section } from "@/components/ui/Section";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/shared/PageHero";
import { ConsultationForm } from "@/components/health/ConsultationForm";

export const metadata = pageMetadata({
  title: "Book a Free Wellness Consultation",
  description:
    "Book a free, no-pressure wellness consultation with Jayanti for yoga, nutrition, healthy ageing or specialized nutrition support.",
  path: "/consultation",
});

const points = [
  {
    icon: Clock,
    title: "A relaxed conversation",
    text: "By phone or video call, at a time that suits you.",
  },
  {
    icon: CalendarCheck,
    title: "No obligation",
    text: "Ask questions and decide in your own time.",
  },
  { icon: ShieldCheck, title: "Private", text: "Your details are only used to arrange your call." },
  { icon: MessageCircle, title: "Simple booking", text: "We reply on WhatsApp to confirm a time." },
];

export default async function ConsultationPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service = "" } = await searchParams;
  const copy = jayantiHome.consultation;
  const crumbs = [{ name: "Free consultation", path: "/consultation" }];
  return (
    <>
      <JsonLd data={[breadcrumbSchema(crumbs)]} />
      <PageHero eyebrow={copy.eyebrow} title={copy.title} intro={copy.text} crumbs={crumbs} />
      <Section tone="sage">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <ul className="flex flex-col gap-4">
            {points.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex items-start gap-4 rounded-2xl bg-white p-5">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-sage-100 text-sage-deep">
                  <Icon aria-hidden className="size-5" />
                </span>
                <span>
                  <span className="block font-medium">{title}</span>
                  <span className="mt-1 block text-sm text-charcoal/80">{text}</span>
                </span>
              </li>
            ))}
          </ul>
          <ConsultationForm key={service} initialService={service} />
        </div>
      </Section>
    </>
  );
}
