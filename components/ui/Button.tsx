import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "light";
type Size = "md" | "lg" | "xl";

type BaseProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  /** Show a trailing arrow that nudges on hover. */
  arrow?: boolean;
  /** Magnetic hover (desktop only, off for reduced motion). Defaults on for primary. */
  magnetic?: boolean;
  fullWidth?: boolean;
  /** Full width on phones, natural width from `sm` up (keeps the magnetic effect on desktop). */
  mobileFull?: boolean;
};

type LinkButtonProps = BaseProps & { href: string } & Omit<ComponentPropsWithoutRef<typeof Link>, "href" | "className" | "children">;
type NativeButtonProps = BaseProps & { href?: undefined } & Omit<ComponentPropsWithoutRef<"button">, "className" | "children">;

const base =
  "group/btn relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full font-medium tracking-tight " +
  "transition-[color,transform] duration-500 ease-calm active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 " +
  "focus-visible:outline-offset-4";

const variants: Record<Variant, string> = {
  primary: "bg-forest text-cream hover:text-forest",
  secondary: "border border-forest/25 bg-cream/60 text-forest backdrop-blur-sm hover:text-cream",
  ghost: "px-0 text-forest underline-offset-[6px] hover:underline",
  light: "bg-cream text-forest hover:text-cream",
};

// The fill layer slides up on hover (transform only).
const fills: Record<Variant, string | null> = {
  primary: "bg-gold-300",
  secondary: "bg-forest",
  ghost: null,
  light: "bg-forest-700",
};

const sizes: Record<Size, string> = {
  md: "min-h-11 px-5 text-sm",
  lg: "min-h-12 px-7 text-[0.9375rem]",
  xl: "min-h-14 px-8 text-lg md:min-h-16 md:px-10",
};

function Inner({ children, variant = "primary", arrow }: Pick<BaseProps, "children" | "variant" | "arrow">) {
  const fill = fills[variant];
  return (
    <>
      {fill && (
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-0 translate-y-[101%] rounded-full transition-transform duration-500 ease-calm group-hover/btn:translate-y-0",
            fill,
          )}
        />
      )}
      <span className="relative z-[1] text-center leading-tight sm:whitespace-nowrap">{children}</span>
      {arrow && (
        <ArrowRight
          aria-hidden="true"
          className="relative z-[1] size-4 shrink-0 transition-transform duration-500 ease-calm group-hover/btn:translate-x-1"
        />
      )}
    </>
  );
}

/** Primary / secondary / ghost button. Renders a Next <Link> when given `href`. */
export function Button(props: LinkButtonProps | NativeButtonProps) {
  const { children, variant = "primary", size = "lg", className, arrow, magnetic, fullWidth, mobileFull, ...rest } = props;
  const classes = cn(base, variants[variant], variant !== "ghost" && sizes[size], fullWidth && "w-full", mobileFull && "w-full sm:w-auto", className);
  const useMagnet = (magnetic ?? variant === "primary") && !fullWidth;

  const el =
    "href" in rest && rest.href !== undefined ? (
      <Link {...(rest as Omit<LinkButtonProps, keyof BaseProps>)} className={classes}>
        <Inner variant={variant} arrow={arrow}>{children}</Inner>
      </Link>
    ) : (
      <button {...(rest as Omit<NativeButtonProps, keyof BaseProps>)} type={(rest as NativeButtonProps).type ?? "button"} className={classes}>
        <Inner variant={variant} arrow={arrow}>{children}</Inner>
      </button>
    );

  return useMagnet ? <MagneticButton className={cn(mobileFull && "w-full sm:w-auto")}>{el}</MagneticButton> : el;
}
