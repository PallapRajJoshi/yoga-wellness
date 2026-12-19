/** VIEW: small pieces shared by the admin screens. */
import type { ReactNode } from "react";
import { CircleAlert, CircleCheck } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

export const panelClasses =
  "rounded-[var(--radius-card)] bg-white p-6 ring-1 ring-sage-deep/10 md:p-8";

export function PageHeading({ title, action }: { title: string; action?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
      <h1 className="text-4xl md:text-5xl">{title}</h1>
      {action}
    </div>
  );
}

export function Notice({ tone, children }: { tone: "good" | "bad"; children: ReactNode }) {
  const Icon = tone === "good" ? CircleCheck : CircleAlert;
  return (
    <p
      role={tone === "bad" ? "alert" : "status"}
      className={cn(
        "mb-6 flex items-start gap-3 rounded-2xl px-4 py-3 text-base",
        tone === "good"
          ? "bg-sage-100 text-sage-deep"
          : "bg-white text-terracotta-deep ring-1 ring-terracotta-deep/30",
      )}
    >
      <Icon aria-hidden className="mt-0.5 size-5 shrink-0" />
      <span>{children}</span>
    </p>
  );
}

/** The message shown after saving or deleting, chosen by ?notice= in the address. */
export function ResultNotice({ notice }: { notice?: string }) {
  if (notice === "saved") return <Notice tone="good">Saved.</Notice>;
  if (notice === "deleted") return <Notice tone="good">Deleted.</Notice>;
  if (notice === "failed") return <Notice tone="bad">That did not work. Please try again.</Notice>;
  return null;
}

export function StatusBadge({ published }: { published: boolean }) {
  return <Badge tone={published ? "leaf" : "sand"}>{published ? "Published" : "Draft"}</Badge>;
}

export function Checkbox({
  name,
  label,
  hint,
  defaultChecked,
  error,
  toggle = false,
}: {
  name: string;
  label: string;
  hint?: string;
  defaultChecked: boolean;
  error?: string;
  toggle?: boolean;
}) {
  return (
    <div>
      <label className="flex min-h-11 cursor-pointer items-start gap-3">
        <input
          type="checkbox"
          role={toggle ? "switch" : undefined}
          name={name}
          defaultChecked={defaultChecked}
          className={cn(
            "mt-1 shrink-0",
            toggle
              ? "relative h-7 w-12 cursor-pointer appearance-none rounded-full bg-charcoal/45 transition-colors after:absolute after:left-1 after:top-1 after:size-5 after:rounded-full after:bg-white after:transition-transform checked:bg-sage-deep checked:after:translate-x-5"
              : "size-5 accent-sage-deep",
          )}
        />
        <span>
          <span className="block font-medium">{label}</span>
          {hint && <span className="block text-sm text-charcoal/70">{hint}</span>}
        </span>
      </label>
      {error && (
        <p role="alert" className="mt-1 text-sm font-medium text-terracotta-deep">
          {error}
        </p>
      )}
    </div>
  );
}
