import { Globe, HeartHandshake, Leaf, Mountain, PersonStanding, Sun } from "lucide-react";
import type { BenefitIcon } from "@/types";
import { benefits } from "@/data/benefits";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

const icons: Record<BenefitIcon, typeof Leaf> = {
  leaf: Leaf,
  move: PersonStanding,
  sun: Sun,
  heart: HeartHandshake,
  globe: Globe,
  mountain: Mountain,
};

/** "Why people practise with us" grid with a staggered reveal. */
export function BenefitsGrid() {
  return (
    <Stagger as="ul" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {benefits.map((b) => {
        const Icon = icons[b.icon];
        return (
          <StaggerItem
            as="li"
            key={b.title}
            className="group rounded-[var(--radius-card)] bg-white p-7 transition-[transform,box-shadow] duration-500 ease-[var(--ease-calm)] hover:-translate-y-1 hover:shadow-[0_20px_40px_-28px_rgb(46_46_46/0.35)]"
          >
            <span className="grid size-12 place-items-center rounded-full bg-sage-100 text-sage-deep transition-transform duration-500 ease-[var(--ease-calm)] group-hover:scale-110">
              <Icon aria-hidden className="size-6" />
            </span>
            <h3 className="mt-5 text-2xl md:text-[1.7rem]">{b.title}</h3>
            <p className="mt-2 text-base text-charcoal/85">{b.text}</p>
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}
