import { Apple, Droplet, Egg, Gem, Wheat } from "lucide-react";
import { nutrients } from "@/data/nutrition";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

const icons = [Egg, Wheat, Droplet, Apple, Gem];

/** Five-card explainer of proteins, carbohydrates, fats, vitamins and minerals. */
export function NutrientGrid() {
  return (
    <Stagger as="ul" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {nutrients.map((n, i) => {
        const Icon = icons[i % icons.length];
        return (
          <StaggerItem as="li" key={n.name}>
            <div className="group flex h-full flex-col rounded-[var(--radius-card)] bg-white p-6 transition-[transform,box-shadow] duration-500 ease-[var(--ease-calm)] hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgb(46_46_46/0.3)]">
              <span className="grid size-12 place-items-center rounded-full bg-sage-100 text-sage-deep transition-[transform,background-color,color] duration-500 group-hover:scale-110 group-hover:bg-sage-deep group-hover:text-white">
                <Icon aria-hidden className="size-5" />
              </span>
              <h3 className="mt-4 text-2xl">{n.name}</h3>
              <p className="mt-2 flex-1 text-sm text-charcoal/85">{n.role}</p>
              <p className="mt-3 text-sm">
                <span className="font-semibold text-sage-deep">Find it in: </span>
                {n.sources}
              </p>
              <p className="mt-3 border-t border-charcoal/10 pt-3 text-sm italic text-charcoal/80">
                {n.tip}
              </p>
            </div>
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}
