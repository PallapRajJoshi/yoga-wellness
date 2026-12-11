import { Apple, CalendarDays, Check, Flower2, MessagesSquare } from "lucide-react";
import { structuredPrograms } from "@/data/structuredPrograms";
import { jayantiHome } from "@/data/jayanti";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

/** 06. 1, 2, 4 and 6-month programs. Prices appear only once they are set in the data. */
export function ProgramPlans() {
  return (
    <>
      <Stagger as="ul" className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {structuredPrograms.map((p) => (
          <StaggerItem as="li" key={p.slug} id={`program-${p.slug}`} className="scroll-mt-28">
            <article
              className={cn(
                "group relative flex h-full flex-col rounded-[var(--radius-card)] p-7 transition-[transform,box-shadow] duration-500 ease-[var(--ease-calm)] hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgb(46_46_46/0.3)]",
                p.featured ? "bg-sage-deep text-white" : "bg-white",
              )}
            >
              {p.featured && (
                <Badge tone="terracotta" className="absolute right-5 top-5">
                  Recommended
                </Badge>
              )}
              <p
                className={cn(
                  "font-display text-6xl leading-none",
                  p.featured ? "text-white" : "text-sage-deep",
                )}
              >
                {p.months}
                <span className="ml-1 font-sans text-base font-medium">
                  {p.months === 1 ? "month" : "months"}
                </span>
              </p>
              <h3 className="mt-4 text-[1.75rem] leading-tight">{p.title}</h3>
              <p
                className={cn("mt-2 text-base", p.featured ? "text-white/90" : "text-charcoal/85")}
              >
                {p.description}
              </p>
              <p className={cn("mt-3 text-sm", p.featured ? "text-white/80" : "text-charcoal/70")}>
                <span className="font-semibold">Best for: </span>
                {p.bestFor}
              </p>
              <dl
                className={cn(
                  "mt-5 flex flex-col gap-3 border-t pt-5 text-sm",
                  p.featured ? "border-white/20" : "border-charcoal/10",
                )}
              >
                {[
                  { icon: Flower2, label: "Yoga", value: p.yoga },
                  { icon: Apple, label: "Nutrition", value: p.nutrition },
                  { icon: MessagesSquare, label: "Consultations", value: p.consultations },
                  {
                    icon: CalendarDays,
                    label: "Duration",
                    value: `${p.months} ${p.months === 1 ? "month" : "months"}`,
                  },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-3">
                    <Icon
                      aria-hidden
                      className={cn(
                        "mt-0.5 size-4 shrink-0",
                        p.featured ? "text-white" : "text-sage-deep",
                      )}
                    />
                    <div>
                      <dt className="font-semibold">{label}</dt>
                      <dd className={p.featured ? "text-white/85" : "text-charcoal/80"}>{value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
              <h4 className="mt-5 font-sans text-sm font-semibold uppercase tracking-[0.15em]">
                Included
              </h4>
              <ul className="mt-2 flex flex-1 flex-col gap-1.5 text-sm">
                {p.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check
                      aria-hidden
                      className={cn(
                        "mt-0.5 size-4 shrink-0",
                        p.featured ? "text-white" : "text-sage-deep",
                      )}
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <p
                className={cn(
                  "mt-6 font-display text-2xl",
                  p.featured ? "text-white" : "text-terracotta-deep",
                )}
              >
                {p.price ?? "Price on consultation"}
              </p>
              <Button
                href={`/consultation?service=programs&program=${p.slug}`}
                variant={p.featured ? "light" : "primary"}
                className="mt-4 w-full"
              >
                Enroll now<span className="sr-only">: {p.title}</span>
              </Button>
            </article>
          </StaggerItem>
        ))}
      </Stagger>
      <p className="mt-8 text-center text-base text-charcoal/75">
        {jayantiHome.programs.pricingNote}
      </p>
    </>
  );
}
