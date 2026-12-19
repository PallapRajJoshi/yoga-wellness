/** Route /admin/login */
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { isSupabaseConfigured } from "@/lib/supabase";
import { getAdminUser } from "@/models/authModel";
import { LoginView } from "@/views/admin/LoginView";
import { SetupNotice } from "@/views/admin/SetupNotice";

export const metadata: Metadata = { title: "Admin login" };

export default async function LoginPage() {
  if (!isSupabaseConfigured) return <SetupNotice />;
  if (await getAdminUser()) redirect("/admin/blog");
  return <LoginView />;
}
