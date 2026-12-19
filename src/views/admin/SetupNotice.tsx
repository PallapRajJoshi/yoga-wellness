/** VIEW: shown on admin pages until the Supabase keys are added. */
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { panelClasses } from "./parts";

export function SetupNotice() {
  return (
    <div className="min-h-screen bg-sand py-20">
      <Container className="max-w-2xl">
        <div className={panelClasses}>
          <h1 className="text-4xl">Connect Supabase to use the admin</h1>
          <ol className="mt-6 list-decimal space-y-3 pl-6">
            <li>Create a free project at supabase.com.</li>
            <li>
              Run <code>supabase/schema.sql</code> in the project&apos;s SQL Editor.
            </li>
            <li>
              Copy <code>.env.example</code> to <code>.env.local</code> and paste your project URL
              and key.
            </li>
            <li>Add your user and make it an admin, then restart the site.</li>
          </ol>
          <p className="mt-6">
            The full steps are in <code>ADMIN.md</code>. The public website keeps working meanwhile.
          </p>
          <Link href="/" className="mt-6 inline-block font-semibold text-sage-deep underline">
            Back to the website
          </Link>
        </div>
      </Container>
    </div>
  );
}
