"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Container, Section, SectionHeading } from "@/components/ui/Layout";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import type { IndustryContent } from "@/data/types";

export function Pricing({ industry }: { industry: IndustryContent }) {
  return (
    <Section id="pricing">
      <Container>
        <SectionHeading
          eyebrow="Pricing"
          title="Simple, Transparent Plans"
          subtitle="Choose the option that fits — upgrade or change anytime."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {industry.pricing.map((plan, idx) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={cn(
                "relative rounded-3xl p-8",
                plan.highlighted
                  ? "bg-brand-gradient text-white shadow-glow-primary lg:-translate-y-3"
                  : "border border-white/10 bg-surface text-ink"
              )}
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-white px-4 py-1 text-xs font-bold text-brand-primary shadow">
                  Most Popular
                </span>
              )}
              <p className={cn("font-heading text-lg font-bold", plan.highlighted ? "text-white" : "text-ink")}>
                {plan.name}
              </p>
              <p className={cn("mt-2 text-sm", plan.highlighted ? "text-white/80" : "text-ink-muted")}>
                {plan.description}
              </p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="font-heading text-4xl font-bold">{plan.price}</span>
                {plan.period && (
                  <span className={cn("text-sm", plan.highlighted ? "text-white/70" : "text-ink-muted")}>
                    {plan.period}
                  </span>
                )}
              </div>

              <ul className="mt-7 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check
                      className={cn(
                        "mt-0.5 h-4 w-4 shrink-0",
                        plan.highlighted ? "text-white" : "text-brand-primary"
                      )}
                    />
                    <span className={plan.highlighted ? "text-white/90" : "text-ink-muted"}>{f}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.highlighted ? "secondary" : "outline"}
                className={cn("mt-8 w-full", plan.highlighted && "!bg-white !text-brand-primary hover:!brightness-95")}
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                {plan.ctaLabel}
              </Button>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
