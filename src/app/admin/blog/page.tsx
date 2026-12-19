/** Route /admin/blog: every post, published and drafts. */
import type { Metadata } from "next";
import { requireAdmin } from "@/controllers/guards";
import { isSupabaseConfigured } from "@/lib/supabase";
import { listPosts } from "@/models/blogModel";
import { AdminShell } from "@/views/admin/AdminShell";
import { BlogTableView } from "@/views/admin/BlogTableView";
import { Notice, ResultNotice } from "@/views/admin/parts";
import { SetupNotice } from "@/views/admin/SetupNotice";

export const metadata: Metadata = { title: "Blog posts" };

export default async function BlogAdminPage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string }>;
}) {
  if (!isSupabaseConfigured) return <SetupNotice />;
  const admin = await requireAdmin();
  const { notice } = await searchParams;
  const posts = await listPosts().catch(() => null);

  return (
    <AdminShell active="blog" email={admin.email}>
      <ResultNotice notice={notice} />
      {posts ? (
        <BlogTableView posts={posts} />
      ) : (
        <Notice tone="bad">Could not load the posts. Has supabase/schema.sql been run?</Notice>
      )}
    </AdminShell>
  );
}
