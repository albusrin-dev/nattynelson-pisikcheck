"use client";
import clsx from "clsx";
import { ButtonHTMLAttributes, forwardRef } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const base =
  "inline-flex items-center justify-center font-semibold tracking-wide rounded-md transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-primary/60";

// 🔴 BRAND-ALIGNED VARIANTS
const variants: Record<Variant, string> = {
  primary:
    "bg-primary text-white hover:bg-primaryDark shadow-glow",

  secondary:
    "bg-surface text-white hover:bg-surface2 border border-white/10",

  ghost:
    "bg-transparent text-white hover:bg-white/10",
};

// SIZE SYSTEM
const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-sm",
  lg: "h-14 px-8 text-base uppercase",
};

const Button = forwardRef<HTMLButtonElement, Props>(
  ({ className, variant = "primary", size = "md", ...rest }, ref) => (
    <button
      ref={ref}
      className={clsx(base, variants[variant], sizes[size], className)}
      {...rest}
    />
  )
);

Button.displayName = "Button";
export default Button;