import { home } from "@/data/home";
import { Marquee } from "@/components/animations/Marquee";

function Item({ text }: { text: string }) {
  return (
    <span className="flex items-center gap-8 px-4 md:gap-12 md:px-6">
      <span className="font-serif text-4xl italic text-forest md:text-6xl">{text}</span>
      <svg viewBox="0 0 24 24" className="size-5 text-gold-400 md:size-6" aria-hidden="true">
        <path d="M12 2c1.6 4.4 5.6 8.4 10 10-4.4 1.6-8.4 5.6-10 10-1.6-4.4-5.6-8.4-10-10 4.4-1.6 8.4-5.6 10-10Z" fill="currentColor" />
      </svg>
    </span>
  );
}

export function BenefitsMarquee() {
  const { benefits } = home;
  return (
    <section id="benefits" aria-label={benefits.label} className="relative border-y border-forest/10 bg-sand-100 py-8 md:py-12">
      <Marquee label={benefits.label} duration={45} items={benefits.items.map((b) => <Item key={b} text={b} />)} />
    </section>
  );
}
