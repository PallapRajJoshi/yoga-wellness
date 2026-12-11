import { notFoundPage } from "@/data/pages";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="grain flex min-h-[80svh] items-center bg-sand pb-20 pt-36">
      <Container className="text-center">
        <svg viewBox="0 0 320 180" aria-hidden className="mx-auto w-72 max-w-full">
          <circle cx="230" cy="52" r="20" fill="var(--color-terracotta)" fillOpacity="0.7" />
          <path
            d="M10 160 L90 70 L140 120 L190 60 L310 160 Z"
            fill="var(--color-sage)"
            fillOpacity="0.45"
          />
          <path
            d="M60 160 L140 100 L200 140 L250 110 L310 160 Z"
            fill="var(--color-sage-deep)"
            fillOpacity="0.45"
          />
          <path
            d="M30 96 q20 -14 40 0 q20 14 40 0"
            fill="none"
            stroke="var(--color-white)"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M170 118 q20 -14 40 0 q20 14 40 0"
            fill="none"
            stroke="var(--color-white)"
            strokeWidth="6"
            strokeLinecap="round"
          />
        </svg>
        <p className="eyebrow mt-8">404</p>
        <h1 className="mx-auto mt-3 max-w-2xl text-5xl md:text-6xl">{notFoundPage.title}</h1>
        <p className="mx-auto mt-5 max-w-lg text-lg text-charcoal/85">{notFoundPage.text}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Button href="/">Return home</Button>
          <Button href="/classes" variant="secondary">
            See classes
          </Button>
        </div>
      </Container>
    </section>
  );
}
