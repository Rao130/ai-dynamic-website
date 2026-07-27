"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { Container, Section, SectionHeading, GlassCard } from "@/components/ui/Layout";
import type { IndustryContent } from "@/data/types";

export function Testimonials({ industry }: { industry: IndustryContent }) {
  return (
    <Section muted>
      <Container>
        <SectionHeading
          eyebrow="Testimonials"
          title="Loved By Our Clients"
          subtitle="Don't just take our word for it."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {industry.testimonials.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <GlassCard className="h-full border-transparent bg-surface p-7 shadow-sm">
                <Quote className="h-7 w-7 text-brand-primary/30" />
                <p className="mt-4 text-sm leading-relaxed text-ink">&ldquo;{t.quote}&rdquo;</p>
                <div className="mt-5 flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-brand-accent text-brand-accent" />
                  ))}
                </div>
                <div className="mt-5 flex items-center gap-3 border-t border-white/10 pt-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-gradient text-xs font-bold text-white">
                    {t.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink">{t.name}</p>
                    <p className="text-xs text-ink-muted">{t.role}</p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
