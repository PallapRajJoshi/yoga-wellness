import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Divider } from "@/components/ui/Divider";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { Reveal } from "@/components/motion/Reveal";
import { whatsappLink } from "@/lib/whatsapp";

interface CTABandProps {
  title: string;
  text: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  id?: string;
}

/** Closing call to action. Use href "whatsapp" to link to the WhatsApp chat. */
export function CTABand({ title, text, primary, secondary, id = "cta-heading" }: CTABandProps) {
  const resolve = (href: string) => (href === "whatsapp" ? whatsappLink() : href);
  return (
    <section aria-labelledby={id} className="bg-sand">
      <div className="text-sage-100">
        <Divider />
      </div>
      <div className="bg-sage-100 py-20 md:py-28">
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 id={id} className="text-4xl md:text-6xl">
              {title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-charcoal/85">{text}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <MagneticButton>
                <Button href={resolve(primary.href)}>{primary.label}</Button>
              </MagneticButton>
              {secondary && (
                <Button
                  href={resolve(secondary.href)}
                  variant={secondary.href === "whatsapp" ? "whatsapp" : "secondary"}
                >
                  {secondary.label}
                </Button>
              )}
            </div>
          </Reveal>
        </Container>
      </div>
    </section>
  );
}
