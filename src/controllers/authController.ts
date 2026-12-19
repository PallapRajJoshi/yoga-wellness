"use server";

/** CONTROLLER: what happens when the login or log-out button is pressed. */
import { redirect } from "next/navigation";
import { signInAdmin, signOut } from "@/models/authModel";
import { textField } from "./guards";

export interface LoginState {
  error?: string;
  email?: string;
}

export async function loginAction(_previous: LoginState, form: FormData): Promise<LoginState> {
  const email = textField(form, "email");
  const password = String(form.get("password") ?? "");
  if (!email || !password) return { email, error: "Enter your email and password." };

  const result = await signInAdmin(email, password);
  if (result === "wrong-login") return { email, error: "Email or password is incorrect." };
  if (result === "not-admin") return { email, error: "This account does not have admin access." };
  redirect("/admin/blog");
}

export async function logoutAction() {
  await signOut();
  redirect("/admin/login");
}
