"use client";

import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import {
  CalendarDays,
  Check,
  ChevronDown,
  Minus,
  MonitorPlay,
  Mountain,
  Plus,
  Search,
  Users,
} from "lucide-react";
import { retreats } from "@/data/retreats";
import { days } from "@/data/schedule";
import { formatMonth, monthKey } from "@/lib/format";
import { cn, EASE } from "@/lib/utils";

type What = "class" | "membership" | "retreat";

const whatOptions: { value: What; label: string; hint: string; Icon: typeof Users }[] = [
  { value: "class", label: "Class", hint: "Live, online or in Pokhara", Icon: CalendarDays },
  {
    value: "membership",
    label: "Online membership",
    hint: "Unlimited live and on-demand",
    Icon: MonitorPlay,
  },
  { value: "retreat", label: "Retreat", hint: "Small groups in Nepal", Icon: Mountain },
];

const retreatMonths = Array.from(new Set(retreats.map((r) => monthKey(r.startDate)))).sort();
const MAX_GUESTS = 8;

const labelCls = "block text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-sage-deep";
const triggerCls =
  "group/trigger mt-0.5 flex min-h-11 w-full items-center justify-between gap-2 rounded-xl text-left text-base font-medium text-charcoal outline-none";

/** Next 14 days as ISO strings (local time), for the class date chips. */
function nextDays(count = 14) {
  const out: { iso: string; weekday: string; day: string; month: string }[] = [];
  const now = new Date();
  for (let i = 0; i < count; i++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    out.push({
      iso,
      weekday:
        i === 0
          ? "Today"
          : i === 1
            ? "Tomorrow"
            : d.toLocaleDateString("en-GB", { weekday: "short" }),
      day: String(d.getDate()),
      month: d.toLocaleDateString("en-GB", { month: "short" }),
    });
  }
  return out;
}

/** Floating panel under a field. Closes on outside click and Escape. */
function Popover({
  open,
  onClose,
  children,
  className,
  id,
  label,
  role = "dialog",
}: {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  className?: string;
  id: string;
  label: string;
  role?: "dialog" | "listbox";
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      const field = ref.current?.parentElement;
      if (field && !field.contains(e.target as Node)) onClose();
    };
    const onKey = (e: globalThis.KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={ref}
          id={id}
          role={role}
          aria-label={label}
          initial={{ opacity: 0, y: 8, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 6, scale: 0.98 }}
          transition={{ duration: 0.28, ease: EASE }}
          style={{ transformOrigin: "top left" }}
          className={cn(
            "absolute left-0 top-full z-30 mt-3 rounded-3xl bg-white p-2 text-charcoal shadow-[0_30px_60px_-20px_rgb(0_0_0/0.45)] ring-1 ring-charcoal/5",
            className,
          )}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** What / When / Guests search that routes to the right page with query params. */
export function BookingBar({ className }: { className?: string }) {
  const router = useRouter();
  const uid = useId();
  const [what, setWhat] = useState<What>("class");
  const [date, setDate] = useState("");
  const [month, setMonth] = useState(retreatMonths[0] ?? "");
  const [guests, setGuests] = useState(1);
  const [openField, setOpenField] = useState<"what" | "when" | "guests" | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [dates] = useState(() => nextDays());
  const close = () => setOpenField(null);
  const toggle = (f: "what" | "when" | "guests") => setOpenField((cur) => (cur === f ? null : f));

  const current = whatOptions.find((o) => o.value === what)!;
  const chosenDate = dates.find((d) => d.iso === date);
  const whenText =
    what === "retreat"
      ? month
        ? formatMonth(month)
        : "Any month"
      : what === "membership"
        ? "Start today"
        : chosenDate
          ? `${chosenDate.weekday}, ${chosenDate.day} ${chosenDate.month}`
          : "Any day";

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    close();
    if (what === "retreat") {
      router.push(`/retreats?month=${month}&guests=${guests}`);
    } else if (what === "membership") {
      router.push(`/pricing?plan=membership&guests=${guests}`);
    } else {
      const dayKey = date ? days[(new Date(`${date}T00:00:00`).getDay() + 6) % 7].key : "";
      router.push(
        `/classes?guests=${guests}${date ? `&date=${date}` : ""}${dayKey ? `#day-${dayKey}` : "#schedule"}`,
      );
    }
  };

  // Listbox keyboard support for "What".
  const onWhatKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (!["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) return;
    e.preventDefault();
    if (openField !== "what") {
      setActiveIndex(whatOptions.findIndex((o) => o.value === what));
      setOpenField("what");
      return;
    }
    if (e.key === "ArrowDown") setActiveIndex((i) => (i + 1) % whatOptions.length);
    else if (e.key === "ArrowUp")
      setActiveIndex((i) => (i - 1 + whatOptions.length) % whatOptions.length);
    else {
      setWhat(whatOptions[activeIndex].value);
      close();
    }
  };

  const fieldWrap = (active: boolean) =>
    cn(
      "relative rounded-[22px] px-4 py-2 transition-colors duration-300 md:rounded-full md:px-5",
      active ? "bg-sand-50 shadow-[inset_0_0_0_1px_rgb(79_107_75/0.25)]" : "hover:bg-sand-50/70",
    );

  return (
    <form
      onSubmit={onSubmit}
      aria-label="Check availability"
      className={cn(
        "relative grid gap-1 rounded-[30px] bg-white/95 p-2 text-charcoal shadow-[0_30px_70px_-30px_rgb(0_0_0/0.6)] ring-1 ring-white/40 backdrop-blur-xl md:grid-cols-[1.2fr_1fr_0.85fr_auto] md:items-center md:rounded-full",
        className,
      )}
    >
      {/* WHAT */}
      <div className={fieldWrap(openField === "what")}>
        <span id={`${uid}-what-label`} className={labelCls}>
          What
        </span>
        <button
          type="button"
          className={triggerCls}
          aria-haspopup="listbox"
          aria-expanded={openField === "what"}
          aria-controls={`${uid}-what-list`}
          aria-labelledby={`${uid}-what-label ${uid}-what-value`}
          aria-activedescendant={openField === "what" ? `${uid}-what-${activeIndex}` : undefined}
          onClick={() => {
            setActiveIndex(whatOptions.findIndex((o) => o.value === what));
            toggle("what");
          }}
          onKeyDown={onWhatKey}
        >
          <span id={`${uid}-what-value`} className="flex items-center gap-2 truncate">
            <current.Icon aria-hidden className="size-4 shrink-0 text-terracotta-deep" />
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={current.value}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="truncate"
              >
                {current.label}
              </motion.span>
            </AnimatePresence>
          </span>
          <ChevronDown
            aria-hidden
            className={cn(
              "size-4 shrink-0 text-charcoal/60 transition-transform duration-300",
              openField === "what" && "rotate-180",
            )}
          />
        </button>
        <Popover
          open={openField === "what"}
          onClose={close}
          id={`${uid}-what-list`}
          label="What would you like to book?"
          role="listbox"
          className="w-[min(320px,85vw)]"
        >
          {whatOptions.map((o, i) => {
            const selected = o.value === what;
            return (
              <div
                key={o.value}
                id={`${uid}-what-${i}`}
                role="option"
                aria-selected={selected}
                onMouseEnter={() => setActiveIndex(i)}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  setWhat(o.value);
                  close();
                }}
                className={cn(
                  "flex cursor-pointer items-center gap-3 rounded-2xl px-3 py-2.5 transition-colors",
                  i === activeIndex && "bg-sand-50",
                )}
              >
                <span
                  className={cn(
                    "grid size-10 shrink-0 place-items-center rounded-full transition-colors duration-300",
                    selected ? "bg-sage-deep text-white" : "bg-sage-100 text-sage-deep",
                  )}
                >
                  <o.Icon aria-hidden className="size-5" />
                </span>
                <span className="flex-1">
                  <span className="block font-medium">{o.label}</span>
                  <span className="block text-sm text-charcoal/70">{o.hint}</span>
                </span>
                {selected && <Check aria-hidden className="size-4 text-sage-deep" />}
              </div>
            );
          })}
        </Popover>
      </div>

      {/* WHEN */}
      <div
        className={cn(
          fieldWrap(openField === "when"),
          "md:before:absolute md:before:-left-0.5 md:before:top-1/4 md:before:h-1/2 md:before:w-px md:before:bg-charcoal/10",
        )}
      >
        <span id={`${uid}-when-label`} className={labelCls}>
          When
        </span>
        <button
          type="button"
          className={cn(triggerCls, what === "membership" && "cursor-default")}
          aria-haspopup="dialog"
          aria-expanded={openField === "when"}
          aria-labelledby={`${uid}-when-label ${uid}-when-value`}
          disabled={what === "membership"}
          onClick={() => toggle("when")}
        >
          <span
            id={`${uid}-when-value`}
            className={cn("truncate", !date && what === "class" && "text-charcoal/70")}
          >
            {whenText}
          </span>
          {what !== "membership" && (
            <ChevronDown
              aria-hidden
              className={cn(
                "size-4 shrink-0 text-charcoal/60 transition-transform duration-300",
                openField === "when" && "rotate-180",
              )}
            />
          )}
        </button>
        <Popover
          open={openField === "when" && what !== "membership"}
          onClose={close}
          id={`${uid}-when-panel`}
          label={what === "retreat" ? "Choose a month" : "Choose a day"}
          className="w-[min(360px,88vw)] p-4 md:-left-6"
        >
          {what === "retreat" ? (
            <>
              <p className="mb-3 px-1 text-sm font-medium text-charcoal/75">Retreat months</p>
              <div className="grid grid-cols-2 gap-2">
                {retreatMonths.map((m) => (
                  <button
                    key={m}
                    type="button"
                    aria-pressed={month === m}
                    onClick={() => {
                      setMonth(m);
                      close();
                    }}
                    className={cn(
                      "min-h-12 rounded-2xl px-3 text-base font-medium transition-colors duration-300",
                      month === m ? "bg-charcoal text-white" : "bg-sand-50 hover:bg-sage-100",
                    )}
                  >
                    {formatMonth(m)}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="mb-3 flex items-center justify-between px-1">
                <p className="text-sm font-medium text-charcoal/75">Pick a day (next two weeks)</p>
                {date && (
                  <button
                    type="button"
                    onClick={() => setDate("")}
                    className="min-h-9 rounded-full px-3 text-sm font-medium text-sage-deep hover:bg-sage-100"
                  >
                    Any day
                  </button>
                )}
              </div>
              <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
                {dates.map((d) => (
                  <button
                    key={d.iso}
                    type="button"
                    aria-pressed={date === d.iso}
                    aria-label={`${d.weekday} ${d.day} ${d.month}`}
                    onClick={() => {
                      setDate(d.iso);
                      close();
                    }}
                    className={cn(
                      "flex min-h-14 flex-col items-center justify-center rounded-2xl text-center transition-[background-color,color,transform] duration-300 hover:-translate-y-0.5",
                      date === d.iso
                        ? "bg-terracotta-deep text-white"
                        : "bg-sand-50 hover:bg-sage-100",
                    )}
                  >
                    <span className="text-[0.65rem] font-semibold uppercase tracking-wider opacity-80">
                      {d.weekday.length > 3 ? d.weekday.slice(0, 3) : d.weekday}
                    </span>
                    <span className="font-display text-xl leading-none">{d.day}</span>
                  </button>
                ))}
              </div>
            </>
          )}
        </Popover>
      </div>

      {/* GUESTS */}
      <div
        className={cn(
          fieldWrap(openField === "guests"),
          "md:before:absolute md:before:-left-0.5 md:before:top-1/4 md:before:h-1/2 md:before:w-px md:before:bg-charcoal/10",
        )}
      >
        <span id={`${uid}-guests-label`} className={labelCls}>
          Guests
        </span>
        <button
          type="button"
          className={triggerCls}
          aria-haspopup="dialog"
          aria-expanded={openField === "guests"}
          aria-labelledby={`${uid}-guests-label ${uid}-guests-value`}
          onClick={() => toggle("guests")}
        >
          <span id={`${uid}-guests-value`} className="flex items-center gap-2">
            <Users aria-hidden className="size-4 text-terracotta-deep" />
            <span className="relative inline-flex h-6 overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={guests}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="tabular-nums"
                >
                  {guests}
                </motion.span>
              </AnimatePresence>
            </span>
            {guests === 1 ? "guest" : "guests"}
          </span>
          <ChevronDown
            aria-hidden
            className={cn(
              "size-4 shrink-0 text-charcoal/60 transition-transform duration-300",
              openField === "guests" && "rotate-180",
            )}
          />
        </button>
        <Popover
          open={openField === "guests"}
          onClose={close}
          id={`${uid}-guests-panel`}
          label="Number of guests"
          className="w-64 p-4 md:left-auto md:right-0"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Guests</p>
              <p className="text-sm text-charcoal/70">Up to {MAX_GUESTS} per booking</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setGuests((g) => Math.max(1, g - 1))}
                disabled={guests <= 1}
                className="grid size-11 place-items-center rounded-full border border-charcoal/20 transition-colors hover:bg-charcoal hover:text-white disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-charcoal"
              >
                <Minus aria-hidden className="size-4" />
                <span className="sr-only">Fewer guests</span>
              </button>
              <span
                aria-live="polite"
                className="w-5 text-center font-display text-2xl tabular-nums"
              >
                {guests}
              </span>
              <button
                type="button"
                onClick={() => setGuests((g) => Math.min(MAX_GUESTS, g + 1))}
                disabled={guests >= MAX_GUESTS}
                className="grid size-11 place-items-center rounded-full border border-charcoal/20 transition-colors hover:bg-charcoal hover:text-white disabled:opacity-35"
              >
                <Plus aria-hidden className="size-4" />
                <span className="sr-only">More guests</span>
              </button>
            </div>
          </div>
          <button
            type="button"
            onClick={close}
            className="mt-4 min-h-11 w-full rounded-full bg-sand-50 text-sm font-medium hover:bg-sage-100"
          >
            Done
          </button>
        </Popover>
      </div>

      <button
        type="submit"
        className="group/submit relative mt-1 inline-flex min-h-14 items-center justify-center gap-2 overflow-hidden rounded-full bg-terracotta-deep px-7 text-base font-medium text-white shadow-[0_10px_30px_-12px_rgb(154_82_54/0.8)] transition-[background-color,transform] duration-300 hover:bg-charcoal active:scale-[0.98] md:mt-0"
      >
        <span
          aria-hidden
          className="absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/25 opacity-0 transition-[transform,opacity] duration-700 ease-[var(--ease-calm)] group-hover/submit:translate-x-[400%] group-hover/submit:opacity-100"
        />
        <Search
          aria-hidden
          className="size-5 transition-transform duration-500 group-hover/submit:rotate-12 group-hover/submit:scale-110"
        />
        Check availability
      </button>
    </form>
  );
}
