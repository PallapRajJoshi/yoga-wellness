"use client";

/** VIEW: the login screen. */
import Link from "next/link";
import { useActionState } from "react";
import { LockKeyhole } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { loginAction, type LoginState } from "@/controllers/authController";
import { Notice } from "./parts";

const start: LoginState = {};

export function LoginView() {
  const [state, submit, pending] = useActionState(loginAction, start);

  return (
    <div className="grid min-h-screen place-items-center bg-sand px-5 py-16">
      <div className="w-full max-w-md overflow-hidden rounded-[var(--radius-card)] bg-white shadow-[0_32px_64px_-40px_rgb(31_77_43/0.6)]">
        <div className="bg-sage-deep px-8 py-10 text-center text-white">
          <span className="mx-auto grid size-14 place-items-center rounded-full bg-leaf-light text-sage-deep">
            <LockKeyhole aria-hidden className="size-6" />
          </span>
          <h1 className="mt-4 text-4xl">Admin login</h1>
          <p className="mt-1 text-white/85">Wellness with Jayanti</p>
        </div>
        <form action={submit} className="flex flex-col gap-5 p-8">
          {state.error && <Notice tone="bad">{state.error}</Notice>}
          <Input
            id="email"
            name="email"
            type="email"
            label="Email"
            autoComplete="username"
            defaultValue={state.email}
            required
          />
          <Input
            id="password"
            name="password"
            type="password"
            label="Password"
            autoComplete="current-password"
            required
          />
          <Button type="submit" disabled={pending}>
            {pending ? "Logging in..." : "Log in"}
          </Button>
          <Link href="/" className="text-center text-sm text-sage-deep hover:underline">
            Back to the website
          </Link>
        </form>
      </div>
    </div>
  );
}
