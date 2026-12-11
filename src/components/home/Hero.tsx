import Image from "next/image";
import { homeCopy, site } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { MountainLayers } from "@/components/motion/MountainLayers";
import { BookingBar } from "./BookingBar";
import { HeroVideo } from "./HeroVideo";
import {
  HeroScrollBackground,
  HeroScrollContent,
  HeroScrollOverlay,
  ScrollCue,
} from "./HeroScroll";

/** Full-viewport hero. The word reveal is pure CSS so the H1 renders without JavaScript. */
export function Hero() {
  const { eyebrow, title, intro, primary, secondary } = homeCopy.hero;
  const words = title.split(" ");

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-svh snap-start flex-col overflow-hidden bg-charcoal text-white"
    >
      <HeroScrollBackground>
        <Image
          src={site.heroPoster.src}
          alt={site.heroPoster.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <HeroVideo />
        <HeroScrollOverlay>
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-b from-charcoal/75 via-charcoal/35 to-charcoal/10"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-r from-charcoal/55 to-transparent"
          />
        </HeroScrollOverlay>
      </HeroScrollBackground>

      <Container className="relative z-10 flex flex-1 flex-col justify-center pb-24 pt-28 md:pb-28 md:pt-32 [@media(max-height:820px)]:pt-24">
        <HeroScrollContent>
          <p
            className="hero-word mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-white"
            style={{ animationDelay: "0.1s" }}
          >
            {eyebrow}
          </p>
          <h1
            id="hero-heading"
            className="max-w-4xl text-[3.25rem] font-medium leading-[1.02] tracking-[-0.02em] md:text-7xl lg:text-[5rem] [@media(max-height:960px)]:lg:text-[4.25rem] [@media(max-height:820px)]:md:text-6xl"
          >
            {words.map((word, i) => (
              <span
                key={`${word}-${i}`}
                className="hero-word inline-block"
                style={{ animationDelay: `${0.25 + i * 0.09}s` }}
              >
                {word}
                {i < words.length - 1 && " "}
              </span>
            ))}
          </h1>
          <p
            className="hero-word mt-5 max-w-xl text-lg text-white/95 md:text-xl"
            style={{ animationDelay: "1.1s" }}
          >
            {intro}
          </p>
          <p
            className="hero-word mt-3 font-display text-2xl italic text-white"
            style={{ animationDelay: "1.2s" }}
          >
            {site.tagline}
          </p>
          <div className="hero-word mt-8 flex [@media(max-height:820px)]:mt-6 flex-wrap gap-4" style={{ animationDelay: "1.35s" }}>
            <MagneticButton>
              <Button href={primary.href}>{primary.label}</Button>
            </MagneticButton>
            <Button href={secondary.href} variant="light">
              {secondary.label}
            </Button>
          </div>
          <div className="hero-word mt-10 max-w-4xl [@media(max-height:820px)]:mt-7" style={{ animationDelay: "1.5s" }}>
            <BookingBar />
          </div>
        </HeroScrollContent>
      </Container>
      <ScrollCue />

      <MountainLayers className="z-0" />
    </section>
  );
}
