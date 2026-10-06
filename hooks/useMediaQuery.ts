"use client";

import { useSyncExternalStore } from "react";

/**
 * Subscribe to a CSS media query. Returns `serverValue` during SSR and hydration,
 * then the live value — no hydration mismatch, no effect flash.
 */
export function useMediaQuery(query: string, serverValue = false) {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => serverValue,
  );
}

/** Desktop with a fine pointer (mouse / trackpad) — used for cursor & magnetic effects. */
export function useFinePointer() {
  return useMediaQuery("(hover: hover) and (pointer: fine) and (min-width: 1024px)");
}
