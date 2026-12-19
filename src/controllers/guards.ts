/** CONTROLLER helpers shared by the admin pages and actions. */
import { redirect } from "next/navigation";
import { getAdminUser } from "@/models/authModel";

/** Returns the logged-in admin, or sends anyone else to the login page. */
export async function requireAdmin() {
  const admin = await getAdminUser();
  if (!admin) redirect("/admin/login");
  return admin;
}

/** A trimmed text field from a submitted form. */
export const textField = (form: FormData, name: string) => String(form.get(name) ?? "").trim();

/** A ticked checkbox is present in the form; an unticked one is missing. */
export const checkbox = (form: FormData, name: string) => form.get(name) === "on";
