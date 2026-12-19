/**
 * The one file that knows how to connect to Supabase. Server only.
 *
 * - createUserClient():   acts as whoever is logged in (reads the login cookie). Admin pages.
 * - createPublicClient(): acts as an anonymous visitor (no cookie), so public pages can be cached.
 *
 * The keys come from .env.local (see .env.example). What each person may read or write
 * is decided by the rules in supabase/schema.sql, not by these clients.
 */
import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/** False until .env.local is filled in. The site still works; only the admin area waits. */
export const isSupabaseConfigured = Boolean(url && anonKey);

export function supabaseEnv() {
  if (!url || !anonKey) {
    throw new Error("Supabase is not set up: add the two keys from .env.example to .env.local");
  }
  return { url, anonKey };
}

/**
 * For public pages that could not read from Supabase.
 * On the live site we throw: Next.js then keeps showing the last good copy of the page.
 * While building or developing there is no earlier copy, so the caller shows what it has.
 *
 * @param {string} what
 * @param {string} reason
 */
export function publicReadFailed(what, reason) {
  const message = `Could not load ${what} from Supabase: ${reason}`;
  console.error(message);
  const live =
    process.env.NODE_ENV === "production" && process.env.NEXT_PHASE !== "phase-production-build";
  if (live) throw new Error(message);
}

export async function createUserClient() {
  const cookieStore = await cookies();
  const { url, anonKey } = supabaseEnv();
  return createServerClient(url, anonKey, {
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll: (list) => {
        try {
          list.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
        } catch {
          // Pages may not write cookies (only actions can). src/proxy.ts refreshes them instead.
        }
      },
    },
  });
}

export function createPublicClient() {
  const { url, anonKey } = supabaseEnv();
  return createClient(url, anonKey, { auth: { persistSession: false } });
}
