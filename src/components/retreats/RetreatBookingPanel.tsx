import { CalendarDays, Users } from "lucide-react";
import type { Retreat } from "@/types";
import { formatDateRange, formatPrice } from "@/lib/format";
import { whatsappLink } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { HealthNote } from "@/components/shared/HealthNote";

/** Booking actions. Sticky beside the content on desktop. */
export function RetreatBookingPanel({ retreat }: { retreat: Retreat }) {
  const deposit = Math.round(retreat.fromPrice * 0.25);
  return (
    <aside
      aria-labelledby="booking-heading"
      className="rounded-[var(--radius-card)] bg-white p-6 shadow-[0_24px_60px_-32px_rgb(46_46_46/0.35)] md:p-7 lg:sticky lg:top-28"
    >
      <h2 id="booking-heading" className="text-3xl">
        Reserve your place
      </h2>
      <p className="mt-3">
        from{" "}
        <span className="font-display text-4xl text-terracotta-deep">
          {formatPrice(retreat.fromPrice)}
        </span>{" "}
        <span className="text-base text-charcoal/75">per person</span>
      </p>
      <ul className="mt-4 space-y-2 text-base text-charcoal/85">
        <li className="flex items-center gap-2">
          <CalendarDays aria-hidden className="size-4 text-sage-deep" />
          {formatDateRange(retreat.startDate, retreat.endDate)}
        </li>
        <li className="flex items-center gap-2">
          <Users aria-hidden className="size-4 text-sage-deep" />
          {retreat.spacesLeft} of {retreat.capacity} spaces left
        </li>
      </ul>
      <div className="mt-6 flex flex-col gap-3">
        <Button href={`/contact?topic=retreats&retreat=${retreat.slug}&call=1`}>
          Book a free 15-minute call
        </Button>
        <Button
          href={`/contact?topic=retreats&retreat=${retreat.slug}&deposit=1`}
          variant="secondary"
        >
          Reserve with 25% deposit ({formatPrice(deposit)})
        </Button>
        <Button
          href={whatsappLink(`Namaste! I have a question about the ${retreat.title}.`)}
          variant="whatsapp"
        >
          Ask on WhatsApp
        </Button>
      </div>
      <HealthNote className="mt-6 text-sm" />
    </aside>
  );
}
