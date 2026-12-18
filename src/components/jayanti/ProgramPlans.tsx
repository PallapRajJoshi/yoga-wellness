import { Apple, Check, Flower2, MessagesSquare } from "lucide-react";
import { structuredPrograms } from "@/data/structuredPrograms";
import { jayantiHome } from "@/data/jayanti";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

/**
 * 06. 1, 2, 4 and 6-month programs. Prices appear only once they are set in the data.
 * Each card spans 6 rows of the list grid and subgrids them, so the title, description,
 * best-for, specs, inclusions and button line up across cards of different text length.
 */
export function ProgramPlans() {
  return (
    <>
      <Stagger as="ul" className="grid gap-x-6 gap-y-6 md:grid-cols-2 xl:grid-cols-4">
        {structuredPrograms.map((p) => {
          const dark = p.featured;
          const specs = [
            { icon: Flower2, label: "Yoga", value: p.yoga },
            { icon: Apple, label: "Nutrition", value: p.nutrition },
            { icon: MessagesSquare, label: "Consultations", value: p.consultations },
          ];
          return (
            <StaggerItem
              as="li"
              key={p.slug}
              id={`program-${p.slug}`}
              className={cn(
                "group relative row-span-6 grid scroll-mt-28 grid-rows-subgrid gap-y-0 rounded-[var(--radius-card)] p-7 transition-[translate,box-shadow] duration-500 ease-[var(--ease-calm)] hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgb(46_46_46/0.3)] md:p-8 xl:p-7",
                dark
                  ? "bg-sage-deep text-white shadow-[0_24px_48px_-28px_rgb(31_77_43/0.7)]"
                  : "bg-white ring-1 ring-sage-deep/10",
              )}
            >
              {/* 1. Length and name */}
              <div>
                {dark && (
                  <Badge tone="leaf" className="absolute right-5 top-5">
                    Recommended
                  </Badge>
                )}
                <p
                  className={cn(
                    "font-display text-7xl leading-none",
                    dark ? "text-white" : "text-sage-deep",
                  )}
                >
                  {p.months}
                  <span className="ml-2 font-sans text-base font-medium">
                    {p.months === 1 ? "month" : "months"}
                  </span>
                </p>
                <h3 className="mt-5 text-balance text-[1.75rem] leading-tight xl:text-[1.6rem]">
                  {p.title}
                </h3>
              </div>

              {/* 2. What it is */}
              <p
                className={cn(
                  "mt-3 text-base leading-relaxed",
                  dark ? "text-white/90" : "text-charcoal/85",
                )}
              >
                {p.description}
              </p>

              {/* 3. Who it suits */}
              <p
                className={cn(
                  "mt-4 rounded-2xl px-4 py-3 text-sm leading-relaxed",
                  dark ? "bg-white/10 text-white/90" : "bg-sage-100/70 text-charcoal/85",
                )}
              >
                <span
                  className={cn(
                    "block text-xs font-semibold uppercase tracking-[0.15em]",
                    dark ? "text-white" : "text-sage-deep",
                  )}
                >
                  Best for
                </span>
                {p.bestFor}
              </p>

              {/* 4. What you get */}
              <dl
                className={cn(
                  "mt-6 flex flex-col gap-4 border-t pt-6 text-sm",
                  dark ? "border-white/20" : "border-charcoal/10",
                )}
              >
                {specs.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-3">
                    <span
                      aria-hidden
                      className={cn(
                        "grid size-9 shrink-0 place-items-center rounded-full",
                        dark ? "bg-white/15 text-white" : "bg-sage-100 text-sage-deep",
                      )}
                    >
                      <Icon className="size-4" />
                    </span>
                    <div className="pt-px">
                      <dt className="font-semibold">{label}</dt>
                      <dd
                        className={cn("leading-snug", dark ? "text-white/85" : "text-charcoal/80")}
                      >
                        {value}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>

              {/* 5. Included */}
              <div
                className={cn(
                  "mt-6 border-t pt-6",
                  dark ? "border-white/20" : "border-charcoal/10",
                )}
              >
                <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.15em]">
                  Included
                </h4>
                <ul className="mt-3 flex flex-col gap-2 text-sm leading-snug">
                  {p.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check
                        aria-hidden
                        className={cn(
                          "mt-0.5 size-4 shrink-0",
                          dark ? "text-leaf-light" : "text-sage-deep",
                        )}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* 6. Price and action */}
              <div className="mt-7 self-end">
                <p className={cn("font-display text-2xl", dark ? "text-white" : "text-sage-deep")}>
                  {p.price ?? "Price on consultation"}
                </p>
                <Button
                  href={`/consultation?service=programs&program=${p.slug}`}
                  variant={dark ? "light" : "primary"}
                  className="mt-4 w-full"
                >
                  Enroll now<span className="sr-only">: {p.title}</span>
                </Button>
              </div>
            </StaggerItem>
          );
        })}
      </Stagger>
      <p className="mt-8 text-center text-base text-charcoal/75">
        {jayantiHome.programs.pricingNote}
      </p>
    </>
  );
}
