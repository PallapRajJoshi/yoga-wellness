"use client";

/** Leaves the public header, footer and floating buttons off the /admin screens. */
import { usePathname } from "next/navigation";

export function HideOnAdmin({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return pathname === "/admin" || pathname.startsWith("/admin/") ? null : <>{children}</>;
}
