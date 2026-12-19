/** Route /admin/blog/<id>/edit: the same form as "new", filled in. */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/controllers/guards";
import { isSupabaseConfigured } from "@/lib/supabase";
import { findPost } from "@/models/blogModel";
import { AdminShell } from "@/views/admin/AdminShell";
import { BlogFormView } from "@/views/admin/BlogFormView";
import { SetupNotice } from "@/views/admin/SetupNotice";

export const metadata: Metadata = { title: "Edit post" };

export default async function EditBlogPostPage({ params }: { params: Promise<{ id: string }> }) {
  if (!isSupabaseConfigured) return <SetupNotice />;
  const admin = await requireAdmin();
  const { id } = await params;
  const post = await findPost(id);
  if (!post) notFound();

  return (
    <AdminShell active="blog" email={admin.email}>
      <BlogFormView key={post.id} post={post} />
    </AdminShell>
  );
}
