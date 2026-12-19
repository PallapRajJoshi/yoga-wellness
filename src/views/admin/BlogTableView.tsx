/** VIEW: the table of all blog posts, published and drafts. */
import Link from "next/link";
import { Pencil, Plus } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { deleteBlogPostAction } from "@/controllers/blogController";
import { formatDate } from "@/lib/format";
import { pillarLabel, postDate } from "@/models/blogContent";
import type { BlogPost } from "@/models/blogModel";
import { DeleteButton } from "./DeleteButton";
import { PageHeading, panelClasses, StatusBadge } from "./parts";

const cell = "px-4 py-4 align-middle md:px-6";

export function BlogTableView({ posts }: { posts: BlogPost[] }) {
  return (
    <>
      <PageHeading
        title="Blog posts"
        action={
          <Button href="/admin/blog/new">
            <Plus aria-hidden className="size-5" />
            New post
          </Button>
        }
      />
      {posts.length === 0 ? (
        <p className={panelClasses}>No posts yet. Press &quot;New post&quot; to write the first.</p>
      ) : (
        <div className="overflow-hidden rounded-[var(--radius-card)] bg-white ring-1 ring-sage-deep/10">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">All blog posts</caption>
            <thead className="bg-sage-100 text-sm uppercase tracking-wider text-sage-deep">
              <tr>
                <th scope="col" className={cell}>
                  Title
                </th>
                <th scope="col" className={`${cell} hidden md:table-cell`}>
                  Pillar
                </th>
                <th scope="col" className={`${cell} hidden md:table-cell`}>
                  Status
                </th>
                <th scope="col" className={`${cell} hidden lg:table-cell`}>
                  Created
                </th>
                <th scope="col" className={`${cell} text-right`}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-charcoal/10">
              {posts.map((post) => (
                <tr key={post.id} className="hover:bg-sand-50">
                  <th scope="row" className={`${cell} font-normal`}>
                    <span className="block font-display text-xl leading-snug">{post.title}</span>
                    <span className="block break-all text-sm text-charcoal/70">
                      /blog/{post.slug}
                    </span>
                    {/* On narrow screens the hidden columns move under the title. */}
                    <span className="mt-2 flex flex-wrap gap-2 md:hidden">
                      <StatusBadge published={post.published} />
                      <Badge tone="sand">{pillarLabel(post.pillar)}</Badge>
                    </span>
                  </th>
                  <td className={`${cell} hidden md:table-cell`}>{pillarLabel(post.pillar)}</td>
                  <td className={`${cell} hidden md:table-cell`}>
                    <StatusBadge published={post.published} />
                  </td>
                  <td className={`${cell} hidden whitespace-nowrap lg:table-cell`}>
                    {formatDate(postDate(post.created_at))}
                  </td>
                  <td className={cell}>
                    <div className="flex flex-col items-end gap-1 sm:flex-row sm:justify-end">
                      {post.published && (
                        <Link
                          href={`/blog/${post.slug}`}
                          className="inline-flex min-h-11 items-center px-3 font-medium text-sage-deep hover:underline"
                        >
                          View<span className="sr-only">: {post.title}</span>
                        </Link>
                      )}
                      <Link
                        href={`/admin/blog/${post.id}/edit`}
                        className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-sage-100 px-4 font-medium text-sage-deep hover:bg-sage-deep hover:text-white"
                      >
                        <Pencil aria-hidden className="size-4" />
                        Edit<span className="sr-only">: {post.title}</span>
                      </Link>
                      <DeleteButton action={deleteBlogPostAction} id={post.id} name={post.title} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
