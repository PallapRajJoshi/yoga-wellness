/** VIEW: the list of testimonials. */
import Link from "next/link";
import { Pencil, Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { deleteTestimonialAction } from "@/controllers/testimonialController";
import type { TestimonialRecord } from "@/models/testimonialModel";
import { DeleteButton } from "./DeleteButton";
import { PageHeading, panelClasses, StatusBadge } from "./parts";

export function TestimonialListView({ items }: { items: TestimonialRecord[] }) {
  return (
    <>
      <PageHeading
        title="Testimonials"
        action={
          <Button href="/admin/testimonials?edit=new">
            <Plus aria-hidden className="size-5" />
            New testimonial
          </Button>
        }
      />
      {items.length === 0 ? (
        <p className={panelClasses}>
          No testimonials yet. The website shows sample ones until you publish your first real one.
        </p>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {items.map((item) => (
            <li key={item.id} className={`${panelClasses} flex flex-col`}>
              <div>
                <StatusBadge published={item.published} />
              </div>
              <blockquote className="mt-3 flex-1 text-lg">&ldquo;{item.quote}&rdquo;</blockquote>
              <p className="mt-3 font-medium">
                {item.name}, {item.country}
              </p>
              <p className="text-sm text-charcoal/70">
                {item.class_type} · {item.rating} stars ·{" "}
                {item.consent ? "consent given" : "no consent yet"}
              </p>
              <div className="mt-4 flex flex-wrap gap-2 border-t border-charcoal/10 pt-4">
                <Link
                  href={`/admin/testimonials?edit=${item.id}`}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-sage-100 px-4 font-medium text-sage-deep hover:bg-sage-deep hover:text-white"
                >
                  <Pencil aria-hidden className="size-4" />
                  Edit<span className="sr-only">: {item.name}</span>
                </Link>
                <DeleteButton action={deleteTestimonialAction} id={item.id} name={item.name} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
