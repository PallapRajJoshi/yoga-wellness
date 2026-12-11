import { Compass, Mountain, Sofa, Wind } from "lucide-react";
import type { PostCategory } from "@/types";
import { topicHubs } from "@/data/posts";
import { cn } from "@/lib/utils";

const icons: Record<PostCategory, typeof Compass> = {
  "Start here": Compass,
  "Calm and breath": Wind,
  "Himalayan retreats": Mountain,
  "Yoga at home": Sofa,
};

interface TopicHubsProps {
  active: PostCategory | "all";
  onSelect: (c: PostCategory | "all") => void;
}

export function TopicHubs({ active, onSelect }: TopicHubsProps) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {topicHubs.map(({ category, description }) => {
        const Icon = icons[category];
        const selected = active === category;
        return (
          <li key={category}>
            <button
              type="button"
              aria-pressed={selected}
              onClick={() => onSelect(selected ? "all" : category)}
              className={cn(
                "group flex h-full w-full flex-col items-start rounded-[var(--radius-card)] p-6 text-left transition-[transform,background-color,box-shadow] duration-500 ease-[var(--ease-calm)] hover:-translate-y-1",
                selected
                  ? "bg-sage-deep text-white"
                  : "bg-white hover:shadow-[0_20px_40px_-28px_rgb(46_46_46/0.35)]",
              )}
            >
              <span
                className={cn(
                  "grid size-12 place-items-center rounded-full",
                  selected ? "bg-white/15" : "bg-sage-100 text-sage-deep",
                )}
              >
                <Icon aria-hidden className="size-5" />
              </span>
              <span className="mt-4 font-display text-2xl">{category}</span>
              <span
                className={cn("mt-1 text-base", selected ? "text-white/90" : "text-charcoal/80")}
              >
                {description}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
