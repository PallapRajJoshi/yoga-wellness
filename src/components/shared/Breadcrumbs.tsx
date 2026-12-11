import Link from "next/link";
import { cn } from "@/lib/utils";

/** Visible breadcrumb trail. Pair with breadcrumbSchema() for JSON-LD. */
export function Breadcrumbs({
  crumbs,
  className,
  light = false,
}: {
  crumbs: { name: string; path: string }[];
  className?: string;
  light?: boolean;
}) {
  if (crumbs.length === 0) return null;
  const link = light ? "hover:underline" : "hover:text-sage-deep hover:underline";
  return (
    <nav aria-label="Breadcrumb" className={cn("mb-6 text-sm", className)}>
      <ol
        className={cn(
          "flex flex-wrap items-center gap-2",
          light ? "text-white/90" : "text-charcoal/80",
        )}
      >
        <li>
          <Link href="/" className={link}>
            Home
          </Link>
        </li>
        {crumbs.map((c, i) => (
          <li key={c.path} className="flex items-center gap-2">
            <span aria-hidden>/</span>
            {i === crumbs.length - 1 ? (
              <span aria-current="page">{c.name}</span>
            ) : (
              <Link href={c.path} className={link}>
                {c.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
