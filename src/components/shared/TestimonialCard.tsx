import { Quote, Star } from "lucide-react";
import type { Testimonial } from "@/types";

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="flex h-full flex-col rounded-[var(--radius-card)] bg-white p-7 md:p-8">
      <div className="flex items-center justify-between">
        <Quote aria-hidden className="size-8 text-terracotta" />
        <p className="flex gap-0.5 text-terracotta-deep">
          <span className="sr-only">Rated {testimonial.rating} out of 5</span>
          {Array.from({ length: testimonial.rating }, (_, i) => (
            <Star key={i} aria-hidden className="size-4 fill-current" />
          ))}
        </p>
      </div>
      <blockquote className="mt-4 flex-1 font-display text-2xl leading-snug">
        <p>&ldquo;{testimonial.quote}&rdquo;</p>
      </blockquote>
      <figcaption className="mt-6 text-base">
        <span className="font-semibold">{testimonial.name}</span>
        <span className="text-charcoal/80">, {testimonial.country}</span>
        <span className="mt-1 block text-sm text-sage-deep">{testimonial.classType}</span>
      </figcaption>
    </figure>
  );
}
