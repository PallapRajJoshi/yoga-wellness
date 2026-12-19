import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { footerNav } from "@/data/navigation";
import { addressLine, site } from "@/data/site";
import { whatsappLink } from "@/lib/whatsapp";
import { Container } from "@/components/ui/Container";
import { Divider } from "@/components/ui/Divider";
import { NewsletterForm } from "@/components/shared/NewsletterForm";
import { InstagramIcon, WhatsAppIcon, YouTubeIcon } from "@/components/shared/SocialIcons";
import { Logo } from "./Logo";

const socials = [
  { label: "Instagram", href: site.social.instagram, Icon: InstagramIcon },
  { label: "YouTube", href: site.social.youtube, Icon: YouTubeIcon },
  { label: "WhatsApp", href: whatsappLink(), Icon: WhatsAppIcon },
];

export function Footer() {
  return (
    <footer className="bg-sand">
      <div className="text-sage-deep">
        <Divider />
      </div>
      <div className="bg-sage-deep pb-12 pt-16 text-white md:pt-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
            <div>
              <Logo light className="text-white" />
              <p className="mt-4 font-display text-2xl italic">{site.tagline}</p>
              <ul className="mt-6 space-y-2 text-base text-white/90">
                <li className="flex items-start gap-2">
                  <MapPin aria-hidden className="mt-1 size-4 shrink-0" />
                  {addressLine}
                </li>
                <li className="flex items-center gap-2">
                  <Mail aria-hidden className="size-4 shrink-0" />
                  <a href={`mailto:${site.email}`} className="underline-offset-4 hover:underline">
                    {site.email}
                  </a>
                </li>
              </ul>
              <ul className="mt-6 flex gap-2" aria-label="Social links">
                {socials.map(({ label, href, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="grid size-11 place-items-center rounded-full border border-white/40 transition-colors hover:bg-white hover:text-sage-deep"
                    >
                      <Icon className="size-5" />
                      <span className="sr-only">{label} (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-3xl">Letters from the mountains</h2>
              <p className="mt-2 mb-5 text-base text-white/90">
                A short, calm email once a month. Practices, retreat news and nothing else.
              </p>
              <NewsletterForm idPrefix="footer-newsletter" tone="dark" />
            </div>
          </div>
          <nav
            aria-label="Footer"
            className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/20 pt-12 sm:grid-cols-4"
          >
            {footerNav.map((group) => (
              <div key={group.title}>
                <h2 className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-white/90">
                  {group.title}
                </h2>
                <ul className="mt-4 space-y-1">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-flex min-h-11 items-center text-base text-white hover:underline"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
          <div className="mt-14 flex flex-col justify-between gap-3 border-t border-white/25 pt-8 text-sm text-white/90 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {site.name}. All rights reserved.
            </p>
            <p>Made with care in Gurugram, India.</p>
          </div>
        </Container>
      </div>
    </footer>
  );
}
