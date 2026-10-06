import { BreathingCircle } from "@/components/animations/BreathingCircle";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="bg-gradient-move relative flex min-h-[80svh] items-center overflow-hidden pb-20 pt-36 text-center">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 z-[-1] w-[min(110vw,640px)] -translate-x-1/2 -translate-y-1/2">
        <BreathingCircle tone="sage" />
      </div>
      <Container size="sm">
        <p className="eyebrow justify-center">Page not found</p>
        <h1 className="mt-6 text-display-lg">
          Take a breath — <em className="text-terra-600">this path</em> doesn&apos;t lead anywhere.
        </h1>
        <p className="lead mx-auto mt-6 max-w-lg">The page may have moved. Let&apos;s guide you back to somewhere calm.</p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="/" arrow>Back to home</Button>
          <Button href="/contact" variant="secondary">Contact us</Button>
        </div>
      </Container>
    </section>
  );
}
