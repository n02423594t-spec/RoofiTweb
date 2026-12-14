import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@utils/cn";

type ButtonVariant = "primary" | "secondary" | "emerald" | "ghost" | "outline";
type ButtonSize = "sm" | "md" | "lg" | "icon";

type SharedButtonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
};

type ButtonProps =
  | (ButtonHTMLAttributes<HTMLButtonElement> &
      SharedButtonProps & {
        asChildLike?: false;
      })
  | (AnchorHTMLAttributes<HTMLAnchorElement> &
      SharedButtonProps & {
        asChildLike: true;
      });

const variants: Record<ButtonVariant, string> = {
  primary:
    "border-primary bg-primary text-primary-foreground shadow-[var(--shadow-soft)] hover:bg-[var(--brand-primary-strong)]",
  secondary:
    "border-accent bg-accent text-charcoal shadow-[var(--shadow-soft)] hover:bg-[var(--accent-soft)]",
  emerald:
    "border-[var(--emerald)] bg-[var(--emerald)] text-white shadow-[var(--shadow-soft)] hover:bg-[var(--emerald-strong)]",
  outline:
    "border-border bg-white text-primary shadow-sm hover:bg-surface-soft",
  ghost:
    "border-transparent bg-transparent text-primary hover:bg-surface-soft",
};

const sizes: Record<ButtonSize, string> = {
  sm: "min-h-10 px-3.5 text-sm",
  md: "min-h-11 px-5 text-sm",
  lg: "min-h-12 px-6 text-base",
  icon: "size-11 p-0",
};

export function Button({
  asChildLike,
  className,
  variant = "primary",
  size = "md",
  leftIcon,
  rightIcon,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border font-bold transition-all duration-200 hover:-translate-y-px active:scale-[0.985] motion-reduce:transform-none disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes[size],
    className,
  );

  if (asChildLike) {
    const { href, ...anchorProps } = props as AnchorHTMLAttributes<HTMLAnchorElement>;
    const isInternalRoute = typeof href === "string" && href.startsWith("/");

    if (isInternalRoute) {
      return (
        <Link className={classes} href={href} {...anchorProps}>
          {leftIcon}
          {children}
          {rightIcon}
        </Link>
      );
    }

    return (
      <a className={classes} href={href} {...anchorProps}>
        {leftIcon}
        {children}
        {rightIcon}
      </a>
    );
  }

  return (
    <button
      className={classes}
      type="button"
      {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {leftIcon}
      {children}
      {rightIcon}
    </button>
  );
}
