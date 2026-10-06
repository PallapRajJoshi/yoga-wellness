import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { footer, site } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { Logo } from "@/components/ui/Logo";
import { FooterReveal } from "./FooterReveal";
import { NewsletterForm } from "./NewsletterForm";

function Column({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="mb-5 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">{title}</h2>
      <ul className="space-y-3">
        {links.map((l) => (
          <li key={l.label}>
            <Link href={l.href} className="text-sage-100 transition-colors hover:text-cream">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const { contact } = site;
  return (
    <FooterReveal>
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-10 size-[28rem] rounded-full bg-sage-500/15 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 bottom-40 size-[24rem] rounded-full bg-terra-500/10 blur-3xl" />
      <Container className="relative pb-8 pt-20 md:pt-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo tone="light" />
            <p className="mt-5 max-w-sm text-sage-100">{footer.blurb}</p>
            <div className="mt-8">
              <h2 className="font-serif text-2xl text-cream">{footer.newsletter.title}</h2>
              <p className="mt-2 max-w-sm text-sm text-sage-200">{footer.newsletter.text}</p>
              <NewsletterForm
                className="mt-5 max-w-md"
                placeholder={footer.newsletter.placeholder}
                button={footer.newsletter.button}
                success={footer.newsletter.success}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-8 lg:pl-10">
            <Column title="Pillars" links={footer.pillars} />
            <Column title="Quick links" links={footer.quickLinks} />
            <div className="col-span-2 sm:col-span-1">
              <h2 className="mb-5 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">Contact</h2>
              <address className="space-y-3 not-italic text-sage-100">
                <a href={contact.phoneHref} className="flex items-start gap-3 hover:text-cream">
                  <Phone className="mt-1 size-4 shrink-0" aria-hidden="true" />
                  {contact.phone}
                </a>
                <a href={`mailto:${contact.email}`} className="flex items-start gap-3 break-all hover:text-cream">
                  <Mail className="mt-1 size-4 shrink-0" aria-hidden="true" />
                  {contact.email}
                </a>
                <p className="flex items-start gap-3">
                  <MapPin className="mt-1 size-4 shrink-0" aria-hidden="true" />
                  <span>
                    {contact.address.street}, {contact.address.city}
                  </span>
                </p>
              </address>
              <ul className="mt-6 flex gap-3" aria-label="Social media">
                {site.social.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${site.name} on ${s.label}`}
                      className="grid size-11 place-items-center rounded-full border border-cream/20 transition-[transform,background-color] duration-300 hover:-translate-y-0.5 hover:bg-cream/10"
                    >
                      <SocialIcon name={s.icon} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Large wordmark — two gradient layers crossfade for a slow gradient shift */}
        <div aria-hidden="true" className="relative mt-16 select-none md:mt-20">
          <p className="bg-gradient-to-r from-sage-300 via-cream to-gold-300 bg-clip-text text-center font-serif text-[13.5vw] font-medium leading-[0.85] tracking-tight text-transparent xl:text-[10.5rem]">
            Yoga &amp; Wellness
          </p>
          <p className="absolute inset-0 animate-crossfade bg-gradient-to-r from-gold-300 via-terra-200 to-sage-200 bg-clip-text text-center font-serif text-[13.5vw] font-medium leading-[0.85] tracking-tight text-transparent xl:text-[10.5rem]">
            Yoga &amp; Wellness
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-cream/10 pt-6 text-sm text-sage-200 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>{footer.legal}</p>
        </div>
      </Container>
    </FooterReveal>
  );
}
