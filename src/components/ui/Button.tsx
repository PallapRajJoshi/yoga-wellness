import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "@/components/shared/SocialIcons";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "whatsapp" | "light";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 py-3 text-base font-medium transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-[var(--ease-calm)] disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-terracotta-deep text-white shadow-[0_8px_24px_-12px_rgb(154_82_54/0.7)] hover:bg-charcoal",
  secondary: "border border-charcoal/80 text-charcoal hover:bg-charcoal hover:text-white",
  ghost: "text-sage-deep underline-offset-4 hover:bg-sage-100 hover:text-charcoal",
  whatsapp: "bg-whatsapp text-white hover:bg-whatsapp-deep",
  light: "border border-white/80 text-white hover:bg-white hover:text-charcoal",
};

export const buttonClasses = (variant: ButtonVariant = "primary", className?: string) =>
  cn(base, variants[variant], className);

interface CommonProps {
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
}

type LinkButtonProps = CommonProps & { href: string; external?: boolean } & Omit<
    ComponentPropsWithoutRef<"a">,
    "href" | "className" | "children"
  >;

type NativeButtonProps = CommonProps & { href?: undefined } & Omit<
    ComponentPropsWithoutRef<"button">,
    "className" | "children"
  >;

export type ButtonProps = LinkButtonProps | NativeButtonProps;

export function Button(props: ButtonProps) {
  const { variant = "primary", className, children } = props;
  const classes = buttonClasses(variant, className);
  const icon = variant === "whatsapp" ? <WhatsAppIcon className="size-5" /> : null;

  if (props.href !== undefined) {
    const { href, external, variant: _v, className: _c, children: _ch, ...rest } = props;
    void _v;
    void _c;
    void _ch;
    const isExternal = external ?? /^https?:/.test(href);
    if (isExternal) {
      return (
        <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...rest}>
          {icon}
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...rest}>
        {icon}
        {children}
      </Link>
    );
  }

  const { variant: _v, className: _c, children: _ch, type = "button", ...rest } = props;
  void _v;
  void _c;
  void _ch;
  return (
    <button type={type} className={classes} {...rest}>
      {icon}
      {children}
    </button>
  );
}
