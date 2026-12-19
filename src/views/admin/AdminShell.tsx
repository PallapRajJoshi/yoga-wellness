/** VIEW: the green top bar around every admin screen. */
import Link from "next/link";
import type { ReactNode } from "react";
import { ExternalLink, LogOut } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { logoutAction } from "@/controllers/authController";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "blog", href: "/admin/blog", label: "Blog posts" },
  { id: "testimonials", href: "/admin/testimonials", label: "Testimonials" },
] as const;

export function AdminShell({
  active,
  email,
  children,
}: {
  active: (typeof tabs)[number]["id"];
  email: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-sand">
      <header className="bg-sage-deep text-white">
        <Container className="flex flex-wrap items-center gap-x-8 gap-y-2 py-3 md:py-4">
          <p className="font-display text-2xl">Jayanti admin</p>
          <nav aria-label="Admin" className="order-last flex w-full gap-2 md:order-none md:w-auto">
            {tabs.map((tab) => (
              <Link
                key={tab.id}
                href={tab.href}
                aria-current={active === tab.id ? "page" : undefined}
                className={cn(
                  "flex min-h-11 items-center rounded-full px-5 font-medium transition-colors",
                  active === tab.id ? "bg-white text-sage-deep" : "hover:bg-white/10",
                )}
              >
                {tab.label}
              </Link>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-x-2 text-sm md:gap-x-5">
            <span className="hidden text-white/80 lg:inline">{email}</span>
            <Link
              href="/"
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 hover:underline"
            >
              <ExternalLink aria-hidden className="size-4" />
              <span className="sr-only md:not-sr-only">View site</span>
            </Link>
            <form action={logoutAction}>
              <button
                type="submit"
                className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full border border-white/50 px-3 hover:bg-white hover:text-sage-deep md:px-4"
              >
                <LogOut aria-hidden className="size-4" />
                <span className="sr-only md:not-sr-only">Log out</span>
              </button>
            </form>
          </div>
        </Container>
      </header>
      <Container className="py-10 md:py-14">{children}</Container>
    </div>
  );
}
