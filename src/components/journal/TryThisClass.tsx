import Image from "next/image";
import { getClass } from "@/data/classes";
import { Button } from "@/components/ui/Button";

export function TryThisClass({ classSlug }: { classSlug: string }) {
  const cls = getClass(classSlug);
  if (!cls) return null;
  return (
    <aside
      aria-labelledby="try-class-heading"
      className="overflow-hidden rounded-[var(--radius-card)] bg-sage-100"
    >
      <div className="relative aspect-[16/9]">
        <Image
          src={cls.image.src}
          alt={cls.image.alt}
          fill
          sizes="(min-width: 1024px) 360px, 92vw"
          className="object-cover"
        />
      </div>
      <div className="p-6">
        <p className="eyebrow">Try this class</p>
        <h2 id="try-class-heading" className="mt-2 text-3xl">
          {cls.name}
        </h2>
        <p className="mt-2 text-base text-charcoal/85">{cls.short}</p>
        <Button href={`/classes/${cls.slug}`} className="mt-5 w-full">
          Explore {cls.name}
        </Button>
      </div>
    </aside>
  );
}
