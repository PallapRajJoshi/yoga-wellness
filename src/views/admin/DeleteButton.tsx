"use client";

/** VIEW: a delete button that asks "are you sure?" first. */
import { Trash2 } from "lucide-react";

export function DeleteButton({
  action,
  id,
  name,
}: {
  action: (form: FormData) => Promise<void>;
  id: string;
  name: string;
}) {
  return (
    <form
      action={action}
      onSubmit={(event) => {
        if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) event.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 font-medium text-terracotta-deep hover:bg-terracotta-deep hover:text-white"
      >
        <Trash2 aria-hidden className="size-4" />
        Delete<span className="sr-only">: {name}</span>
      </button>
    </form>
  );
}
