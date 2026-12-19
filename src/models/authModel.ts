/** MODEL: logging in, logging out and "is this person an admin?". */
import { createUserClient } from "@/lib/supabase";

export interface AdminUser {
  email: string;
}

type Db = Awaited<ReturnType<typeof createUserClient>>;

/** Admins are the accounts listed in the "admins" table (see supabase/schema.sql). */
async function isListedAdmin(db: Db, userId: string) {
  const { data } = await db.from("admins").select("user_id").eq("user_id", userId).maybeSingle();
  return Boolean(data);
}

/** The logged-in admin, or null for everyone else. */
export async function getAdminUser(): Promise<AdminUser | null> {
  const db = await createUserClient();
  const {
    data: { user },
  } = await db.auth.getUser();
  if (!user || !(await isListedAdmin(db, user.id))) return null;
  return { email: user.email ?? "" };
}

export async function signInAdmin(
  email: string,
  password: string,
): Promise<"ok" | "wrong-login" | "not-admin"> {
  const db = await createUserClient();
  const { data, error } = await db.auth.signInWithPassword({ email, password });
  if (error || !data.user) return "wrong-login";
  if (!(await isListedAdmin(db, data.user.id))) {
    await db.auth.signOut();
    return "not-admin";
  }
  return "ok";
}

export async function signOut() {
  const db = await createUserClient();
  await db.auth.signOut();
}
