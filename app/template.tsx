import type { ReactNode } from "react";
import { PageTransition } from "@/components/animations/PageTransition";

/** Templates remount on navigation, so every route gets the fade-in. */
export default function Template({ children }: { children: ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
