"use client";

import { motion } from "framer-motion";
import { Linkedin } from "lucide-react";
import { Container, Section, SectionHeading, GlassCard } from "@/components/ui/Layout";
import type { IndustryContent } from "@/data/types";

/** Deterministic pastel color per team member, derived from their avatarSeed. */
function seedColor(seed: string) {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) hash = seed.charCodeAt(i) + ((hash << 5) - hash);
  const hue = Math.abs(hash) % 360;
  return `hsl(${hue}, 65%, 55%)`;
}

export function Team({ industry }: { industry: IndustryContent }) {
  return (
    <Section muted>
      <Container>
        <SectionHeading
          eyebrow="Our Team"
          title="Meet The People Behind It"
          subtitle={`The experts driving ${industry.companyName} forward.`}
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industry.team.map((member, idx) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <GlassCard className="border-transparent bg-surface p-7 text-center shadow-sm">
                <div
                  className="mx-auto flex h-20 w-20 items-center justify-center rounded-full text-xl font-bold text-white shadow-lg"
                  style={{ backgroundColor: seedColor(member.avatarSeed) }}
                >
                  {member.name
                    .split(" ")
                    .map((n) => n[0])
                    .slice(0, 2)
                    .join("")}
                </div>
                <p className="mt-4 font-heading text-base font-bold text-ink">{member.name}</p>
                <p className="text-xs font-semibold text-brand-primary">{member.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{member.bio}</p>
                <a
                  href="#"
                  aria-label={`${member.name} on LinkedIn`}
                  className="mt-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-surface-muted text-ink-muted hover:bg-brand-primary hover:text-white"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                </a>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
