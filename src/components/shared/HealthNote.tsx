import { HeartPulse } from "lucide-react";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

export function HealthNote({ className }: { className?: string }) {
  return (
    <aside
      aria-label="Health note"
      className={cn(
        "flex items-start gap-3 rounded-2xl border border-sage/60 bg-sage-100 p-4 text-base text-charcoal",
        className,
      )}
    >
      <HeartPulse aria-hidden className="mt-0.5 size-5 shrink-0 text-sage-deep" />
      <p>{site.healthNote}</p>
    </aside>
  );
}
