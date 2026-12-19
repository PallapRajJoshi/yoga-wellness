import { redirect } from "next/navigation";

/** /admin has no screen of its own. */
export default function AdminHomePage() {
  redirect("/admin/blog");
}
