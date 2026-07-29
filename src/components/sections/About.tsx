"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import * as Icons from "lucide-react";
import { Container, Section } from "@/components/ui/Layout";
import { AnimatedCounter } from "@/components/chrome/AnimatedCounter";
import { themedImage } from "@/lib/utils";
import type { IndustryContent } from "@/data/types";
import { useIndustry } from "@/context/IndustryContext";

function Icon({ name, className }: { name: string; className?: string }) {
  const IconComponent = (Icons as unknown as Record<string, Icons.LucideIcon>)[name] ?? Icons.Sparkles;
  return <IconComponent className={className} />;
}

export function About({ industry }: { industry: IndustryContent }) {
  const { customAssets } = useIndustry();
  return (
    <Section id="about">
      <Container className="grid items-center gap-16 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="relative aspect-[5/4] overflow-hidden rounded-3xl shadow-xl">
            <Image
              src={customAssets?.aboutImage ?? themedImage(industry.aboutImageQuery, 900, 720)}
              alt={industry.aboutTitle}
              fill
              sizes="(max-width: 1024px) 90vw, 45vw"
              className="object-cover"
              unoptimized={Boolean(customAssets?.aboutImage)}
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">
            About Us
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold leading-tight text-ink sm:text-4xl">
            {industry.aboutTitle}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-muted">{industry.aboutBody}</p>

          <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-2">
            {industry.stats.map((stat) => (
              <div key={stat.id} className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary">
                  <Icon name={stat.icon} className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-heading text-2xl font-bold text-ink">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="text-xs text-ink-muted">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </Container>
    </Section>
  );
}
