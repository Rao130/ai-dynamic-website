import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Container({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn("mx-auto w-full max-w-7xl px-6 lg:px-8", className)} {...props}>
      {children}
    </div>
  );
}

interface SectionProps extends HTMLAttributes<HTMLElement> {
  id?: string;
  muted?: boolean;
}

export function Section({ id, muted, className, children, ...props }: SectionProps) {
  return (
    <section
      id={id}
      className={cn("py-20 lg:py-28", muted ? "bg-surface-muted/50" : "bg-transparent", className)}
      {...props}
    >
      {children}
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = true,
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <div className={cn("max-w-2xl mb-14", center && "mx-auto text-center")}>
      {eyebrow && (
        <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-brand-primary mb-3">
          {eyebrow}
        </span>
      )}
      <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-ink leading-tight">
        {title}
      </h2>
      {subtitle && <p className="mt-4 text-ink-muted text-lg leading-relaxed">{subtitle}</p>}
    </div>
  );
}

export function GlassCard({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "customizable-card rounded-brand border border-white/10 bg-surface/60 backdrop-blur-xl shadow-glass",
        "transition-all duration-300",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
