/** Route /admin/blog/new: write a post. */
import type { Metadata } from "next";
import { requireAdmin } from "@/controllers/guards";
import { isSupabaseConfigured } from "@/lib/supabase";
import { AdminShell } from "@/views/admin/AdminShell";
import { BlogFormView } from "@/views/admin/BlogFormView";
import { SetupNotice } from "@/views/admin/SetupNotice";

export const metadata: Metadata = { title: "New post" };

export default async function NewBlogPostPage() {
  if (!isSupabaseConfigured) return <SetupNotice />;
  const admin = await requireAdmin();

  return (
    <AdminShell active="blog" email={admin.email}>
      <BlogFormView post={null} />
    </AdminShell>
  );
}
