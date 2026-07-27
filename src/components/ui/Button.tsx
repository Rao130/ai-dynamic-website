"use client";

import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-brand-gradient text-white shadow-glow-primary hover:brightness-110 hover:-translate-y-0.5",
  secondary:
    "bg-surface-muted text-ink hover:bg-surface-muted/70 hover:-translate-y-0.5",
  outline:
    "border border-brand-primary/40 text-ink hover:bg-brand-primary/10 hover:-translate-y-0.5",
  ghost: "text-ink hover:bg-surface-muted",
};

const sizeClasses: Record<Size, string> = {
  sm: "text-sm px-4 py-2",
  md: "text-sm px-6 py-3",
  lg: "text-base px-8 py-4",
};

/**
 * Base button primitive used across the entire site. Colors are driven
 * entirely by CSS variables (see tailwind.config.ts + IndustryContext),
 * so this single component automatically matches whichever industry is
 * currently active — no per-industry button variant needed.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-brand font-semibold transition-all duration-300 ease-out",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
          "disabled:opacity-50 disabled:pointer-events-none",
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
