"use client";

import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { ArrowUpRight } from "lucide-react";
import { Container, Section, SectionHeading, GlassCard } from "@/components/ui/Layout";
import type { IndustryContent } from "@/data/types";

function Icon({ name, className }: { name: string; className?: string }) {
  const IconComponent = (Icons as unknown as Record<string, Icons.LucideIcon>)[name] ?? Icons.Sparkles;
  return <IconComponent className={className} />;
}

export function Services({ industry }: { industry: IndustryContent }) {
  return (
    <Section id="services" muted>
      <Container>
        <SectionHeading
          eyebrow="What We Offer"
          title="Services Built Around You"
          subtitle={`Everything ${industry.companyName} offers, designed to deliver real results.`}
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industry.services.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (idx % 3) * 0.08 }}
            >
              <GlassCard className="group h-full border-transparent bg-surface p-7 shadow-sm hover:shadow-glow-primary">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-gradient text-white transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <Icon name={service.icon} className="h-6 w-6" />
                </div>
                <h3 className="font-heading text-lg font-bold text-ink">{service.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{service.description}</p>
                <div className="mt-5 flex items-center justify-between">
                  {service.price && (
                    <span className="text-sm font-semibold text-brand-primary">{service.price}</span>
                  )}
                  <ArrowUpRight className="ml-auto h-4 w-4 text-ink-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-brand-primary" />
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
