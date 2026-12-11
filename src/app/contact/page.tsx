import { Clock, Mail, MapPin } from "lucide-react";
import { contactPage as copy } from "@/data/pages";
import { getRetreat } from "@/data/retreats";
import { getWellnessService } from "@/data/wellness";
import { getNutritionProgram } from "@/data/nutrition";
import { getWellnessPlan } from "@/data/wellnessPlans";
import { workshops } from "@/data/workshops";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, localBusinessSchema, organizationSchema } from "@/lib/schema";
import { whatsappLink } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { ContactForm } from "@/components/shared/ContactForm";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/shared/PageHero";

export const metadata = pageMetadata({ ...copy.meta, path: "/contact" });

type Search = {
  topic?: string;
  retreat?: string;
  call?: string;
  deposit?: string;
  class?: string;
  service?: string;
  workshop?: string;
  option?: string;
  program?: string;
  plan?: string;
  message?: string;
};

const topicMap: Record<string, string> = {
  classes: "Classes and schedule",
  retreats: "Retreats",
  membership: "Online membership",
  private: "Private sessions",
  wellness: "Wellness services",
  workshops: "Workshops",
  teaching: "Teaching with us",
  nutrition: "Diet and nutrition",
  plans: "Wellness plans",
};

export default async function ContactPage({ searchParams }: { searchParams: Promise<Search> }) {
  const sp = await searchParams;
  const retreat = sp.retreat ? getRetreat(sp.retreat) : undefined;
  const initialTopic = sp.topic ? (topicMap[sp.topic] ?? "") : sp.call ? "Something else" : "";
  let initialMessage = "";
  if (retreat && sp.call)
    initialMessage = `I would love to book a free 15-minute call about the ${retreat.title}.`;
  else if (retreat && sp.deposit)
    initialMessage = `I would like to reserve a place on the ${retreat.title} with a 25% deposit.`;
  else if (sp.call) initialMessage = "I would love to book a free 15-minute call.";
  else if (sp.service) {
    const svc = getWellnessService(sp.service);
    if (svc) initialMessage = `I would like to book the ${svc.title}.`;
  } else if (sp.workshop) {
    const w = workshops.find((x) => x.slug === sp.workshop);
    if (w) initialMessage = `I would like to book a place on the ${w.title} workshop (${w.date}).`;
  } else if (sp.program) {
    const prog = getNutritionProgram(sp.program);
    if (prog) initialMessage = `I would like to know more about the ${prog.title} program.`;
  } else if (sp.plan) {
    const plan = getWellnessPlan(sp.plan);
    if (plan) initialMessage = `I would like to start the ${plan.title} (${plan.duration}).`;
  } else if (sp.message) {
    // Prefilled by the nutrition plan finder. Plain text only, capped in length.
    initialMessage = sp.message.slice(0, 800);
  } else if (sp.class) initialMessage = `I would like to book a class (reference ${sp.class}).`;

  const crumbs = [{ name: "Contact", path: "/contact" }];

  return (
    <>
      <JsonLd data={[organizationSchema(), localBusinessSchema(), breadcrumbSchema(crumbs)]} />
      <PageHero eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} crumbs={crumbs} />
      <Section tone="sand-50" labelledBy="form-heading">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 id="form-heading" className="mb-6 text-4xl">
              Send us a message
            </h2>
            <ContactForm
              key={`${initialTopic}-${initialMessage}`}
              initialTopic={initialTopic}
              initialMessage={initialMessage}
            />
          </div>
          <aside aria-labelledby="other-ways-heading" className="flex flex-col gap-6">
            <h2 id="other-ways-heading" className="text-4xl">
              Other ways to reach us
            </h2>
            <div className="flex flex-col gap-3">
              <Button href={whatsappLink()} variant="whatsapp">
                Chat on WhatsApp
              </Button>
              <Button href={`mailto:${site.email}`} variant="secondary" external={false}>
                <Mail aria-hidden className="size-5" /> Email us
              </Button>
            </div>
            <p className="flex items-start gap-3 rounded-2xl bg-white p-4 text-base">
              <Clock aria-hidden className="mt-0.5 size-5 shrink-0 text-sage-deep" />
              {site.responseTime}
            </p>
            <figure className="overflow-hidden rounded-[var(--radius-card)] bg-white">
              <div aria-hidden className="relative h-56 bg-sage-100">
                <svg
                  viewBox="0 0 400 220"
                  className="size-full"
                  preserveAspectRatio="xMidYMid slice"
                >
                  <path
                    d="M0 150 C80 120 140 170 220 140 S360 110 400 130 L400 220 L0 220 Z"
                    fill="var(--color-sage)"
                    fillOpacity="0.35"
                  />
                  <ellipse
                    cx="150"
                    cy="110"
                    rx="90"
                    ry="40"
                    fill="var(--color-sage-deep)"
                    fillOpacity="0.25"
                  />
                  <path
                    d="M20 40 L380 60 M60 0 L90 220 M250 0 L230 220"
                    stroke="var(--color-white)"
                    strokeWidth="6"
                  />
                  <circle cx="240" cy="96" r="10" fill="var(--color-terracotta-deep)" />
                  <circle
                    cx="240"
                    cy="96"
                    r="22"
                    fill="var(--color-terracotta)"
                    fillOpacity="0.25"
                  />
                </svg>
              </div>
              <figcaption className="flex items-start gap-3 p-5 text-base">
                <MapPin aria-hidden className="mt-0.5 size-5 shrink-0 text-sage-deep" />
                <span>
                  {site.address.street}, {site.address.city}, {site.address.country}.{" "}
                  {copy.mapLabel}
                </span>
              </figcaption>
            </figure>
          </aside>
        </div>
      </Section>
    </>
  );
}
