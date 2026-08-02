import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "outline";
type ButtonSize = "sm" | "md" | "lg";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: "bg-primary text-primary-foreground hover:opacity-90 transition-opacity",
  outline: "border border-border text-foreground hover:bg-muted transition-colors",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-5 py-2.5 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-3.5 text-base",
};

const BASE_CLASSES =
  "inline-flex items-center justify-center rounded-DEFAULT font-semibold disabled:cursor-not-allowed disabled:opacity-60";

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "onClick"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
  // Every actual call site uses a zero-arg handler (never reads the click
  // event), so this is declared plainly rather than inherited from
  // ButtonHTMLAttributes — that keeps it valid for both the <button> and
  // the <Link>-as-<a> render paths below without an event-type mismatch.
  onClick?: () => void;
  // When set, renders a Next Link styled identically to a <button> — the
  // exact same visual "button" today covers both real form submits
  // (SignInForm, etc.) and navigational CTAs (Hero, Header), with the same
  // class strings hand-copied across both — this collapses that into one
  // component instead of two conventions.
  href?: string;
}

export default function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  href,
  type,
  onClick,
  ...rest
}: ButtonProps) {
  const classes = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`.trim();

  if (href) {
    return (
      <Link href={href} className={classes} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type ?? "button"} className={classes} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}
