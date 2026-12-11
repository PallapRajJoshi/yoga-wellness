import { Check, PencilLine } from "lucide-react";
import type { EditableItem } from "@/types";
import { cn } from "@/lib/utils";

/**
 * List of profile items. Placeholders render with a dashed outline and a clear
 * "to be updated" label, so unconfirmed details never look like real credentials.
 */
export function EditableList({ items, className }: { items: EditableItem[]; className?: string }) {
  return (
    <ul className={cn("flex flex-col gap-2.5", className)}>
      {items.map((item) =>
        item.placeholder ? (
          <li
            key={item.text}
            className="flex items-start gap-3 rounded-xl border border-dashed border-charcoal/25 px-3 py-2 text-base text-charcoal/60"
          >
            <PencilLine aria-hidden className="mt-1 size-4 shrink-0" />
            <span>
              <span className="mr-2 rounded-full bg-sand px-2 py-0.5 text-xs font-semibold uppercase tracking-wider">
                To be updated
              </span>
              {item.text}
            </span>
          </li>
        ) : (
          <li key={item.text} className="flex items-start gap-3 text-base">
            <Check aria-hidden className="mt-1 size-4 shrink-0 text-sage-deep" />
            {item.text}
          </li>
        ),
      )}
    </ul>
  );
}

export function EditableParagraphs({ items }: { items: EditableItem[] }) {
  return (
    <>
      {items.map((item) =>
        item.placeholder ? (
          <p
            key={item.text}
            className="mt-4 rounded-xl border border-dashed border-charcoal/25 p-4 text-base italic text-charcoal/60"
          >
            <span className="mr-2 rounded-full bg-sand px-2 py-0.5 text-xs font-semibold uppercase not-italic tracking-wider">
              To be updated
            </span>
            {item.text}
          </p>
        ) : (
          <p key={item.text} className="mt-4 text-lg text-charcoal/85">
            {item.text}
          </p>
        ),
      )}
    </>
  );
}
